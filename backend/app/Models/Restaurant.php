<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Restaurant extends Model
{
    use HasFactory;

    protected $table = 'tbl_restaurants';
    
    protected $fillable = [
        'id',
        'name',
        'location',
        'cuisine'
    ];

    public function orders()
    {
        return $this->hasMany(Order::class, 'restaurant_id', 'id');
    }
}