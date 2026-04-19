<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

    protected $fillable = [
        'username',
        'password',
        'role',
        'can_buy',
        'can_sell',
        'current_mode',
        'name',
        'email',
        'phone',
        'avatar',
        'verified',
        'business_name',
        'business_type',
        'business_address',
        'bank_name',
        'bank_account_name',
        'bank_account_number',
        'preferences',
        'is_hub_partner',
        'is_admin',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'password' => 'hashed',
            'verified' => 'boolean',
            'can_buy' => 'boolean',
            'can_sell' => 'boolean',
            'preferences' => 'array',
            'is_hub_partner' => 'boolean',
            'is_admin' => 'boolean',
        ];
    }

    // Helpers
    public function isAdmin(): bool
    {
        return $this->is_admin;
    }

    // Relationships
    public function hubs(): HasMany
    {
        return $this->hasMany(ExchangeHub::class, 'manager_id');
    }

    public function products(): HasMany
    {
        return $this->hasMany(Product::class, 'seller_id');
    }

    public function orders(): HasMany
    {
        return $this->hasMany(Order::class, 'buyer_id');
    }

    public function sales(): HasMany
    {
        return $this->hasMany(Order::class, 'seller_id');
    }

    public function cartItems(): HasMany
    {
        return $this->hasMany(Cart::class);
    }

    public function sentMessages(): HasMany
    {
        return $this->hasMany(Message::class, 'sender_id');
    }

    public function receivedMessages(): HasMany
    {
        return $this->hasMany(Message::class, 'receiver_id');
    }

    public function notifications(): HasMany
    {
        return $this->hasMany(Notification::class);
    }

    public function savedItems(): HasMany
    {
        return $this->hasMany(SavedItem::class);
    }

    public function reviews(): HasMany
    {
        return $this->hasMany(Review::class, 'reviewer_id');
    }

    public function receivedReviews(): HasMany
    {
        return $this->hasMany(Review::class, 'seller_id');
    }

    public function transactions(): HasMany
    {
        return $this->hasMany(Transaction::class, 'seller_id');
    }

    // Helpers
    public function isSeller(): bool
    {
        return $this->can_sell;
    }

    public function isBuyer(): bool
    {
        return $this->can_buy;
    }

    public function canAccessSellerFeatures(): bool
    {
        return $this->can_sell;
    }

    public function canAccessBuyerFeatures(): bool
    {
        return $this->can_buy;
    }

    public function isCurrentlySeller(): bool
    {
        return $this->current_mode === 'seller';
    }

    public function isCurrentlyBuyer(): bool
    {
        return $this->current_mode === 'buyer';
    }

    public function switchToSellerMode(): void
    {
        if ($this->can_sell) {
            $this->current_mode = 'seller';
            $this->save();
        }
    }

    public function switchToBuyerMode(): void
    {
        if ($this->can_buy) {
            $this->current_mode = 'buyer';
            $this->save();
        }
    }

    public function enableBuyerRole(): void
    {
        $this->can_buy = true;
        $this->save();
    }

    public function enableSellerRole(): void
    {
        $this->can_sell = true;
        $this->save();
    }

    public function getUnreadMessagesCountAttribute(): int
    {
        return $this->receivedMessages()->where('is_read', false)->count();
    }
}
