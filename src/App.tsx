import { useState, useEffect } from "react";
import styles from "./App.module.css";

interface ShoppingListItemProps {
  name: string;
  quantity: number;
  pricePerQuantity: number;
}

interface ShoppingListItem {
  name: string;
  quantity: number;
  pricePerQuantity: number;
  subTotal: number;
}

function ShoppingListItem({
  name,
  quantity,
  pricePerQuantity,
}: ShoppingListItemProps) {
  return (
    <div className={styles.ShoppingListItem}>
      <p>{name}</p>
      <p>{quantity}</p>
      <p>{pricePerQuantity}</p>
      <p>{quantity * pricePerQuantity}</p>
    </div>
  );
}

function App() {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(0);
  const [pricePerQuantity, setPricePerQuantity] = useState(0);
  const [error, setError] = useState("");
  const [shoppingList, setShoppingList] = useState<ShoppingListItem[]>([]);
  let grandTotal = 0;
  
  shoppingList.forEach(function(item){
        grandTotal += item.subTotal
    })
  

//   useEffect(function() {
//     shoppingList.forEach(function(item){
//         grandTotal += item.subTotal
//     })
//   })

  function handleAddItem(ev: React.MouseEvent<HTMLButtonElement>) {
    ev.preventDefault();
    setError("");
    if (!name) {
      setError("Name is required");
      return;
    }
    if (!quantity) {
      setError("Quantity is required");
      return;
    }
    if (!pricePerQuantity) {
      setError("Price Per Quantity is required");
      return;
    }

    const newItem: ShoppingListItem = {
      name,
      quantity,
      pricePerQuantity,
      subTotal: quantity * pricePerQuantity,
    };

    setShoppingList(function (prevShoppingListItems) {
      return [...prevShoppingListItems, newItem];
    });
    setName("")
    setQuantity(0)
    setPricePerQuantity(0)
  }

  return (
    <div id={styles.app}>
      <form className={styles.form}>
        <input
          type="text"
          placeholder="Item .e.g. Sugar"
          className={styles.input}
          value={name}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setName(e.target.value)
          }
        />
        <input
          type="number"
          placeholder="Quantity .e.g. 2 pcs"
          className={styles.input}
          value={quantity}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setQuantity(Number(e.target.value))
          }
        />
        <input
          type="number"
          placeholder="Price per Quantity .e.g. 200/="
          className={styles.input}
          value={pricePerQuantity}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setPricePerQuantity(Number(e.target.value))
          }
        />

        <button className={styles.buttonAdd} onClick={handleAddItem}>
          Add Item
        </button>
      </form>
      {error && <p className={styles.errorElement}>{error}</p>}
      {shoppingList.length <=0 ? <h3>You do not have anything in the Shopping List</h3>: shoppingList.map(function (item, idx) {
        return (
          <ShoppingListItem
            name={item.name}
            quantity={item.quantity}
            pricePerQuantity={item.pricePerQuantity}
            key={idx}
          />
        );
      }) }
      <div>
        <h2>Total: {grandTotal}</h2>
      </div>
    </div>
  );
}
export default App;
