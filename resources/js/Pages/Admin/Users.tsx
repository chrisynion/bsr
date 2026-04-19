import AdminLayout from '@/Layouts/AdminLayout';
import { Head, router, useForm } from '@inertiajs/react';
import { User } from '@/types';
import { useState } from 'react';
import Modal from '@/Components/Modal';
import TextInput from '@/Components/TextInput';
import InputLabel from '@/Components/InputLabel';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';

interface Props {
    users: User[];
}

export default function Users({ users }: Props) {
    const [editingUser, setEditingUser] = useState<User | null>(null);

    const { data, setData, patch, processing, errors, reset } = useForm({
        name: '',
        email: '',
        role: 'buyer',
        verified: false,
    });

    const handleTogglePartner = (userId: number) => {
        router.patch(route('admin.users.toggle-partner', userId));
    };

    const handleEdit = (user: User) => {
        setEditingUser(user);
        setData({
            name: user.name,
            email: user.email || '',
            role: user.is_admin ? 'admin' : 'buyer',
            verified: user.verified || false,
        });
    };

    const closeModal = () => {
        setEditingUser(null);
        reset();
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingUser) return;

        patch(route('admin.users.update', editingUser.id), {
            onSuccess: () => closeModal(),
        });
    };

    return (
        <AdminLayout>
            <Head title="User Management" />

            <div className="space-y-6">
                <div className="flex justify-between items-end">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900">User Management</h2>
                        <p className="text-slate-500">View and manage platform members and roles.</p>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th className="px-6 py-4 text-sm font-bold text-slate-700">User</th>
                                <th className="px-6 py-4 text-sm font-bold text-slate-700">Capabilities</th>
                                <th className="px-6 py-4 text-sm font-bold text-slate-700">Mode</th>
                                <th className="px-6 py-4 text-sm font-bold text-slate-700">Hub Partner</th>
                                <th className="px-6 py-4 text-sm font-bold text-slate-700 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {users.map((user) => (
                                <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-sm">
                                                {user.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-slate-900">{user.name}</p>
                                                <p className="text-xs text-slate-500">{user.email || user.username}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-wrap gap-1">
                                            {user.can_buy && (
                                                <span className="px-2 py-0.5 text-[10px] font-bold bg-indigo-50 text-indigo-700 rounded-full border border-indigo-100">Buyer</span>
                                            )}
                                            {user.can_sell && (
                                                <span className="px-2 py-0.5 text-[10px] font-bold bg-amber-50 text-amber-700 rounded-full border border-amber-100">Seller</span>
                                            )}
                                            {user.is_admin && (
                                                <span className="px-2 py-0.5 text-[10px] font-bold bg-red-50 text-red-700 rounded-full border border-red-100">Admin</span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-xs font-medium text-slate-700 capitalize italic">{user.current_mode}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <button 
                                            onClick={() => handleTogglePartner(user.id)}
                                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${user.is_hub_partner ? 'bg-indigo-600' : 'bg-slate-200'}`}
                                        >
                                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${user.is_hub_partner ? 'translate-x-6' : 'translate-x-1'}`} />
                                        </button>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button 
                                            onClick={() => handleEdit(user)}
                                            className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
                                        >
                                            Edit
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <Modal show={editingUser !== null} onClose={closeModal}>
                <form onSubmit={submit} className="p-6">
                    <h2 className="text-lg font-bold text-slate-900">Edit User: {editingUser?.name}</h2>
                    
                    <div className="mt-6">
                        <InputLabel htmlFor="name" value="Name" />
                        <TextInput
                            id="name"
                            className="mt-1 block w-full"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            required
                        />
                        <InputError message={errors.name} className="mt-2" />
                    </div>

                    <div className="mt-4">
                        <InputLabel htmlFor="email" value="Email" />
                        <TextInput
                            id="email"
                            type="email"
                            className="mt-1 block w-full"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                        />
                        <InputError message={errors.email} className="mt-2" />
                    </div>

                    <div className="mt-4">
                        <InputLabel htmlFor="role" value="Access Level" />
                        <select
                            id="role"
                            className="mt-1 block w-full border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                            value={data.role}
                            onChange={(e) => setData('role', e.target.value as any)}
                        >
                            <option value="buyer">Regular User</option>
                            <option value="admin">Administrator</option>
                        </select>
                        <InputError message={errors.role} className="mt-2" />
                    </div>

                    <div className="mt-4 flex items-center">
                        <input
                            type="checkbox"
                            id="verified"
                            checked={data.verified}
                            onChange={(e) => setData('verified', e.target.checked)}
                            className="rounded border-slate-300 text-indigo-600 shadow-sm focus:ring-indigo-500"
                        />
                        <label htmlFor="verified" className="ml-2 text-sm text-slate-600 font-semibold">Verified User Account</label>
                    </div>

                    <div className="mt-6 flex justify-end space-x-3">
                        <SecondaryButton onClick={closeModal}>Cancel</SecondaryButton>
                        <PrimaryButton disabled={processing}>Save Changes</PrimaryButton>
                    </div>
                </form>
            </Modal>
        </AdminLayout>
    );
}
