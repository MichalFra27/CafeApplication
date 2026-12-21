import {useState} from "react"

function MenuNavbar({categories, selectedCat, onSelectCat}) {
    return (
        <nav className="flex flex-wrap justify-center gap-2.5 pt-7 pb-2">
        {categories.map((category) => (
            <button key={category}
                    onClick={() => onSelectCat(category)} 
                    className={ `min-h1-11 rounded-full px-5 text-[15px] 
                        transition-colors ${selectedCat === category ? 
                            "bg-[#3B2A1E] font-semibold text-[#FBF3E4]" : "bg-[#F1E3C8] font-medium text-[#3B2A1E] hover:bg-[#E9D5B0]"}`}>
                        {category}
                    </button>
        ))}

        </nav>
    );


}

export default MenuNavbar;