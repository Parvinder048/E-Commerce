import React, { useState } from 'react';


const Contact = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${form.name}. Your message has been received.`);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f9f9f9' }}>
      

      <div style={{
        maxWidth: '700px',
        margin: '50px auto',
        padding: '20px',
        backgroundColor: '#fff',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>Contact Us</h1>

        <p style={{ textAlign: 'center', fontSize: '16px', color: '#666' }}>
          Have a question, feedback, or need help? Fill out the form below or reach us directly.
        </p>

        <form onSubmit={handleSubmit} style={{ marginTop: '30px' }}>
          <label style={{ display: 'block', marginBottom: '10px' }}>Name:</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            style={{
              width: '100%',
              padding: '10px',
              marginBottom: '20px',
              border: '1px solid #ccc',
              borderRadius: '4px'
            }}
          />

          <label style={{ display: 'block', marginBottom: '10px' }}>Email:</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            style={{
              width: '100%',
              padding: '10px',
              marginBottom: '20px',
              border: '1px solid #ccc',
              borderRadius: '4px'
            }}
          />

          <label style={{ display: 'block', marginBottom: '10px' }}>Message:</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            required
            rows="5"
            style={{
              width: '100%',
              padding: '10px',
              marginBottom: '20px',
              border: '1px solid #ccc',
              borderRadius: '4px'
            }}
          />

          <button type="submit" style={{
            padding: '10px 20px',
            backgroundColor: '#007bff',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}>
            Submit
          </button>
        </form>

        <div style={{ marginTop: '40px', textAlign: 'center', color: '#555' }}>
          <p><strong>Email:</strong> support@shopyy.com</p>
          <p><strong>Phone:</strong> +91 9880000072</p>
          <p><strong>Address:</strong> Mohali, India</p>
        </div>
      </div>

    </div>
  );
};

export default Contact;
