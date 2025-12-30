<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $query = Product::query();
        if ($q = $request->query('q')) {
            $query->where('product_name','like',"%{$q}%");
        }
        // filters: category, price range...
        $products = $query->orderBy('created_at','desc')->paginate(12);
        return response()->json($products);
    }

    public function show($id)
    {
        return response()->json(Product::findOrFail($id));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'product_name'=>'required|string|max:191',
            'price'=>'required|numeric',
            'description'=>'nullable|string',
            'image'=>'nullable|image|mimes:jpeg,png,jpg|max:5120',
            'category_id'=>'nullable|integer'
        ]);

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('products','public');
        }

        $product = Product::create($data);
        return response()->json($product, 201);
  }

    public function update(Request $request, $id)
    {
        $product = Product::findOrFail($id);
        $data = $request->validate([
            'product_name'=>'sometimes|required|string|max:191',
            'price'=>'sometimes|required|numeric',
            'description'=>'nullable|string',
            'image'=>'nullable|image|mimes:jpeg,png,jpg|max:5120',
            'category_id'=>'nullable|integer'
        ]);

        if ($request->hasFile('image')) {
            if ($product->image && Storage::disk('public')->exists($product->image)) {
                Storage::disk('public')->delete($product->image);
            }
            $data['image'] = $request->file('image')->store('products','public');
    }

        $product->update($data);
        return response()->json($product);
    }

    public function destroy($id)
    {
        $product = Product::findOrFail($id);
        if ($product->image && Storage::disk('public')->exists($product->image)) {
            Storage::disk('public')->delete($product->image);
        }
        $product->delete();
        return response()->json(['message'=>'Deleted'], 200);
  }
}
