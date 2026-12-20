import {useState, useEffect} from "react"
import fetchAPI from "../api/client.js"

function MenuPage() {

    const[items, setItems] = useState([]);
    // useEffect will fetch the items when this page is rendered
    useEffect(() => {
        const fetchItems = async() => {
            const data = await fetchAPI("menu/");
            setItems(data);
        };
        fetchItems();
        }, []);
    return (
    <>
    <ul>
    {items.map((item) => (
        <li key={item.item_id}>
            {item.item_name} - {item.category}
        </li>
    ))}
    </ul>
    </>
    );
}

export default MenuPage;