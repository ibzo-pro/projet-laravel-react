<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Reservation extends Model
{
    use HasFactory;

    protected $fillable = [
        'membre_id',
        'equipement_id',
        'date_reservation',
        'date_debut',
        'date_fin',
        'commentaire',
        'statut',
    ];

    protected function casts(): array
    {
        return [
            'date_reservation' => 'datetime',
            'date_debut'       => 'datetime',
            'date_fin'         => 'datetime',
        ];
    }

    public function membre()
    {
        return $this->belongsTo(Membre::class);
    }

    public function equipement()
    {
        return $this->belongsTo(Equipement::class);
    }

    public function emprunt()
    {
        return $this->hasOne(Emprunt::class);
    }

    // Calcule la durée en jours
    public function calculerDuree()
    {
        return $this->date_debut->diffInDays($this->date_fin);
    }

    // Calcule le montant total
    public function calculerMontant()
    {
        return $this->calculerDuree() * $this->equipement->prix_location_jour;
    }
}