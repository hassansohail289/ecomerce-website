import React, { createContext, useState, useContext } from 'react';

// Create the context
const CartContext = createContext();

// Custom hook to use the cart context easily
export const useCart = () => {
  return useContext(CartContext);
};

// Provider component
export const CartProvider = ({ children }) => {
  // State for Wishlist/Liked Items (FaHeart in Navbar)
  const [wishlist, setWishlist] = useState([]);

  // State for Shopping Bag/Cart Items (FaBagShopping in Navbar)
  const [cart, setCart] = useState([]);

  // Function to add or remove an item from the wishlist
  const toggleWishlist = (product) => {
    setWishlist(prevList => 
      prevList.some(item => item.id === product.id)
        ? prevList.filter(item => item.id !== product.id)
        : [...prevList, product]
    );
  };
  
  // Function to add an item to the cart (if not already present, or increment quantity)
  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);

      if (existingItem) {
        // Increment quantity if item exists (more robust cart system)
        return prevCart.map(item => 
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        // Add new item with a default quantity of 1
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  // Check if a product is in the wishlist
  const isWishlisted = (productId) => {
    return wishlist.some(item => item.id === productId);
  }

  // Value to be passed to consumers
  const contextValue = {
    wishlist,
    cart,
    toggleWishlist,
    addToCart,
    isWishlisted,
    wishlistCount: wishlist.length,
    // Calculate total quantity for the cart icon
    cartCount: cart.reduce((total, item) => total + item.quantity, 0),
  };

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
};