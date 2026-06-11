"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [carts, setCarts] = useState<any[]>([]);
  const [recipes, setRecipes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getData = async () => {
      try {
        const [productsRes, cartsRes, recipesRes] = await Promise.all([
          axios.get("https://dummyjson.com/products"),
          axios.get("https://dummyjson.com/carts"),
          axios.get("https://dummyjson.com/recipes"),
        ]);

        setProducts(productsRes.data.products);
        setCarts(cartsRes.data.carts);
        setRecipes(recipesRes.data.recipes);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-xl font-semibold">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6">

      {/* HEADER */}
      <h1 className="text-4xl font-extrabold text-center mb-10 text-gray-800">
        🚀 API Dashboard
      </h1>

      {/* ================= PRODUCTS ================= */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-5 text-gray-700">
          🛍 Products
        </h2>

        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
          {products.slice(0, 9).map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition"
            >
              <img
                src={product.thumbnail}
                alt={product.title}
                className="h-40 w-full object-cover"
              />

              <div className="p-4">
                <h3 className="font-bold text-lg truncate">
                  {product.title}
                </h3>

                <p className="text-gray-500 text-sm mt-1">
                  {product.brand}
                </p>

                <div className="flex justify-between mt-3">
                  <span className="text-green-600 font-bold">
                    ₹{product.price}
                  </span>
                  <span className="text-yellow-500">
                    ⭐ {product.rating}
                  </span>
                </div>

                <p className="text-xs text-gray-400 mt-2">
                  {product.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CARTS ================= */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-5 text-gray-700">
          🛒 Carts
        </h2>

        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
          {carts.slice(0, 6).map((cart) => (
            <div
              key={cart.id}
              className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl transition"
            >
              <h3 className="font-bold text-lg">
                Cart #{cart.id}
              </h3>

              <p className="text-gray-600 mt-2">
                Products: <b>{cart.totalProducts}</b>
              </p>

              <p className="text-gray-600">
                Quantity: <b>{cart.totalQuantity}</b>
              </p>

              <p className="text-blue-600 font-bold mt-2">
                Total: ₹{cart.total}
              </p>

              <p className="text-xs text-gray-400 mt-2">
                Discounted: ₹{cart.discountedTotal}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= RECIPES ================= */}
      <section>
        <h2 className="text-2xl font-bold mb-5 text-gray-700">
          🍲 Recipes
        </h2>

        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
          {recipes.slice(0, 9).map((recipe) => (
            <div
              key={recipe.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition"
            >
              <img
                src={recipe.image}
                alt={recipe.name}
                className="h-40 w-full object-cover"
              />

              <div className="p-4">
                <h3 className="font-bold text-lg">
                  {recipe.name}
                </h3>

                <p className="text-gray-500 text-sm mt-1">
                  {recipe.cuisine}
                </p>

                <div className="flex justify-between mt-3">
                  <span className="text-orange-500 font-semibold">
                    {recipe.difficulty}
                  </span>
                  <span className="text-gray-600 text-sm">
                    ⏱ {recipe.cookTimeMinutes} min
                  </span>
                </div>

                <p className="text-xs text-gray-400 mt-2">
                  ⭐ {recipe.rating} | Servings: {recipe.servings}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}