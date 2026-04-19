import { Head, Link, router } from '@inertiajs/react';
import BuyerLayout from '@/Layouts/BuyerLayout';
import { Product, PaginatedData } from '@/types';

interface SavedItemData {
    id: number;
    product: Product;
}

interface Props {
    savedItems: PaginatedData<SavedItemData>;
}

export default function Saved({ savedItems }: Props) {
    const removeSaved = (productId: number) => {
        router.post(route('buyer.saved.toggle', productId));
    };

    return (
        <BuyerLayout>
            <Head title="Saved Items - PropMart" />

            <h1 className="text-2xl font-bold text-gray-900 mb-6">Saved Items</h1>

            {savedItems.data.length === 0 ? (
                <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                    <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    <p className="text-gray-500 mb-4">No saved items yet</p>
                    <Link href={route('buyer.marketplace')} className="text-indigo-600 hover:text-indigo-800">
                        Browse Marketplace
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {savedItems.data.map((item) => (
                        <div key={item.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                            <Link href={route('buyer.product.show', item.product.id)}>
                                <div className="h-48 bg-gray-200 flex items-center justify-center">
                                    {item.product.images && item.product.images[0] ? (
                                        <img src={`/storage/${item.product.images[0]}`} alt={item.product.title} className="h-full w-full object-cover" />
                                    ) : (
                                        <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                    )}
                                </div>
                            </Link>
                            <div className="p-4">
                                <div className="flex justify-between items-start mb-2">
                                    <Link href={route('buyer.product.show', item.product.id)}>
                                        <h3 className="font-semibold text-gray-900 hover:text-indigo-600">{item.product.title}</h3>
                                    </Link>
                                    <button onClick={() => removeSaved(item.product.id)} className="text-red-500 p-1 hover:text-red-700">
                                        <svg className="w-5 h-5" fill="currentColor" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                        </svg>
                                    </button>
                                </div>
                                <p className="text-sm text-gray-500 mb-2">{item.product.category}</p>
                                <div className="flex justify-between items-center">
                                    {item.product.type !== 'rent' && item.product.buy_price && (
                                        <span className="text-lg font-bold text-green-600">₱{item.product.buy_price.toLocaleString()}</span>
                                    )}
                                    {item.product.type !== 'buy' && item.product.rent_price && (
                                        <span className="text-sm text-blue-600">₱{item.product.rent_price.toLocaleString()}{item.product.rent_unit}</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Pagination */}
            {savedItems.last_page > 1 && (
                <div className="mt-6 flex justify-center gap-2">
                    {savedItems.links.map((link, i) => (
                        <Link key={i} href={link.url || '#'} className={`px-3 py-2 rounded ${link.active ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`} dangerouslySetInnerHTML={{ __html: link.label }} />
                    ))}
                </div>
            )}
        </BuyerLayout>
    );
}

