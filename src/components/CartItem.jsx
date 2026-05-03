import { useContext } from "react"
import { CartContext } from "../store/cart-context"

export default function CartItem({item}){
    const {updateQuantity} = useContext(CartContext) 
    return(
        <li key={item.name}>
            {/* <img src={`http://localhost:3000/${item.image}`} alt="" /> */}
            <p>{item.name} X {item.quantity}</p>
            <p className="cart-item-actions">
                <button onClick={() => updateQuantity(item.id, item.quantity + 1 )}>+</button>
                <button onClick={() => updateQuantity(item.id, item.quantity - 1 )}>-</button>
            </p>
        </li>
    )
}