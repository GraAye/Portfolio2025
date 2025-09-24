<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class LinkTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table("links")->insert([
            [
                "title" => "Facebook",
                "url" => "https://www.facebook.com/GraAyeTheSaxGod",
                "order" => 1,
                "is_active" => true,
                "user_id" => 2,
            ]
        ]);
    }
}
