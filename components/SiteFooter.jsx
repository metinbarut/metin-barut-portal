import Link from "next/link";

export default function SiteFooter({ locale }) {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <div className="brand footer-brand"><span>MB</span><i /></div>
          <p>Systems, ideas and field notes<br />from the edge of technology.</p>
        </div>
        <div className="footer-links">
          <a href="https://www.linkedin.com/in/metin-barut-4b707a1/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href="https://github.com/metinbarut" target="_blank" rel="noreferrer">GitHub ↗</a>
          <Link href={`/${locale}/writing`}>Writing</Link>
        </div>
        <p className="copyright">© {new Date().getFullYear()} Metin Barut</p>
      </div>
    </footer>
  );
}
