<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RoleMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next, string $role): Response
    {
        $user = $request->user();

        if (!$user) {
            return redirect()->route('login');
        }

        // Check if user has the required role capability
        if ($role === 'seller' && !$user->can_sell) {
            // If user can only buy, redirect to buyer marketplace
            if ($user->can_buy) {
                return redirect()->route('buyer.marketplace');
            }
            return redirect()->route('login');
        }

        if ($role === 'buyer' && !$user->can_buy) {
            // If user can only sell, redirect to seller dashboard
            if ($user->can_sell) {
                return redirect()->route('seller.dashboard');
            }
            return redirect()->route('login');
        }

        // Update user's current mode if they're accessing a different role
        if ($role === 'seller' && $user->current_mode !== 'seller' && $user->can_sell) {
            $user->switchToSellerMode();
        } elseif ($role === 'buyer' && $user->current_mode !== 'buyer' && $user->can_buy) {
            $user->switchToBuyerMode();
        }

        return $next($request);
    }
}

