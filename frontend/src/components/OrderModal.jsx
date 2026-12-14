import {createPortal} from "react-dom"
import "./modal.css";


function OrderModal({message, onClose}) {
    return createPortal(
        <div className="overlay">
           <div className="modal">
            <p>Order information</p>
            <p>{message}</p>
            <button onClick={onClose}>Close</button>
           </div>
        </div>, document.getElementById("modal-root")
    );
}

export default OrderModal;