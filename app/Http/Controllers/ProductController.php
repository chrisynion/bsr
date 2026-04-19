<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\InventoryLog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ProductController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'category' => 'required|string|max:50',
            'type' => 'required|in:buy,rent,both',
            'buy_price' => 'nullable|numeric|min:0',
            'rent_price' => 'nullable|numeric|min:0',
            'rent_unit' => 'nullable|string|max:20',
            'deposit' => 'nullable|numeric|min:0',
            'delivery_fee' => 'nullable|numeric|min:0',
            'location' => 'nullable|string|max:255',
            'stock' => 'required|integer|min:0',
            'low_stock_threshold' => 'nullable|integer|min:0',
            'images' => 'nullable|array',
        ]);

        $user = Auth::user();

        Product::create([
            'seller_id' => $user->id,
            'title' => $request->title,
            'description' => $request->description,
            'category' => $request->category,
            'type' => $request->type,
            'buy_price' => $request->buy_price,
            'rent_price' => $request->rent_price,
            'rent_unit' => $request->rent_unit ?? '/day',
            'deposit' => $request->deposit ?? 0,
            'delivery_fee' => $request->delivery_fee ?? 0,
            'location' => $request->location,
            'stock' => $request->stock,
            'low_stock_threshold' => $request->low_stock_threshold ?? 3,
            'images' => $request->images ?? [],
            'status' => 'active',
        ]);

        return back()->with('message', 'Product created successfully');
    }

    public function update(Request $request, Product $product)
    {
        // Ensure seller owns this product
        if ($product->seller_id !== Auth::id()) {
            abort(403);
        }

        $request->validate([
            'title' => 'sometimes|string|max:255',
            'description' => 'nullable|string',
            'category' => 'sometimes|string|max:50',
            'type' => 'sometimes|in:buy,rent,both',
            'buy_price' => 'nullable|numeric|min:0',
            'rent_price' => 'nullable|numeric|min:0',
            'delivery_fee' => 'nullable|numeric|min:0',
            'location' => 'nullable|string|max:255',
            'stock' => 'sometimes|integer|min:0',
            'low_stock_threshold' => 'nullable|integer|min:0',
            'status' => 'sometimes|in:active,inactive',
            'images' => 'nullable|array',
        ]);

        $product->update($request->only([
            'title', 'description', 'category', 'type',
            'buy_price', 'rent_price', 'delivery_fee', 'location', 'stock',
            'low_stock_threshold', 'status', 'images'
        ]));

        return back()->with('message', 'Product updated successfully');
    }

    public function destroy(Product $product)
    {
        if ($product->seller_id !== Auth::id()) {
            abort(403);
        }

        $product->delete();

        return back()->with('message', 'Product deleted successfully');
    }

    public function restock(Request $request, Product $product)
    {
        if ($product->seller_id !== Auth::id()) {
            abort(403);
        }

        $request->validate([
            'quantity' => 'required|integer|min:1',
            'notes' => 'nullable|string',
        ]);

        $previousStock = $product->stock;
        $newStock = $previousStock + $request->quantity;

        // Log the restock
        InventoryLog::create([
            'product_id' => $product->id,
            'previous_stock' => $previousStock,
            'new_stock' => $newStock,
            'change_type' => 'restock',
            'notes' => $request->notes ?? "Replenished {$request->quantity} units",
        ]);

        $product->update([
            'stock' => $newStock,
            'last_restock_date' => now(),
        ]);

        return back()->with('message', 'Stock updated successfully');
    }
}

