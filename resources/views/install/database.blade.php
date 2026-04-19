@extends('install.layout')

@section('content')
<div class="space-y-6">
    <h2 class="text-2xl font-bold text-gray-900 mb-2">Database Connection</h2>
    <p class="text-gray-500 mb-6">
        Please enter your database connection details below. If you are not sure about these, contact your hosting provider.
    </p>

    <form method="POST" action="{{ route('install.database.save') }}" class="space-y-5">
        @csrf
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
                <label for="db_host" class="block text-sm font-medium text-gray-700">Database Host</label>
                <input type="text" name="db_host" id="db_host" value="{{ old('db_host', '127.0.0.1') }}" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-4 py-2 border">
            </div>

            <div>
                <label for="db_port" class="block text-sm font-medium text-gray-700">Database Port</label>
                <input type="text" name="db_port" id="db_port" value="{{ old('db_port', '3306') }}" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-4 py-2 border">
            </div>
        </div>

        <div>
            <label for="db_database" class="block text-sm font-medium text-gray-700">Database Name</label>
            <input type="text" name="db_database" id="db_database" value="{{ old('db_database', 'propmart') }}" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-4 py-2 border">
        </div>

        <div>
            <label for="db_username" class="block text-sm font-medium text-gray-700">Database Username</label>
            <input type="text" name="db_username" id="db_username" value="{{ old('db_username', 'root') }}" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-4 py-2 border">
        </div>

        <div>
            <label for="db_password" class="block text-sm font-medium text-gray-700">Database Password</label>
            <input type="password" name="db_password" id="db_password" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-4 py-2 border">
            <p class="mt-1 text-xs text-gray-500">Leave blank if no password is required.</p>
        </div>

        <div class="pt-6 flex justify-between items-center border-t border-gray-100">
            <a href="{{ route('install.permissions') }}" class="text-gray-500 hover:text-gray-700 font-medium">← Back</a>
            
            <button type="submit" class="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-2.5 px-6 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all">
                Save & Continue →
            </button>
        </div>
    </form>
</div>
@endsection
