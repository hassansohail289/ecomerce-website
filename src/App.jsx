import React from 'react'
import Home from './Components/Home/home'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Fruits from './Components/Fruits/Fruits'
import Dairy from './Components/Dairy/Dairy'
import SeaFood from './Components/SeaFood/SeaFood'
import AllProducts from './Components/AllProducts/AllProducts'
import Layout from "./Components/Layout/Layout.jsx";
import { CartProvider } from './Components/CartProvider/CartProvider.jsx'
// FIX: Assuming CartContext.jsx is moved directly into the Components/ folder"; 
// FINAL FIX: Component file name is WishlistPage.jsx, not Wishlist.jsx
import WishlistPage from "./Components/Wishlist/Wishlist.jsx"; 
// FINAL FIX: Confirmed casing for Cartpage folder
import CartPage from "./Components/Cartpage/cartpage.jsx"; 

const App = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          path: '',
          element: <Home />
        },
        {
          path: '/Fruits',
          element: <Fruits />
        },
        {
          path: '/Dairy',
          element: <Dairy />
        },
        {
          path: '/SeaFood',
          element: <SeaFood />
        },
        {
          path: '/AllProducts',
          element: <AllProducts />
        },
        // ADD NEW ROUTES
        {
          path: '/Wishlist',
          element: <WishlistPage />
        },
        {
          path: '/Cart',
          element: <CartPage />
        }
      ]
    }
  ])
  
  return (
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  )
}

export default App