<?php

namespace App\Http\Controllers;

use App\Models\AuthUser;
use Illuminate\Http\Request;

class ValidateUsernameController extends Controller
{
    public function validateUsername(Request $request)
    {
        $username = $request->username;
        $validate = AuthUser::where("username", $username)->exists();
        if ($validate) {
            return response()->json([
                "isUsernameAvailable" => "Username sudah dipakai"
            ], 200);
        } else {
            return response()->json([
                "isUsernameAvailable" => "Username Tersedia"
            ], 200);
        }
    }
}
