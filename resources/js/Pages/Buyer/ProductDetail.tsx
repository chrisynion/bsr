import { Head, router, useForm } from '@inertiajs/react';
import BuyerLayout from '@/Layouts/BuyerLayout';
import { Product, Review } from '@/types';
import { useState } from 'react';

interface Props {
    product: Product & { reviews?: Review[] };
    isSaved: boolean;
    cartCount: number;
}

export default function ProductDetail({ product, isSaved, cartCount }: Props) {
    const [selectedImage, setSelectedImage] = useState(0);
    const [orderType, setOrderType] = useState<'buy' | 'rent'>(product.type === 'rent' ? 'rent' : 'buy');
    const [quantity, setQuantity] = useState(1);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    const addToCart = () => {
        router.post(route('buyer.cart.store'), {
            product_id: product.id,
            type: orderType,
            quantity,
            start_date: orderType === 'rent' ? startDate : null,
            end_date: orderType === 'rent' ? endDate : null,
        });
    };

    const toggleSaved = () => {
        router.post(route('buyer.saved.toggle', product.id));
    };

    const contactSeller = () => {
        router.get(route('buyer.messages', { seller_id: product.seller_id, product_id: product.id }));
    };

    const avgRating = product.reviews?.length
        ? product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length
        : 0;

    return (
        <BuyerLayout cartCount={cartCount}>
            <Head title={`${product.title} - PropMart`} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Images */}
                <div>
                    <div className="bg-gray-200 rounded-lg aspect-square flex items-center justify-center mb-4">
                        {product.images && product.images[selectedImage] ? (
                            <img src={`/storage/${product.images[selectedImage]}`} alt={product.title} className="w-full h-full object-contain rounded-lg" />
                        ) : (
                            <svg className="w-24 h-24 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        )}
                    </div>
                    {product.images && product.images.length > 1 && (
                        <div className="flex gap-2">
                            {product.images.map((img, i) => (
                                <button key={i} onClick={() => setSelectedImage(i)} className={`w-16 h-16 rounded border-2 ${selectedImage === i ? 'border-indigo-600' : 'border-transparent'}`}>
                                    <img src={`/storage/${img}`} alt="" className="w-full h-full object-cover rounded" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Details */}
                <div>
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">{product.title}</h1>
                            <p className="text-gray-500">{product.category} • {product.location || 'N/A'}</p>
                        </div>
                        <button onClick={toggleSaved} className={`p-2 rounded-full ${isSaved ? 'text-red-500 bg-red-50' : 'text-gray-400 bg-gray-100'}`}>
                            <svg className="w-6 h-6" fill={isSaved ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </button>
                    </div>

                    {/* Pricing */}
                    <div className="bg-gray-50 rounded-lg p-4 mb-6">
                        {(product.type === 'buy' || product.type === 'both') && (
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-2xl font-bold text-green-600">₱{product.buy_price?.toLocaleString()}</span>
                                <span className="text-gray-500">Buy Price</span>
                            </div>
                        )}
                        {(product.type === 'rent' || product.type === 'both') && (
                            <div className="flex items-center gap-2">
                                <span className="text-xl font-bold text-blue-600">₱{product.rent_price?.toLocaleString()}</span>
                                <span className="text-gray-500">{product.rent_unit}</span>
                                {product.deposit > 0 && <span className="text-sm text-gray-400">(Deposit: ₱{product.deposit.toLocaleString()})</span>}
                            </div>
                        )}
                    </div>

                    {/* Stock & Seller Info */}
                    <div className="flex gap-4 mb-6 text-sm">
                        <span className={product.stock > 0 ? 'text-green-600' : 'text-red-600'}>{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</span>
                        <span className="text-gray-500">Seller: {product.seller?.name || 'N/A'}</span>
                        <span className="text-gray-500">{product.views} views</span>
                    </div>

                    {/* Order Options */}
                    <div className="space-y-4 mb-6">
                        {product.type === 'both' && (
                            <div className="flex gap-2">
                                <button onClick={() => setOrderType('buy')} className={`flex-1 py-2 rounded-lg border-2 ${orderType === 'buy' ? 'border-green-600 bg-green-50 text-green-600' : 'border-gray-300'}`}>Buy</button>
                                <button onClick={() => setOrderType('rent')} className={`flex-1 py-2 rounded-lg border-2 ${orderType === 'rent' ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-gray-300'}`}>Rent</button>
                            </div>
                        )}
                        <div className="flex items-center gap-4">
                            <label className="text-gray-700">Quantity:</label>
                            <div className="flex items-center border rounded-lg">
                                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-2 text-gray-600 hover:bg-gray-100">-</button>
                                <span className="px-4 py-2 border-x">{quantity}</span>
                                <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="px-4 py-2 text-gray-600 hover:bg-gray-100">+</button>
                            </div>
                        </div>
                        {orderType === 'rent' && (
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm text-gray-700 mb-1">Start Date</label>
                                    <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} min={new Date().toISOString().split('T')[0]} className="w-full rounded-lg border-gray-300" />
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-700 mb-1">End Date</label>
                                    <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} min={startDate || new Date().toISOString().split('T')[0]} className="w-full rounded-lg border-gray-300" />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-4">
                        <button onClick={addToCart} disabled={product.stock === 0} className={`flex-1 py-3 rounded-lg font-semibold ${orderType === 'buy' ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'} text-white disabled:opacity-50`}>
                            Add to Cart
                        </button>
                        <button onClick={contactSeller} className="px-6 py-3 rounded-lg border-2 border-indigo-600 text-indigo-600 font-semibold hover:bg-indigo-50">
                            Message Seller
                        </button>
                    </div>

                    {/* Description */}
                    {product.description && (
                        <div className="mt-8">
                            <h2 className="font-semibold text-gray-900 mb-2">Description</h2>
                            <p className="text-gray-600 whitespace-pre-wrap">{product.description}</p>
                        </div>
                    )}
                </div>
            </div>
        </BuyerLayout>
    );
}

