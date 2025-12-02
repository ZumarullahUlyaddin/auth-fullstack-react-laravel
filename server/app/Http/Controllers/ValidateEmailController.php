<?php

namespace App\Http\Controllers;

use App\Models\AuthUser;
use Illuminate\Http\Request;

class ValidateEmailController extends Controller
{
    public function validateEmail(Request $request)
    {
        $email = $request->email;
        $exists = AuthUser::where("email", $email)->exists();
        if ($exists) {
            return response()->json([
                "isEmailAvailable" => "Email sudah dipakai"
            ], 200);
        } else {
            return response()->json([
                "isEmailAvailable" => "Email tersedia"
            ], 200);
        }
    }
}
