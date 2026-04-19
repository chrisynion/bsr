<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Message;
use App\Models\Order;
use App\Models\SavedItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class BuyerController extends Controller
{
    public function marketplace(Request $request)
    {
        $query = Product::with('seller')
            ->active()
            ->latest();

        // Search
        if ($request->search) {
            $query->where(function ($q) use ($request) {
                $q->where('title', 'like', "%{$request->search}%")
                  ->orWhere('description', 'like', "%{$request->search}%");
            });
        }

        // Category filter
        if ($request->category && $request->category !== 'all') {
            $query->where('category', $request->category);
        }

        // Type filter
        if ($request->type) {
            $query->where('type', $request->type);
        }

        $products = $query->paginate(12);
        
        $user = Auth::user();
        $savedProductIds = $user->savedItems()->pluck('product_id')->toArray();
        $cartCount = $user->cartItems()->count();
        $unreadMessages = $user->receivedMessages()->where('is_read', false)->count();

        return Inertia::render('Buyer/Marketplace', [
            'products' => $products,
            'savedProductIds' => $savedProductIds,
            'cartCount' => $cartCount,
            'unreadMessages' => $unreadMessages,
            'filters' => $request->only(['search', 'category', 'type']),
        ]);
    }

    public function showProduct(Product $product)
    {
        $product->load(['seller', 'reviews.reviewer']);
        $product->increment('views');
        
        $user = Auth::user();
        $isSaved = $user->savedItems()->where('product_id', $product->id)->exists();
        $cartCount = $user->cartItems()->count();

        return Inertia::render('Buyer/ProductDetail', [
            'product' => $product,
            'isSaved' => $isSaved,
            'cartCount' => $cartCount,
        ]);
    }

    public function orders()
    {
        $user = Auth::user();
        $orders = Order::with(['product', 'seller'])
            ->where('buyer_id', $user->id)
            ->latest()
            ->paginate(10);

        return Inertia::render('Buyer/Orders', [
            'orders' => $orders,
        ]);
    }

    public function messages(Request $request)
    {
        $user = Auth::user();
        
        // Get conversations grouped by product and seller
        $conversations = Message::with(['sender', 'receiver', 'product'])
            ->where(function ($q) use ($user) {
                $q->where('sender_id', $user->id)
                  ->orWhere('receiver_id', $user->id);
            })
            ->latest()
            ->get()
            ->groupBy(function ($message) use ($user) {
                $otherId = $message->sender_id === $user->id 
                    ? $message->receiver_id 
                    : $message->sender_id;
                return $message->product_id . '-' . $otherId;
            })
            ->map(function ($messages) use ($user) {
                $lastMessage = $messages->first();
                $unreadCount = $messages->where('receiver_id', $user->id)
                    ->where('is_read', false)
                    ->count();
                
                return [
                    'product' => $lastMessage->product,
                    'other_user' => $lastMessage->sender_id === $user->id 
                        ? $lastMessage->receiver 
                        : $lastMessage->sender,
                    'last_message' => $lastMessage,
                    'unread_count' => $unreadCount,
                ];
            })
            ->values();

        // Get specific conversation if selected
        $selectedMessages = null;
        if ($request->seller_id && $request->product_id) {
            $selectedMessages = Message::with(['sender', 'receiver'])
                ->conversation($user->id, $request->seller_id, $request->product_id)
                ->oldest()
                ->get();

            // Mark as read
            Message::where('sender_id', $request->seller_id)
                ->where('receiver_id', $user->id)
                ->where('product_id', $request->product_id)
                ->update(['is_read' => true]);
        }

        return Inertia::render('Buyer/Messages', [
            'conversations' => $conversations,
            'selectedMessages' => $selectedMessages,
            'selectedSellerId' => $request->seller_id,
            'selectedProductId' => $request->product_id,
        ]);
    }

    public function saved()
    {
        $user = Auth::user();
        $savedItems = SavedItem::with('product.seller')
            ->where('user_id', $user->id)
            ->latest()
            ->paginate(12);

        return Inertia::render('Buyer/Saved', [
            'savedItems' => $savedItems,
        ]);
    }

    public function toggleSaved(Product $product)
    {
        $user = Auth::user();
        $existing = SavedItem::where('user_id', $user->id)
            ->where('product_id', $product->id)
            ->first();

        if ($existing) {
            $existing->delete();
            return back()->with('message', 'Removed from saved items');
        }

        SavedItem::create([
            'user_id' => $user->id,
            'product_id' => $product->id,
        ]);

        return back()->with('message', 'Added to saved items');
    }
}

