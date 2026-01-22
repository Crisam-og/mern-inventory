import { createContext, useContext, useState, useEffect } from "react";
import Cart from '../api/cart.js'

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(Cart.getCart());
    useEffect(() => {
        Cart.saveCart(cart);
    }, [cart]);
}