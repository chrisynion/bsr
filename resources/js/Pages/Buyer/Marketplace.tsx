import { Head, Link, router, useForm } from '@inertiajs/react';
import BuyerLayout from '@/Layouts/BuyerLayout';
import { Product, PaginatedData } from '@/types';
import { FormEvent, useState } from 'react';

interface Props {
    products: PaginatedData<Product>;
    savedProductIds: number[];
    cartCount: number;
    unreadMessages: number;
    filters: {
        search?: string;
        category?: string;
        type?: string;
    };
}

const categories = ['all', 'Electronics', 'Furniture', 'Tools', 'Vehicles', 'Appliances', 'Sports', 'Other'];

export default function Marketplace({ products, savedProductIds, cartCount, unreadMessages, filters }: Props) {
    const [search, setSearch] = useState(filters.search || '');
    const { post, processing } = useForm();

    const handleSearch = (e: FormEvent) => {
        e.preventDefault();
        router.get(route('buyer.marketplace'), { search, category: filters.category, type: filters.type }, { preserveState: true });
    };

    const handleFilter = (key: string, value: string) => {
        router.get(route('buyer.marketplace'), { ...filters, [key]: value }, { preserveState: true });
    };

    const addToCart = (productId: number, type: 'buy' | 'rent') => {
        router.post(route('buyer.cart.store'), { product_id: productId, type, quantity: 1 });
    };

    const toggleSaved = (productId: number) => {
        router.post(route('buyer.saved.toggle', productId));
    };

    return (
        <BuyerLayout cartCount={cartCount} unreadMessages={unreadMessages}>
            <Head title="Marketplace - PropMart" />

            {/* Search & Filters */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
                <form onSubmit={handleSearch} className="flex gap-4 flex-wrap">
                    <div className="flex-1 min-w-[200px]">
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search products..."
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                        />
                    </div>
                    <select
                        value={filters.category || 'all'}
                        onChange={(e) => handleFilter('category', e.target.value)}
                        className="rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    >
                        {categories.map((cat) => (
                            <option key={cat} value={cat}>{cat === 'all' ? 'All Categories' : cat}</option>
                        ))}
                    </select>
                    <select
                        value={filters.type || ''}
                        onChange={(e) => handleFilter('type', e.target.value)}
                        className="rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    >
                        <option value="">All Types</option>
                        <option value="buy">For Sale</option>
                        <option value="rent">For Rent</option>
                    </select>
                    <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700">
                        Search
                    </button>
                </form>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.data.map((product) => (
                    <div key={product.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                        <Link href={route('buyer.product.show', product.id)}>
                            <div className="h-48 bg-gray-200 flex items-center justify-center">
                                {product.images && product.images[0] ? (
                                    <img src={`/storage/${product.images[0]}`} alt={product.title} className="h-full w-full object-cover" />
                                ) : (
                                    <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                )}
                            </div>
                        </Link>
                        <div className="p-4">
                            <div className="flex justify-between items-start mb-2">
                                <Link href={route('buyer.product.show', product.id)}>
                                    <h3 className="font-semibold text-gray-900 hover:text-indigo-600">{product.title}</h3>
                                </Link>
                                <button onClick={() => toggleSaved(product.id)} className={`p-1 ${savedProductIds.includes(product.id) ? 'text-red-500' : 'text-gray-400'}`}>
                                    <svg className="w-5 h-5" fill={savedProductIds.includes(product.id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                    </svg>
                                </button>
                            </div>
                            <p className="text-sm text-gray-500 mb-2">{product.category} • {product.location || 'N/A'}</p>
                            <div className="flex justify-between items-center mb-3">
                                {product.type !== 'rent' && product.buy_price && (
                                    <span className="text-lg font-bold text-green-600">₱{product.buy_price.toLocaleString()}</span>
                                )}
                                {product.type !== 'buy' && product.rent_price && (
                                    <span className="text-sm text-blue-600">₱{product.rent_price.toLocaleString()}{product.rent_unit}</span>
                                )}
                            </div>
                            <div className="flex gap-2">
                                {(product.type === 'buy' || product.type === 'both') && (
                                    <button onClick={() => addToCart(product.id, 'buy')} disabled={product.stock === 0} className="flex-1 bg-green-600 text-white text-sm py-2 rounded hover:bg-green-700 disabled:opacity-50">
                                        Buy
                                    </button>
                                )}
                                {(product.type === 'rent' || product.type === 'both') && (
                                    <button onClick={() => addToCart(product.id, 'rent')} disabled={product.stock === 0} className="flex-1 bg-blue-600 text-white text-sm py-2 rounded hover:bg-blue-700 disabled:opacity-50">
                                        Rent
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {products.data.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-gray-500">No products found.</p>
                </div>
            )}

            {/* Pagination */}
            {products.last_page > 1 && (
                <div className="mt-6 flex justify-center gap-2">
                    {products.links.map((link, i) => (
                        <Link key={i} href={link.url || '#'} className={`px-3 py-2 rounded ${link.active ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`} dangerouslySetInnerHTML={{ __html: link.label }} />
                    ))}
                </div>
            )}
        </BuyerLayout>
    );
}

