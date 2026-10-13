import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import "./styles/global.css";
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { ProductProvider } from './context/ProductContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
   <BrowserRouter>
    <AuthProvider>
  <ProductProvider>
    <CartProvider>
      <App />
    </CartProvider>
  </ProductProvider>
</AuthProvider>
   </BrowserRouter>
  </React.StrictMode>
);


