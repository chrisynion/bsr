import { Head, router, useForm } from '@inertiajs/react';
import SellerLayout from '@/Layouts/SellerLayout';
import { Product, PaginatedData } from '@/types';
import { useState } from 'react';

interface Props {
    products: PaginatedData<Product>;
    filters: {
        search?: string;
        status?: string;
        low_stock?: boolean;
    };
}

export default function Inventory({ products, filters }: Props) {
    const [showAddModal, setShowAddModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [restockProduct, setRestockProduct] = useState<Product | null>(null);
    const [restockQty, setRestockQty] = useState(1);

    const { data, setData, post, patch, processing, reset, errors } = useForm({
        title: '',
        description: '',
        category: 'Electronics',
        type: 'buy' as 'buy' | 'rent' | 'both',
        buy_price: '',
        rent_price: '',
        rent_unit: '/day',
        deposit: '',
        location: '',
        stock: '',
        low_stock_threshold: '3',
    });

    const handleSearch = (search: string) => {
        router.get(route('seller.inventory'), { ...filters, search }, { preserveState: true });
    };

    const handleFilter = (key: string, value: string | boolean) => {
        router.get(route('seller.inventory'), { ...filters, [key]: value }, { preserveState: true });
    };

    const openEdit = (product: Product) => {
        setEditingProduct(product);
        setData({
            title: product.title,
            description: product.description || '',
            category: product.category,
            type: product.type,
            buy_price: product.buy_price?.toString() || '',
            rent_price: product.rent_price?.toString() || '',
            rent_unit: product.rent_unit,
            deposit: product.deposit.toString(),
            location: product.location || '',
            stock: product.stock.toString(),
            low_stock_threshold: product.low_stock_threshold.toString(),
        });
    };

    const submitProduct = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingProduct) {
            patch(route('seller.products.update', editingProduct.id), { onSuccess: () => { setEditingProduct(null); reset(); }});
        } else {
            post(route('seller.products.store'), { onSuccess: () => { setShowAddModal(false); reset(); }});
        }
    };

    const deleteProduct = (productId: number) => {
        if (confirm('Are you sure you want to delete this product?')) {
            router.delete(route('seller.products.destroy', productId));
        }
    };

    const submitRestock = () => {
        if (!restockProduct) return;
        router.post(route('seller.products.restock', restockProduct.id), { quantity: restockQty }, {
            onSuccess: () => { setRestockProduct(null); setRestockQty(1); }
        });
    };

    return (
        <SellerLayout>
            <Head title="Inventory - PropMart" />

            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Inventory</h1>
                <button onClick={() => setShowAddModal(true)} className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                    </svg>
                    Add Product
                </button>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6 flex flex-wrap gap-4">
                <input type="text" placeholder="Search products..." defaultValue={filters.search} onChange={(e) => handleSearch(e.target.value)} className="flex-1 min-w-[200px] rounded-lg border-gray-300" />
                <select value={filters.status || ''} onChange={(e) => handleFilter('status', e.target.value)} className="rounded-lg border-gray-300">
                    <option value="">All Status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                </select>
                <label className="flex items-center gap-2">
                    <input type="checkbox" checked={filters.low_stock || false} onChange={(e) => handleFilter('low_stock', e.target.checked)} className="rounded border-gray-300 text-indigo-600" />
                    <span className="text-sm text-gray-700">Low Stock Only</span>
                </label>
            </div>

            {/* Products Table */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {products.data.map((product) => (
                            <tr key={product.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4">
                                    <div className="flex items-center">
                                        <div className="w-10 h-10 bg-gray-200 rounded flex-shrink-0 flex items-center justify-center">
                                            {product.images?.[0] ? <img src={`/storage/${product.images[0]}`} alt="" className="w-full h-full object-cover rounded" /> : <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>}
                                        </div>
                                        <div className="ml-4"><div className="text-sm font-medium text-gray-900">{product.title}</div></div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500">{product.category}</td>
                                <td className="px-6 py-4 text-sm">
                                    {product.buy_price && <div className="text-green-600">₱{product.buy_price.toLocaleString()}</div>}
                                    {product.rent_price && <div className="text-blue-600">₱{product.rent_price.toLocaleString()}{product.rent_unit}</div>}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`text-sm font-medium ${product.stock <= product.low_stock_threshold ? 'text-red-600' : 'text-gray-900'}`}>{product.stock}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 text-xs rounded-full ${product.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>{product.status}</span>
                                </td>
                                <td className="px-6 py-4 text-right space-x-2">
                                    <button onClick={() => setRestockProduct(product)} className="text-blue-600 hover:text-blue-800 text-sm">Restock</button>
                                    <button onClick={() => openEdit(product)} className="text-indigo-600 hover:text-indigo-800 text-sm">Edit</button>
                                    <button onClick={() => deleteProduct(product.id)} className="text-red-600 hover:text-red-800 text-sm">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Add/Edit Modal - will be shown as a simple form overlay */}
            {(showAddModal || editingProduct) && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
                        <h2 className="text-xl font-bold mb-4">{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
                        <form onSubmit={submitProduct} className="space-y-4">
                            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title</label><input type="text" value={data.title} onChange={(e) => setData('title', e.target.value)} className="w-full rounded-lg border-gray-300" required /></div>
                            <div><label className="block text-sm font-medium text-gray-700 mb-1">Description</label><textarea value={data.description} onChange={(e) => setData('description', e.target.value)} rows={3} className="w-full rounded-lg border-gray-300" /></div>
                            <div className="grid grid-cols-2 gap-4">
                                <div><label className="block text-sm font-medium text-gray-700 mb-1">Category</label><select value={data.category} onChange={(e) => setData('category', e.target.value)} className="w-full rounded-lg border-gray-300"><option>Electronics</option><option>Furniture</option><option>Tools</option><option>Vehicles</option><option>Appliances</option><option>Sports</option><option>Other</option></select></div>
                                <div><label className="block text-sm font-medium text-gray-700 mb-1">Type</label><select value={data.type} onChange={(e) => setData('type', e.target.value as any)} className="w-full rounded-lg border-gray-300"><option value="buy">For Sale</option><option value="rent">For Rent</option><option value="both">Both</option></select></div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                {(data.type === 'buy' || data.type === 'both') && <div><label className="block text-sm font-medium text-gray-700 mb-1">Buy Price</label><input type="number" value={data.buy_price} onChange={(e) => setData('buy_price', e.target.value)} className="w-full rounded-lg border-gray-300" /></div>}
                                {(data.type === 'rent' || data.type === 'both') && <div><label className="block text-sm font-medium text-gray-700 mb-1">Rent Price</label><input type="number" value={data.rent_price} onChange={(e) => setData('rent_price', e.target.value)} className="w-full rounded-lg border-gray-300" /></div>}
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div><label className="block text-sm font-medium text-gray-700 mb-1">Stock</label><input type="number" value={data.stock} onChange={(e) => setData('stock', e.target.value)} className="w-full rounded-lg border-gray-300" required /></div>
                                <div><label className="block text-sm font-medium text-gray-700 mb-1">Location</label><input type="text" value={data.location} onChange={(e) => setData('location', e.target.value)} className="w-full rounded-lg border-gray-300" /></div>
                            </div>
                            <div className="flex justify-end gap-3">
                                <button type="button" onClick={() => { setShowAddModal(false); setEditingProduct(null); reset(); }} className="px-4 py-2 border rounded-lg hover:bg-gray-50">Cancel</button>
                                <button type="submit" disabled={processing} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50">{processing ? 'Saving...' : 'Save Product'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Restock Modal */}
            {restockProduct && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-md w-full p-6">
                        <h2 className="text-xl font-bold mb-4">Restock: {restockProduct.title}</h2>
                        <p className="text-sm text-gray-500 mb-4">Current stock: {restockProduct.stock}</p>
                        <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Quantity to Add</label><input type="number" value={restockQty} onChange={(e) => setRestockQty(parseInt(e.target.value) || 1)} min={1} className="w-full rounded-lg border-gray-300" /></div>
                        <div className="flex justify-end gap-3">
                            <button onClick={() => setRestockProduct(null)} className="px-4 py-2 border rounded-lg hover:bg-gray-50">Cancel</button>
                            <button onClick={submitRestock} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Restock</button>
                        </div>
                    </div>
                </div>
            )}
        </SellerLayout>
    );
}

