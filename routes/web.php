<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\BuyerController;
use App\Http\Controllers\SellerController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\MessageController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\InstallController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Installer Routes
Route::prefix('install')->name('install.')->group(function () {
    Route::get('/', [InstallController::class, 'welcome'])->name('welcome');
    Route::get('/requirements', [InstallController::class, 'requirements'])->name('requirements');
    Route::get('/permissions', [InstallController::class, 'permissions'])->name('permissions');
    Route::get('/database', [InstallController::class, 'databaseForm'])->name('database');
    Route::post('/database', [InstallController::class, 'saveDatabase'])->name('database.save');
    Route::get('/setup', [InstallController::class, 'setupForm'])->name('setup');
    Route::post('/setup', [InstallController::class, 'runSetup'])->name('setup.run');
    Route::get('/complete', [InstallController::class, 'complete'])->name('complete');
});

// Landing page - redirect based on authentication status
Route::get('/', function () {
    if (auth()->check()) {
        $user = auth()->user();

        // If user can do both, redirect based on current mode
        if ($user->can_buy && $user->can_sell) {
            if ($user->current_mode === 'seller') {
                return redirect()->route('seller.dashboard');
            } else {
                return redirect()->route('buyer.marketplace');
            }
        }

        // If user can only sell
        if ($user->can_sell && !$user->can_buy) {
            return redirect()->route('seller.dashboard');
        }

        // If user can only buy (or default)
        return redirect()->route('buyer.marketplace');
    }
    return redirect()->route('login');
});

// Buyer routes
Route::middleware(['auth', 'role:buyer'])->prefix('buyer')->name('buyer.')->group(function () {
    Route::get('/', [BuyerController::class, 'marketplace'])->name('marketplace');
    Route::get('/product/{product}', [BuyerController::class, 'showProduct'])->name('product.show');
    Route::get('/orders', [BuyerController::class, 'orders'])->name('orders');
    Route::get('/messages', [BuyerController::class, 'messages'])->name('messages');
    Route::get('/saved', [BuyerController::class, 'saved'])->name('saved');

    // Cart
    Route::get('/cart', [CartController::class, 'index'])->name('cart');
    Route::post('/cart', [CartController::class, 'store'])->name('cart.store');
    Route::patch('/cart/{cart}', [CartController::class, 'update'])->name('cart.update');
    Route::delete('/cart/{cart}', [CartController::class, 'destroy'])->name('cart.destroy');
    Route::post('/cart/checkout', [CartController::class, 'checkout'])->name('cart.checkout');

    // Saved items
    Route::post('/saved/{product}', [BuyerController::class, 'toggleSaved'])->name('saved.toggle');

    // Messages
    Route::post('/messages', [MessageController::class, 'store'])->name('messages.store');
    Route::post('/messages/{message}/read', [MessageController::class, 'markAsRead'])->name('messages.read');
});

// Seller routes
Route::middleware(['auth', 'role:seller'])->prefix('seller')->name('seller.')->group(function () {
    Route::get('/', [SellerController::class, 'dashboard'])->name('dashboard');
    Route::get('/inventory', [SellerController::class, 'inventory'])->name('inventory');
    Route::get('/orders', [SellerController::class, 'orders'])->name('orders');
    Route::get('/messages', [SellerController::class, 'messages'])->name('messages');
    Route::get('/reports', [SellerController::class, 'reports'])->name('reports');
    Route::get('/payments', [SellerController::class, 'payments'])->name('payments');

    // Products
    Route::post('/products', [ProductController::class, 'store'])->name('products.store');
    Route::patch('/products/{product}', [ProductController::class, 'update'])->name('products.update');
    Route::delete('/products/{product}', [ProductController::class, 'destroy'])->name('products.destroy');
    Route::post('/products/{product}/restock', [ProductController::class, 'restock'])->name('products.restock');

    // Orders
    Route::patch('/orders/{order}/status', [OrderController::class, 'updateStatus'])->name('orders.status');
    Route::post('/orders/{order}/return', [OrderController::class, 'processReturn'])->name('orders.return');

    // Messages
    Route::post('/messages', [MessageController::class, 'store'])->name('messages.store');
});

// Profile routes (shared)
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Role switching
    Route::post('/switch-to-seller', function () {
        $user = auth()->user();
        if ($user->can_sell) {
            $user->switchToSellerMode();
            return redirect()->route('seller.dashboard');
        }
        return back()->withErrors(['message' => 'You do not have seller privileges.']);
    })->name('switch.seller');

    Route::post('/switch-to-buyer', function () {
        $user = auth()->user();
        if ($user->can_buy) {
            $user->switchToBuyerMode();
            return redirect()->route('buyer.marketplace');
        }
        return back()->withErrors(['message' => 'You do not have buyer privileges.']);
    })->name('switch.buyer');

    // Enable seller role (for buyers who want to start selling)
    Route::post('/become-seller', function () {
        $user = auth()->user();
        $user->enableSellerRole();
        $user->switchToSellerMode();
        return redirect()->route('seller.dashboard')->with('success', 'Welcome to selling! Set up your business profile to start listing products.');
    })->name('become.seller');
});

// Admin routes
Route::middleware(['auth', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', [\App\Http\Controllers\AdminController::class, 'dashboard'])->name('dashboard');
    Route::get('/users', [\App\Http\Controllers\AdminController::class, 'users'])->name('users');
    Route::patch('/users/{user}', [\App\Http\Controllers\AdminController::class, 'updateUser'])->name('users.update');
    Route::get('/hubs', [\App\Http\Controllers\AdminController::class, 'hubs'])->name('hubs');
    Route::patch('/users/{user}/toggle-partner', [\App\Http\Controllers\AdminController::class, 'togglePartner'])->name('users.toggle-partner');
});

// Hub Partner routes
Route::middleware(['auth', 'hub'])->prefix('hub')->name('hub.')->group(function () {
    Route::get('/', [\App\Http\Controllers\HubController::class, 'dashboard'])->name('dashboard');
    Route::get('/scan', [\App\Http\Controllers\HubController::class, 'scan'])->name('scan');
    Route::get('/inbound', [\App\Http\Controllers\HubController::class, 'inbound'])->name('inbound');
    Route::get('/outbound', [\App\Http\Controllers\HubController::class, 'outbound'])->name('outbound');
    Route::get('/earnings', [\App\Http\Controllers\HubController::class, 'earnings'])->name('earnings');
    
    // QR API endpoints
    Route::post('/verify-seller-dropoff', [\App\Http\Controllers\HubController::class, 'verifySellerDropoff'])->name('verify.seller');
    Route::post('/verify-buyer-pickup', [\App\Http\Controllers\HubController::class, 'verifyBuyerPickup'])->name('verify.buyer');
});

require __DIR__.'/auth.php';
