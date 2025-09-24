<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\Validator;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Http\Exceptions\HttpResponseException;
use Illuminate\Validation\Rule;
use Symfony\Component\HttpFoundation\Response;

class DeleteLinkRequest extends FormRequest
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
            // 'title' => 'required|string|max:100|exists:links,title',
            'url' => 'required|url|max:255|exists:links,url',
            // 'order' => 'required|integer',
            // 'is_active' => 'required|boolean',
        ];
    }

    public function messages()
    {
        return [
            // 'title.required' => 'El campo título es obligatorio.',
            // 'title.string' => 'El título debe ser una cadena de texto.',
            // 'title.exists' => 'No existe ningún link con este título.',
            // 'title.max' => 'El título no puede tener más de 100 caracteres.',
            'url.required' => 'El campo URL es obligatorio.',
            'url.url' => 'El campo URL debe ser una dirección válida.',
            'url.max' => 'La URL no puede tener más de 255 caracteres.',
            'url.exists' => 'Esta URL no existe.',
            // 'order.required' => 'El campo orden es obligatorio.',
            // 'order.integer' => 'El orden debe ser un número entero.',
            // 'is_active.required' => 'El campo estado activo es obligatorio.',
            // 'is_active.boolean' => 'El estado activo debe ser verdadero o falso.',
            // 'user_id.required' => 'El campo ID de usuario es obligatorio.',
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
