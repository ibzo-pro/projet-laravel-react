<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Administrateur;
use App\Models\Membre;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $request->validate([
            'name'            => 'required|string|max:255',
            'email'           => 'required|string|email|unique:users',
            'password'        => 'required|string|min:8|confirmed',
            'telephone'       => 'nullable|string',
            'role'            => 'required|in:membre,admin',
            'numero_etudiant' => 'required_if:role,membre|nullable|string',
            'filiere'         => 'required_if:role,membre|nullable|string',
            'promotion'       => 'required_if:role,membre|nullable|string',
        ]);

        $user = User::create([
            'name'      => $request->name,
            'email'     => $request->email,
            'password'  => Hash::make($request->password),
            'telephone' => $request->telephone,
            'role'      => $request->role,
            'est_actif' => true,
        ]);

        if ($request->role === 'membre') {
            Membre::create([
                'user_id'         => $user->id,
                'numero_etudiant' => $request->numero_etudiant,
                'filiere'         => $request->filiere,
                'promotion'       => $request->promotion,
            ]);
        } elseif ($request->role === 'admin') {
            Administrateur::create([
                'user_id' => $user->id,
            ]);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Inscription réussie',
            'user'    => $user->load('membre', 'administrateur'),
            'token'   => $token,
        ], 201);
    }

    public function login(Request $request)
    {
        $request->validate([
            'email'    => 'required|email',
            'password' => 'required',
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'message' => 'Les identifiants sont incorrects.'
            ], 401);
        }

        if (!$user->est_actif) {
            return response()->json([
                'message' => 'Votre compte est désactivé.'
            ], 403);
        }

        $user->tokens()->delete();
        $token = $user->createToken('auth_token')->plainTextToken;
        $user->load('membre', 'administrateur');

        return response()->json([
            'message' => 'Connexion réussie',
            'user'    => $user,
            'token'   => $token,
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->tokens()->delete();

        return response()->json([
            'message' => 'Déconnexion réussie'
        ]);
    }

    public function me(Request $request)
    {
        return response()->json(
            $request->user()->load('membre', 'administrateur')
        );
    }
}