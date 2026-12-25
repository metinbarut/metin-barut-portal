import Link from "next/link";
import { getSite } from "../lib/content";

export default async function SiteFooter({ locale }) {
  const { texts, profile } = await getSite(locale);
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <div className="brand footer-brand"><span>MB</span><i /></div>
          <p style={{ maxWidth: 260 }}>{texts.footerTagline}</p>
        </div>
        <div className="footer-links">
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <Link href={`/${locale}/writing`}>{texts.navWriting}</Link>
        </div>
        <p className="copyright" lang="en">© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  );
}
