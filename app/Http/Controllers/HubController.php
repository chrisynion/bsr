<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;

class HubController extends Controller
{
    public function dashboard(Request $request)
    {
        $user = $request->user();
        $hubs = $user->hubs()->pluck('id');

        $inboundOrders = Order::with(['product', 'seller', 'buyer'])
            ->whereIn('hub_id', $hubs)
            ->whereIn('fulfillment_type', ['hub_exchange', 'main_shop_exchange'])
            ->where('status', 'pending')
            ->count();

        $outboundOrders = Order::with(['product', 'seller', 'buyer'])
            ->whereIn('hub_id', $hubs)
            ->whereIn('fulfillment_type', ['hub_exchange', 'main_shop_exchange'])
            ->where('status', 'at_hub')
            ->count();

        $totalEarnings = Order::whereIn('hub_id', $hubs)
            ->where('status', 'completed')
            ->sum('delivery_fee');

        return Inertia::render('Hub/Dashboard', [
            'stats' => [
                'pending_inbound' => $inboundOrders,
                'ready_for_pickup' => $outboundOrders,
                'total_earnings' => $totalEarnings,
            ]
        ]);
    }

    public function scan()
    {
        return Inertia::render('Hub/Scan');
    }

    public function verifySellerDropoff(Request $request)
    {
        $request->validate([
            'qr_hash' => 'required|string',
        ]);

        $order = Order::where('seller_qr_hash', $request->qr_hash)->first();

        if (!$order) {
            return response()->json(['error' => 'Invalid QR Code. Order not found.'], 404);
        }

        if ($order->status !== 'pending') {
            return response()->json(['error' => 'Order is not in pending state.'], 400);
        }

        // Verify the user scanning is managing the hub assigned to the order
        if (!in_array($order->hub_id, $request->user()->hubs->pluck('id')->toArray())) {
             return response()->json(['error' => 'Unauthorized processing for this hub.'], 403);
        }

        $order->status = 'at_hub';
        $order->save();

        return response()->json([
            'message' => 'Drop-off verified successfully. Item is now stored at the Hub.',
            'order' => $order->order_number
        ]);
    }

    public function verifyBuyerPickup(Request $request)
    {
        $request->validate([
            'qr_hash' => 'required|string',
        ]);

        $order = Order::where('buyer_qr_hash', $request->qr_hash)->first();

        if (!$order) {
            return response()->json(['error' => 'Invalid QR Code. Order not found.'], 404);
        }

        if ($order->status !== 'at_hub') {
            return response()->json(['error' => 'Item is not ready for pickup.'], 400);
        }
        
        // Verify the user scanning is managing the hub assigned to the order
        if (!in_array($order->hub_id, $request->user()->hubs->pluck('id')->toArray())) {
             return response()->json(['error' => 'Unauthorized processing for this hub.'], 403);
        }

        $order->status = 'completed';
        $order->payment_status = 'paid'; // Assuming payment is confirmed at pickup or via PG
        $order->save();

        return response()->json([
            'message' => 'Pick-up verified successfully. Order completed.',
            'order' => $order->order_number
        ]);
    }
}
