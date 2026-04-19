import { Link, router, usePage } from '@inertiajs/react';
import { User } from '@/types';
import { useState } from 'react';

interface RoleSwitcherProps {
    user: User;
    className?: string;
}

export default function RoleSwitcher({ user, className = '' }: RoleSwitcherProps) {
    const [isOpen, setIsOpen] = useState(false);
    
    const handleSwitchRole = (mode: 'buyer' | 'seller') => {
        if (mode === 'seller' && user.can_sell) {
            router.post(route('switch.seller'));
        } else if (mode === 'buyer' && user.can_buy) {
            router.post(route('switch.buyer'));
        }
        setIsOpen(false);
    };

    const handleBecomeSeller = () => {
        if (confirm('Would you like to become a seller? This will allow you to list and sell products.')) {
            router.post(route('become.seller'));
        }
        setIsOpen(false);
    };

    // Show current mode badge
    const getCurrentModeBadge = () => {
        if (user.can_buy && user.can_sell) {
            return (
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    user.current_mode === 'seller' 
                        ? 'bg-purple-100 text-purple-800' 
                        : 'bg-blue-100 text-blue-800'
                }`}>
                    {user.current_mode === 'seller' ? '🏪 Seller' : '🛒 Buyer'}
                </span>
            );
        } else if (user.can_sell) {
            return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">🏪 Seller</span>;
        } else {
            return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">🛒 Buyer</span>;
        }
    };

    return (
        <div className={`relative ${className}`}>
            {/* Current Mode Badge */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center space-x-2 hover:bg-gray-50 rounded-lg p-2 transition-colors"
            >
                {getCurrentModeBadge()}
                {(user.can_buy && user.can_sell) && (
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                )}
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 z-50">
                    <div className="py-1">
                        {/* Switch Options */}
                        {user.current_mode !== 'buyer' && (
                            <button
                                onClick={() => handleSwitchRole('buyer')}
                                className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                                <span className="mr-2">🛒</span>
                                Switch to Buyer Mode
                            </button>
                        )}
                        {user.current_mode !== 'seller' && (
                            <button
                                onClick={() => handleSwitchRole('seller')}
                                className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                                <span className="mr-2">🏪</span>
                                Switch to Seller Mode
                            </button>
                        )}
                        
                        {user.is_admin && (
                            <Link
                                href={route('admin.dashboard')}
                                className="flex items-center w-full px-4 py-2 text-sm text-indigo-700 hover:bg-indigo-50 font-bold"
                            >
                                <span className="mr-2">🛡️</span>
                                Admin Panel
                            </Link>
                        )}
                        
                        {/* Hub Operations Link */}
                        {user.is_hub_partner && (
                            <Link
                                href={route('hub.dashboard')}
                                className="flex items-center w-full px-4 py-2 text-sm text-emerald-700 hover:bg-emerald-50 font-bold border-t border-gray-100"
                            >
                                <span className="mr-2">📍</span>
                                Hub Operations
                            </Link>
                        )}
                    </div>
                </div>
            )}

            {/* Click outside to close */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsOpen(false)}
                />
            )}
        </div>
    );
}
