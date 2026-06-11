<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ModeController extends Controller
{
    public function get(): JsonResponse
    {
        $mode = session('mode', config('app.default_mode', 'online'));
        return response()->json(['mode' => $mode]);
    }

    public function set(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'mode' => 'required|in:online,offline',
        ]);

        $mode = $validated['mode'];
        session(['mode' => $mode]);

        if ($mode === 'offline') {
            config(['database.default' => 'sqlite']);
        } else {
            config(['database.default' => env('DB_CONNECTION', 'mysql')]);
        }

        return response()->json(['mode' => $mode]);
    }
}
