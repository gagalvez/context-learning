import { createContext, useContext, useState } from "react";

export const ShoppingContext = createContext();

export function ShoppingProvider({ children }) {
    const [items, setItems] = useState([]);

    function addItem(name) {
        const cleanName = name.trim();
        
        if (cleanName === "") return

        const newItem = {
            id: Date.now(),
            name: cleanName
        };
        setItems(prev => [newItem, ...prev])
    }

    function removeItem(id) {
        setItems(prev => prev.filter(items => items.id !== id));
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
