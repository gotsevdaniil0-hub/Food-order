import { useContext } from "react"
import { CartContext } from "../store/cart-context"

export default function Button({ onClick, children, textOnly, className, ...props }) {

  let cssClasses = textOnly ? "text-button" : "button"
  cssClasses += " " + className
  
  return (
    <button className = {cssClasses} {...props} onClick = {onClick}>
      {children} 
    </button>
  )
}