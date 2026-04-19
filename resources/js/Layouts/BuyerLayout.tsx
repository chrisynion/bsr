import { Link, usePage } from '@inertiajs/react';
import { PropsWithChildren, useState } from 'react';
import { User } from '@/types';
import RoleSwitcher from '@/Components/RoleSwitcher';

interface BuyerLayoutProps {
    cartCount?: number;
    unreadMessages?: number;
}

export default function BuyerLayout({
    children,
    cartCount = 0,
    unreadMessages = 0,
}: PropsWithChildren<BuyerLayoutProps>) {
    const { auth } = usePage<{ auth: { user: User } }>().props;
    const [showMobileMenu, setShowMobileMenu] = useState(false);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <nav className="bg-white shadow-sm sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        {/* Logo */}
                        <div className="flex items-center">
                            <Link href={route('buyer.marketplace')} className="flex items-center">
                                <span className="text-xl font-bold text-indigo-600">PropMart</span>
                            </Link>
                        </div>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center space-x-4">
                            <Link
                                href={route('buyer.marketplace')}
                                className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium"
                            >
                                Marketplace
                            </Link>
                            <Link
                                href={route('buyer.orders')}
                                className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium"
                            >
                                My Orders
                            </Link>
                            <Link
                                href={route('buyer.saved')}
                                className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium"
                            >
                                Saved
                            </Link>
                            <Link
                                href={route('buyer.messages')}
                                className="relative text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium"
                            >
                                Messages
                                {unreadMessages > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                        {unreadMessages}
                                    </span>
                                )}
                            </Link>
                            <Link
                                href={route('buyer.cart')}
                                className="relative text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                                {cartCount > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                        {cartCount}
                                    </span>
                                )}
                            </Link>
                            <div className="relative ml-3">
                                <Link
                                    href={route('profile.edit')}
                                    className="flex items-center text-gray-700 hover:text-indigo-600"
                                >
                                    <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center">
                                        <span className="text-indigo-600 font-medium text-sm">
                                            {auth.user.name?.charAt(0).toUpperCase() || 'U'}
                                        </span>
                                    </div>
                                </Link>
                            </div>
                            <RoleSwitcher user={auth.user} className="mr-4" />
                            <Link
                                href={route('logout')}
                                method="post"
                                as="button"
                                className="text-gray-500 hover:text-red-600 text-sm"
                            >
                                Logout
                            </Link>
                        </div>

                        {/* Mobile menu button */}
                        <div className="md:hidden flex items-center">
                            <button
                                onClick={() => setShowMobileMenu(!showMobileMenu)}
                                className="text-gray-500 hover:text-gray-700 p-2"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {showMobileMenu && (
                    <div className="md:hidden border-t border-gray-200 py-2">
                        <Link href={route('buyer.marketplace')} className="block px-4 py-2 text-gray-700">Marketplace</Link>
                        <Link href={route('buyer.orders')} className="block px-4 py-2 text-gray-700">My Orders</Link>
                        <Link href={route('buyer.saved')} className="block px-4 py-2 text-gray-700">Saved</Link>
                        <Link href={route('buyer.messages')} className="block px-4 py-2 text-gray-700">Messages</Link>
                        <Link href={route('buyer.cart')} className="block px-4 py-2 text-gray-700">Cart ({cartCount})</Link>
                        <Link href={route('profile.edit')} className="block px-4 py-2 text-gray-700">Profile</Link>
                        <Link href={route('logout')} method="post" as="button" className="block w-full text-left px-4 py-2 text-red-600">Logout</Link>
                    </div>
                )}
            </nav>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                {children}
            </main>
        </div>
    );
}

