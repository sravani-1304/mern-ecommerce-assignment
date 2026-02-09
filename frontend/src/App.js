import { useState } from "react";
import { CartProvider } from "./context/CartContext";
import ProductList from "./pages/ProductList";
import Cart from "./pages/Cart";

function App() {
  const [page, setPage] = useState("products");

  return (
    <CartProvider>
      <div className="container">

        <div className="header">
          <div className="title">Mini E-Commerce</div>
          <div className="nav-buttons">
            <button className="button" onClick={() => setPage("products")}>
              Products
            </button>
            <button className="button" onClick={() => setPage("cart")}>
              Cart
            </button>
          </div>
        </div>

        {page === "products" ? <ProductList /> : <Cart />}
      </div>
    </CartProvider>
  );
}

export default App;
