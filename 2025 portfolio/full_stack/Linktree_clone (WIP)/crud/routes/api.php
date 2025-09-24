<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\LinksController;
use Illuminate\Support\Facades\Route;

Route::get('/test', function () {
    return response()->json([
        'message' => 'API de prueba funcionando correctamente',
        'status' => 'success'
    ]);
});

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login'])
    ->name("login");

Route::middleware('jwt.auth')->group(function () {
    Route::get('/user', [AuthController::class, 'userIdentify']);
    Route::get('/logout', [AuthController::class, 'logout']);
    Route::post('/refresh', [AuthController::class, 'refresh']);

    Route::post('/storeLinks', [LinksController::class, 'createLinks']);
    Route::delete('/deleteLink', [LinksController::class, 'deleteLinks']);
    Route::get('/links', [LinksController::class, 'showLinksByUser']);
});
