import { useEffect, useState } from "react";
import Meals from "./components/Meals";
import Header from "./components/Header";
import { CartContextProvider } from "./store/cart-context";
import { UserProgressContextProvider } from "./store/UserProgressContext"; // ✅ именованный импорт
import Cart from "./components/Cart";
import Modal from "./components/Modal";
// import CheckOut from "./components/CheckOut";
import CheckOut from "./components/CheckOut (useActionState)";

function App() {
  const [meals, setMeals] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  
  // useEffect(() => {
  //   async function getData() {
  //     const response = await fetch("http://localhost:3000/meals");
  //     const data = await response.json();
  //     setMeals(data);
  //   }
  //   getData();
  // }, []);
  
  return (
    <>
      <UserProgressContextProvider>  {/* ✅ правильно */}
        <CartContextProvider>
          <Header />
            <Cart />
          <Meals />
          <CheckOut/>
        </CartContextProvider>
      </UserProgressContextProvider>
    </>
  );
}

export default App;