export interface User {
    id: number;
    username: string;
    name: string;
    email?: string;
    email_verified_at?: string;
    phone?: string;
    avatar?: string;
    role: 'buyer' | 'seller' | 'admin';
    can_buy: boolean;
    can_sell: boolean;
    current_mode: 'buyer' | 'seller';
    verified: boolean;
    business_name?: string;
    business_type?: string;
    business_address?: string;
    is_hub_partner: boolean;
    is_admin: boolean;
}

export interface Product {
    id: number;
    seller_id: number;
    seller?: User;
    title: string;
    description?: string;
    category: string;
    type: 'buy' | 'rent' | 'both';
    buy_price?: number;
    rent_price?: number;
    rent_unit: string;
    deposit: number;
    delivery_fee: number;
    location?: string;
    images: string[];
    stock: number;
    low_stock_threshold: number;
    status: 'active' | 'inactive';
    views: number;
    created_at: string;
    updated_at: string;
}

export interface CartItem {
    id: number;
    user_id: number;
    product_id: number;
    product?: Product;
    type: 'buy' | 'rent';
    quantity: number;
    start_date?: string;
    end_date?: string;
    total: number;
}

export interface Order {
    id: number;
    order_number: string;
    buyer_id: number;
    seller_id: number;
    product_id: number;
    buyer?: User;
    seller?: User;
    product?: Product;
    type: 'buy' | 'rent';
    quantity: number;
    amount: number;
    deposit: number;
    start_date?: string;
    end_date?: string;
    return_date?: string;
    status: 'pending' | 'confirmed' | 'at_hub' | 'completed' | 'cancelled';
    payment_status: 'pending' | 'paid' | 'refunded';
    returned: boolean;
    fulfillment_type: 'seller_delivery' | 'hub_exchange' | 'main_shop_exchange';
    hub_id?: number;
    exchange_hub?: ExchangeHub;
    delivery_fee: number;
    seller_qr_hash?: string;
    buyer_qr_hash?: string;
    created_at: string;
}

export interface Message {
    id: number;
    sender_id: number;
    receiver_id: number;
    product_id: number;
    sender?: User;
    receiver?: User;
    product?: Product;
    message: string;
    is_read: boolean;
    created_at: string;
}

export interface Notification {
    id: number;
    user_id: number;
    type: string;
    title: string;
    message: string;
    is_read: boolean;
    created_at: string;
}

export interface Review {
    id: number;
    reviewer_id: number;
    seller_id: number;
    product_id: number;
    order_id: number;
    reviewer?: User;
    product?: Product;
    rating: number;
    review?: string;
    reply?: string;
    created_at: string;
}

export interface ExchangeHub {
    id: number;
    name: string;
    address: string;
    manager_id: number;
    manager?: User;
    hub_fee: number;
    is_main_shop: boolean;
    active: boolean;
}

export interface PaginatedData<T> {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    links: {
        url: string | null;
        label: string;
        active: boolean;
    }[];
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User;
    };
    flash?: {
        message?: string;
        error?: string;
    };
};
