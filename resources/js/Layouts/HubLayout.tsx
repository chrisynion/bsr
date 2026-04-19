import { Link, usePage } from '@inertiajs/react';
import { PropsWithChildren, useState } from 'react';
import { User, ExchangeHub } from '@/types';
import RoleSwitcher from '@/Components/RoleSwitcher';

interface HubLayoutProps {
    unreadMessages?: number;
}

export default function HubLayout({
    children,
    unreadMessages = 0,
}: PropsWithChildren<HubLayoutProps>) {
    const { auth } = usePage<{ auth: { user: User } }>().props;
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const navItems = [
        { name: 'Hub Dashboard', href: 'hub.dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
        { name: 'Scan QR / Verify', href: 'hub.scan', icon: 'M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z' },
        { name: 'Drop-offs (Inbound)', href: 'hub.inbound', icon: 'M19 14l-7 7m0 0l-7-7m7 7V3' },
        { name: 'Pick-ups (Outbound)', href: 'hub.outbound', icon: 'M5 10l7-7m0 0l7 7m-7-7v18' },
        { name: 'Earnings Log', href: 'hub.earnings', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
    ];

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-emerald-700 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-300 ease-in-out`}>
                <div className="flex items-center justify-between h-16 px-4 bg-emerald-800">
                    <Link href={route('hub.dashboard')} className="flex items-center space-x-2 text-white text-xl font-bold">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        <span>Hub Console</span>
                    </Link>
                    <button onClick={() => setSidebarOpen(false)} className="md:hidden text-white">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <nav className="mt-6 px-3">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={route(item.href)}
                            className={`flex items-center px-4 py-3 mt-2 text-emerald-100 rounded-lg hover:bg-emerald-600 transition-colors ${
                                route().current(item.href) ? 'bg-emerald-600 font-bold text-white shadow-sm' : ''
                            }`}
                        >
                            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
                            </svg>
                            {item.name}
                        </Link>
                    ))}
                    <div className="pt-8 mt-8 border-t border-emerald-600/50">
                        <Link
                            href={route('buyer.marketplace')}
                            className="flex items-center px-4 py-3 mt-2 text-emerald-100 rounded-lg hover:bg-emerald-600 transition-colors"
                        >
                            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Exit to Marketplace
                        </Link>
                    </div>
                </nav>
            </aside>

            {/* Main content */}
            <div className="md:ml-64 flex flex-col min-h-screen">
                <header className="bg-white shadow-sm h-16 flex items-center justify-between px-4 md:px-6 sticky top-0 z-40">
                    <button onClick={() => setSidebarOpen(true)} className="md:hidden text-slate-500">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                    <div className="flex items-center space-x-4 ml-auto">
                        <div className="text-right">
                            <p className="text-sm font-bold text-slate-900">{auth.user.name}</p>
                            <p className="text-xs font-semibold text-emerald-600">Hub Manager</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center border border-emerald-200">
                            <span className="text-emerald-700 font-bold">
                                {auth.user.name?.charAt(0).toUpperCase() || 'H'}
                            </span>
                        </div>
                        <RoleSwitcher user={auth.user} />
                        <Link
                            href={route('logout')}
                            method="post"
                            as="button"
                            className="text-slate-500 hover:text-red-600 text-sm font-semibold ml-2 border-l border-slate-200 pl-4"
                        >
                            Logout
                        </Link>
                    </div>
                </header>

                <main className="p-4 md:p-6 flex-1">
                    {children}
                </main>
            </div>

            {/* Backdrop */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm md:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}
        </div>
    );
}
