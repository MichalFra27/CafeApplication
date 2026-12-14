import {useState, lazy, Suspense} from "react";
import {createPortal} from "react-dom";
import "./modal.css"

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))
const OrderModal = (lazy(() => delay(2000).then(() => import("./OrderModal"))));

function MyForm() {
    const[inputs, setInputs] = useState({});
    const[order, setOrder] = useState(null);

    const handleChange = (e) => {
        const target = e.target;
        const value = target.type === 'checkbox' ? target.checked : target.value;
        const name = target.name;

        setInputs(values => ({...values, [name]: value}))
    }

    const handleSubmit = (event) => {
        let fillings = '';
        if(inputs.tomato) fillings += 'tomato';
        if(inputs.onion) {
            if(inputs.tomato) fillings += ' and ';
            fillings += 'onion'
        }
        if(fillings == '') fillings += 'no fillings';
        setOrder(`${inputs.firstname} wants a burger with ${fillings}`);
        event.preventDefault();
    };
    return (
        <>
        <form onSubmit={handleSubmit} className="form">
            <label>My name is:
                <input type="text" name="firstname" value={inputs.firstname}
                 onChange={handleChange} />
            </label>
            <p>I want a burger with:</p>
            <label>Tomato
                <input type="checkbox" name="tomato" value={inputs.tomato}
                 onChange={handleChange} />
            </label>
            <label>Onion
                <input type="checkbox" name="onion" value={inputs.onion}
                 onChange={handleChange} />
            </label>
            <button type="submit">Submit</button>
        </form>
        <Suspense fallback={<p>Preparing your order...</p>}>
            {order && <OrderModal message={order} onClose={() => setOrder(null)}/>}
        </Suspense>
        </>
    );
}

export default MyForm;