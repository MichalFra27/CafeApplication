import {useState, useEffect} from "react"
import fetchAPI from "../api/client.js"
import MenuNavbar from "../components/MenuNavbar.jsx"
import Header from "../components/Header.jsx"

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
    <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
  {filteredItems.map((item) => (
    <li key={item.item_id} className="flex flex-col gap-1.5 rounded-2xl border border-[#E9D5B0] bg-white p-5">
      <span className="text-xs font-semibold uppercase tracking-widest text-[#8A4A17]">{item.category}</span>
      <span className="font-serif text-xl font-semibold">{item.item_name}</span>
      <ul className="mt-2 flex flex-col gap-1">
        {item.variants.map((variant) => (
            <li key={variant.variant_id} className="flex justify-between gap-4">
                <span>{item.variants.length > 1 ? variant.variant_name : ""}</span>
                <span className="font-semibold">£{variant.price}</span>
            </li>
        ))}
      </ul>
    </li>
  ))}
</ul>
    </>
    );
}

export default MenuPage;