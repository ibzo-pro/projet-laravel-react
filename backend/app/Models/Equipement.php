<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Equipement extends Model
{
    use HasFactory;

    protected $fillable = [
        'nom',
        'description',
        'photo_url',
        'quantite_totale',
        'quantite_disponible',
        'prix_location_jour',
        'type',
        'etat',
    ];

    public function reservations()
    {
        return $this->hasMany(Reservation::class);
    }

    public function emprunts()
    {
        return $this->hasMany(Emprunt::class);
    }

    public function maintenances()
    {
        return $this->hasMany(Maintenance::class);
    }

    // Vérifie la disponibilité entre deux dates
    public function getDisponibilite($dateDebut, $dateFin)
    {
        $empruntsEnCours = $this->emprunts()
            ->whereNull('date_retour_reelle')
            ->count();

        $reservationsFutures = $this->reservations()
            ->whereIn('statut', ['EN_ATTENTE', 'CONFIRMEE'])
            ->where('date_debut', '<', $dateFin)
            ->where('date_fin', '>', $dateDebut)
            ->count();

        return ($this->quantite_totale - $empruntsEnCours - $reservationsFutures) > 0;
    }
}