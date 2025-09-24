<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\Validator;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Http\Exceptions\HttpResponseException;
use Illuminate\Validation\Rule;
use Symfony\Component\HttpFoundation\Response;

class LinkRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'social_media' => 'required|string|max:50',
            'title' => 'required|string|max:100',
            'url' => 'required|url|max:255|unique:links,url',
            // 'order' => [
            //     'required',
            //     'integer',
            //     Rule::unique('links')->where(function ($query) {
            //         return $query->where('user_id', auth()->id());
            //     })
            // ],
            'is_active' => 'required|boolean',
        ];
    }

    public function messages()
    {
        return [
            "social_media.required" => 'El campo red social es obligatorio.',
            "social_media.string" => 'La red social debe ser una cadena de texto.',
            "social_media.max" => 'La red social no puede tener más de 50 caracteres.',
            'title.required' => 'El campo título es obligatorio.',
            'title.string' => 'El título debe ser una cadena de texto.',
            'title.max' => 'El título no puede tener más de 100 caracteres.',
            'url.required' => 'El campo URL es obligatorio.',
            'url.url' => 'El campo URL debe ser una dirección válida.',
            'url.max' => 'La URL no puede tener más de 255 caracteres.',
            'url.unique' => 'Esta URL ya está en uso.',
            // 'order.required' => 'El campo orden es obligatorio.',
            // 'order.integer' => 'El orden debe ser un número entero.',
            // 'order.unique' => 'El orden debe ser único para cada usuario.',
            'is_active.required' => 'El campo estado activo es obligatorio.',
            'is_active.boolean' => 'El estado activo debe ser verdadero o falso.',
        ];
    }

    protected function failedValidation(Validator $validator)
    {
        throw new HttpResponseException(response()->json([
            'message' => 'Error de validación',
            'errors' => $validator->errors(),
        ], Response::HTTP_UNPROCESSABLE_ENTITY));
    }
}
