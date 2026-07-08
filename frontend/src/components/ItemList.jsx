import { useState, useEffect } from "react";
import api from "../service/api"; // or ../services/api

function ItemList() {

    const [items, setItems] = useState([]);

    const getItems = async () => {
        try {
            const response = await api.get("/Item/all"); // change if your backend uses /all
            setItems(response.data);
        } catch (err) {
            console.log(err.message);
        }
    };

    useEffect(() => {
        getItems();
    }, []);

    return (
        <div>
            <h2>Items List</h2>

            <table border="1">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Quantity</th>
                    </tr>
                </thead>

                <tbody>
                    {items.map((item) => (
                        <tr key={item._id}>
                            <td>{item.name}</td>
                            <td>{item.price}</td>
                            <td>{item.quantity}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    );
}

export default ItemList;