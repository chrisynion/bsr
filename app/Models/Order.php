<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Order extends Model
{
    use HasFactory;

    protected $fillable = [
        'order_number',
        'buyer_id',
        'seller_id',
        'product_id',
        'type',
        'returned_at',
        'quantity',
        'amount',
        'deposit',
        'start_date',
        'end_date',
        'return_date',
        'returned',
        'status',
        'payment_method',
        'payment_status',
        'fulfillment_type',
        'hub_id',
        'delivery_fee',
        'seller_qr_hash',
        'buyer_qr_hash',
    ];

    protected function casts(): array
    {
        return [
            'amount' => 'decimal:2',
            'deposit' => 'decimal:2',
            'delivery_fee' => 'decimal:2',
            'start_date' => 'date',
            'end_date' => 'date',
            'return_date' => 'date',
            'returned_at' => 'datetime',
            'returned' => 'boolean',
        ];
    }

    // Relationships
    public function buyer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'buyer_id');
    }

    public function seller(): BelongsTo
    {
        return $this->belongsTo(User::class, 'seller_id');
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    public function exchangeHub(): BelongsTo
    {
        return $this->belongsTo(ExchangeHub::class, 'hub_id');
    }

    public function review(): HasOne
    {
        return $this->hasOne(Review::class);
    }

    public function transaction(): HasOne
    {
        return $this->hasOne(Transaction::class);
    }

    // Scopes
    public function scopePending($query)
    {
        return $query->where('status', 'pending');
    }

    public function scopeCompleted($query)
    {
        return $query->where('status', 'completed');
    }

    // Helpers
    public static function generateOrderNumber(): string
    {
        return 'ORD-' . date('Ymd') . '-' . str_pad(random_int(0, 9999), 4, '0', STR_PAD_LEFT);
    }

    public function getFormattedAmountAttribute(): string
    {
        return '₱' . number_format($this->amount, 2);
    }

    public function isRental(): bool
    {
        return $this->type === 'rent';
    }

    public function canBeReturned(): bool
    {
        return $this->isRental() && !$this->returned && $this->status === 'completed';
    }
}

