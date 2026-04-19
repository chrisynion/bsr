<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PropMart Web Installer</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-50 min-h-screen font-sans text-slate-800">
    <div class="max-w-3xl mx-auto pt-16 pb-12 px-4 sm:px-6 lg:px-8">
        
        <div class="text-center mb-10">
            <h1 class="text-3xl font-extrabold text-slate-900 tracking-tight">PropMart <span class="text-indigo-600">Installer</span></h1>
            <p class="mt-2 text-slate-500">Fast, secure setup for your marketplace platform.</p>
        </div>

        <div class="bg-white shadow-xl rounded-2xl overflow-hidden border border-slate-100">
            <!-- Progress Bar/Steps -->
            <div class="bg-slate-50 border-b border-slate-100 px-6 py-4">
                <ol class="flex items-center w-full text-sm font-medium text-center text-gray-500 sm:text-base">
                    <li class="flex md:w-full items-center {{ request()->routeIs('install.welcome') ? 'text-indigo-600' : (request()->routeIs('install.*') && !request()->routeIs('install.welcome') ? 'text-green-600' : '') }} sm:after:content-[''] after:w-full after:h-1 after:border-b after:border-gray-200 after:border-1 after:hidden sm:after:inline-block after:mx-6 xl:after:mx-10">
                        <span class="flex items-center after:content-['/'] sm:after:hidden after:mx-2 after:text-gray-200">
                            @if(!request()->routeIs('install.welcome'))
                            <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4 me-2.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z"/>
                            </svg>
                            @endif
                            Welcome
                        </span>
                    </li>
                    <li class="flex md:w-full items-center {{ request()->routeIs('install.requirements') || request()->routeIs('install.permissions') ? 'text-indigo-600' : (request()->routeIs('install.database') || request()->routeIs('install.setup') || request()->routeIs('install.complete') ? 'text-green-600' : '') }} after:content-[''] after:w-full after:h-1 after:border-b after:border-gray-200 after:border-1 after:hidden sm:after:inline-block after:mx-6 xl:after:mx-10">
                        <span class="flex items-center after:content-['/'] sm:after:hidden after:mx-2 after:text-gray-200">
                            Check
                        </span>
                    </li>
                    <li class="flex md:w-full items-center {{ request()->routeIs('install.database') ? 'text-indigo-600' : (request()->routeIs('install.setup') || request()->routeIs('install.complete') ? 'text-green-600' : '') }} after:content-[''] after:w-full after:h-1 after:border-b after:border-gray-200 after:border-1 after:hidden sm:after:inline-block after:mx-6 xl:after:mx-10">
                        <span class="flex items-center after:content-['/'] sm:after:hidden after:mx-2 after:text-gray-200">
                            Database
                        </span>
                    </li>
                    <li class="flex items-center {{ request()->routeIs('install.setup') || request()->routeIs('install.complete') ? 'text-indigo-600' : '' }}">
                        <span class="flex items-center">
                            Setup
                        </span>
                    </li>
                </ol>
            </div>

            <!-- Content -->
            <div class="p-8">
                @if(session('error'))
                <div class="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-md">
                    <div class="flex">
                        <div class="flex-shrink-0">
                            <svg class="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
                            </svg>
                        </div>
                        <div class="ml-3">
                            <p class="text-sm text-red-700 font-medium">{{ session('error') }}</p>
                        </div>
                    </div>
                </div>
                @endif
                
                @yield('content')
            </div>
        </div>
        
    </div>
</body>
</html>
