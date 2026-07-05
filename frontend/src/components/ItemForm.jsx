import { useState } from "react";
import api from "../service/api";   // or ../service/api if that's your folder name

function ItemForm() {
  const [item, setItem] = useState({
    name: "",
    price: "",
    quantity: ""
  });

  const handleChange = (e) => {
    setItem({
      ...item,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/Item/create", item);

      alert(response.data.message);

      setItem({
        name: "",
        price: "",
        quantity: ""
      });

    } catch (err) {
      console.log(err);
      alert("Failed to create item");
    }
  };

  return (
    <div>
      <h2>Add Item</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Item Name"
          value={item.name}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="number"
          name="price"
          placeholder="Item Price"
          value={item.price}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="number"
          name="quantity"
          placeholder="Item Quantity"
          value={item.quantity}
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">Add Item</button>

      </form>
    </div>
  );
}

export default ItemForm;