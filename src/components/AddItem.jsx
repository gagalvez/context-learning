import { useState } from "react";
import { useShopping } from "../context/ShoppingContext";

function AddItem() {
  const [text, setText] = useState("");
  const { addItem } = useShopping();

  function handleSubmit(e) {
    e.preventDefault();
    if (text.trim() === "") return;
    addItem(text);
    setText("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4 w-xs">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Agrega un producto..."
        className="flex-1 rounded-s bg-slate-900/60 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/40 w-24"
      />
      <button
        type="submit"
        className="rounded-xl bg-sky-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-sky-400 active:scale-[0.98] transition"
      >
        Agregar
      </button>
    </form>
  );
}

export default AddItem;
