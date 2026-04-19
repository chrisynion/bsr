<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Product extends Model
{
    use HasFactory;

    protected $fillable = [
        'seller_id',
        'title',
        'description',
        'available',
        'category',
        'type',
        'buy_price',
        'rent_price',
        'rent_unit',
        'deposit',
        'delivery_fee',
        'location',
        'stock',
        'low_stock_threshold',
        'images',
        'status',
        'views',
        'inquiries',
        'rating',
        'last_restock_date',
    ];

    protected function casts(): array
    {
        return [
            'available' => 'boolean',
            'buy_price' => 'decimal:2',
            'rent_price' => 'decimal:2',
            'delivery_fee' => 'decimal:2',
            'deposit' => 'decimal:2',
            'rating' => 'decimal:2',
            'images' => 'array',
            'last_restock_date' => 'date',
        ];
    }

    // Relationships
    public function seller(): BelongsTo
    {
        return $this->belongsTo(User::class, 'seller_id');
    }

    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }

    public function cartItems(): HasMany
    {
        return $this->hasMany(Cart::class);
    }

    public function messages(): HasMany
    {
        return $this->hasMany(Message::class);
    }

    public function reviews(): HasMany
    {
        return $this->hasMany(Review::class);
    }

    public function savedBy(): HasMany
    {
        return $this->hasMany(SavedItem::class);
    }

    public function inventoryLogs(): HasMany
    {
        return $this->hasMany(InventoryLog::class);
    }

    public function promotions(): HasMany
    {
        return $this->hasMany(Promotion::class);
    }

    // Scopes
    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }

    public function scopeLowStock($query)
    {
        return $query->whereColumn('stock', '<=', 'low_stock_threshold');
    }

    public function scopeByCategory($query, $category)
    {
        return $query->where('category', $category);
    }

    // Helpers
    public function isLowStock(): bool
    {
        return $this->stock <= $this->low_stock_threshold;
    }

    public function getPrimaryImageAttribute(): ?string
    {
        return $this->images[0] ?? null;
    }

    public function getFormattedBuyPriceAttribute(): string
    {
        return '₱' . number_format($this->buy_price, 2);
    }

    public function getFormattedRentPriceAttribute(): string
    {
        return '₱' . number_format($this->rent_price, 2) . $this->rent_unit;
    }
}

