import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const CartItem = ({ item }) => {
  const { removeFromCart, updateQuantity } = useContext(CartContext);

  return (
    <div className="cart-item">
      <div>
        <strong>{item.name}</strong> <br />
        ₹{item.price}
      </div>

      <div>
        Qty:
        <input
          type="number"
          value={item.quantity}
          min="1"
          onChange={(e) =>
            updateQuantity(item.id, Number(e.target.value))
          }
        />
        <button
          className="button"
          style={{ marginLeft: "10px", backgroundColor: "red" }}
          onClick={() => removeFromCart(item.id)}
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;
