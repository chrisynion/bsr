@extends('install.layout')

@section('content')
<div class="space-y-6">
    <h2 class="text-2xl font-bold text-gray-900 mb-6">Directory Permissions</h2>
    <p class="text-gray-500 mb-6">
        Laravel requires certain directories to be writable by the web server framework in order to cache settings and store user uploads.
    </p>

    <div class="bg-white border rounded-lg shadow-sm overflow-hidden">
        <ul class="divide-y divide-gray-200">
            @foreach($permissions as $folder => $isWritable)
            <li class="px-6 py-4 flex items-center justify-between">
                <div class="flex items-center">
                    <svg class="h-5 w-5 text-gray-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                    </svg>
                    <span class="font-medium text-gray-700 font-mono text-sm">{{ $folder }}</span>
                </div>
                <div>
                    @if($isWritable)
                        <span class="inline-flex items-center rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-bold text-green-700 ring-1 ring-inset ring-green-600/20">Writable</span>
                    @else
                        <span class="inline-flex items-center rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-bold text-red-700 ring-1 ring-inset ring-red-600/20">Not Writable</span>
                    @endif
                </div>
            </li>
            @endforeach
        </ul>
    </div>

    <div class="pt-6 flex justify-between items-center border-t border-gray-100">
        <a href="{{ route('install.requirements') }}" class="text-gray-500 hover:text-gray-700 font-medium">← Back</a>
        
        @if($allPassed)
            <a href="{{ route('install.database') }}" class="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-2.5 px-6 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all">
                Next Step →
            </a>
        @else
            <button disabled class="inline-flex justify-center rounded-md border border-transparent bg-gray-300 py-2.5 px-6 text-sm font-medium text-white cursor-not-allowed">
                Please fix permissions to continue
            </button>
        @endif
    </div>
</div>
@endsection
