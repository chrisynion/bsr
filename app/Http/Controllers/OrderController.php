<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Transaction;
use App\Models\Notification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class OrderController extends Controller
{
    public function updateStatus(Request $request, Order $order)
    {
        if ($order->seller_id !== Auth::id()) {
            abort(403);
        }

        $request->validate([
            'status' => 'required|in:pending,confirmed,completed,cancelled',
        ]);

        $order->update(['status' => $request->status]);

        // If completed, create transaction
        if ($request->status === 'completed' && $order->payment_status !== 'paid') {
            Transaction::create([
                'seller_id' => $order->seller_id,
                'order_id' => $order->id,
                'type' => 'in',
                'amount' => $order->amount,
                'description' => "Payment for Order #{$order->order_number}",
                'status' => 'completed',
            ]);

            $order->update(['payment_status' => 'paid']);
        }

        // Notify buyer
        Notification::create([
            'user_id' => $order->buyer_id,
            'type' => 'order',
            'title' => 'Order Updated',
            'message' => "Your order #{$order->order_number} has been {$request->status}",
        ]);

        return back()->with('message', 'Order status updated');
    }

    public function processReturn(Request $request, Order $order)
    {
        if ($order->seller_id !== Auth::id()) {
            abort(403);
        }

        if ($order->type !== 'rent' || $order->returned) {
            return back()->withErrors(['order' => 'This order cannot be returned']);
        }

        $order->update([
            'returned' => true,
            'returned_at' => now(),
            'return_date' => now()->toDateString(),
        ]);

        // Return stock
        $order->product->increment('stock', $order->quantity);

        // Notify buyer
        Notification::create([
            'user_id' => $order->buyer_id,
            'type' => 'order',
            'title' => 'Return Processed',
            'message' => "Your rental return for order #{$order->order_number} has been processed",
        ]);

        return back()->with('message', 'Return processed successfully');
    }
}

