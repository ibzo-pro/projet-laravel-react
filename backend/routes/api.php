<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\EquipementController;
use App\Http\Controllers\Api\ReservationController;
use App\Http\Controllers\Api\EmpruntController;
use App\Http\Controllers\Api\MaintenanceController;
use Illuminate\Support\Facades\Route;

// Routes publiques
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login',    [AuthController::class, 'login']);

// Routes protégées (connecté)
Route::middleware('auth:sanctum')->group(function () {

    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me',      [AuthController::class, 'me']);

    // Routes Membre
    Route::middleware('role:membre')->group(function () {
        Route::get('/reservations/mes',          [ReservationController::class, 'mesReservations']);
        Route::post('/reservations',             [ReservationController::class, 'store']);
        Route::put('/reservations/{id}/annuler', [ReservationController::class, 'annuler']);
    });

    // Routes Admin
    Route::middleware('role:admin')->group(function () {
        Route::post('/equipements',                [EquipementController::class, 'store']);
        Route::put('/equipements/{id}',            [EquipementController::class, 'update']);
        Route::delete('/equipements/{id}',         [EquipementController::class, 'destroy']);

        Route::get('/reservations',                [ReservationController::class, 'index']);
        Route::put('/reservations/{id}/confirmer', [ReservationController::class, 'confirmer']);

        Route::get('/emprunts',                    [EmpruntController::class, 'index']);
        Route::post('/emprunts',                   [EmpruntController::class, 'store']);
        Route::put('/emprunts/{id}/retour',        [EmpruntController::class, 'retour']);

        Route::get('/maintenances',                [MaintenanceController::class, 'index']);
        Route::post('/maintenances',               [MaintenanceController::class, 'store']);
        Route::put('/maintenances/{id}',           [MaintenanceController::class, 'update']);
    });

    // Routes accessibles à tous les connectés
    Route::get('/equipements',      [EquipementController::class, 'index']);
    Route::get('/equipements/{id}', [EquipementController::class, 'show']);
});