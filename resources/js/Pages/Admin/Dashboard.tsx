import AdminLayout from '@/Layouts/AdminLayout';
import { Head } from '@inertiajs/react';
import { User } from '@/types';

interface Props {
    stats: {
        total_users: number;
        total_products: number;
        total_orders: number;
        total_hubs: number;
        total_sales: number;
    };
    recent_users: User[];
}

export default function Dashboard({ stats, recent_users }: Props) {
    const cards = [
        { name: 'Total Users', value: stats.total_users, icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z', color: 'bg-blue-500' },
        { name: 'Active Hubs', value: stats.total_hubs, icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z', color: 'bg-purple-500' },
        { name: 'Products', value: stats.total_products, icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4', color: 'bg-emerald-500' },
        { name: 'Total Orders', value: stats.total_orders, icon: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z', color: 'bg-amber-500' },
    ];

    return (
        <AdminLayout>
            <Head title="Admin Dashboard" />

            <div className="space-y-8">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">System Overview</h2>
                    <p className="text-slate-500">Monitor market activity and platform metrics.</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {cards.map((card) => (
                        <div key={card.name} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-4">
                            <div className={`${card.color} p-3 rounded-xl text-white shadow-lg`}>
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={card.icon} />
                                </svg>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-500">{card.name}</p>
                                <p className="text-2xl font-bold text-slate-900">{card.value.toLocaleString()}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Recent Users */}
                    <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="font-bold text-slate-900">New Members</h3>
                            <button className="text-sm text-indigo-600 font-semibold hover:underline">View all</button>
                        </div>
                        <div className="divide-y divide-slate-100">
                            {recent_users.map((user) => (
                                <div key={user.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600">
                                            {user.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-900">{user.name}</p>
                                            <p className="text-xs text-slate-500">{user.username} • {user.role}</p>
                                        </div>
                                    </div>
                                    <div>
                                        {user.verified ? (
                                            <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-700 rounded-md">Verified</span>
                                        ) : (
                                            <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-500 rounded-md">Unverified</span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Revenue Card */}
                    <div className="bg-slate-900 rounded-2xl p-8 text-white flex flex-col justify-between shadow-xl shadow-slate-200">
                        <div>
                            <p className="text-slate-400 font-medium">Total Volume</p>
                            <h3 className="text-4xl font-bold mt-2">₱ {stats.total_sales.toLocaleString()}</h3>
                        </div>
                        <div className="mt-8 p-4 bg-white/10 rounded-xl border border-white/10">
                            <p className="text-xs text-slate-300">Transaction summary across all fulfilled orders (Buy & Rent).</p>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
