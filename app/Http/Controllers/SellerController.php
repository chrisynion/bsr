<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Order;
use App\Models\Message;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class SellerController extends Controller
{
    public function dashboard()
    {
        $user = Auth::user();
        
        // Stats
        $totalProducts = Product::where('seller_id', $user->id)->count();
        $totalOrders = Order::where('seller_id', $user->id)->count();
        $pendingOrders = Order::where('seller_id', $user->id)->pending()->count();
        $totalEarnings = Transaction::where('seller_id', $user->id)
            ->completed()
            ->income()
            ->sum('amount');
        
        $lowStockProducts = Product::where('seller_id', $user->id)
            ->lowStock()
            ->get();

        $recentOrders = Order::with(['buyer', 'product'])
            ->where('seller_id', $user->id)
            ->latest()
            ->take(5)
            ->get();

        $unreadMessages = $user->receivedMessages()->where('is_read', false)->count();

        // Sales chart data (last 7 days)
        $salesData = Order::where('seller_id', $user->id)
            ->where('status', 'completed')
            ->where('created_at', '>=', now()->subDays(7))
            ->groupBy(DB::raw('DATE(created_at)'))
            ->select(DB::raw('DATE(created_at) as date'), DB::raw('SUM(amount) as total'))
            ->get();

        return Inertia::render('Seller/Dashboard', [
            'stats' => [
                'totalProducts' => $totalProducts,
                'totalOrders' => $totalOrders,
                'pendingOrders' => $pendingOrders,
                'totalEarnings' => $totalEarnings,
            ],
            'lowStockProducts' => $lowStockProducts,
            'recentOrders' => $recentOrders,
            'unreadMessages' => $unreadMessages,
            'salesData' => $salesData,
        ]);
    }

    public function inventory(Request $request)
    {
        $user = Auth::user();
        
        $query = Product::where('seller_id', $user->id);

        if ($request->search) {
            $query->where('title', 'like', "%{$request->search}%");
        }

        if ($request->status) {
            $query->where('status', $request->status);
        }

        if ($request->low_stock) {
            $query->lowStock();
        }

        $products = $query->latest()->paginate(10);

        return Inertia::render('Seller/Inventory', [
            'products' => $products,
            'filters' => $request->only(['search', 'status', 'low_stock']),
        ]);
    }

    public function orders(Request $request)
    {
        $user = Auth::user();
        
        $query = Order::with(['buyer', 'product'])
            ->where('seller_id', $user->id);

        if ($request->status) {
            $query->where('status', $request->status);
        }

        if ($request->type) {
            $query->where('type', $request->type);
        }

        $orders = $query->latest()->paginate(10);

        return Inertia::render('Seller/Orders', [
            'orders' => $orders,
            'filters' => $request->only(['status', 'type']),
        ]);
    }

    public function messages(Request $request)
    {
        $user = Auth::user();
        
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

        $selectedMessages = null;
        if ($request->buyer_id && $request->product_id) {
            $selectedMessages = Message::with(['sender', 'receiver'])
                ->conversation($user->id, $request->buyer_id, $request->product_id)
                ->oldest()
                ->get();

            Message::where('sender_id', $request->buyer_id)
                ->where('receiver_id', $user->id)
                ->where('product_id', $request->product_id)
                ->update(['is_read' => true]);
        }

        return Inertia::render('Seller/Messages', [
            'conversations' => $conversations,
            'selectedMessages' => $selectedMessages,
        ]);
    }

    public function reports()
    {
        $user = Auth::user();

        // Monthly sales data
        $monthlySales = Order::where('seller_id', $user->id)
            ->where('status', 'completed')
            ->where('created_at', '>=', now()->subMonths(6))
            ->groupBy(DB::raw('MONTH(created_at)'), DB::raw('YEAR(created_at)'))
            ->select(
                DB::raw('MONTH(created_at) as month'),
                DB::raw('YEAR(created_at) as year'),
                DB::raw('SUM(amount) as total'),
                DB::raw('COUNT(*) as count')
            )
            ->get();

        // Top products
        $topProducts = Product::where('seller_id', $user->id)
            ->withCount('orders')
            ->orderByDesc('orders_count')
            ->take(5)
            ->get();

        // Revenue breakdown
        $revenueByType = Order::where('seller_id', $user->id)
            ->where('status', 'completed')
            ->groupBy('type')
            ->select('type', DB::raw('SUM(amount) as total'))
            ->get();

        return Inertia::render('Seller/Reports', [
            'monthlySales' => $monthlySales,
            'topProducts' => $topProducts,
            'revenueByType' => $revenueByType,
        ]);
    }

    public function payments()
    {
        $user = Auth::user();

        $transactions = Transaction::where('seller_id', $user->id)
            ->with('order.product')
            ->latest()
            ->paginate(15);

        $balance = Transaction::where('seller_id', $user->id)
            ->completed()
            ->selectRaw("SUM(CASE WHEN type = 'in' THEN amount ELSE -amount END) as balance")
            ->value('balance') ?? 0;

        return Inertia::render('Seller/Payments', [
            'transactions' => $transactions,
            'balance' => $balance,
        ]);
    }
}

