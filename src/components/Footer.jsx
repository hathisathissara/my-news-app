import React from 'react';
import './Footer.css'; // We'll create this for styling

const Footer = () => {
    const currentYear = new Date().getFullYear(); // Get the current year dynamically

    return (
        <footer className="footer">
            <p>&copy; {currentYear} NewsApp. All Rights Reserved.</p>
            <p >
                Develop by <a href="https://hathisathissara.unaux.com" target="_blank" rel="noopener noreferrer" >Hathisa Thissara</a>.
            </p>
        </footer>
    );
};

export default Footer;