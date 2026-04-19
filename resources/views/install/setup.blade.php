@extends('install.layout')

@section('content')
<div class="space-y-6">
    <h2 class="text-2xl font-bold text-gray-900 mb-2">Final Setup</h2>
    <p class="text-gray-500 mb-6">
        Database connection successful! Now, let's set up the system and create your administrator account.
    </p>

    <form method="POST" action="{{ route('install.setup.run') }}" class="space-y-5" onsubmit="document.getElementById('installBtn').innerHTML = 'Installing... Please wait'; document.getElementById('installBtn').disabled = true;">
        @csrf
        
        <div class="bg-indigo-50 rounded-lg p-5 border border-indigo-100 mb-6">
            <h3 class="text-lg font-medium text-indigo-900 mb-4">Administrator Account</h3>
            
            <div class="space-y-4">
                <div>
                    <label for="admin_name" class="block text-sm font-medium text-gray-700">Full Name</label>
                    <input type="text" name="admin_name" id="admin_name" value="{{ old('admin_name') }}" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-4 py-2 border">
                </div>

                <div>
                    <label for="admin_email" class="block text-sm font-medium text-gray-700">Email Address (Login ID)</label>
                    <input type="email" name="admin_email" id="admin_email" value="{{ old('admin_email') }}" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-4 py-2 border">
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label for="admin_password" class="block text-sm font-medium text-gray-700">Password</label>
                        <input type="password" name="admin_password" id="admin_password" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-4 py-2 border">
                    </div>

                    <div>
                        <label for="admin_password_confirmation" class="block text-sm font-medium text-gray-700">Confirm Password</label>
                        <input type="password" name="admin_password_confirmation" id="admin_password_confirmation" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-4 py-2 border">
                    </div>
                </div>
            </div>
        </div>

        <div class="bg-white rounded-lg p-5 border border-gray-200">
            <h3 class="text-lg font-medium text-gray-900 mb-3">Installation Options</h3>
            <div class="flex items-start">
                <div class="flex h-5 items-center">
                    <input id="install_dummy_data" name="install_dummy_data" type="checkbox" value="1" class="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500">
                </div>
                <div class="ml-3 text-sm">
                    <label for="install_dummy_data" class="font-medium text-gray-700">Install Dummy Data</label>
                    <p class="text-gray-500">Check this box to populate the marketplace with sample products, categories, fake users, and test orders. Useful for testing.</p>
                </div>
            </div>
        </div>

        <div class="pt-6 flex justify-between items-center border-t border-gray-100">
            <a href="{{ route('install.database') }}" class="text-gray-500 hover:text-gray-700 font-medium">← Back</a>
            
            <button id="installBtn" type="submit" class="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-3 px-8 text-base font-bold text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all">
                Run Installation 🚀
            </button>
        </div>
    </form>
</div>
@endsection
