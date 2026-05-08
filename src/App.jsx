import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "./features/ProductSlice";
import axios from "axios";

const App = () => {
  const dispatch = useDispatch();

  const [title, settitle] = useState("");
  const [price, setprice] = useState("");
  const [category, setcategory] = useState("");

  const { products, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  //post products

  const handleAddProduct = async () => {
    try {
      const response = await axios.post("http://localhost:3000/products", {
        title,
        price,
        category,
      });

      const newProduct = response.data;

      dispatch({
        type: "products/postProducts/fulfilled",
        payload: newProduct,
      });

      settitle("");
      setprice("");
      setcategory("");
    } catch (error) {
      console.error("Error adding product:", error);
    }
  };

  //delete products

  const handleDeleteProduct = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/products/${id}`);

      dispatch({
        type: "products/deleteProduct/fulfilled",
        payload: id,
      });
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  //edit products


  return (
    <div className="App flex flex-col items-center justify-center gap-5">
      <input
        type="text"
        value={title}
        onChange={(e) => settitle(e.target.value)}
        placeholder="title"
        className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <input
        type="number"
        value={price}
        onChange={(e) => setprice(e.target.value)}
        placeholder="price"
        className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <input
        type="text"
        value={category}
        onChange={(e) => setcategory(e.target.value)}
        placeholder="category"
        className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
        onClick={handleAddProduct}
        className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Add Product
      </button>
      <div className="flex flex-wrap gap-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="min-w-[200px] max-w-[350px] border border-gray-300 rounded-md py-2 px-4 flex flex-col items-center justify-center gap-3"
          >
            <h2 className="text-lg font-bold"> {product.title}</h2>
            <p className="text-xl font-semibold">Price: ${product.price}</p>
            <p className="text-gray-800 font-medium">
              Category: {product.category}
            </p>



            <button
              onClick={() => handleDeleteProduct(product.id)}
              className="bg-red-500 text-white py-1 px-3 rounded-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
