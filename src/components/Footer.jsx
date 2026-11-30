import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-brand">
          <strong>CampusFind</strong> &mdash; Helping college students recover lost belongings.
        </p>
        <p className="footer-meta">
          Built with React.js &amp; Browser LocalStorage &bull; &copy; {new Date().getFullYear()} CampusFind
        </p>
      </div>
    </footer>
  );
}

export default Footer;
