import { Head, Link, router, useForm } from '@inertiajs/react';
import BuyerLayout from '@/Layouts/BuyerLayout';
import { CartItem, ExchangeHub } from '@/types';
import { useState } from 'react';

interface Props {
    cartItems: CartItem[];
    total: number;
    hubs: ExchangeHub[];
}

export default function Cart({ cartItems, total, hubs }: Props) {
    const { data, setData, post, processing } = useForm({
        fulfillment_type: 'seller_delivery',
        hub_id: '',
        payment_method: 'GCash',
    });

    const updateQuantity = (cartId: number, quantity: number) => {
        router.patch(route('buyer.cart.update', cartId), { quantity });
    };

    const removeItem = (cartId: number) => {
        router.delete(route('buyer.cart.destroy', cartId));
    };

    const checkout = () => {
        post(route('buyer.cart.checkout'));
    };

    const selectedHub = hubs.find(h => h.id.toString() === data.hub_id);
    const mainShop = hubs.find(h => h.is_main_shop);
    
    const deliveryFee = data.fulfillment_type === 'seller_delivery' 
        ? (cartItems[0]?.product?.delivery_fee || 0) 
        : (data.fulfillment_type === 'main_shop_exchange' 
            ? (mainShop?.hub_fee || 50) 
            : (selectedHub?.hub_fee || 0));

    return (
        <BuyerLayout cartCount={cartItems.length}>
            <Head title="Cart - PropMart" />

            <div className="max-w-4xl mx-auto">
                <h1 className="text-2xl font-bold text-gray-900 mb-6">Shopping Cart</h1>

                {cartItems.length === 0 ? (
                    <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                        <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <p className="text-gray-500 mb-4">Your cart is empty</p>
                        <Link href={route('buyer.marketplace')} className="text-indigo-600 hover:text-indigo-800">
                            Continue Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {cartItems.map((item) => (
                            <div key={item.id} className="bg-white rounded-lg shadow-sm p-4 flex gap-4">
                                <div className="w-24 h-24 bg-gray-200 rounded flex-shrink-0 flex items-center justify-center">
                                    {item.product?.images && item.product.images[0] ? (
                                        <img src={`/storage/${item.product.images[0]}`} alt={item.product.title} className="w-full h-full object-cover rounded" />
                                    ) : (
                                        <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                    )}
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-gray-900">{item.product?.title}</h3>
                                    <p className="text-sm text-gray-500 capitalize">{item.type} • {item.product?.category}</p>
                                    {item.type === 'rent' && item.start_date && item.end_date && (
                                        <p className="text-sm text-blue-600">{item.start_date} to {item.end_date}</p>
                                    )}
                                    <div className="flex items-center gap-4 mt-2">
                                        <div className="flex items-center border rounded">
                                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1} className="px-3 py-1 text-gray-600 hover:bg-gray-100 disabled:opacity-50">-</button>
                                            <span className="px-3 py-1 border-x">{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1 text-gray-600 hover:bg-gray-100">+</button>
                                        </div>
                                        <button onClick={() => removeItem(item.id)} className="text-red-500 text-sm hover:text-red-700">
                                            Remove
                                        </button>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-lg font-bold text-green-600">₱{item.total.toLocaleString()}</p>
                                </div>
                            </div>
                        ))}

                        {/* Fulfillment Section */}
                        <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
                            <h2 className="text-lg font-semibold mb-4 text-gray-900 border-b pb-2">Delivery & Fulfillment</h2>
                            
                            <div className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                    <button 
                                        type="button"
                                        onClick={() => setData('fulfillment_type', 'seller_delivery')}
                                        className={`p-4 border rounded-lg text-left transition-all ${data.fulfillment_type === 'seller_delivery' ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600' : 'border-gray-200 hover:border-gray-300'}`}
                                    >
                                        <div className="font-bold">Seller Delivery</div>
                                        <div className="text-xs text-gray-500">Delivered directly to you</div>
                                        <div className="mt-2 text-indigo-700 font-semibold">₱{(cartItems[0]?.product?.delivery_fee || 0).toLocaleString()}</div>
                                    </button>

                                    {mainShop && (
                                        <button 
                                            type="button"
                                            onClick={() => setData('fulfillment_type', 'main_shop_exchange')}
                                            className={`p-4 border rounded-lg text-left transition-all ${data.fulfillment_type === 'main_shop_exchange' ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600' : 'border-gray-200 hover:border-gray-300'}`}
                                        >
                                            <div className="font-bold">Main Shop Pickup</div>
                                            <div className="text-xs text-gray-500">Safe exchange at our store</div>
                                            <div className="mt-2 text-indigo-700 font-semibold">₱{(mainShop.hub_fee).toLocaleString()}</div>
                                        </button>
                                    )}

                                    <button 
                                        type="button"
                                        onClick={() => setData('fulfillment_type', 'hub_exchange')}
                                        className={`p-4 border rounded-lg text-left transition-all ${data.fulfillment_type === 'hub_exchange' ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600' : 'border-gray-200 hover:border-gray-300'}`}
                                    >
                                        <div className="font-bold">Partner Hub</div>
                                        <div className="text-xs text-gray-500">Pick up at a partner location</div>
                                        <div className="mt-2 text-indigo-700 font-semibold">Varies</div>
                                    </button>
                                </div>

                                {data.fulfillment_type === 'hub_exchange' && (
                                    <div className="mt-4 p-4 bg-gray-50 rounded-lg animate-in fade-in slide-in-from-top-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Select a Partner Hub</label>
                                        <select 
                                            value={data.hub_id}
                                            onChange={(e) => setData('hub_id', e.target.value)}
                                            className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                        >
                                            <option value="">-- Choose a Hub --</option>
                                            {hubs.filter(h => !h.is_main_shop).map(hub => (
                                                <option key={hub.id} value={hub.id.toString()}>
                                                    {hub.name} (₱{hub.hub_fee.toLocaleString()} fee)
                                                </option>
                                            ))}
                                        </select>
                                        {selectedHub && <p className="mt-2 text-xs text-gray-500 italic">{selectedHub.address}</p>}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Summary */}
                        <div className="bg-white rounded-lg shadow-sm p-6 sticky bottom-4">
                            <div className="space-y-2 mb-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600">Items Subtotal ({cartItems.length})</span>
                                    <span className="font-medium">₱{total.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600">Fulfillment Fee</span>
                                    <span className="font-medium text-indigo-600">+ ₱{deliveryFee.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between items-center pt-2 border-t">
                                    <span className="text-lg font-bold">Total Amount</span>
                                    <span className="text-2xl font-black text-indigo-700">₱{(total + deliveryFee).toLocaleString()}</span>
                                </div>
                            </div>
                            
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
                                <div className="flex gap-2">
                                    {['GCash', 'Maya', 'HitPay'].map(method => (
                                        <button 
                                            key={method}
                                            type="button"
                                            onClick={() => setData('payment_method', method)}
                                            className={`flex-1 py-1 px-2 border rounded-md text-xs font-semibold ${data.payment_method === method ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-600 border-gray-200'}`}
                                        >
                                            {method}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <button 
                                onClick={checkout} 
                                disabled={processing || (data.fulfillment_type === 'hub_exchange' && !data.hub_id)}
                                className="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all disabled:opacity-50 disabled:shadow-none"
                            >
                                {processing ? 'Processing...' : `Pay & Place Order`}
                            </button>
                            <Link href={route('buyer.marketplace')} className="block text-center text-sm text-gray-500 mt-4 hover:text-indigo-600">
                                ← Continue Shopping
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </BuyerLayout>
    );
}

