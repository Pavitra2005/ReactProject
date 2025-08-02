import React from 'react';

const styles = {
  page: {
    padding: '20px',
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  container: {
    maxWidth: '500px',
    margin: '0 auto',
    padding: '20px',
    backgroundColor:'#fff',
    borderRadius: '10px',
    boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)'
  },
  heading: {
    fontSize: '24px',
    fontWeight: 'bold',
    marginBottom: '10px'
  },
  profile: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: '20px'
  },
  profileImage: {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    marginBottom: '10px'
  },
  name: {
    fontSize: '18px',
    fontWeight: 'bold',
    marginBottom: '5px'
  },
  designation: {
    fontSize: '16px',
    color: '#666'
  },
  contactInfo: {
    marginBottom: '20px'
  },
  contactItem: {
    fontSize: '16px',
    marginBottom: '10px'
  },
  link: {
    textDecoration: 'none',
    color: '#337ab7'
  }
};

const ContactPage = () => {
  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.heading}>Contact Us</h1>
        <div style={styles.profile}>
          <img src="https://www.pngitem.com/pimgs/m/348-3481514_circle-profile-girl-hd-png-download.png" alt="Profile" style={styles.profileImage} />
          <h2 style={styles.name}>Diana</h2>
          <p style={styles.designation}>Customer Support Representative</p>
        </div>
        {/* Contact Information Section */}
        <div style={styles.contactInfo}>
          <p style={styles.contactItem}>
            <strong>Email:</strong> <a href="mailto:info@yourcompany.com" style={styles.link}>info@yourcompany.com</a>
          </p>
          <p style={styles.contactItem}>
            <strong>Phone:</strong> <a href="tel:+1234567890" style={styles.link}>+1 234 567 890</a>
          </p>
          <p style={styles.contactItem}>
            <strong>Address:</strong> 1234 Main Street, Suite 200, Hyderabad, India
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;