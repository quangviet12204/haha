<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Product;



class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Product::create([
            'product_code' => '1',
            'product_name' => 'iPhone 16 256GB',
            'price' => 27999998,
            'description' => 'Bảo hành 12 tháng, 1 đổi 1 không giới hạn',
            'image' => 'products/iphone/iphone16.png',
            'category_id' => 1,
        ]);

        Product::create([
            'product_code' => '2',
            'product_name' => 'iPhone 16 Pro Max 512GB',
            'price' => 29999998,
            'description' => 'Bảo hành 24 tháng, lỗi 1 đổi 1 không giới hạn',
            'image' => 'products/iphone/iphone16pro.png',
            'category_id' => 1,
        ]);

        Product::create([
            'product_code' => '3',
            'product_name' => 'iPhone 15 Pro Max',
            'price' => 25999998,
            'description' => 'Bảo hành 12 tháng lỗi 1 đổi 1',
            'image' => 'products/iphone/15prm.png',
            'category_id' => 1,
        ]);

        Product::create([
            'product_code' => '4',
            'product_name' => 'Samsung Galaxy Z Fold 7',
            'price' => 27999998,
            'description' => 'Bảo hành 12 tháng lỗi 1 đổi 1',
            'image' => 'products/samsung/samsung2.jpg',
            'category_id' => 1,
        ]);

        Product::create([
            'product_code' => '5',
            'product_name' => 'Samsung Galaxy S25 Ultra',
            'price' => 24999999,
            'description' => 'Bảo hành 12 tháng lỗi 1 đổi 1',
            'image' => 'products/samsung/S24.jpg',
            'category_id' => 1,
        ]);

        Product::create([
            'product_code' => '6',
            'product_name' => 'Samsung S24 Ultra',
            'price' => 22399998,
            'description' => 'Bảo hành 12 tháng lỗi 1 đổi 1',
            'image' => 'products/samsung/S24.jpg',
            'category_id' => 1,
        ]);

        Product::create([
            'product_code' => '7',
            'product_name' => 'SamSung S22 Ultra',
            'price' => 21399998,
            'description' => 'Bảo hành 12 tháng lỗi 1 đổi 1',
            'image' => 'products/samsung/S22.jpg',
            'category_id' => 1,
        ]);

        Product::create([
            'product_code' => '8',
            'product_name' => 'iPhone Air',
            'price' => 24399998,
            'description' => 'Bảo hành 12 tháng lỗi 1 đổi 1',
            'image' => 'products/iphone/air.png',
            'category_id' => 1,
        ]);
    }
}
