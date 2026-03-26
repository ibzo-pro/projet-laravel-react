<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Reservation;
use App\Models\Equipement;
use Illuminate\Http\Request;

class ReservationController extends Controller
{
    // Admin — toutes les réservations
    public function index()
    {
        $reservations = Reservation::with(['membre.user', 'equipement'])
            ->orderBy('created_at', 'desc')
            ->paginate(15);

        return response()->json($reservations);
    }

    // Membre — ses propres réservations
    public function mesReservations(Request $request)
    {
        $membre = $request->user()->membre;

        $reservations = Reservation::with(['equipement'])
            ->where('membre_id', $membre->id)
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($reservations);
    }

    // Créer une réservation
    public function store(Request $request)
    {
        $request->validate([
            'equipement_id' => 'required|exists:equipements,id',
            'date_debut'    => 'required|date|after:now',
            'date_fin'      => 'required|date|after:date_debut',
            'commentaire'   => 'nullable|string',
        ]);

        $equipement = Equipement::findOrFail($request->equipement_id);

        // Vérifie disponibilité
        if (!$equipement->getDisponibilite($request->date_debut, $request->date_fin)) {
            return response()->json([
                'message' => 'Équipement non disponible pour ces dates.'
            ], 422);
        }

        // Vérifie chevauchement pour ce membre
        $membre = $request->user()->membre;
        $chevauchement = Reservation::where('membre_id', $membre->id)
            ->where('equipement_id', $request->equipement_id)
            ->whereIn('statut', ['EN_ATTENTE', 'CONFIRMEE', 'EMPRUNTEE'])
            ->where('date_debut', '<', $request->date_fin)
            ->where('date_fin', '>', $request->date_debut)
            ->exists();

        if ($chevauchement) {
            return response()->json([
                'message' => 'Vous avez déjà une réservation pour cet équipement sur ces dates.'
            ], 422);
        }

        $reservation = Reservation::create([
            'membre_id'        => $membre->id,
            'equipement_id'    => $request->equipement_id,
            'date_reservation' => now(),
            'date_debut'       => $request->date_debut,
            'date_fin'         => $request->date_fin,
            'commentaire'      => $request->commentaire,
            'statut'           => 'EN_ATTENTE',
        ]);

        return response()->json([
            'message'     => 'Réservation créée avec succès',
            'reservation' => $reservation->load('equipement')
        ], 201);
    }

    // Admin — confirmer une réservation
    public function confirmer($id)
    {
        $reservation = Reservation::findOrFail($id);

        if ($reservation->statut !== 'EN_ATTENTE') {
            return response()->json([
                'message' => 'Cette réservation ne peut pas être confirmée.'
            ], 422);
        }

        $reservation->update(['statut' => 'CONFIRMEE']);

        return response()->json([
            'message'     => 'Réservation confirmée',
            'reservation' => $reservation
        ]);
    }

    // Membre — annuler sa réservation
    public function annuler(Request $request, $id)
    {
        $membre = $request->user()->membre;
        $reservation = Reservation::where('id', $id)
            ->where('membre_id', $membre->id)
            ->firstOrFail();

        if (!in_array($reservation->statut, ['EN_ATTENTE', 'CONFIRMEE'])) {
            return response()->json([
                'message' => 'Cette réservation ne peut plus être annulée.'
            ], 422);
        }

        $reservation->update(['statut' => 'ANNULEE']);

        return response()->json([
            'message' => 'Réservation annulée'
        ]);
    }
}