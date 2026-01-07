import React from 'react';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div>
          <h3 style={styles.logo}>Shoppy</h3>
          <p style={styles.text}>Your trusted e-commerce destination.</p>
        </div>
        <div>
          <p style={styles.text}>© {new Date().getFullYear()} Shoppy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: '#ff2025',
    color: '#252f33',
    padding: '20px 0',
    marginTop: '40px',
    width: '100%',
  },
  container: {
    maxWidth: '1200px',
    margin: 'auto',
    padding: '0 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  logo: {
    margin: 0,
    fontSize: '20px',
    color: '#333',
  },
  text: {
    fontSize: '14px',
    margin: '5px 0',
  },
};

export default Footer;
