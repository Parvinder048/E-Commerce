import React from 'react'


const About = () => {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f9f9f9' }}>
     

      <div style={{
        maxWidth: '1000px',
        margin: '50px auto',
        padding: '0 20px',
        textAlign: 'center',
        lineHeight: '1.7'
      }}>
        <h1 style={{ fontSize: '36px', marginBottom: '20px' }}>About Shoppy</h1>

        <p style={{ fontSize: '18px', color: '#555' }}>
          <strong>Shoppy</strong> is your one-stop online shopping destination designed to make shopping easy, fast, and enjoyable. 
          We offer a curated selection of top-quality products ranging from electronics, fashion, beauty, and home essentials – all at competitive prices.
        </p>

        <h2 style={{ marginTop: '40px', fontSize: '28px' }}>Our Mission</h2>
        <p style={{ fontSize: '17px', color: '#555' }}>
          To provide a seamless, secure, and enjoyable shopping experience by offering high-quality products, excellent customer service, and fast delivery.
        </p>

        <h2 style={{ marginTop: '30px', fontSize: '28px' }}>Why Shop with Us?</h2>
        <ul style={{ listStyleType: 'none', padding: 0, fontSize: '17px', color: '#444', textAlign: 'left', maxWidth: '700px', margin: '0 auto' }}>
          <li>✔ Wide variety of products from trusted brands</li>
          <li>✔ Secure payment options and easy checkout</li>
          <li>✔ Fast shipping with real-time tracking</li>
          <li>✔ 24/7 customer support</li>
          <li>✔ Hassle-free returns and refunds</li>
        </ul>

        <h2 style={{ marginTop: '30px', fontSize: '28px' }}>Our Vision</h2>
        <p style={{ fontSize: '17px', color: '#555' }}>
          To become the most loved and trusted e-commerce platform for millions of customers across India and beyond.
        </p>

        <h2 style={{ marginTop: '30px', fontSize: '28px' }}>Get in Touch</h2>
        <p style={{ fontSize: '17px', color: '#555' }}>
          Have questions, feedback, or suggestions? Reach out to us anytime at <a href="mailto:support@shopease.com">support@shopease.com</a>. 
          We love hearing from you!
        </p>
      </div>

      
    </div>
  );
};

export default About;
