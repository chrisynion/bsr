<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\Order;
use App\Models\Product;
use App\Models\Transaction;
use App\Models\Notification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class CartController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        $cartItems = Cart::with('product.seller')
            ->where('user_id', $user->id)
            ->get();

        $total = $cartItems->sum(function ($item) {
            return $item->total;
        });

        return Inertia::render('Buyer/Cart', [
            'cartItems' => $cartItems,
            'total' => $total,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'type' => 'required|in:buy,rent',
            'quantity' => 'required|integer|min:1',
            'start_date' => 'nullable|date|after_or_equal:today',
            'end_date' => 'nullable|date|after:start_date',
        ]);

        $user = Auth::user();
        $product = Product::findOrFail($request->product_id);

        // Check stock
        if ($product->stock < $request->quantity) {
            return back()->withErrors(['quantity' => 'Not enough stock available']);
        }

        // Check if already in cart
        $existing = Cart::where('user_id', $user->id)
            ->where('product_id', $request->product_id)
            ->where('type', $request->type)
            ->first();

        if ($existing) {
            $existing->update([
                'quantity' => $existing->quantity + $request->quantity,
                'start_date' => $request->start_date,
                'end_date' => $request->end_date,
            ]);
        } else {
            Cart::create([
                'user_id' => $user->id,
                'product_id' => $request->product_id,
                'type' => $request->type,
                'quantity' => $request->quantity,
                'start_date' => $request->start_date,
                'end_date' => $request->end_date,
            ]);
        }

        return back()->with('message', 'Added to cart');
    }

    public function update(Request $request, Cart $cart)
    {
        $request->validate([
            'quantity' => 'required|integer|min:1',
        ]);

        if ($cart->product->stock < $request->quantity) {
            return back()->withErrors(['quantity' => 'Not enough stock']);
        }

        $cart->update(['quantity' => $request->quantity]);

        return back()->with('message', 'Cart updated');
    }

    public function destroy(Cart $cart)
    {
        $cart->delete();
        return back()->with('message', 'Item removed from cart');
    }

    public function checkout(Request $request)
    {
        $user = Auth::user();
        $cartItems = Cart::with('product')
            ->where('user_id', $user->id)
            ->get();

        if ($cartItems->isEmpty()) {
            return back()->withErrors(['cart' => 'Cart is empty']);
        }

        DB::transaction(function () use ($user, $cartItems) {
            foreach ($cartItems as $item) {
                $product = $item->product;
                
                // Calculate amount
                $amount = $item->total;

                // Create order
                $order = Order::create([
                    'order_number' => Order::generateOrderNumber(),
                    'buyer_id' => $user->id,
                    'seller_id' => $product->seller_id,
                    'product_id' => $product->id,
                    'type' => $item->type,
                    'quantity' => $item->quantity,
                    'amount' => $amount,
                    'deposit' => $item->type === 'rent' ? $product->deposit : 0,
                    'start_date' => $item->start_date,
                    'end_date' => $item->end_date,
                    'status' => 'pending',
                ]);

                // Update stock
                $product->decrement('stock', $item->quantity);

                // Create notification for seller
                Notification::create([
                    'user_id' => $product->seller_id,
                    'type' => 'order',
                    'title' => 'New Order',
                    'message' => "You have received a new order #{$order->order_number}",
                ]);

                // Delete cart item
                $item->delete();
            }
        });

        return redirect()->route('buyer.orders')->with('message', 'Order placed successfully!');
    }
}

