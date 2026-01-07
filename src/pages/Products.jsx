import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../Context/CartContext';

const Products = () => {
  const { addToCart } = useCart();

  const [products, setProducts] = useState([]); // ✅ use lowercase state variable

  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then(res => res.json())
      .then((data) => {
        setProducts(data.products); // ✅ save products into state
      })
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  return (
    <div style={{
      fontFamily: 'Arial, sans-serif',
      width: '100%',
      boxSizing: 'border-box',
    }}>
      

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '20px',
        padding: '30px 20px',
        width: '100%',
        boxSizing: 'border-box',
      }}>
        {products.map((ele) => (
          <div
            key={ele.id}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              border: '1px solid #ddd',
              borderRadius: '8px',
              padding: '12px',
              width: '200px',
              backgroundColor: '#fff',
              boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
              transition: 'transform 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.03)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            <Link
              to={`/products/${ele.id}`}
              style={{
                textDecoration: 'none',
                color: '#333',
                width: '100%',
              }}
            >
              <img
                src={ele.thumbnail}
                alt={ele.title}
                style={{
                  width: '100%',
                  height: '150px',
                  objectFit: 'cover',
                  borderRadius: '4px',
                  marginBottom: '10px',
                }}
              />
              <h2 style={{ fontSize: '16px', textAlign: 'center', margin: '0 0 5px 0' }}>{ele.title}</h2>
              <p style={{ fontSize: '14px', textAlign: 'center', margin: 0, color: '#555' }}>₹{ele.price}</p>
            </Link>

            <button
              style={{
                marginTop: '12px',
                padding: '8px 14px',
                backgroundColor: '#007bff',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold',
                transition: 'background-color 0.3s',
              }}
              onClick={() => addToCart(ele)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

     
    </div>
  );
};

export default Products;
