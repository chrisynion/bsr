@extends('install.layout')

@section('content')
<div class="text-center space-y-6">
    <div class="inline-flex items-center justify-center w-24 h-24 rounded-full bg-indigo-50 text-indigo-600 mb-4">
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" class="w-12 h-12">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
        </svg>
    </div>
    
    <h2 class="text-2xl font-bold text-gray-900">Welcome to PropMart Installation</h2>
    <p class="text-gray-500 max-w-lg mx-auto">
        This wizard will guide you through the process of setting up your marketplace. 
        Before we begin, we need to ensure your server meets the necessary requirements.
    </p>

    <div class="pt-6">
        <a href="{{ route('install.requirements') }}" class="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-3 px-8 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all">
            Start Installation →
        </a>
    </div>
</div>
@endsection
