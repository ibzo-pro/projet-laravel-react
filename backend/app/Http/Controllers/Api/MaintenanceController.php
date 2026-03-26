<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Maintenance;
use App\Models\Equipement;
use Illuminate\Http\Request;

class MaintenanceController extends Controller
{
    public function index()
    {
        $maintenances = Maintenance::with(['equipement', 'administrateur.user'])
            ->orderBy('created_at', 'desc')
            ->paginate(15);

        return response()->json($maintenances);
    }

    public function store(Request $request)
    {
        $request->validate([
            'equipement_id'  => 'required|exists:equipements,id',
            'date_debut'     => 'required|date',
            'date_fin_prevue' => 'required|date|after:date_debut',
            'description'    => 'required|string',
            'cout'           => 'nullable|numeric|min:0',
        ]);

        $admin = $request->user()->administrateur;

        $maintenance = Maintenance::create([
            'equipement_id'    => $request->equipement_id,
            'administrateur_id' => $admin->id,
            'date_debut'       => $request->date_debut,
            'date_fin_prevue'  => $request->date_fin_prevue,
            'description'      => $request->description,
            'cout'             => $request->cout ?? 0,
            'statut'           => 'EN_COURS',
        ]);

        // Met l'équipement en maintenance
        Equipement::find($request->equipement_id)
            ->update(['etat' => 'MAINTENANCE']);

        return response()->json([
            'message'     => 'Maintenance créée',
            'maintenance' => $maintenance->load('equipement')
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $maintenance = Maintenance::findOrFail($id);

        $request->validate([
            'statut' => 'required|in:EN_COURS,TERMINEE',
            'cout'   => 'nullable|numeric|min:0',
        ]);

        $maintenance->update($request->only('statut', 'cout'));

        // Si terminée, remet l'équipement en BON état
        if ($request->statut === 'TERMINEE') {
            $maintenance->equipement->update(['etat' => 'BON']);
        }

        return response()->json([
            'message'     => 'Maintenance mise à jour',
            'maintenance' => $maintenance
        ]);
    }
}