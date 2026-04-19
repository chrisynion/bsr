<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Cart extends Model
{
    use HasFactory;

    protected $table = 'cart';

    protected $fillable = [
        'user_id',
        'product_id',
        'type',
        'quantity',
        'start_date',
        'end_date',
    ];

    protected function casts(): array
    {
        return [
            'start_date' => 'date',
            'end_date' => 'date',
        ];
    }

    // Relationships
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    // Helpers
    public function getTotalAttribute(): float
    {
        if ($this->type === 'buy') {
            return $this->product->buy_price * $this->quantity;
        }

        // For rent, calculate based on days
        $days = $this->start_date && $this->end_date 
            ? $this->start_date->diffInDays($this->end_date) + 1 
            : 1;
        
        return $this->product->rent_price * $days * $this->quantity;
    }

    public function getFormattedTotalAttribute(): string
    {
        return '₱' . number_format($this->total, 2);
    }
}

