import {useState, onClick} from "react"

function MenuNavbar({categories, selectedCat, onSelectCat}) {
    return (
        <nav>
        {categories.map((category) => (
            <button key={category}
                    onClick={() => onSelectCat(category)} 
                    className={selectedCat === category ? "active" : ""}>
                        {category}
                    </button>
        ))}

        </nav>
    );


}

export default MenuNavbar;