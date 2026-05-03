import { useContext } from "react";
import logo from "../assets/logo.jpg";
import Button from "./Button";
import UserProgressContext from "../store/UserProgressContext.jsx";
import { CartContext } from "../store/cart-context";

export default function Header() {
    const cartCtx = useContext(CartContext);
    const cartTotal = cartCtx?.totalCount|| 0;
    console.log("cartTotal "+ cartTotal)
    
    const userProgressCtx = useContext(UserProgressContext); 
    
    function handleShowCart() {
        userProgressCtx.showCart();
        console.log("handleShowCart called")
    }
    
    return(
        <header id="main-header">
            <div id="title">           
                <img src={logo} alt="Logo" />
                <h1>XZ che eto</h1>    
            </div>
            <nav>
                <Button textOnly onClick={()=>handleShowCart()}>
                    Cart ({cartTotal})
                </Button>
            </nav>
        </header>
    );
}