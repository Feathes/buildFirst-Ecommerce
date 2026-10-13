import React from 'react'
import { Route, Routes } from 'react-router-dom'
import "./styles/global.css";
import MainLayout from './components/MainLayout'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Otphandler from './pages/Otphandler.jsx'
import AdminUsers from './admin/AdminUsers.jsx'
import Profile from './pages/Profile.jsx'
import CreateProduct from './admin/CreateProduct.jsx'
import ProductDetails from './pages/ProductDetails.jsx'
import Cart from './pages/Cart.jsx'
import AllProducts from './pages/AllProducts.jsx'
import Checkout from './pages/Checkout.jsx'
import MyOrders from './pages/MyOrders.jsx'
import AdminOrders from './pages/AdminOrders.jsx'
import EditProduct from './admin/UpdateProduct.jsx'

const App = () => {
  return (
    <Routes>
      {/* Navbar + Footer wale pages */}
      <Route element={<MainLayout />}>
        <Route path='/' element={<Home />} />
        {/* products, cart, profile bhi yahan */}
              <Route path="/product/:id" element={<ProductDetails />} />
                    <Route path="/products" element={<AllProducts />} />


      </Route>



      {/* Bina Navbar/Footer wale pages */}
      <Route path='/login' element={<Login />} />
      <Route path='/register' element={<Register />} />
      <Route path='/verify-otp' element={<Otphandler />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/cart" element={<Cart />} />

      {/*  */}
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/orders"  element={<MyOrders />} />

      <Route path="/admin/orders"  element={<AdminOrders />} />
      <Route path='/admin/users' element={<AdminUsers />} />
      <Route path='/admin/createproduct' element={<CreateProduct />} />
      <Route path="/admin/products/:id/edit" element={<EditProduct />} />

    </Routes>
  )
}

export default App