<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Maintenance extends Model
{
    use HasFactory;

    protected $fillable = [
        'equipement_id',
        'administrateur_id',
        'date_debut',
        'date_fin_prevue',
        'description',
        'cout',
        'statut',
    ];

    protected function casts(): array
    {
        return [
            'date_debut'     => 'date',
            'date_fin_prevue' => 'date',
        ];
    }

    public function equipement()
    {
        return $this->belongsTo(Equipement::class);
    }

    public function administrateur()
    {
        return $this->belongsTo(Administrateur::class);
    }
}