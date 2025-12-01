import { createContext, useContext, useState, useEffect } from "react";

export const ShoppingContext = createContext();

function getInitialItems() {
  const saved = localStorage.getItem("items");
  return saved ? JSON.parse(saved) : [];
}

export function ShoppingProvider({ children }) {
  const [items, setItems] = useState(getInitialItems);

  useEffect(() => {
    localStorage.setItem("items", JSON.stringify(items));
  }, [items]);

  function addItem(name) {
    const cleanName = name.trim();
    if (cleanName === "") return;

    const newItem = {
      id: Date.now(),
      name: cleanName,
    };

    setItems((prev) => [newItem, ...prev]);
  }

  function removeItem(id) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <ShoppingContext.Provider value={{ items, addItem, removeItem }}>
      {children}
    </ShoppingContext.Provider>
  );
}

export function useShopping() {
  const context = useContext(ShoppingContext);
  return context;
}
