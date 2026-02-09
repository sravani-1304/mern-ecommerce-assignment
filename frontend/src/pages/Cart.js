import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import CartItem from "../components/CartItem";

const Cart = () => {
  const { cart } = useContext(CartContext);

  if (cart.length === 0) return <p>Cart is empty</p>;

  return (
    <div>
      {cart.map(item => (
        <CartItem key={item.id} item={item} />
      ))}
    </div>
  );
};

export default Cart;
