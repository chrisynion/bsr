import { Head, Link } from '@inertiajs/react';
import BuyerLayout from '@/Layouts/BuyerLayout';
import { Order, PaginatedData } from '@/types';
import { QRCodeSVG } from 'qrcode.react';

interface Props {
    orders: PaginatedData<Order>;
}

const statusColors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
};

export default function Orders({ orders }: Props) {
    return (
        <BuyerLayout>
            <Head title="My Orders - PropMart" />

            <h1 className="text-2xl font-bold text-gray-900 mb-6">My Orders</h1>

            {orders.data.length === 0 ? (
                <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                    <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    <p className="text-gray-500 mb-4">No orders yet</p>
                    <Link href={route('buyer.marketplace')} className="text-indigo-600 hover:text-indigo-800">
                        Start Shopping
                    </Link>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders.data.map((order) => (
                        <div key={order.id} className="bg-white rounded-lg shadow-sm p-6">
                            <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                                <div>
                                    <h3 className="font-semibold text-gray-900">Order #{order.order_number}</h3>
                                    <p className="text-sm text-gray-500">{new Date(order.created_at).toLocaleDateString()}</p>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[order.status] || 'bg-gray-100 text-gray-800'}`}>
                                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                </span>
                            </div>

                            <div className="flex gap-4 items-center">
                                <div className="w-16 h-16 bg-gray-200 rounded flex-shrink-0 flex items-center justify-center">
                                    {order.product?.images && order.product.images[0] ? (
                                        <img src={`/storage/${order.product.images[0]}`} alt={order.product.title} className="w-full h-full object-cover rounded" />
                                    ) : (
                                        <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                        </svg>
                                    )}
                                </div>
                                <div className="flex-1">
                                    <p className="font-medium text-gray-900">{order.product?.title}</p>
                                    <p className="text-sm text-gray-500">
                                        {order.type === 'buy' ? 'Purchase' : 'Rental'} • Qty: {order.quantity}
                                    </p>
                                    {order.type === 'rent' && order.start_date && order.end_date && (
                                        <p className="text-sm text-blue-600">{order.start_date} to {order.end_date}</p>
                                    )}
                                </div>
                                <div className="text-right">
                                    <p className="text-lg font-bold text-green-600">₱{order.amount.toLocaleString()}</p>
                                    {order.type === 'rent' && order.deposit > 0 && (
                                        <p className="text-sm text-gray-500">Deposit: ₱{order.deposit.toLocaleString()}</p>
                                    )}
                                </div>
                            </div>
                            
                            {/* QR Code Verification for Hub Pickup */}
                            {(order.fulfillment_type === 'hub_exchange' || order.fulfillment_type === 'main_shop_exchange') && order.buyer_qr_hash && order.status === 'at_hub' && (
                                <div className="mt-4 p-6 bg-slate-50 rounded-xl border border-slate-200 flex flex-col items-center justify-center">
                                    <p className="font-bold text-slate-800 mb-2">Item is ready! Present this QR code to the Hub staff.</p>
                                    <div className="p-4 bg-white rounded-lg shadow-sm">
                                        <QRCodeSVG value={order.buyer_qr_hash} size={150} level={"H"} />
                                    </div>
                                    <p className="text-xs text-slate-500 font-mono mt-2">{order.buyer_qr_hash.substring(0, 8)}...</p>
                                </div>
                            )}

                            <div className="mt-4 pt-4 border-t flex justify-between items-center">
                                <p className="text-sm text-gray-500">Seller: {order.seller?.name || 'N/A'}</p>
                                <Link
                                    href={route('buyer.messages', { seller_id: order.seller_id, product_id: order.product_id })}
                                    className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                                >
                                    Contact Seller
                                </Link>
                            </div>
                        </div>
                    ))}

                    {/* Pagination */}
                    {orders.last_page > 1 && (
                        <div className="flex justify-center gap-2 mt-6">
                            {orders.links.map((link, i) => (
                                <Link key={i} href={link.url || '#'} className={`px-3 py-2 rounded ${link.active ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`} dangerouslySetInnerHTML={{ __html: link.label }} />
                            ))}
                        </div>
                    )}
                </div>
            )}
        </BuyerLayout>
    );
}

