import { useState, useContext } from "react";
import { CartContext } from "../store/cart-context";
import Button from "./Button";

export default function MealItem({ meal }) {
  const { addToCart, updateQuantity, cartItems } = useContext(CartContext);
  
  // Находим текущее количество в корзине
  const cartItem = cartItems.find(item => item.id === meal.id);
  const quantity = cartItem?.quantity || 0;

  return (
    <li className="meal-item">
      <div>
        <img src={`http://localhost:3000/${meal.image}`} alt={meal.name} />
        <p>{meal.name}</p>
        <p className="meal-item-description">{meal.description}</p>
        <p className="meal-item-price">{meal.price}</p>
        
        {quantity === 0 ? (
          <Button className="button" onClick={() => addToCart(meal)}>
            Add to cart
          </Button>
        ) : (
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <Button onClick={() => updateQuantity(meal.id, quantity - 1)}>-</Button>
            <span>{quantity}</span>
            <Button onClick={() => updateQuantity(meal.id, quantity + 1)}>+</Button>
          </div>
        )}
      </div>
    </li>
  );
}