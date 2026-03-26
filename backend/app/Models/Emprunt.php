<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Emprunt extends Model
{
    use HasFactory;

    protected $fillable = [
        'reservation_id',
        'equipement_id',
        'date_emprunt',
        'date_retour_prevue',
        'date_retour_reelle',
        'commentaire_retour',
        'penalite',
        'etat_retour',
    ];

    protected function casts(): array
    {
        return [
            'date_emprunt'        => 'datetime',
            'date_retour_prevue'  => 'datetime',
            'date_retour_reelle'  => 'datetime',
        ];
    }

    public function reservation()
    {
        return $this->belongsTo(Reservation::class);
    }

    public function equipement()
    {
        return $this->belongsTo(Equipement::class);
    }
}