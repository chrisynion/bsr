import { Link, usePage } from '@inertiajs/react';
import { PropsWithChildren, useState } from 'react';
import { User } from '@/types';
import RoleSwitcher from '@/Components/RoleSwitcher';

interface SellerLayoutProps {
    unreadMessages?: number;
}

export default function SellerLayout({
    children,
    unreadMessages = 0,
}: PropsWithChildren<SellerLayoutProps>) {
    const { auth } = usePage<{ auth: { user: User } }>().props;
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const navItems = [
        { name: 'Dashboard', href: 'seller.dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
        { name: 'Inventory', href: 'seller.inventory', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
        { name: 'Orders', href: 'seller.orders', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
        { name: 'Messages', href: 'seller.messages', icon: 'M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z', badge: unreadMessages },
        { name: 'Reports', href: 'seller.reports', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
        { name: 'Payments', href: 'seller.payments', icon: 'M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z' },
    ];

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-indigo-700 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-300 ease-in-out`}>
                <div className="flex items-center justify-between h-16 px-4 bg-indigo-800">
                    <Link href={route('seller.dashboard')} className="text-white text-xl font-bold">
                        PropMart Seller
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
                            className={`flex items-center px-4 py-3 mt-2 text-indigo-100 rounded-lg hover:bg-indigo-600 transition-colors ${
                                route().current(item.href) ? 'bg-indigo-600' : ''
                            }`}
                        >
                            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
                            </svg>
                            {item.name}
                            {item.badge && item.badge > 0 && (
                                <span className="ml-auto bg-red-500 text-white text-xs rounded-full px-2 py-0.5">
                                    {item.badge}
                                </span>
                            )}
                        </Link>
                    ))}
                </nav>
            </aside>

            {/* Main content */}
            <div className="md:ml-64">
                {/* Top bar */}
                <header className="bg-white shadow-sm h-16 flex items-center justify-between px-4 md:px-6">
                    <button onClick={() => setSidebarOpen(true)} className="md:hidden text-gray-500">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                    <div className="flex items-center space-x-4">
                        <div className="text-right">
                            <p className="text-sm font-medium text-gray-900">{auth.user.name}</p>
                            <p className="text-xs text-gray-500">{auth.user.business_name || 'Seller'}</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                            <span className="text-indigo-600 font-medium">
                                {auth.user.name?.charAt(0).toUpperCase() || 'S'}
                            </span>
                        </div>
                        <RoleSwitcher user={auth.user} />
                        <Link
                            href={route('logout')}
                            method="post"
                            as="button"
                            className="text-gray-500 hover:text-red-600 text-sm"
                        >
                            Logout
                        </Link>
                    </div>
                </header>

                {/* Page content */}
                <main className="p-4 md:p-6">
                    {children}
                </main>
            </div>

            {/* Backdrop */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black bg-opacity-50 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}
        </div>
    );
}

