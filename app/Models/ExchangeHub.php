<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ExchangeHub extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'address',
        'manager_id',
        'hub_fee',
        'is_main_shop',
        'active',
    ];

    protected $casts = [
        'hub_fee' => 'decimal:2',
        'is_main_shop' => 'boolean',
        'active' => 'boolean',
    ];

    public function manager(): BelongsTo
    {
        return $this->belongsTo(User::class, 'manager_id');
    }

    public function orders(): HasMany
    {
        return $this->hasMany(Order::class, 'hub_id');
    }

    public function scopeActive($query)
    {
        return $query->where('active', true);
    }

    public function scopeMainShop($query)
    {
        return $query->where('is_main_shop', true);
    }
}
