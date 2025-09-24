<?php

namespace App\Services;

class RespondWithToken
{
    public function handleToken($token)
    {
        return response()->json([
            'token' => $token,
            'token_type' => 'bearer',
            'expires_in' => auth()->factory()->getTTL() * 60, // Aunque marque error, esto es correcto
        ], 200);
    }
}
