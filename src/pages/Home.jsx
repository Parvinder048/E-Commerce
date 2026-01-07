import React, { useEffect, useState } from 'react';


const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch products");
        return res.json();
      })
      .then((data) => {
        setProducts(data.products); // ✅ set products
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
     

      {/* Hero Section */}
      <div
        style={{
          background: '#f2f2f2',
          padding: '50px 20px',
          textAlign: 'center',
        }}
      >
        <h1 style={{ fontSize: '36px', marginBottom: '10px' }}>
          Welcome to Our Store
        </h1>
        <p style={{ fontSize: '18px', color: '#555' }}>
          Find the best deals on top products
        </p>
      </div>

      {/* Featured Products */}
      <h2 style={{ textAlign: 'center', margin: '30px 0' }}>
        Featured Products
      </h2>

      {loading && (
        <p style={{ textAlign: 'center', fontSize: '18px' }}>Loading...</p>
      )}
      {error && (
        <p style={{ textAlign: 'center', color: 'red', fontSize: '18px' }}>
          {error}
        </p>
      )}

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '20px',
          padding: '0 20px 40px',
        }}
      >
        {!loading &&
          !error &&
          products.slice(0, 10).map((ele) => (
            <div
              key={ele.id}
              style={{
                width: '220px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                padding: '10px',
                textAlign: 'center',
                boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
                background: '#fff',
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
                }}
              />
              <h3 style={{ fontSize: '16px', marginTop: '10px' }}>
                {ele.title}
              </h3>
              <p style={{ color: '#888' }}>₹{ele.price}</p>
              <button
                style={{
                  marginTop: '10px',
                  padding: '8px 12px',
                  background: '#007bff',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              >
                Buy Now
              </button>
            </div>
          ))}
      </div>

    
    </div>
  );
};

export default Home;
