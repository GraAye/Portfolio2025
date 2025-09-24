<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('links', function (Blueprint $table) {
            $table->unsignedBigInteger('user_id'); //* El ID por defecto es un big int
            $table->foreign('user_id')
                ->references('id')
                ->on('users')
                ->onDelete('cascade'); //* Elimina los links si se elimina el usuario

            //* Restricción única compuesta
            $table->unique(['user_id', 'order']); //! Asegura que un usuario no pueda tener dos enlaces con el mismo orden
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('links', function (Blueprint $table) {
            $table->dropForeign(['user_id']);
            $table->dropColumn('user_id');
        });
    }
};
