import { createContext, useState } from "react";

export const CartContext = createContext({
  cartItems: [],
  addToCart: (meal) => {},
  removeFromCart: (mealId) => {},
  updateQuantity: (mealId, quantity) => {},
  clearCart: () => {},
});

export function CartContextProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // Добавить товар в корзину
  function addToCart(meal) {
    console.log("updateQuantity called")
    setCartItems(prevItems => {
      // Проверяем, есть ли уже такой товар
      const existingItem = prevItems.find(item => item.id === meal.id);
      
      if (existingItem) {
        // Если есть - увеличиваем количество
        return prevItems.map(item =>
          item.id === meal.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // Если нет - добавляем новый
        return [...prevItems, { ...meal, quantity: 1 }];
      }
    });
  }

  // Удалить товар из корзины
  function removeFromCart(mealId) {
    setCartItems(prevItems => prevItems.filter(item => item.id !== mealId));
  }

  // Обновить количество товара
  function updateQuantity(mealId, newQuantity) {
    console.log("updateQuantity called")
    if (newQuantity <= 0) {
      removeFromCart(mealId);
      return;
    }
    
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === mealId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  }

  // Очистить корзину
  function clearCart() {
    setCartItems([]);
  }

    let totalCount = 0
     cartItems.forEach( item => {
        totalCount += item.quantity})
  

  const contextValue = {
    cartItems,
    totalCount,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  };
  console.log(totalCount)
  
  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
}