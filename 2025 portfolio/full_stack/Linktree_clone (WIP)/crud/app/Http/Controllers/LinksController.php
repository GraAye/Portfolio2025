<?php

namespace App\Http\Controllers;

use App\Http\Requests\DeleteLinkRequest;
use App\Http\Requests\GetLinksRequest;
use App\Http\Requests\LinkRequest;
use App\Models\Link;
use Illuminate\Http\Client\Request;
use Illuminate\Http\Exceptions\HttpResponseException;
use Symfony\Component\HttpFoundation\Response;

class LinksController extends Controller
{
    public function createLinks(LinkRequest $request)
    {
        try {
            $userId = auth()->id();
            $maxOrder = Link::where('user_id', $userId)->max('order');
            $nextOrder = is_null($maxOrder) ? 1 : $maxOrder + 1;

            $validatedData = $request->validated();

            Link::create([
                'social_media' => $validatedData['social_media'],
                'title' => $validatedData['title'],
                'url' => $validatedData['url'],
                'order' => $nextOrder,
                'is_active' => $validatedData['is_active'],
                'user_id' => $userId,
            ]);

            return response()->json([
                "message" => "El enlace ha sido creado correctamente.",
                "status" => "success"
            ], 201);
        } catch (HttpResponseException $e) {
            return response()->json([
                "error" => "Error de servidor, vuelve a intentarlo más tarde.",
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    public function deleteLinks(DeleteLinkRequest $request)
    {
        try {
            $validatedData = $request->validated();

            $link = Link::where('url', $validatedData['url'])
                ->where('user_id', auth()->id())
                ->first();

            if (!$link) {
                return response()->json([
                    "error" => "El enlace no existe o no pertenece al usuario.",
                ], Response::HTTP_NOT_FOUND);
            }

            $link->delete();

            return response()->json([
                "message" => "El enlace ha sido eliminado correctamente.",
                "status" => "success"
            ], Response::HTTP_OK);
        } catch (HttpResponseException $e) {
            return response()->json([
                "error" => "Error de servidor, vuelve a intentarlo más tarde.",
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    public function showLinksByUser()
    {
        try {
            $userId = auth()->id();
            $links = Link::where('user_id', $userId)->orderBy('order')->get();

            if ($links->isEmpty()) {
                return response()->json([
                    "message" => "No se encontraron enlaces para el usuario.",
                    "status" => "info"
                ], Response::HTTP_NOT_FOUND);
            }

            $links = $links->map(function ($link) {
                return [
                    'social_media' => $link->social_media,
                    'title' => $link->title,
                    'url' => $link->url,
                    'order' => $link->order,
                    'is_active' => $link->is_active,
                ];
            });

            return response()->json([
                "links" => $links,
                "status" => "success"
            ], Response::HTTP_OK);
        } catch (\Throwable $e) {
            return response()->json([
                "error" => "Error de servidor, vuelve a intentarlo más tarde.",
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }
}
