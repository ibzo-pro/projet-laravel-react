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
    Schema::create('reservations', function (Blueprint $table) {
        $table->id();
        $table->foreignId('membre_id')->constrained()->onDelete('cascade');
        $table->foreignId('equipement_id')->constrained()->onDelete('cascade');
        $table->dateTime('date_reservation');
        $table->dateTime('date_debut');
        $table->dateTime('date_fin');
        $table->text('commentaire')->nullable();
        $table->enum('statut', [
            'EN_ATTENTE', 'CONFIRMEE', 'EMPRUNTEE',
            'TERMINEE', 'ANNULEE', 'EN_RETARD'
        ])->default('EN_ATTENTE');
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('reservations');
    }
};
