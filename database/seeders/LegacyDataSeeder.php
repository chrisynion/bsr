<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;

class LegacyDataSeeder extends Seeder
{
    /**
     * This seeder imports data from the legacy 'market' database into the new Laravel schema.
     * 
     * Prerequisites:
     * 1. Both databases must be accessible (configure in .env)
     * 2. Run migrations first: php artisan migrate:fresh
     * 3. Then run: php artisan db:seed --class=LegacyDataSeeder
     * 
     * Default test passwords will be set to: 'password123'
     */
    public function run(): void
    {
        $this->command->info('Starting legacy data migration...');

        // Connect to legacy database
        $legacyConnection = 'legacy';
        
        // Check if legacy connection exists, otherwise use manual SQL import
        if (!$this->hasLegacyConnection()) {
            $this->command->warn('Legacy database connection not configured. Using embedded data...');
            $this->seedFromEmbeddedData();
            return;
        }

        $this->migrateUsers($legacyConnection);
        $this->migrateProducts($legacyConnection);
        $this->migrateOrders($legacyConnection);
        $this->migrateMessages($legacyConnection);
        $this->migrateReviews($legacyConnection);
        $this->migrateNotifications($legacyConnection);
        $this->migrateTransactions($legacyConnection);
        $this->migrateSavedItems($legacyConnection);
        $this->migrateInventoryLogs($legacyConnection);
        $this->migratePromotions($legacyConnection);

        $this->command->info('Legacy data migration completed successfully!');
    }

    private function hasLegacyConnection(): bool
    {
        try {
            DB::connection('legacy')->getPdo();
            return true;
        } catch (\Exception $e) {
            return false;
        }
    }

    /**
     * Seeds data from embedded SQL (from market.sql dump)
     * This is the fallback when legacy DB connection is not available
     */
    private function seedFromEmbeddedData(): void
    {
        $this->command->info('Seeding users...');
        $this->seedUsers();
        
        $this->command->info('Seeding products...');
        $this->seedProducts();
        
        $this->command->info('Seeding orders...');
        $this->seedOrders();
        
        $this->command->info('Seeding messages...');
        $this->seedMessages();
        
        $this->command->info('Seeding reviews...');
        $this->seedReviews();
        
        $this->command->info('Seeding notifications...');
        $this->seedNotifications();
        
        $this->command->info('Seeding transactions...');
        $this->seedTransactions();
        
        $this->command->info('Seeding saved items...');
        $this->seedSavedItems();
        
        $this->command->info('Seeding inventory logs...');
        $this->seedInventoryLogs();
        
        $this->command->info('Seeding promotions...');
        $this->seedPromotions();
        
        $this->command->info('Data seeding completed!');
    }

    private function seedUsers(): void
    {
        DB::table('users')->insert([
            [
                'id' => 1,
                'username' => 'buyer',
                'password' => Hash::make('password123'), // New bcrypt password
                'role' => 'buyer',
                'can_buy' => true,
                'can_sell' => false,
                'current_mode' => 'buyer',
                'name' => 'Alex Rivera',
                'email' => 'alex@email.com',
                'phone' => '+63 912 345 6789',
                'avatar' => 'https://i.pravatar.cc/150?img=1',
                'verified' => false,
                'business_name' => null,
                'business_type' => null,
                'business_address' => null,
                'bank_name' => null,
                'bank_account_name' => null,
                'bank_account_number' => null,
                'preferences' => null,
                'created_at' => '2026-03-18 07:33:45',
                'updated_at' => now(),
            ],
            [
                'id' => 2,
                'username' => 'seller',
                'password' => Hash::make('password123'), // New bcrypt password
                'role' => 'seller',
                'can_buy' => false,
                'can_sell' => true,
                'current_mode' => 'seller',
                'name' => 'Maria Santos',
                'email' => 'maria@email.com',
                'phone' => '+63 923 456 7890',
                'avatar' => 'https://i.pravatar.cc/150?img=2',
                'verified' => true,
                'business_name' => "Maria's Gadgets & Gear",
                'business_type' => null,
                'business_address' => null,
                'bank_name' => null,
                'bank_account_name' => null,
                'bank_account_number' => null,
                'preferences' => null,
                'created_at' => '2026-03-18 07:33:45',
                'updated_at' => now(),
            ],
        ]);

        // Add a dual-role user for testing
        DB::table('users')->insert([
            'id' => 3,
            'username' => 'admin',
            'password' => Hash::make('password123'),
            'role' => 'buyer', // Legacy field
            'can_buy' => true,
            'can_sell' => true,
            'current_mode' => 'buyer',
            'name' => 'John Admin',
            'email' => 'admin@propmart.com',
            'phone' => '+63 999 123 4567',
            'avatar' => 'https://i.pravatar.cc/150?img=3',
            'verified' => true,
            'business_name' => 'PropMart Admin',
            'business_type' => 'Platform Management',
            'business_address' => '123 Main St, Manila',
            'bank_name' => 'BDO',
            'bank_account_name' => 'John Admin',
            'bank_account_number' => '9876543210',
            'preferences' => json_encode(['notifications' => true, 'marketing' => true]),
            'is_admin' => true,
            'created_at' => '2026-03-16 09:00:00',
            'updated_at' => now(),
        ]);
    }

    private function seedProducts(): void
    {
        DB::table('products')->insert([
            [
                'id' => 1,
                'seller_id' => 2,
                'title' => 'Sony A7III Mirrorless Camera',
                'description' => 'Professional mirrorless camera, perfect for photography and video. Includes 28-70mm lens, battery, charger, and carrying case.',
                'available' => true,
                'category' => 'electronics',
                'type' => 'both',
                'buy_price' => 85000.00,
                'rent_price' => 1200.00,
                'rent_unit' => '/day',
                'deposit' => 1200.00,
                'location' => 'Makati City',
                'stock' => 11,
                'low_stock_threshold' => 3,
                'images' => json_encode(['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600', 'https://images.unsplash.com/photo-1502920917128-1aa5007645bd?w=600']),
                'status' => 'active',
                'views' => 0,
                'inquiries' => 0,
                'rating' => 4.80,
                'last_restock_date' => null,
                'created_at' => '2026-03-18 07:08:35',
                'updated_at' => now(),
            ],
            [
                'id' => 2,
                'seller_id' => 2,
                'title' => 'Canon 90D DSLR with 18-135mm Lens',
                'description' => 'Great for beginners and enthusiasts, includes zoom lens, battery grip, and extra battery.',
                'available' => true,
                'category' => 'electronics',
                'type' => 'both',
                'buy_price' => 65000.00,
                'rent_price' => 900.00,
                'rent_unit' => '/day',
                'deposit' => 900.00,
                'location' => 'Quezon City',
                'stock' => 11,
                'low_stock_threshold' => 3,
                'images' => json_encode(['https://images.unsplash.com/photo-1502920917128-1aa5007645bd?w=600', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600']),
                'status' => 'active',
                'views' => 0,
                'inquiries' => 0,
                'rating' => 4.70,
                'last_restock_date' => null,
                'created_at' => '2026-03-18 07:08:35',
                'updated_at' => now(),
            ],
            [
                'id' => 3,
                'seller_id' => 2,
                'title' => 'Rocking Chair',
                'description' => 'Still good as new',
                'available' => true,
                'category' => 'furniture',
                'type' => 'buy',
                'buy_price' => 1890.00,
                'rent_price' => null,
                'rent_unit' => '/day',
                'deposit' => 0.00,
                'location' => 'Makati',
                'stock' => 30,
                'low_stock_threshold' => 3,
                'images' => json_encode(['https://cdn20.pamono.com/p/g/1/7/1747933_ks8y6u43he/curved-wooden-rocking-chair-13.jpg']),
                'status' => 'active',
                'views' => 0,
                'inquiries' => 0,
                'rating' => 0.00,
                'last_restock_date' => null,
                'created_at' => '2026-03-18 07:54:04',
                'updated_at' => now(),
            ],
        ]);
    }

    private function seedOrders(): void
    {
        DB::table('orders')->insert([
            [
                'id' => 1,
                'order_number' => 'ORD-20260318-3559',
                'buyer_id' => 1,
                'seller_id' => 2,
                'product_id' => 1,
                'type' => 'rent',
                'quantity' => 1,
                'amount' => 8400.00,
                'deposit' => 0.00,
                'start_date' => '2026-03-18',
                'end_date' => '2026-03-25',
                'return_date' => '2026-03-19',
                'returned' => true,
                'returned_at' => null,
                'status' => 'completed',
                'payment_method' => null,
                'payment_status' => 'pending',
                'created_at' => '2026-03-18 07:39:27',
                'updated_at' => now(),
            ],
        ]);
    }

    private function seedMessages(): void
    {
        DB::table('messages')->insert([
            ['id' => 1, 'sender_id' => 1, 'receiver_id' => 2, 'product_id' => 1, 'message' => 'Hi, is the Sony camera available this weekend?', 'is_read' => true, 'created_at' => '2026-03-18 07:08:36', 'updated_at' => now()],
            ['id' => 2, 'sender_id' => 2, 'receiver_id' => 1, 'product_id' => 1, 'message' => "Yes, it's available. What time would you like to pick it up?", 'is_read' => true, 'created_at' => '2026-03-18 07:08:36', 'updated_at' => now()],
            ['id' => 3, 'sender_id' => 1, 'receiver_id' => 2, 'product_id' => 1, 'message' => 'Can I rent this?', 'is_read' => true, 'created_at' => '2026-03-18 07:36:49', 'updated_at' => now()],
            ['id' => 4, 'sender_id' => 1, 'receiver_id' => 2, 'product_id' => 3, 'message' => 'Still available?', 'is_read' => true, 'created_at' => '2026-03-18 07:55:40', 'updated_at' => now()],
            ['id' => 5, 'sender_id' => 2, 'receiver_id' => 1, 'product_id' => 3, 'message' => "yes ma'am", 'is_read' => true, 'created_at' => '2026-03-18 08:03:13', 'updated_at' => now()],
            ['id' => 6, 'sender_id' => 2, 'receiver_id' => 1, 'product_id' => 1, 'message' => "right now, its not available", 'is_read' => true, 'created_at' => '2026-03-18 08:03:32', 'updated_at' => now()],
            ['id' => 7, 'sender_id' => 2, 'receiver_id' => 1, 'product_id' => 1, 'message' => "no ma'am", 'is_read' => true, 'created_at' => '2026-03-18 08:04:15', 'updated_at' => now()],
        ]);
    }

    private function seedReviews(): void
    {
        DB::table('reviews')->insert([
            ['id' => 1, 'reviewer_id' => 1, 'seller_id' => 2, 'product_id' => 1, 'order_id' => null, 'rating' => 5, 'review' => 'Amazing camera! Works perfectly.', 'reply' => null, 'created_at' => '2026-03-18 07:08:36', 'updated_at' => now()],
            ['id' => 2, 'reviewer_id' => 1, 'seller_id' => 2, 'product_id' => 2, 'order_id' => null, 'rating' => 4, 'review' => 'Great condition, seller was very helpful.', 'reply' => null, 'created_at' => '2026-03-18 07:08:36', 'updated_at' => now()],
        ]);
    }

    private function seedNotifications(): void
    {
        DB::table('notifications')->insert([
            ['id' => 1, 'user_id' => 1, 'type' => 'welcome', 'title' => 'Welcome to PropMart!', 'message' => 'Start exploring products and find great deals.', 'is_read' => false, 'created_at' => '2026-03-18 07:08:36', 'updated_at' => now()],
            ['id' => 2, 'user_id' => 2, 'type' => 'welcome', 'title' => 'Welcome to PropMart!', 'message' => 'Start listing your products and reach more customers.', 'is_read' => false, 'created_at' => '2026-03-18 07:08:36', 'updated_at' => now()],
            ['id' => 3, 'user_id' => 2, 'type' => 'message', 'title' => 'New Message', 'message' => 'You have a new message about your product', 'is_read' => false, 'created_at' => '2026-03-18 07:36:49', 'updated_at' => now()],
            ['id' => 4, 'user_id' => 2, 'type' => 'order', 'title' => 'New Order', 'message' => 'You have received a new order #ORD-20260318-3559', 'is_read' => false, 'created_at' => '2026-03-18 07:39:27', 'updated_at' => now()],
            ['id' => 5, 'user_id' => 2, 'type' => 'message', 'title' => 'New Message', 'message' => 'You have a new message about your product', 'is_read' => false, 'created_at' => '2026-03-18 07:55:40', 'updated_at' => now()],
        ]);
    }

    private function seedTransactions(): void
    {
        DB::table('transactions')->insert([
            ['id' => 1, 'seller_id' => 2, 'order_id' => null, 'type' => 'in', 'amount' => 85000.00, 'description' => 'Payment for Order #1', 'status' => 'completed', 'created_at' => '2026-03-18 07:08:36', 'updated_at' => now()],
        ]);
    }

    private function seedSavedItems(): void
    {
        DB::table('saved_items')->insert([
            ['id' => 1, 'user_id' => 1, 'product_id' => 1, 'created_at' => '2026-03-18 07:39:04', 'updated_at' => now()],
            ['id' => 2, 'user_id' => 1, 'product_id' => 2, 'created_at' => '2026-03-18 07:39:06', 'updated_at' => now()],
        ]);
    }

    private function seedInventoryLogs(): void
    {
        DB::table('inventory_log')->insert([
            ['id' => 1, 'product_id' => 3, 'previous_stock' => 26, 'new_stock' => 30, 'change_type' => 'restock', 'notes' => 'Replenished 4 units', 'created_at' => '2026-03-19 02:44:10', 'updated_at' => now()],
            ['id' => 2, 'product_id' => 2, 'previous_stock' => 1, 'new_stock' => 11, 'change_type' => 'restock', 'notes' => 'Replenished 10 units', 'created_at' => '2026-03-19 02:44:29', 'updated_at' => now()],
        ]);
    }

    private function seedPromotions(): void
    {
        DB::table('promotions')->insert([
            ['id' => 1, 'seller_id' => 2, 'product_id' => 1, 'type' => 'featured', 'title' => 'Featured Listing', 'discount_percent' => null, 'coupon_code' => null, 'start_date' => '2026-03-18', 'end_date' => '2026-04-17', 'active' => true, 'views' => 0, 'clicks' => 0, 'created_at' => '2026-03-18 07:08:36', 'updated_at' => now()],
        ]);
    }

    // Legacy connection methods (for live migration from existing database)
    private function migrateUsers(string $conn): void
    {
        $users = DB::connection($conn)->table('users')->get();
        foreach ($users as $user) {
            DB::table('users')->insert([
                'id' => $user->id,
                'username' => $user->username,
                'password' => Hash::make('password123'), // Reset with bcrypt
                'role' => $user->role,
                'name' => $user->name,
                'email' => $user->email,
                'phone' => $user->phone,
                'avatar' => $user->avatar,
                'verified' => $user->verified,
                'business_name' => $user->business_name,
                'business_type' => $user->business_type,
                'business_address' => $user->business_address,
                'bank_name' => $user->bank_name,
                'bank_account_name' => $user->bank_account_name,
                'bank_account_number' => $user->bank_account_number,
                'preferences' => $user->preferences,
                'created_at' => $user->created_at,
                'updated_at' => now(),
            ]);
        }
        $this->command->info("Migrated {$users->count()} users");
    }

    private function migrateProducts(string $conn): void
    {
        $products = DB::connection($conn)->table('products')->get();
        foreach ($products as $product) {
            DB::table('products')->insert([
                'id' => $product->id,
                'seller_id' => $product->seller_id,
                'title' => $product->title,
                'description' => $product->description,
                'available' => $product->available,
                'category' => $product->category,
                'type' => $product->type,
                'buy_price' => $product->buy_price,
                'rent_price' => $product->rent_price,
                'rent_unit' => $product->rent_unit,
                'deposit' => $product->deposit,
                'location' => $product->location,
                'stock' => $product->stock,
                'low_stock_threshold' => $product->low_stock_threshold,
                'images' => $product->images,
                'status' => $product->status,
                'views' => $product->views,
                'inquiries' => $product->inquiries,
                'rating' => $product->rating,
                'last_restock_date' => $product->last_restock_date,
                'created_at' => $product->created_at,
                'updated_at' => now(),
            ]);
        }
        $this->command->info("Migrated {$products->count()} products");
    }

    private function migrateOrders(string $conn): void
    {
        $orders = DB::connection($conn)->table('orders')->get();
        foreach ($orders as $order) {
            DB::table('orders')->insert((array) $order + ['updated_at' => now()]);
        }
        $this->command->info("Migrated {$orders->count()} orders");
    }

    private function migrateMessages(string $conn): void
    {
        $messages = DB::connection($conn)->table('messages')->get();
        foreach ($messages as $msg) {
            DB::table('messages')->insert((array) $msg + ['updated_at' => now()]);
        }
        $this->command->info("Migrated {$messages->count()} messages");
    }

    private function migrateReviews(string $conn): void
    {
        $reviews = DB::connection($conn)->table('reviews')->get();
        foreach ($reviews as $review) {
            DB::table('reviews')->insert((array) $review + ['updated_at' => now()]);
        }
        $this->command->info("Migrated {$reviews->count()} reviews");
    }

    private function migrateNotifications(string $conn): void
    {
        $notifications = DB::connection($conn)->table('notifications')->get();
        foreach ($notifications as $notif) {
            DB::table('notifications')->insert((array) $notif + ['updated_at' => now()]);
        }
        $this->command->info("Migrated {$notifications->count()} notifications");
    }

    private function migrateTransactions(string $conn): void
    {
        $transactions = DB::connection($conn)->table('transactions')->get();
        foreach ($transactions as $trans) {
            DB::table('transactions')->insert((array) $trans + ['updated_at' => now()]);
        }
        $this->command->info("Migrated {$transactions->count()} transactions");
    }

    private function migrateSavedItems(string $conn): void
    {
        $items = DB::connection($conn)->table('saved_items')->get();
        foreach ($items as $item) {
            DB::table('saved_items')->insert((array) $item + ['updated_at' => now()]);
        }
        $this->command->info("Migrated {$items->count()} saved items");
    }

    private function migrateInventoryLogs(string $conn): void
    {
        $logs = DB::connection($conn)->table('inventory_log')->get();
        foreach ($logs as $log) {
            DB::table('inventory_log')->insert([
                'id' => $log->id,
                'product_id' => $log->product_id,
                'previous_stock' => $log->previous_stock,
                'new_stock' => $log->new_stock,
                'change_type' => $log->change_type,
                'notes' => $log->notes,
                'created_at' => $log->created_at,
                'updated_at' => now(),
            ]);
        }
        $this->command->info("Migrated {$logs->count()} inventory logs");
    }

    private function migratePromotions(string $conn): void
    {
        $promotions = DB::connection($conn)->table('promotions')->get();
        foreach ($promotions as $promo) {
            DB::table('promotions')->insert((array) $promo + ['updated_at' => now()]);
        }
        $this->command->info("Migrated {$promotions->count()} promotions");
    }
}

