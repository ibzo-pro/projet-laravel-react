<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Equipement;
use Illuminate\Http\Request;

class EquipementController extends Controller
{
    public function index(Request $request)
    {
        $query = Equipement::query();

        if ($request->has('type')) {
            $query->where('type', $request->type);
        }
        if ($request->has('etat')) {
            $query->where('etat', $request->etat);
        }
        if ($request->has('search')) {
            $query->where('nom', 'like', '%' . $request->search . '%');
        }

        return response()->json($query->paginate(12));
    }

    public function show($id)
    {
        $equipement = Equipement::findOrFail($id);
        return response()->json($equipement);
    }

    public function store(Request $request)
    {
        $request->validate([
            'nom'                 => 'required|string',
            'description'         => 'nullable|string',
            'photo_url'           => 'nullable|string',
            'quantite_totale'     => 'required|integer|min:1',
            'prix_location_jour'  => 'required|numeric|min:0',
            'type'                => 'required|string',
            'etat'                => 'required|in:NEUF,BON,USE,MAINTENANCE',
        ]);

        $data = $request->all();
        $data['quantite_disponible'] = $request->quantite_totale;

        $equipement = Equipement::create($data);

        return response()->json([
            'message'    => 'Équipement créé avec succès',
            'equipement' => $equipement
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $equipement = Equipement::findOrFail($id);

        $request->validate([
            'nom'                => 'sometimes|string',
            'description'        => 'nullable|string',
            'photo_url'          => 'nullable|string',
            'quantite_totale'    => 'sometimes|integer|min:1',
            'prix_location_jour' => 'sometimes|numeric|min:0',
            'type'               => 'sometimes|string',
            'etat'               => 'sometimes|in:NEUF,BON,USE,MAINTENANCE',
        ]);

        $equipement->update($request->all());

        return response()->json([
            'message'    => 'Équipement mis à jour',
            'equipement' => $equipement
        ]);
    }

    public function destroy($id)
    {
        $equipement = Equipement::findOrFail($id);
        $equipement->delete();

        return response()->json([
            'message' => 'Équipement supprimé'
        ]);
    }
}