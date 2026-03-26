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
    Schema::create('emprunts', function (Blueprint $table) {
        $table->id();
        $table->foreignId('reservation_id')->constrained()->onDelete('cascade');
        $table->foreignId('equipement_id')->constrained()->onDelete('cascade');
        $table->dateTime('date_emprunt');
        $table->dateTime('date_retour_prevue');
        $table->dateTime('date_retour_reelle')->nullable();
        $table->text('commentaire_retour')->nullable();
        $table->decimal('penalite', 8, 2)->default(0);
        $table->enum('etat_retour', ['BON', 'ABIME', 'PERDU'])->nullable();
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('emprunts');
    }
};
