import { Link, usePage } from '@inertiajs/react';
import { PropsWithChildren, useState } from 'react';
import { User } from '@/types';
import RoleSwitcher from '@/Components/RoleSwitcher';

export default function AdminLayout({ children }: PropsWithChildren) {
    const { auth } = usePage<{ auth: { user: User } }>().props;
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const navItems = [
        { name: 'Overview', href: 'admin.dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
        { name: 'User Management', href: 'admin.users', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' },
        { name: 'Exchange Hubs', href: 'admin.hubs', icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z' },
    ];

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Admin Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-300 ease-in-out`}>
                <div className="flex items-center justify-between h-16 px-6 bg-slate-950">
                    <Link href={route('admin.dashboard')} className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center font-bold text-white">A</div>
                        <span className="text-white text-lg font-bold tracking-tight">PropMart Admin</span>
                    </Link>
                </div>
                <nav className="mt-8 px-4 space-y-2">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={route(item.href)}
                            className={`flex items-center px-4 py-3 text-slate-300 rounded-xl hover:bg-slate-800 hover:text-white transition-all ${
                                route().current(item.href) ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : ''
                            }`}
                        >
                            <svg className="w-5 h-5 mr-3 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
                            </svg>
                            <span className="font-medium">{item.name}</span>
                        </Link>
                    ))}
                    <div className="pt-8 mt-8 border-t border-slate-800">
                        <Link
                            href={route('buyer.marketplace')}
                            className="flex items-center px-4 py-3 text-slate-400 rounded-xl hover:bg-slate-800 transition-all font-medium"
                        >
                            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Exit to Marketplace
                        </Link>
                    </div>
                </nav>
            </aside>

            {/* Main Content Area */}
            <div className="md:ml-64 min-h-screen flex flex-col">
                <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-6 sticky top-0 z-40">
                    <button onClick={() => setSidebarOpen(true)} className="md:hidden text-slate-500 p-2 hover:bg-slate-100 rounded-lg">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                    
                    <div className="flex items-center space-x-6 ml-auto">
                        <div className="flex items-center space-x-3 pr-6 border-r border-slate-200">
                            <div className="text-right">
                                <p className="text-sm font-semibold text-slate-900">{auth.user.name}</p>
                                <p className="text-xs text-slate-500">System Administrator</p>
                            </div>
                            <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center border border-indigo-200 shadow-sm">
                                <span className="text-indigo-700 font-bold text-lg">
                                    {auth.user.name?.charAt(0).toUpperCase()}
                                </span>
                            </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                            <Link
                                href={route('logout')}
                                method="post"
                                as="button"
                                className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-red-600 transition-colors"
                            >
                                Logout
                            </Link>
                        </div>
                    </div>
                </header>

                <main className="p-8 flex-1">
                    {children}
                </main>
            </div>

            {/* Mobile Backdrop */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm md:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}
        </div>
    );
}
