// components/Modal.jsx
import { useContext, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Button from "./Button";
import UserProgressContext from "../store/UserProgressContext";


export default function Modal({ isOpen, onClose, children, title }) {
  const dialogRef = useRef(null);
  const userProgress = useContext(UserProgressContext)
  function handleClose(){
    userProgress.hideCart()
  }
  useEffect(() => {
    const modal = dialogRef.current

    if (isOpen) {
      modal.showModal();
    } 
    return ()=>{
      modal.close()
    }
  }, [isOpen]);

  return (
    createPortal(
    <dialog ref={dialogRef}  className="modal" onClose={onClose}>
      <div className="modal-content">
        <div className="modal-header">
          {title && <h2>{title}</h2>}
          {/* <Button  
            className="modal-close-btn" 
            onClick={handleClose}
            aria-label="Закрыть"
            textOnly
          >
            ✕
          </Button> */}
        </div>
        <div className="modal-body">
          {children}
        </div>
      </div>
    </dialog>, document.getElementById('modal'))
  );
}