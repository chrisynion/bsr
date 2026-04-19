import BuyerLayout from '@/Layouts/BuyerLayout';
import SellerLayout from '@/Layouts/SellerLayout';
import { PageProps } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import DeleteUserForm from './Partials/DeleteUserForm';

export default function Edit({
    mustVerifyEmail,
    status,
}: PageProps<{ mustVerifyEmail: boolean; status?: string }>) {
    const { auth } = usePage<PageProps>().props;
    const Layout = auth.user.current_mode === 'seller' ? SellerLayout : BuyerLayout;

    return (
        <Layout>
            <Head title="Profile" />
            
            <div className="max-w-4xl mx-auto space-y-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Profile Settings</h1>
                    <p className="mt-2 text-gray-600">Manage your account information and security preferences.</p>
                </div>

                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                    <UpdateProfileInformationForm
                        mustVerifyEmail={mustVerifyEmail}
                        status={status}
                        className="max-w-2xl"
                    />
                </div>

                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                    <UpdatePasswordForm className="max-w-2xl" />
                </div>

                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                    <DeleteUserForm className="max-w-2xl" />
                </div>
            </div>
        </Layout>
    );
}
