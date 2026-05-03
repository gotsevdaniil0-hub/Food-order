import { useContext, useActionState } from "react"
import Modal from "./Modal.jsx"
import Input from "./Input"
import { CartContext } from "../store/cart-context"
import UserProgressContext from "../store/UserProgressContext.jsx"
import useHttp from "../hooks/useHttp.jsx"
import Button from "./Button.jsx"
import Error from "./Error.jsx"

export default function CheckOut() {
    const cartCtx = useContext(CartContext)
    const cartTotal = cartCtx.totalCount
    const UserProgressCtx = useContext(UserProgressContext)
    const requestConfig = {
            method: 'POST',
            headers:{
                'Content-type': 'application/json'
            }}
    const{data,
          error,
          sendRequest,
          clearData}=useHttp("http://localhost:3000/orders",requestConfig)
    function handleClose() {
        UserProgressCtx.hideCheckout()
    }
    async function checkoutAction(prevState, fd){
         const customerData = Object.fromEntries(fd.entries())
        await sendRequest(JSON.stringify({
                            order:{
                            items: cartCtx.cartItems,
                            customer:customerData
                            }
                        })
                    )
    }
    function handleFinish(){
        handleClose()
        cartCtx.clearCart()
        clearData()
    }

    const [formState, formAction, pending]  = useActionState(checkoutAction, null)

    let actions =(
    <>
        <Button textOnly type="button" onClick={handleClose}>Close</Button>
        <Button>Submit</Button>
    </>)

    if(pending) {
        actions = <span>Sending order data...</span>
    }

    if (data && !error){
        console.log("data ", data )
        return <Modal isOpen={UserProgressCtx.progress === 'checkout'} onClose={handleFinish}>
            <h2>Success!</h2>
            <p>Your order was submitted Successfully</p>
            <p>We'll get back to you with more details iva email within the next few minutes</p>
            <p className="modal-actions">
                <Button onClick={handleFinish}>OK</Button>
            </p>
        </Modal>
    }

    return(
       <Modal isOpen={UserProgressCtx.progress === "checkout"} onClose={handleClose}>
            <form action={formAction}>
                <h2>checkout</h2>
                <p>Total amount: {cartTotal}</p>
                <Input label="Full name" type ="text" id="name"/>
                <Input label="Email adress" type="email" id="email"/>
                <Input label="Street" type="text" id="street"/>
                <div className="control-row">
                    <Input label="Postal code" type="text" id="postal-code"/>
                    <Input label="City" type="text" id="city"/>
                </div>

                {error && <Error title="failed to Submit order" message={error}/>}

                <p className = "modal-actions">
                    {actions}
                </p>
            </form>
       </Modal> 
    )
}

// import { useContext } from "react"
// import Modal from "./Modal.jsx"
// import Input from "./Input"
// import { CartContext } from "../store/cart-context"
// import UserProgressContext from "../store/UserProgressContext.jsx"

// export default function CheckOut() {
//     const cartCtx = useContext(CartContext)
//     const cartTotal = cartCtx.totalCount
//     const UserProgressCtx = useContext(UserProgressContext)
//     function handleClose() {
//         UserProgressCtx.hideCheckout()
//     }
//     function handleSubmit(e){
//         e.preventDefault()

//         const fd = new FormData(event.target)
//         const customerData = Object.fromEntries(fd.entries())

//         fetch("http://localhost:3000/orders", {
//             method: 'POST',
//             headers:{
//                 'Content-type': 'application/json'
//             },
//             body: JSON.stringify({
//                 order:{
//                     items: cartCtx.cartItems,
//                     customer:customerData
//                 }
//             })})
//     }

//     return(
//        <Modal isOpen={UserProgressCtx.progress === "checkout"} onClose={handleClose}>
//             <form onSubmit={handleSubmit}>
//                 <h2>checkout</h2>
//                 <p>Total amount: {cartTotal}</p>
//                 <Input label="Full name" type ="text" id="name"/>
//                 <Input label="Email adress" type="email" id="email"/>
//                 <Input label="Street" type="text" id="street"/>
//                 <div className="control-row">
//                     <Input label="Postal code" type="text" id="postal-code"/>
//                     <Input label="City" type="text" id="city"/>
//                 </div>

//                 <p className = "modal-actions">
//                     <button textOnly type="button" onClick={handleClose}>Close</button>
//                     <button >Submit</button>
//                 </p>
//             </form>
//        </Modal> 
//     )
// }