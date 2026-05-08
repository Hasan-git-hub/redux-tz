import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const response = await 
      axios.get(
        "http://localhost:3000/products"
    );
    return response.data;
  },
);

//post products

const PostProduct = createAsyncThunk(
  "products/Postproducts",
  async (products) => {
    const response = await axios.post(
      "http://localhost:3000/products",
      products,
    );
    return response.data;
  },
);

//delete products

const deleteProduct = createAsyncThunk(
  "products/deleteProduct",
  async (id) => {
    await axios.delete(`http://localhost:3000/products/${id}`);
    return id;
  },
);

//edit products

const ProductSlice = createSlice({
  name: "products",
  initialState: {
    products: [],
    loading: false,
    error: null,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder.addCase(fetchProducts.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.loading = false;
      state.products = action.payload;
    });
    builder.addCase(fetchProducts.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message;
    });

    //post product

    builder.addCase(PostProduct.pending, (state) => {
      state.loading = true;
      state.error = null;
    });

    builder.addCase(PostProduct.fulfilled, (state, actions) => {
      state.loading = false;
      state.error = null;
      state.products.push(actions.payload);
    });

    builder.addCase(PostProduct.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message;
    });

    //delite products

    builder.addCase("products/deleteProduct/fulfilled", (state, action) => {
      state.products = state.products.filter(
        (product) => product.id !== action.payload
      );
    });

    //edit products
  },
});

export default ProductSlice.reducer;
export { fetchProducts , PostProduct };
