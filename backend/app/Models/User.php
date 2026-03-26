<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
        'telephone',
        'est_actif',
        'role',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'est_actif' => 'boolean',
        ];
    }

    // Relations
    public function membre()
    {
        return $this->hasOne(Membre::class);
    }

    public function administrateur()
    {
        return $this->hasOne(Administrateur::class);
    }

    public function isMembre()
    {
        return $this->role === 'membre';
    }

    public function isAdmin()
    {
        return $this->role === 'admin';
    }
}