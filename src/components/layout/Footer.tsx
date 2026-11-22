import { useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { site } from '../../data/site';

export default function Footer() {
  const { pathname } = useLocation();
  const homeHref = pathname === '/' ? '#home' : '/#home';

  return (
    <footer className="site-footer">
      <div className="page-shell footer-inner">
        <a className="footer-brand" href={homeHref}>
          {site.name}<span>.</span>
        </a>
        <span className="footer-note">Designed with intent. Built with curiosity.</span>
        <a className="back-to-top" href={homeHref}>
          Back to top <ArrowUpRight size={14} />
        </a>
        <span className="footer-copyright">
          © {new Date().getFullYear()} {site.name}
        </span>
      </div>
    </footer>
  );
}
