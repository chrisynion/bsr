@extends('install.layout')

@section('content')
<div class="text-center space-y-6">
    <div class="inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-50 text-green-600 mb-4">
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" class="w-12 h-12">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
    </div>
    
    <h2 class="text-3xl font-bold text-gray-900">Installation Complete! 🎉</h2>
    <p class="text-gray-500 max-w-lg mx-auto">
        PropMart has been successfully installed on your server. Your database is configured, and your admin account is ready.
    </p>

    <div class="bg-gray-50 rounded-lg p-6 max-w-md mx-auto text-left border border-gray-100">
        <h4 class="font-bold text-gray-900 mb-2">Next Steps:</h4>
        <ul class="text-sm text-gray-600 space-y-2 list-disc list-inside">
            <li>Log in using the administrator email and password you just created.</li>
            <li>Configure your payment gateways in the admin dashboard.</li>
            <li>Update your platform logo and settings.</li>
        </ul>
    </div>

    <div class="pt-6">
        <a href="{{ route('login') }}" class="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-3 px-10 text-base font-bold text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all">
            Go to Login
        </a>
    </div>
</div>
@endsection
