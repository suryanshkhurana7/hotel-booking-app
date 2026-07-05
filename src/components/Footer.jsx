import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>StayScout · a demo booking experience built for learning purposes.</p>
        <p>
          Powered by the{' '}
          <a
            href="https://demohotelsapi.pythonanywhere.com/"
            target="_blank"
            rel="noreferrer"
          >
            Hotel Search API
          </a>
        </p>
      </div>
    </footer>
  );
}
