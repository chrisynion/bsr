import { Head, Link, router } from '@inertiajs/react';
import SellerLayout from '@/Layouts/SellerLayout';
import { Order, PaginatedData } from '@/types';
import { QRCodeSVG } from 'qrcode.react';

interface Props {
    orders: PaginatedData<Order>;
    filters: {
        status?: string;
        type?: string;
    };
}

const statusColors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
};

export default function Orders({ orders, filters }: Props) {
    const handleFilter = (key: string, value: string) => {
        router.get(route('seller.orders'), { ...filters, [key]: value }, { preserveState: true });
    };

    const updateStatus = (orderId: number, status: string) => {
        router.patch(route('seller.orders.status', orderId), { status });
    };

    const processReturn = (orderId: number) => {
        if (confirm('Process return for this rental order?')) {
            router.post(route('seller.orders.return', orderId));
        }
    };

    return (
        <SellerLayout>
            <Head title="Orders - PropMart" />

            <h1 className="text-2xl font-bold text-gray-900 mb-6">Orders</h1>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6 flex flex-wrap gap-4">
                <select value={filters.status || ''} onChange={(e) => handleFilter('status', e.target.value)} className="rounded-lg border-gray-300">
                    <option value="">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                </select>
                <select value={filters.type || ''} onChange={(e) => handleFilter('type', e.target.value)} className="rounded-lg border-gray-300">
                    <option value="">All Types</option>
                    <option value="buy">Purchases</option>
                    <option value="rent">Rentals</option>
                </select>
            </div>

            {/* Orders Table */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                {orders.data.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">No orders found</div>
                ) : (
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {orders.data.map((order) => (
                                <tr key={order.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4">
                                        <div className="text-sm font-medium text-gray-900">#{order.order_number}</div>
                                        <div className="text-xs text-gray-500">{new Date(order.created_at).toLocaleDateString()}</div>
                                        
                                        {(order.fulfillment_type === 'hub_exchange' || order.fulfillment_type === 'main_shop_exchange') && order.status === 'pending' && order.seller_qr_hash && (
                                            <div className="mt-2 p-2 bg-slate-50 border border-slate-200 rounded text-center inline-block">
                                                <p className="text-[10px] font-bold text-amber-700 uppercase mb-1">Hub Drop-off QR</p>
                                                <div className="bg-white p-1 inline-block rounded">
                                                    <QRCodeSVG value={order.seller_qr_hash} size={64} />
                                                </div>
                                            </div>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-900">{order.buyer?.name || 'N/A'}</td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm text-gray-900">{order.product?.title}</div>
                                        <div className="text-xs text-gray-500">Qty: {order.quantity}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 text-xs rounded-full ${order.type === 'buy' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                                            {order.type === 'buy' ? 'Purchase' : 'Rental'}
                                        </span>
                                        {order.type === 'rent' && order.start_date && (
                                            <div className="text-xs text-gray-500 mt-1">{order.start_date} - {order.end_date}</div>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm font-medium text-gray-900">₱{order.amount.toLocaleString()}</div>
                                        {order.deposit > 0 && <div className="text-xs text-gray-500">+₱{order.deposit.toLocaleString()} deposit</div>}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 text-xs rounded-full ${statusColors[order.status] || 'bg-gray-100 text-gray-800'}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            {order.status === 'pending' && (
                                                <>
                                                    <button onClick={() => updateStatus(order.id, 'confirmed')} className="text-blue-600 hover:text-blue-800 text-sm">Confirm</button>
                                                    <button onClick={() => updateStatus(order.id, 'cancelled')} className="text-red-600 hover:text-red-800 text-sm">Cancel</button>
                                                </>
                                            )}
                                            {order.status === 'confirmed' && (
                                                <button onClick={() => updateStatus(order.id, 'completed')} className="text-green-600 hover:text-green-800 text-sm">Complete</button>
                                            )}
                                            {order.type === 'rent' && order.status === 'completed' && !order.returned && (
                                                <button onClick={() => processReturn(order.id)} className="text-indigo-600 hover:text-indigo-800 text-sm">Process Return</button>
                                            )}
                                            <Link href={route('seller.messages', { buyer_id: order.buyer_id, product_id: order.product_id })} className="text-gray-600 hover:text-gray-800 text-sm">Message</Link>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* Pagination */}
            {orders.last_page > 1 && (
                <div className="flex justify-center gap-2 mt-6">
                    {orders.links.map((link, i) => (
                        <Link key={i} href={link.url || '#'} className={`px-3 py-2 rounded ${link.active ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`} dangerouslySetInnerHTML={{ __html: link.label }} />
                    ))}
                </div>
            )}
        </SellerLayout>
    );
}

