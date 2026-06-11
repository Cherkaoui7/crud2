<?php

use App\Http\Controllers\ItemController;
use App\Http\Controllers\ModeController;
use Illuminate\Support\Facades\Route;

Route::middleware('mode')->group(function () {
    Route::get('/items', [ItemController::class, 'index']);
    Route::post('/items', [ItemController::class, 'store']);
    Route::get('/items/{item}', [ItemController::class, 'show']);
    Route::put('/items/{item}', [ItemController::class, 'update']);
    Route::delete('/items/{item}', [ItemController::class, 'destroy']);
});

Route::get('/mode', [ModeController::class, 'get']);
Route::post('/mode', [ModeController::class, 'set']);
