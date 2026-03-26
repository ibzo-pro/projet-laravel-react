<?php

namespace Database\Seeders;

use App\Models\Equipement;
use Illuminate\Database\Seeder;

class EquipementSeeder extends Seeder
{
    public function run(): void
    {
        $equipements = [
            [
                'nom' => 'Ballon de Basketball',
                'description' => 'Ballon officiel taille 7',
                'quantite_totale' => 5,
                'quantite_disponible' => 5,
                'prix_location_jour' => 500,
                'type' => 'ballon',
                'etat' => 'BON',
            ],
            [
                'nom' => 'Raquette de Tennis',
                'description' => 'Raquette professionnelle',
                'quantite_totale' => 4,
                'quantite_disponible' => 4,
                'prix_location_jour' => 1000,
                'type' => 'raquette',
                'etat' => 'NEUF',
            ],
            [
                'nom' => 'Vélo de course',
                'description' => 'Vélo léger 21 vitesses',
                'quantite_totale' => 3,
                'quantite_disponible' => 2,
                'prix_location_jour' => 2000,
                'type' => 'vélo',
                'etat' => 'BON',
            ],
            [
                'nom' => 'Ballon de Football',
                'description' => 'Ballon taille 5',
                'quantite_totale' => 6,
                'quantite_disponible' => 6,
                'prix_location_jour' => 500,
                'type' => 'ballon',
                'etat' => 'NEUF',
            ],
            [
                'nom' => 'Filet de Volleyball',
                'description' => 'Filet standard compétition',
                'quantite_totale' => 2,
                'quantite_disponible' => 1,
                'prix_location_jour' => 1500,
                'type' => 'filet',
                'etat' => 'USE',
            ],
        ];

        foreach ($equipements as $eq) {
            Equipement::create($eq);
        }
    }
}