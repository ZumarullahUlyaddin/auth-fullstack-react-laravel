<?php

namespace App\Http\Controllers;

use App\Models\AuthUser;
use Illuminate\Http\Request;

class UserController extends Controller
{
    public function create(Request $request)
    {
        $data = $request->validate([
            "username" => "required|string|max:20|unique:authusers,username",
            "email" => "required|string|unique:authusers,email",
            "password" => "required|string|min:4"
        ]);
        $user = AuthUser::create([
            "username" => $data["username"],
            "email" => $data["email"],
            "password"=>$data["password"]
        ]);
        return response()->json([
            "data"=>$user,
        ], 201);
    }
}
