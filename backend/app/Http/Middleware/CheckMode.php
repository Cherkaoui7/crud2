<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckMode
{
    public function handle(Request $request, Closure $next): Response
    {
        $mode = session('mode', config('app.default_mode', 'online'));

        if ($mode === 'offline') {
            config(['database.default' => 'sqlite']);
        } else {
            config(['database.default' => env('DB_CONNECTION', 'mysql')]);
        }

        return $next($request);
    }
}
