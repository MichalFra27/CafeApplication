import {useState} from "react";
const custs = [
    {id: 101, name: "Michael"},
    {id: 202, name: "Gukesh"},
    {id: 303, name: "Jakov"},
]




function Customers() {
const [customers, setCustomers] = useState([...custs]);
const [inputs, setInputs] = useState({id: "", name: ""});

function handleSubmit(e) {
    e.preventDefault();
    const id = Number(inputs.id)
    if(customers.some((c) => c.id == id)) {
        alert("This id already exists");
        return;
    }
    setCustomers([...customers, {id, name: inputs.name}]);
    setInputs({id: "", name: ""})
}
function handleChange(e) {
    const name = e.target.name;
    const value = e.target.value; 
    setInputs(values => ({...values, [name]: value}))
}

return (
    <>
    <h1>List of customers</h1>
    <ul>
        {customers.map((cust) => <li key={cust.id}>Customer name: {cust.name}</li> )}

    </ul>
    <form onSubmit={handleSubmit}>
        <label>Enter customer's id: <input type="number" name="id" value={inputs.id} onChange={handleChange} required /></label>
        <label>Enter customer's name: <input type="text" name="name" value={inputs.name} onChange={handleChange} required /></label>
        <button type="submit">Add customer</button>
    </form>
    </>
)
}

export default Customers;

