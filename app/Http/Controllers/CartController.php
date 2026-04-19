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
use Illuminate\Support\Str;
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

        $hubs = \App\Models\ExchangeHub::active()->get();

        return Inertia::render('Buyer/Cart', [
            'cartItems' => $cartItems,
            'total' => $total,
            'hubs' => $hubs,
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
        $request->validate([
            'fulfillment_type' => 'required|in:seller_delivery,hub_exchange,main_shop_exchange',
            'hub_id' => 'required_if:fulfillment_type,hub_exchange|exists:exchange_hubs,id',
            'payment_method' => 'nullable|string',
        ]);

        $cartItems = Cart::with('product')
            ->where('user_id', $user->id)
            ->get();

        if ($cartItems->isEmpty()) {
            return back()->withErrors(['cart' => 'Cart is empty']);
        }

        DB::transaction(function () use ($user, $cartItems, $request) {
            foreach ($cartItems as $item) {
                $product = $item->product;
                
                // Calculate delivery fee
                $deliveryFee = 0;
                if ($request->fulfillment_type === 'seller_delivery') {
                    $deliveryFee = $product->delivery_fee;
                } elseif ($request->fulfillment_type === 'hub_exchange' || $request->fulfillment_type === 'main_shop_exchange') {
                    if ($request->fulfillment_type === 'main_shop_exchange') {
                        $hub = \App\Models\ExchangeHub::mainShop()->active()->first();
                        $hubId = $hub->id ?? null;
                        $deliveryFee = $hub->hub_fee ?? 50; // Default if not found
                    } else {
                        $hub = \App\Models\ExchangeHub::findOrFail($request->hub_id);
                        $hubId = $hub->id;
                        $deliveryFee = $hub->hub_fee;
                    }
                }

                // Calculate product amount
                $productAmount = $item->total;
                $totalAmount = $productAmount + $deliveryFee;

                // Create order
                $order = Order::create([
                    'order_number' => Order::generateOrderNumber(),
                    'buyer_id' => $user->id,
                    'seller_id' => $product->seller_id,
                    'product_id' => $product->id,
                    'type' => $item->type,
                    'quantity' => $item->quantity,
                    'amount' => $totalAmount,
                    'deposit' => $item->type === 'rent' ? $product->deposit : 0,
                    'delivery_fee' => $deliveryFee,
                    'fulfillment_type' => $request->fulfillment_type,
                    'hub_id' => $hubId ?? null,
                    'seller_qr_hash' => Str::random(32),
                    'buyer_qr_hash' => Str::random(32),
                    'start_date' => $item->start_date,
                    'end_date' => $item->end_date,
                    'status' => 'pending',
                    'payment_method' => $request->payment_method,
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

