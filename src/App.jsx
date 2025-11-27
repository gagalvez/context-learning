import { ShoppingProvider } from "./context/ShoppingContext"
import AddItem from "./components/AddItem"
import ItemList from "./components/ItemList"

function App() {

  return (
    <ShoppingProvider>
      <AddItem />
      <ItemList />
    </ShoppingProvider>
  )
}

export default App
