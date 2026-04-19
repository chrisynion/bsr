import { Head, Link } from '@inertiajs/react';
import SellerLayout from '@/Layouts/SellerLayout';
import { PaginatedData } from '@/types';

interface Transaction {
    id: number;
    seller_id: number;
    order_id: number;
    type: 'in' | 'out';
    amount: number;
    description: string;
    status: string;
    created_at: string;
    order?: {
        order_number: string;
        product?: {
            title: string;
        };
    };
}

interface Props {
    transactions: PaginatedData<Transaction>;
    balance: number;
}

export default function Payments({ transactions, balance }: Props) {
    return (
        <SellerLayout>
            <Head title="Payments - PropMart" />

            <h1 className="text-2xl font-bold text-gray-900 mb-6">Payments & Transactions</h1>

            {/* Balance Card */}
            <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-lg shadow-lg p-6 mb-8 text-white">
                <div className="flex justify-between items-center">
                    <div>
                        <p className="text-indigo-200 text-sm">Current Balance</p>
                        <p className="text-4xl font-bold mt-1">₱{balance.toLocaleString()}</p>
                    </div>
                    <div className="p-4 bg-white/10 rounded-full">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                    </div>
                </div>
            </div>

            {/* Transactions Table */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-900">Transaction History</h2>
                </div>

                {transactions.data.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">No transactions yet</div>
                ) : (
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {transactions.data.map((transaction) => (
                                <tr key={transaction.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 text-sm text-gray-500">
                                        {new Date(transaction.created_at).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm text-gray-900">{transaction.description}</div>
                                        {transaction.order?.product && (
                                            <div className="text-xs text-gray-500">{transaction.order.product.title}</div>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-500">
                                        {transaction.order?.order_number ? `#${transaction.order.order_number}` : '-'}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 text-xs rounded-full ${
                                            transaction.status === 'completed' ? 'bg-green-100 text-green-800' :
                                            transaction.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                            'bg-gray-100 text-gray-800'
                                        }`}>
                                            {transaction.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <span className={`text-sm font-medium ${transaction.type === 'in' ? 'text-green-600' : 'text-red-600'}`}>
                                            {transaction.type === 'in' ? '+' : '-'}₱{Number(transaction.amount).toLocaleString()}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* Pagination */}
            {transactions.last_page > 1 && (
                <div className="flex justify-center gap-2 mt-6">
                    {transactions.links.map((link, i) => (
                        <Link key={i} href={link.url || '#'} className={`px-3 py-2 rounded ${link.active ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`} dangerouslySetInnerHTML={{ __html: link.label }} />
                    ))}
                </div>
            )}
        </SellerLayout>
    );
}

