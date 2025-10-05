import React from 'react';
import classes from './Footer.module.css'; // we'll create CSS separately

const Footer = () => {
  return (
    <footer className={classes.footer}>
      <div className={classes.container}>

        {/* About Section */}
        <div className={classes.about}>
          <h3>Stay Positive</h3>
          <p>
            Inspiring and motivating you every day. Share positivity, ideas, and creativity.
          </p>
        </div>

        {/* Quick Links Section */}
        <div className={classes.links}>
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/profile">Profile</a></li>
            <li><a href="/settings">Settings</a></li>
            <li><a href="/upload">Upload</a></li>
          </ul>
        </div>

        {/* Social Media Section */}
        <div className={classes.social}>
          <h4>Follow Us</h4>
          <div className={classes.icons}>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">Twitter</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className={classes.bottom}>
        <p>&copy; {new Date().getFullYear()} Stay Positive. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
