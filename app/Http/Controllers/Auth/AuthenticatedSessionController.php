<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Inertia\Response;

class AuthenticatedSessionController extends Controller
{
    /**
     * Display the login view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Login', [
            'canResetPassword' => Route::has('password.request'),
            'status' => session('status'),
        ]);
    }

    /**
     * Handle an incoming authentication request.
     */
    public function store(LoginRequest $request): RedirectResponse
    {
        $request->authenticate();

        $request->session()->regenerate();

        // Redirect based on user capabilities and current mode
        $user = Auth::user();

        // If user can do both, redirect to their current mode
        if ($user->can_buy && $user->can_sell) {
            if ($user->current_mode === 'seller') {
                return redirect()->intended(route('seller.dashboard', absolute: false));
            } else {
                return redirect()->intended(route('buyer.marketplace', absolute: false));
            }
        }

        // If user can only sell
        if ($user->can_sell && !$user->can_buy) {
            return redirect()->intended(route('seller.dashboard', absolute: false));
        }

        // If user can only buy (or neither - default to buyer)
        return redirect()->intended(route('buyer.marketplace', absolute: false));
    }

    /**
     * Destroy an authenticated session.
     */
    public function destroy(Request $request): RedirectResponse
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();

        $request->session()->regenerateToken();

        return redirect('/');
    }
}
