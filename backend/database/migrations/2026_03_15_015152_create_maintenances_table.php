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
    Schema::create('maintenances', function (Blueprint $table) {
        $table->id();
        $table->foreignId('equipement_id')->constrained()->onDelete('cascade');
        $table->foreignId('administrateur_id')->constrained()->onDelete('cascade');
        $table->date('date_debut');
        $table->date('date_fin_prevue');
        $table->text('description');
        $table->decimal('cout', 8, 2)->default(0);
        $table->enum('statut', ['EN_COURS', 'TERMINEE'])->default('EN_COURS');
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('maintenances');
    }
};
