import { useShopping } from "../context/ShoppingContext";

function ItemList() {
  const { items, removeItem } = useShopping();

  return (
    <ul className="space-y-2">
      {items.lenghth === 0 ? (
        <p>No haz agregado una tarea</p>
      ) : (
        items.map((item) => (
          <li
            key={item.id}
            className="flex items-center justify-between rounded-xl border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm"
          >
            <span className="text-slate-100">{item.name}</span>
            <button
              onClick={() => removeItem(item.id)}
              className="text-xs text-slate-500 hover:text-red-400"
            >
              Eliminar
            </button>
          </li>
        ))
      )}
    </ul>
  );
}

export default ItemList;
