import HubLayout from '@/Layouts/HubLayout';
import { Head, Link } from '@inertiajs/react';

interface Props {
    stats: {
        pending_inbound: number;
        ready_for_pickup: number;
        total_earnings: number;
    };
}

export default function Dashboard({ stats }: Props) {
    return (
        <HubLayout>
            <Head title="Hub Control Center" />

            <div className="space-y-8 max-w-5xl mx-auto">
                <div>
                    <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Hub Control Center</h2>
                    <p className="text-slate-500 mt-1 text-lg">Manage physical item hand-offs and track your delivery earnings.</p>
                </div>

                {/* Primary Action */}
                <div className="bg-emerald-600 rounded-3xl p-8 sm:p-10 text-white shadow-xl shadow-emerald-600/20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-emerald-500 rounded-full mix-blend-multiply filter blur-2xl opacity-70"></div>
                    <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-32 h-32 bg-emerald-700 rounded-full mix-blend-multiply filter blur-2xl opacity-70"></div>
                    
                    <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div>
                            <h3 className="text-2xl font-bold mb-2">Scan & Verify</h3>
                            <p className="text-emerald-100 max-w-md">
                                Use your camera to scan Buyer and Seller QR Codes to securely receive or release marketplace items.
                            </p>
                        </div>
                        <Link 
                            href={route('hub.scan')}
                            className="inline-flex items-center justify-center px-8 py-4 bg-white text-emerald-700 rounded-2xl font-bold text-lg hover:bg-emerald-50 transition-colors shadow-lg hover:shadow-xl"
                        >
                            <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                            </svg>
                            Open Scanner
                        </Link>
                    </div>
                </div>

                {/* Operations Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Inbound */}
                    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-start space-x-4 hover:border-emerald-300 transition-colors">
                        <div className="bg-amber-100 p-3 rounded-xl text-amber-700 mt-1">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                            </svg>
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between items-center mb-1">
                                <h3 className="font-bold text-slate-900 text-lg">Expected Drop-offs</h3>
                                <span className="bg-amber-100 text-amber-800 font-bold px-3 py-1 rounded-full text-sm">
                                    {stats.pending_inbound} pending
                                </span>
                            </div>
                            <p className="text-slate-500 text-sm mb-4">Items sellers need to drop off at your hub.</p>
                            <Link href={route('hub.inbound')} className="text-emerald-600 font-bold text-sm hover:text-emerald-800 flex items-center">
                                View Inbound Log
                                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                            </Link>
                        </div>
                    </div>

                    {/* Outbound */}
                    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-start space-x-4 hover:border-emerald-300 transition-colors">
                        <div className="bg-indigo-100 p-3 rounded-xl text-indigo-700 mt-1">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                            </svg>
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between items-center mb-1">
                                <h3 className="font-bold text-slate-900 text-lg">Ready for Pick-up</h3>
                                <span className="bg-indigo-100 text-indigo-800 font-bold px-3 py-1 rounded-full text-sm">
                                    {stats.ready_for_pickup} pending
                                </span>
                            </div>
                            <p className="text-slate-500 text-sm mb-4">Items stored here waiting for buyers to claim.</p>
                            <Link href={route('hub.outbound')} className="text-emerald-600 font-bold text-sm hover:text-emerald-800 flex items-center">
                                View Outbound Log
                                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Earnings */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 text-white shadow-lg overflow-hidden relative">
                    <div className="absolute right-0 top-0 w-64 h-64 bg-white/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
                    <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between">
                        <div>
                            <p className="text-slate-400 font-medium uppercase tracking-wider text-sm mb-1">Hub Revenue Segment</p>
                            <h3 className="text-4xl font-extrabold tracking-tight">₱ {stats.total_earnings.toLocaleString(undefined, {minimumFractionDigits: 2})}</h3>
                            <p className="text-slate-400 text-sm mt-2 max-w-sm">Total hub handling fees collected from successfully completed transactions.</p>
                        </div>
                        <div className="mt-6 md:mt-0">
                            <Link href={route('hub.earnings')} className="inline-flex items-center px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl font-bold transition-colors">
                                View Payout History
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </HubLayout>
    );
}
