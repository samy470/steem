import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const fetchGames = createAsyncThunk("cart/fetchGames", async () => {
  const res = await fetch(`${API_URL}/getGames`);
  if (!res.ok) throw new Error("Failed to fetch games");
  return await res.json();
});

export const searchGames = createAsyncThunk("cart/searchGames", async (query: string) => {
  const res = await fetch(`${API_URL}/searchGames?q=${query}`);
  if (!res.ok) throw new Error("Failed to search games");
  return await res.json();
});

export const fetchGameById = createAsyncThunk("cart/fetchGameById", async (id: number) => {
  const res = await fetch(`${API_URL}/getGameById/${id}`);
  if (!res.ok) throw new Error("Failed to fetch game");
  return await res.json();
});

interface Item {
  id: number;
  name: string;
  publisher: string;
  image: string;
  heroImage: string;
  price: string;
  discount: number;
  rating: number;
  reviews: number;
  platforms: string[];
  trending: boolean;
  details: string;
  category: string;
  size: string;
  requirements: string;
  quantity?: number;
}

interface CartState {
  original: Item[];
  list: Item[];
  cart: Item[];
  wishlist: Item[];
  searchQuery: string;
  selectedCategory: string;
  pricingStrategy: 'default' | 'sale' | 'premium';
  loading: boolean;
  error: string | null;
}

const initialState: CartState = {
  original: [],
  list: [],
  cart: [],
  wishlist: [],
  searchQuery: "",
  selectedCategory: "All",
  pricingStrategy: 'default',
  loading: false,
  error: null,
};

export const getWishlist = createAsyncThunk("cart/getWishlist", async () => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_URL}/getWishlist`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Failed to fetch wishlist");
  return await res.json();
});

export const addToWishlist = createAsyncThunk(
  "cart/addToWishlist",
  async (gameId: number) => {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_URL}/addToWishlist/${gameId}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Failed to add to wishlist");
    return gameId;
  }
);

export const removeFromWishlist = createAsyncThunk(
  "cart/removeFromWishlist",
  async (gameId: number) => {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_URL}/removeFromWishlist/${gameId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Failed to remove from wishlist");
    return gameId;
  }
);

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.cart.find(item => item.id === action.payload.id);
      if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 1) + 1;
      } else {
        state.cart.push({ ...action.payload, quantity: 1 });
      }
    },
    removeFromCart: (state, action) => {
      state.cart = state.cart.filter(item => item.id !== action.payload);
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.cart.find(item => item.id === id);
      if (item) {
        if (quantity > 0) {
          item.quantity = quantity;
        } else {
          state.cart = state.cart.filter(i => i.id !== id);
        }
      }
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    setList: (state, action) => {
      state.original = action.payload;
      state.list = action.payload;
    },
    toggleWishlist: (state, action) => {
      const game = action.payload;
      const index = state.wishlist.findIndex(item => item.id === game.id);
      if (index >= 0) {
        state.wishlist.splice(index, 1);
      } else {
        state.wishlist.push(game);
      }
    },
    setPricingStrategy: (state, action) => {
      state.pricingStrategy = action.payload;
    },
    clearCart: (state) => {
      state.cart = [];
    },
    clearWishlist: (state) => { state.wishlist = []; }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGames.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGames.fulfilled, (state, action) => {
        state.loading = false;
        state.original = action.payload;
        state.list = action.payload;
      })
      .addCase(fetchGames.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch games';
      })
      .addCase(searchGames.pending, (state) => {
        state.loading = true;
      })
      .addCase(searchGames.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(searchGames.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to search games';
      })
      .addCase(getWishlist.fulfilled, (state, action) => {
        state.wishlist = action.payload;
      })
      .addCase(addToWishlist.fulfilled, (state, action) => {
        const game = state.original.find(g => g.id === action.payload);
        if (game && !state.wishlist.some(g => g.id === game.id)) {
          state.wishlist.push(game);
        }
      })
      .addCase(removeFromWishlist.fulfilled, (state, action) => {
        state.wishlist = state.wishlist.filter(
          game => game.id !== action.payload
        );
      })
      ;
  }
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  setSearchQuery,
  setSelectedCategory,
  setList,
  toggleWishlist,
  setPricingStrategy,
  clearCart,
  clearWishlist
} = cartSlice.actions;
export default cartSlice.reducer;