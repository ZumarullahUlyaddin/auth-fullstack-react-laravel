<?php

use App\Http\Controllers\UserController;
use App\Http\Controllers\ValidateEmailController;
use App\Http\Controllers\ValidateUsernameController;
use Illuminate\Support\Facades\Route;

Route::post("/createuser", [UserController::class, "create"]);
Route::post("/validateusername", [ValidateUsernameController::class, "validateUsername"]);
Route::post("/validateemail", [ValidateEmailController::class, "validateEmail"]);