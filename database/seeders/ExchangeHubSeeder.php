<?php

namespace Database\Seeders;

use App\Models\ExchangeHub;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class ExchangeHubSeeder extends Seeder
{
    public function run(): void
    {
        // Ensure we have some hub managers
        $admin = User::find(3) ?? User::first();
        
        $partnerUser = User::where('username', 'partner_hub')->first();
        if (!$partnerUser) {
            $partnerUser = User::create([
                'username' => 'partner_hub',
                'name' => 'Cafe Manila Partner',
                'password' => Hash::make('password123'),
                'role' => 'seller',
                'can_buy' => true,
                'can_sell' => true,
                'current_mode' => 'seller',
                'is_hub_partner' => true,
                'verified' => true,
            ]);
        }

        // 1. Create Main Shop (Your business)
        ExchangeHub::updateOrCreate(
            ['name' => 'PropMart Main HQ - Makati'],
            [
                'address' => 'Unit 402, 123 Ayala Avenue, Makati City',
                'manager_id' => $admin->id,
                'hub_fee' => 50.00,
                'is_main_shop' => true,
                'active' => true,
            ]
        );

        // 2. Create Partner Hubs
        ExchangeHub::updateOrCreate(
            ['name' => 'Metro Coffee - Quezon City'],
            [
                'address' => '789 Katipunan Ave, Quezon City (Beside Ateneo)',
                'manager_id' => $partnerUser->id,
                'hub_fee' => 75.00,
                'is_main_shop' => false,
                'active' => true,
            ]
        );

        ExchangeHub::updateOrCreate(
            ['name' => 'The Study Pod - Alabang'],
            [
                'address' => 'Filinvest City, Alabang, Muntinlupa',
                'manager_id' => $partnerUser->id,
                'hub_fee' => 100.00,
                'is_main_shop' => false,
                'active' => true,
            ]
        );
    }
}
