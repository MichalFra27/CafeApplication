import {useState, useEffect} from "react"
import fetchAPI from "../api/client.js"
import MenuNavbar from "../components/MenuNavbar.jsx"

function MenuPage() {
    // Before a category is selected all items are displayed
    const[selected, setSelected] = useState("All")

    const[items, setItems] = useState([]);
    // useEffect will fetch the items when this page is rendered
    useEffect(() => {
        const fetchItems = async() => {
            const data = await fetchAPI("menu/");
            setItems(data);
        };
        fetchItems();
        }, []);
        const categories = ["All", ...new Set(items.map((item) => item.category))];
        const filteredItems = items.filter((item) => selected === "All" || item.category === selected)
    return (
    <>
    <MenuNavbar categories={categories} selectedCat={selected} onSelectCat={setSelected}/>
    <ul>
    {filteredItems.map((item) => (
        <li key={item.item_id}>
            {item.item_name} - {item.price}
        </li>
    ))}
    </ul>
    </>
    );
}

export default MenuPage;