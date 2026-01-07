import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const ProductDetail = () => {
  const { Pid } = useParams();
  const id = Number(Pid); // convert URL param to number

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`) // ✅ fixed URL with /
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch product");
        return res.json();
      })
      .then((data) => {
        setProduct(data); // ✅ directly set product object
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <h2 style={{ textAlign: 'center' }}>Loading product...</h2>;
  }

  if (error) {
    return <h2 style={{ color: 'red', textAlign: 'center' }}>{error}</h2>;
  }

  if (!product) {
    return <h2 style={{ color: 'red', textAlign: 'center' }}>Product not found!</h2>;
  }

  // compute availability text from stock
  const availabilityText =
    product.availabilityStatus || (product.stock > 0 ? 'In stock' : 'Out of stock');

  return (
    <div
      style={{
        maxWidth: '800px',
        margin: '20px auto',
        padding: '20px',
        border: '1px solid #ccc',
        borderRadius: '10px',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        fontFamily: 'Arial, sans-serif',
        backgroundColor: '#f9f9f9',
        lineHeight: '1.6',
        textAlign: 'center',
      }}
    >
      <img
        src={product.thumbnail}
        alt={product.title}
        style={{
          width: '400px',
          height: '300px',
          objectFit: 'cover',
          borderRadius: '8px',
          marginBottom: '20px',
        }}
      />
      <h1 style={{ fontSize: '28px', marginBottom: '10px' }}>{product.title}</h1>
      <p style={{ fontSize: '16px', color: '#666', marginBottom: '10px' }}>{product.description}</p>
      <p
        style={{
          fontSize: '20px',
          fontWeight: 'bold',
          color: '#d35400',
          marginBottom: '10px',
        }}
      >
        ₹{product.price}
      </p>
      <p style={{ fontSize: '14px', color: '#555', marginBottom: '5px' }}>
        Brand: {product.brand}
      </p>
      <p
        style={{
          fontSize: '14px',
          color: product.stock > 0 ? 'green' : 'red',
          fontWeight: 'bold',
        }}
      >
        Availability: {availabilityText}
      </p>
    </div>
  );
};

export default ProductDetail;
