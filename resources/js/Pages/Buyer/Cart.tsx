import { Head, Link, router } from '@inertiajs/react';
import BuyerLayout from '@/Layouts/BuyerLayout';
import { CartItem } from '@/types';

interface Props {
    cartItems: CartItem[];
    total: number;
}

export default function Cart({ cartItems, total }: Props) {
    const updateQuantity = (cartId: number, quantity: number) => {
        router.patch(route('buyer.cart.update', cartId), { quantity });
    };

    const removeItem = (cartId: number) => {
        router.delete(route('buyer.cart.destroy', cartId));
    };

    const checkout = () => {
        router.post(route('buyer.cart.checkout'));
    };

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

                        {/* Summary */}
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-gray-600">Subtotal ({cartItems.length} items)</span>
                                <span className="text-xl font-bold text-gray-900">₱{total.toLocaleString()}</span>
                            </div>
                            <button onClick={checkout} className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
                                Proceed to Checkout
                            </button>
                            <Link href={route('buyer.marketplace')} className="block text-center text-indigo-600 mt-3 hover:text-indigo-800">
                                Continue Shopping
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </BuyerLayout>
    );
}

