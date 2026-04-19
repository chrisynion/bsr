<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckInstallation
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $isInstalled = env('APP_INSTALLED', false);
        
        // Prevent infinite loops and allow accessing install wizard
        $isInstallingRoute = $request->is('install') || $request->is('install/*');

        if (!$isInstalled && !$isInstallingRoute) {
            return redirect()->route('install.welcome');
        }

        // If installed, block access to installer
        if ($isInstalled && $isInstallingRoute) {
            return redirect('/');
        }

        return $next($request);
    }
}
