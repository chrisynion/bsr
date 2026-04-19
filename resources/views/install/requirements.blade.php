@extends('install.layout')

@section('content')
<div class="space-y-6">
    <h2 class="text-2xl font-bold text-gray-900 mb-6">Server Requirements</h2>
    
    <div class="bg-white border rounded-lg shadow-sm overflow-hidden">
        <ul class="divide-y divide-gray-200">
            @foreach($requirements as $item => $status)
            <li class="px-6 py-4 flex items-center justify-between">
                <div class="flex items-center">
                    <span class="font-medium text-gray-700 capitalize">{{ $item === 'php' ? 'PHP >= 8.2' : $item . ' PHP Extension' }}</span>
                </div>
                <div>
                    @if($status)
                        <span class="inline-flex items-center rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-bold text-green-700 ring-1 ring-inset ring-green-600/20">Passed</span>
                    @else
                        <span class="inline-flex items-center rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-bold text-red-700 ring-1 ring-inset ring-red-600/20">Failed</span>
                    @endif
                </div>
            </li>
            @endforeach
        </ul>
    </div>

    <div class="pt-6 flex justify-between items-center border-t border-gray-100">
        <a href="{{ route('install.welcome') }}" class="text-gray-500 hover:text-gray-700 font-medium">← Back</a>
        
        @if($allPassed)
            <a href="{{ route('install.permissions') }}" class="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-2.5 px-6 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all">
                Next Step →
            </a>
        @else
            <button disabled class="inline-flex justify-center rounded-md border border-transparent bg-gray-300 py-2.5 px-6 text-sm font-medium text-white cursor-not-allowed">
                Please fix requirements to continue
            </button>
        @endif
    </div>
</div>
@endsection
