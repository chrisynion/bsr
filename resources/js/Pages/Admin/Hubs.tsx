import AdminLayout from '@/Layouts/AdminLayout';
import { Head } from '@inertiajs/react';
import { ExchangeHub, User } from '@/types';

interface Props {
    hubs: ExchangeHub[];
    managers: User[];
}

export default function Hubs({ hubs, managers }: Props) {
    return (
        <AdminLayout>
            <Head title="Exchange Hub Management" />

            <div className="space-y-6">
                <div className="flex justify-between items-end">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900">Exchange Hubs</h2>
                        <p className="text-slate-500">Manage physical safe exchange locations and associated fees.</p>
                    </div>
                    <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all flex items-center">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                        </svg>
                        Add New Hub
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {hubs.map((hub) => (
                        <div key={hub.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
                            <div className="p-6 flex-1">
                                <div className="flex justify-between items-start">
                                    <div className={`p-2 rounded-lg ${hub.is_main_shop ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-700'}`}>
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                        </svg>
                                    </div>
                                    <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md ${hub.active ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                                        {hub.active ? 'Active' : 'Inactive'}
                                    </span>
                                </div>
                                <h3 className="mt-4 font-bold text-lg text-slate-900">{hub.name}</h3>
                                <p className="text-sm text-slate-500 mt-1">{hub.address}</p>
                                
                                <div className="mt-6 flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                                    <span className="text-xs font-bold text-slate-500 uppercase">Hub Fee</span>
                                    <span className="font-bold text-indigo-600 text-lg">₱ {hub.hub_fee.toLocaleString()}</span>
                                </div>
                            </div>
                            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                    <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold uppercase">
                                        {hub.manager?.name.charAt(0)}
                                    </div>
                                    <span className="text-xs font-medium text-slate-600">{hub.manager?.name}</span>
                                </div>
                                <button className="text-xs font-bold text-indigo-600 hover:text-indigo-800">Settings</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </AdminLayout>
    );
}
