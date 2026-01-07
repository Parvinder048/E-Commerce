import React from "react";
import { useCart } from "../Context/CartContext";

const Cart = () => {
  const { cart, removeFromCart, decreaseQuantity, addToCart, clearCart } = useCart();

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div style={{
      padding: "20px",
      fontFamily: "Arial, sans-serif",
      maxWidth: "600px",
      margin: "0 auto",
    }}>
      <h1 style={{ marginBottom: "20px" }}>🛒 Your Cart</h1>

      {cart.length === 0 ? (
        <p style={{ fontSize: "16px", color: "#555" }}>Your cart is empty</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {cart.map((item) => (
            <li key={item.id} style={{
              marginBottom: "15px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1px solid #ddd",
              paddingBottom: "10px",
            }}>
              <div style={{ display: "flex", alignItems: "center" }}>
                <img src={item.thumbnail} alt={item.title} style={{
                  width: "50px",
                  height: "50px",
                  marginRight: "10px",
                  borderRadius: "4px",
                  objectFit: "cover",
                }} />
                <span style={{ fontSize: "14px", fontWeight: "bold" }}>{item.title}</span>
              </div>

              <div style={{ display: "flex", alignItems: "center" }}>
                <button onClick={() => decreaseQuantity(item.id)} style={{
                  padding: "4px 8px",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                  cursor: "pointer",
                  marginRight: "5px",
                }}>➖</button>
                <span style={{ fontSize: "14px", margin: "0 5px" }}>{item.quantity}</span>
                <button onClick={() => addToCart(item)} style={{
                  padding: "4px 8px",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                  cursor: "pointer",
                  marginLeft: "5px",
                }}>➕</button>

                <span style={{ marginLeft: "15px", color: "#007bff", fontWeight: "bold" }}>₹{item.price * item.quantity}</span>

                <button style={{
                  backgroundColor: "#dc3545",
                  color: "#fff",
                  border: "none",
                  borderRadius: "4px",
                  padding: "5px 10px",
                  cursor: "pointer",
                  marginLeft: "10px",
                }} onClick={() => removeFromCart(item.id)}>❌ Remove</button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {cart.length > 0 && (
        <>
          <h2 style={{ marginTop: "20px", textAlign: "right" }}>Total: ₹{total}</h2>
          <button onClick={clearCart} style={{
            marginTop: "15px",
            backgroundColor: "#000",
            color: "#fff",
            padding: "8px 15px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}>🗑️ Clear Cart</button>
        </>
      )}
    </div>
  );
};

export default Cart;
