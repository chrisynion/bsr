import { Head } from '@inertiajs/react';
import SellerLayout from '@/Layouts/SellerLayout';
import { Product } from '@/types';

interface MonthlySale {
    month: number;
    year: number;
    total: number;
    count: number;
}

interface RevenueByType {
    type: string;
    total: number;
}

interface Props {
    monthlySales: MonthlySale[];
    topProducts: (Product & { orders_count: number })[];
    revenueByType: RevenueByType[];
}

const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function Reports({ monthlySales, topProducts, revenueByType }: Props) {
    const totalRevenue = revenueByType.reduce((sum, r) => sum + Number(r.total), 0);
    const totalOrders = monthlySales.reduce((sum, m) => sum + m.count, 0);

    return (
        <SellerLayout>
            <Head title="Reports - PropMart" />

            <h1 className="text-2xl font-bold text-gray-900 mb-6">Reports & Analytics</h1>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Total Revenue (6 months)</h3>
                    <p className="text-3xl font-bold text-green-600">₱{totalRevenue.toLocaleString()}</p>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Total Orders (6 months)</h3>
                    <p className="text-3xl font-bold text-indigo-600">{totalOrders}</p>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Average Order Value</h3>
                    <p className="text-3xl font-bold text-blue-600">₱{totalOrders > 0 ? Math.round(totalRevenue / totalOrders).toLocaleString() : 0}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Monthly Sales Chart */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Monthly Sales</h2>
                    {monthlySales.length === 0 ? (
                        <p className="text-gray-500 text-sm">No sales data available</p>
                    ) : (
                        <div className="space-y-4">
                            {monthlySales.map((sale, i) => {
                                const maxTotal = Math.max(...monthlySales.map(s => Number(s.total)));
                                const percentage = maxTotal > 0 ? (Number(sale.total) / maxTotal) * 100 : 0;
                                return (
                                    <div key={i}>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="text-gray-600">{monthNames[sale.month - 1]} {sale.year}</span>
                                            <span className="font-medium text-gray-900">₱{Number(sale.total).toLocaleString()}</span>
                                        </div>
                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                            <div className="bg-indigo-600 h-2 rounded-full" style={{ width: `${percentage}%` }} />
                                        </div>
                                        <p className="text-xs text-gray-400 mt-1">{sale.count} orders</p>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Revenue by Type */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Revenue by Type</h2>
                    {revenueByType.length === 0 ? (
                        <p className="text-gray-500 text-sm">No revenue data available</p>
                    ) : (
                        <div className="space-y-4">
                            {revenueByType.map((rev, i) => {
                                const percentage = totalRevenue > 0 ? (Number(rev.total) / totalRevenue) * 100 : 0;
                                return (
                                    <div key={i} className="flex items-center gap-4">
                                        <div className={`w-4 h-4 rounded ${rev.type === 'buy' ? 'bg-green-500' : 'bg-blue-500'}`} />
                                        <div className="flex-1">
                                            <div className="flex justify-between text-sm mb-1">
                                                <span className="text-gray-600 capitalize">{rev.type === 'buy' ? 'Purchases' : 'Rentals'}</span>
                                                <span className="font-medium text-gray-900">₱{Number(rev.total).toLocaleString()} ({percentage.toFixed(1)}%)</span>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-2">
                                                <div className={`h-2 rounded-full ${rev.type === 'buy' ? 'bg-green-500' : 'bg-blue-500'}`} style={{ width: `${percentage}%` }} />
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>

            {/* Top Products */}
            <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Products</h2>
                {topProducts.length === 0 ? (
                    <p className="text-gray-500 text-sm">No product data available</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rank</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Orders</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {topProducts.map((product, index) => (
                                    <tr key={product.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4">
                                            <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                                                index === 0 ? 'bg-yellow-100 text-yellow-800' :
                                                index === 1 ? 'bg-gray-100 text-gray-800' :
                                                index === 2 ? 'bg-orange-100 text-orange-800' : 'bg-gray-50 text-gray-600'
                                            }`}>
                                                {index + 1}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{product.title}</td>
                                        <td className="px-6 py-4 text-sm text-gray-500">{product.category}</td>
                                        <td className="px-6 py-4 text-sm font-medium text-indigo-600">{product.orders_count}</td>
                                        <td className="px-6 py-4 text-sm text-green-600">
                                            {product.buy_price && `₱${product.buy_price.toLocaleString()}`}
                                            {product.rent_price && ` / ₱${product.rent_price.toLocaleString()}${product.rent_unit}`}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </SellerLayout>
    );
}

