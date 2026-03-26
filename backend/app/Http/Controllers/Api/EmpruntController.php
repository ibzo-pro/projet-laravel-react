<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Emprunt;
use App\Models\Reservation;
use App\Models\Equipement;
use Illuminate\Http\Request;

class EmpruntController extends Controller
{
    public function index()
    {
        $emprunts = Emprunt::with([
            'reservation.membre.user',
            'equipement'
        ])
        ->orderBy('created_at', 'desc')
        ->paginate(15);

        return response()->json($emprunts);
    }

    // Admin — créer un emprunt depuis une réservation confirmée
    public function store(Request $request)
    {
        $request->validate([
            'reservation_id'    => 'required|exists:reservations,id',
            'date_retour_prevue' => 'required|date|after:now',
        ]);

        $reservation = Reservation::findOrFail($request->reservation_id);

        if ($reservation->statut !== 'CONFIRMEE') {
            return response()->json([
                'message' => 'La réservation doit être confirmée.'
            ], 422);
        }

        $emprunt = Emprunt::create([
            'reservation_id'    => $reservation->id,
            'equipement_id'     => $reservation->equipement_id,
            'date_emprunt'      => now(),
            'date_retour_prevue' => $request->date_retour_prevue,
        ]);

        // Met à jour le statut de la réservation
        $reservation->update(['statut' => 'EMPRUNTEE']);

        // Met à jour la quantité disponible
        $equipement = Equipement::find($reservation->equipement_id);
        $equipement->decrement('quantite_disponible');

        return response()->json([
            'message' => 'Emprunt enregistré',
            'emprunt' => $emprunt->load('reservation.membre.user', 'equipement')
        ], 201);
    }

    // Admin — enregistrer le retour
    public function retour(Request $request, $id)
    {
        $request->validate([
            'etat_retour'       => 'required|in:BON,ABIME,PERDU',
            'commentaire_retour' => 'nullable|string',
        ]);

        $emprunt = Emprunt::findOrFail($id);

        if ($emprunt->date_retour_reelle) {
            return response()->json([
                'message' => 'Ce retour a déjà été enregistré.'
            ], 422);
        }

        $dateRetour = now();
        $penalite   = 0;

        // Calcul pénalité si retard
        if ($dateRetour->gt($emprunt->date_retour_prevue)) {
            $joursRetard = $emprunt->date_retour_prevue->diffInDays($dateRetour);
            $penalite    = $joursRetard * 500; // 500 FCFA par jour
        }

        // Pénalité supplémentaire si abîmé ou perdu
        if ($request->etat_retour === 'ABIME') $penalite += 5000;
        if ($request->etat_retour === 'PERDU')  $penalite += 20000;

        $emprunt->update([
            'date_retour_reelle'  => $dateRetour,
            'etat_retour'         => $request->etat_retour,
            'commentaire_retour'  => $request->commentaire_retour,
            'penalite'            => $penalite,
        ]);

        // Met à jour réservation et quantité
        $emprunt->reservation->update(['statut' => 'TERMINEE']);
        $emprunt->equipement->increment('quantite_disponible');

        return response()->json([
            'message' => 'Retour enregistré',
            'emprunt' => $emprunt,
            'penalite' => $penalite
        ]);
    }
}