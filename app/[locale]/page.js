import Link from "next/link";
import { t, locales } from "../../lib/i18n";
import LanguageSwitcher from "../../components/LanguageSwitcher";
import { sanityFetch } from "../../lib/sanity";
import { PROJECTS_QUERY, POSTS_QUERY, EXPERIENCES_QUERY, PROFILE_QUERY } from "../../lib/queries";

export const revalidate = 60;


export default async function Home({ params }) {
  const { locale } = await params, c = t(locale);
  const [projects, posts, experience, profile] = await Promise.all([
    sanityFetch(PROJECTS_QUERY, { locale }),
    sanityFetch(POSTS_QUERY, { locale }),
    sanityFetch(EXPERIENCES_QUERY, { locale }),
    sanityFetch(PROFILE_QUERY, { locale })
  ]);
  const nav = [
    ["about", "#about"],
    ["work", "#work"],
    ["writing", "#writing"],
    ["experience", "#experience"],
    ["contact", "#contact"]
  ];

  return (
    <main>
      <header className="shell" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 26, paddingBottom: 26 }}>
        <Link href={`/${locale}`} className="mono" style={{ fontWeight: 500 }}>MB<span className="accent">.</span></Link>
        <nav style={{ display: "flex", gap: 20, flexWrap: "wrap", fontSize: 13 }}>
          {nav.map(([k, h]) => <a key={k} href={h}>{c.nav[k]}</a>)}
          <LanguageSwitcher locale={locale} locales={locales} />
        </nav>
      </header>

      <section className="shell grid-bg" style={{ paddingTop: 105, paddingBottom: 110 }}>
        <div className="kicker">{c.eyebrow} / ISTANBUL · GLOBAL</div>
        <h1 style={{ marginTop: 25 }}>{profile?.headline || c.title}</h1>
        <p className="muted" style={{ fontSize: 18, lineHeight: 1.8, maxWidth: 760 }}>{profile?.bio || c.intro}</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 32 }}>
          <a className="btn primary" href="/Metin_Barut_Resume_Nov_2026.pdf">{c.cv}</a>
          <a className="btn" href="https://www.linkedin.com/in/metin-barut-4b707a1/" target="_blank" rel="noreferrer">{c.linkedin} ↗</a>
          <a className="btn" href="https://github.com/metinbarut" target="_blank" rel="noreferrer">{c.github} ↗</a>
        </div>
        <p className="mono muted" style={{ marginTop: 42, fontSize: 12 }}>30+ YEARS · PRODUCT LEADERSHIP · DISTRIBUTED SYSTEMS · HYBRID AI</p>
      </section>

      <section id="about" className="shell section">
        <div className="kicker">01 / PROFILE</div>
        <h2>From product strategy to systems architecture.</h2>
        <p className="muted" style={{ maxWidth: 820, lineHeight: 1.9 }}>
          30+ years across telecommunications, software engineering, digital products, cloud platforms and distributed systems. Former leadership roles at Vodafone and Nokia, with recent edge-cloud platform experience at mimik Technology. Current interests: Edge AI, Agentic AI, RAG-enabled applications and offline/on-device plus cloud execution.
        </p>
      </section>

      <section id="work" className="shell section">
        <div className="kicker">02 / {c.projects}</div>
        <h2>{c.projects}</h2>
        <div className="cards">
          {(projects || []).length ? projects.map(p => (
            <article className="panel card" key={p._id}>
              <div className="kicker">{p.category || "ENGINEERING"}</div>
              <h3>{p.title}</h3>
              <p className="muted">{p.summary}</p>
              <div>{(p.tags || []).map(x => <span className="mono muted" style={{ fontSize: 11, marginRight: 10 }} key={x}>#{x}</span>)}</div>
              <p style={{ marginTop: 22 }}>
                {p.repoUrl && <a className="accent" href={p.repoUrl}>Source ↗</a>}{" "}
                {p.demoUrl && <a className="accent" href={p.demoUrl}>Demo ↗</a>}
              </p>
            </article>
          )) : <div className="panel card muted">{c.fallback} Add project documents in Sanity Studio.</div>}
        </div>
      </section>

      <section id="writing" className="shell section">
        <div className="kicker">03 / KNOWLEDGE FEED</div>
        <h2>{c.writing}</h2>
        <div className="cards">
          {(posts || []).length ? posts.map(p => (
            <article className="panel card" key={p._id}>
              <div className="mono muted" style={{ fontSize: 11 }}>{p.category || "NOTES"} · {p.publishedAt?.slice(0, 10)}</div>
              <h3>{p.title}</h3>
              <p className="muted">{p.excerpt}</p>
              <Link className="accent" href={`/${locale}/writing/${p.slug}`}>{c.read} →</Link>
            </article>
          )) : <div className="panel card muted">{c.fallback} Create posts in Sanity Studio.</div>}
        </div>
        <p style={{ marginTop: 22 }}><Link className="btn" href={`/${locale}/writing`}>{c.all} →</Link></p>
      </section>

      <section id="experience" className="shell section">
        <div className="kicker">04 / CAREER</div>
        <h2>{c.experience}</h2>
        {(experience || []).length ? experience.map(e => (
          <div key={e._id} className="panel card" style={{ marginBottom: 12 }}>
            <div className="accent mono" style={{ fontSize: 12 }}>{e.startDate} — {e.endDate || "Present"}</div>
            <h3>{e.role} · {e.company}</h3>
            <p className="muted">{e.summary}</p>
          </div>
        )) : <div className="panel card muted">Career highlights are based on the uploaded November 2026 CV. Populate detailed localized entries in Sanity Studio.</div>}
      </section>

      <section id="contact" className="shell section">
        <div className="kicker">05 / CONTACT</div>
        <h2>{c.contact}</h2>
        <p className="muted">Istanbul, Türkiye · Canadian & Turkish citizen</p>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <a className="btn primary" href="mailto:mbarut@gmail.com">mbarut@gmail.com</a>
          <a className="btn" href="https://www.linkedin.com/in/metin-barut-4b707a1/">LinkedIn ↗</a>
          <a className="btn" href="https://github.com/metinbarut">GitHub ↗</a>
          <a className="btn" href="/Metin_Barut_Cover_Letter_Nov.pdf">{c.letter} ↗</a>
          <Link className="btn" href="/game/">Game ↗</Link>
        </div>
      </section>

      <footer className="shell muted mono" style={{ padding: "28px 0", fontSize: 11 }}>
        © {new Date().getFullYear()} METIN BARUT · BUILT WITH NEXT.JS + SANITY
      </footer>
    </main>
  );
}