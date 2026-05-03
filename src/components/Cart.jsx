import { useContext } from "react"
import { CartContext } from "../store/cart-context"
import CartItem from "./CartItem"
import Modal from "./Modal"
import UserProgressContext from "../store/UserProgressContext"
import Button from "./Button"

export default function Cart() {
    const userProgressCtx = useContext(UserProgressContext)
    const {cartItems} = useContext(CartContext)
    let totalCount = 0
    let totalValue = 0
    let MealCount = 0
    function handleCloseCart(){
        userProgressCtx.hideCart()
    }
    function handleGoToCheckout(){
        userProgressCtx.showCheckout()
    }
    cartItems.forEach( item => {
        totalCount += item.quantity
        totalValue+= +(item.price*item.quantity)
         })
    console.log("userProgressCtx.userProgress === cart" + userProgressCtx.progress === "cart")
    return(
        <Modal 
            calssName="cart" 
            isOpen={userProgressCtx.progress === "cart"} 
            onClose={userProgressCtx.progress === "cart" ? handleCloseCart : null}>
            <p calssName="cart-total">{totalCount}</p>
            <p>{totalValue} $</p>
            <ul>
                {cartItems.map(item => {
                    return (<CartItem key = {item.id} item={item}/>)
                })}
            </ul>
            <p className="modal-actions">
                {totalCount && <Button onClick={handleGoToCheckout}>Go to checkout</Button>}
                <Button onClick={handleCloseCart}>Close</Button>
            </p>
        </Modal>
    )
}