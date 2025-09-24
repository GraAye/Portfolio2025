<?php

namespace App\Http\Controllers;

use App\Http\Requests\LoginRequest;
use App\Http\Requests\UserRequest;
use App\Models\User;
use App\Services\RespondWithToken;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpFoundation\Response;
use Tymon\JWTAuth\Exceptions\JWTException;
use Tymon\JWTAuth\Facades\JWTAuth;

class AuthController extends Controller
{
    public function __construct(protected RespondWithToken $respondWithToken) {}
    public function register(UserRequest $request)
    {
        try {
            $validatedData = $request->validated();

            User::create([
                'name' => $validatedData['name'],
                'email' => $validatedData['email'],
                'password' => bcrypt($validatedData['password']),
            ]);

            return response()->json([
                "message" => "El usuario " . $validatedData['name'] . " ha sido registrado correctamente.",
                "status" => "success"
            ], Response::HTTP_CREATED);
        } catch (ValidationException $e) {
            return response()->json([
                "error" => $e->errors()
            ], Response::HTTP_BAD_REQUEST);
        }
    }

    public function login(LoginRequest $request)
    {
        $validatedData = $request->validated();
        $credentials = [
            'email' => $validatedData['email'],
            'password' => $validatedData['password'],
        ];

        try {
            $token = JWTAuth::attempt($credentials); //* Se intenta crear un token con las credenciales ya validadas

            if (!$token) {
                return response()->json([
                    "message" => "Credenciales incorrectas.",
                    "status" => "error"
                ], Response::HTTP_UNAUTHORIZED);
            }

            $username = User::where('email', $validatedData['email'])->value('name');

            return $this->respondWithToken->handleToken($token);
            // return response()->json([
            //     "message" => "Bienvenido, " . $username . ".",
            //     "status" => "success"
            // ], Response::HTTP_OK);
        } catch (JWTException) {
            return response()->json([
                "message" => "No se pudo crear el token de acceso.",
                "status" => "error"
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    public function userIdentify()
    {
        $user = auth()->user(); //* Aunque marque error, esto es correcto
        return response()->json($user);
    }

    public function logout()
    {
        try {
            $token = JWTAuth::getToken();
            JWTAuth::invalidate($token);
            return response()->json([
                "message" => "Sesión cerrada correctamente.",
                "status" => "success"
            ], Response::HTTP_OK);
        } catch (JWTException $e) {
            return response()->json([
                "message" => "No se pudo cerrar la sesión.",
                "status" => "error"
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    public function refresh()
    {
        try {
            $token = JWTAuth::getToken();
            $newToken = JWTAuth::refresh($token);
            JWTAuth::invalidate($token);
            return $this->respondWithToken->handleToken($newToken);
        } catch (JWTException $e) {
            return response()->json([
                "message" => "No se pudo refrescar el token.",
                "status" => "error"
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }
}
