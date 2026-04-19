<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\ExchangeHub;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AdminController extends Controller
{
    public function dashboard(): Response
    {
        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'total_users' => User::count(),
                'total_products' => Product::count(),
                'total_orders' => Order::count(),
                'total_hubs' => ExchangeHub::count(),
                'total_sales' => Order::where('status', 'completed')->sum('amount'),
            ],
            'recent_users' => User::latest()->take(5)->get(),
        ]);
    }

    public function users(): Response
    {
        return Inertia::render('Admin/Users', [
            'users' => User::latest()->get(),
        ]);
    }

    public function hubs(): Response
    {
        return Inertia::render('Admin/Hubs', [
            'hubs' => ExchangeHub::with('manager')->get(),
            'managers' => User::where('is_hub_partner', true)->get(),
        ]);
    }

    public function togglePartner(User $user)
    {
        $user->is_hub_partner = !$user->is_hub_partner;
        $user->save();

        return back()->with('success', 'User partner status updated.');
    }

    public function updateUser(Request $request, User $user)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'nullable|email|max:255|unique:users,email,'.$user->id,
            'role' => 'required|in:buyer,seller,admin',
            'verified' => 'required|boolean',
        ]);

        $user->update($request->only('name', 'email', 'verified'));
        
        // Handle role specific flags if needed, though they aren't strictly 'role' field anymore
        if ($request->role === 'admin') {
            $user->is_admin = true;
        } else {
            $user->is_admin = false;
        }
        
        $user->save();

        return back()->with('success', 'User updated successfully.');
    }
}
