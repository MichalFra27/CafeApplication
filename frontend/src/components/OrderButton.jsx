import {useState} from "react";

function OrderButton({ itemName, size, quantity, onAdd }) {
  const name = [size, itemName].filter(Boolean).join(" ");

  return (
    <button
      type="button"
      onClick={onAdd}
      aria-label={`Add ${name} to order, ${quantity} added`}
      className="mt-2 min-h-11 cursor-pointer rounded-full bg-[#F1E3C8] text-[15px] font-semibold hover:bg-[#E9D5B0]"
    >
      {quantity ? `+ Add another (${quantity} added)` : "+ Add to order"}
    </button>
  );
}

export default OrderButton;