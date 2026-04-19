import { Head, router, usePage } from '@inertiajs/react';
import SellerLayout from '@/Layouts/SellerLayout';
import { Message, Product, User } from '@/types';
import { useState, useEffect, useRef } from 'react';

interface Conversation {
    product: Product;
    other_user: User;
    last_message: Message;
    unread_count: number;
}

interface Props {
    conversations: Conversation[];
    selectedMessages: Message[] | null;
}

export default function Messages({ conversations, selectedMessages }: Props) {
    const { auth } = usePage<{ auth: { user: User } }>().props;
    const [newMessage, setNewMessage] = useState('');
    const [selectedConv, setSelectedConv] = useState<{ buyerId: number; productId: number } | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [selectedMessages]);

    const selectConversation = (buyerId: number, productId: number) => {
        setSelectedConv({ buyerId, productId });
        router.get(route('seller.messages'), { buyer_id: buyerId, product_id: productId }, { preserveState: true });
    };

    const sendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim() || !selectedConv) return;

        router.post(route('seller.messages.store'), {
            receiver_id: selectedConv.buyerId,
            product_id: selectedConv.productId,
            message: newMessage,
        }, {
            onSuccess: () => setNewMessage(''),
            preserveScroll: true,
        });
    };

    const totalUnread = conversations.reduce((sum, c) => sum + c.unread_count, 0);

    return (
        <SellerLayout unreadMessages={totalUnread}>
            <Head title="Messages - PropMart" />

            <h1 className="text-2xl font-bold text-gray-900 mb-6">Messages</h1>

            <div className="bg-white rounded-lg shadow-sm overflow-hidden" style={{ height: 'calc(100vh - 200px)' }}>
                <div className="flex h-full">
                    {/* Conversations List */}
                    <div className="w-1/3 border-r overflow-y-auto">
                        {conversations.length === 0 ? (
                            <div className="p-4 text-center text-gray-500">No conversations yet</div>
                        ) : (
                            conversations.map((conv, i) => (
                                <button
                                    key={i}
                                    onClick={() => selectConversation(conv.other_user.id, conv.product.id)}
                                    className={`w-full p-4 text-left border-b hover:bg-gray-50 ${
                                        selectedConv?.buyerId === conv.other_user.id && selectedConv?.productId === conv.product.id ? 'bg-indigo-50' : ''
                                    }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                                            <span className="text-green-600 font-medium">{conv.other_user.name?.charAt(0).toUpperCase()}</span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-center">
                                                <p className="font-medium text-gray-900 truncate">{conv.other_user.name}</p>
                                                {conv.unread_count > 0 && (
                                                    <span className="bg-indigo-600 text-white text-xs rounded-full px-2 py-0.5">{conv.unread_count}</span>
                                                )}
                                            </div>
                                            <p className="text-sm text-gray-500 truncate">{conv.product.title}</p>
                                            <p className="text-xs text-gray-400 truncate">{conv.last_message.message}</p>
                                        </div>
                                    </div>
                                </button>
                            ))
                        )}
                    </div>

                    {/* Chat Area */}
                    <div className="flex-1 flex flex-col">
                        {selectedMessages ? (
                            <>
                                {/* Messages */}
                                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                                    {selectedMessages.map((msg) => (
                                        <div key={msg.id} className={`flex ${msg.sender_id === auth.user.id ? 'justify-end' : 'justify-start'}`}>
                                            <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                                                msg.sender_id === auth.user.id ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-900'
                                            }`}>
                                                <p>{msg.message}</p>
                                                <p className={`text-xs mt-1 ${msg.sender_id === auth.user.id ? 'text-indigo-200' : 'text-gray-400'}`}>
                                                    {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                    <div ref={messagesEndRef} />
                                </div>

                                {/* Input */}
                                <form onSubmit={sendMessage} className="p-4 border-t">
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={newMessage}
                                            onChange={(e) => setNewMessage(e.target.value)}
                                            placeholder="Type a message..."
                                            className="flex-1 rounded-lg border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                                        />
                                        <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700">
                                            Send
                                        </button>
                                    </div>
                                </form>
                            </>
                        ) : (
                            <div className="flex-1 flex items-center justify-center text-gray-500">
                                <div className="text-center">
                                    <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                                    </svg>
                                    <p>Select a conversation to start messaging</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </SellerLayout>
    );
}

