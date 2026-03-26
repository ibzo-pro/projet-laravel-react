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
    Schema::create('equipements', function (Blueprint $table) {
        $table->id();
        $table->string('nom');
        $table->text('description')->nullable();
        $table->string('photo_url')->nullable();
        $table->integer('quantite_totale')->default(1);
        $table->integer('quantite_disponible')->default(1);
        $table->decimal('prix_location_jour', 8, 2)->default(0);
        $table->string('type');
        $table->enum('etat', ['NEUF', 'BON', 'USE', 'MAINTENANCE'])->default('BON');
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('equipements');
    }
};
