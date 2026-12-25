import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import { t, locales } from "../../lib/i18n";
import { sanityFetch } from "../../lib/sanity";
import { alternatesFor } from "../../lib/seo";
import { PROJECTS_QUERY, POSTS_QUERY, EXPERIENCES_QUERY, PROFILE_QUERY } from "../../lib/queries";

export const revalidate = 60;

const PUBLICATIONS_QUERY = `*[_type == "publication"] | order(publishedAt desc)[0...4]{_id, "title":coalesce(title[$locale],title.en), "summary":coalesce(summary[$locale],summary.en), authors, venue, publishedAt, doi}`;
const PATENTS_QUERY = `*[_type == "patent"] | order(date desc)[0...4]{_id, "title":coalesce(title[$locale],title.en), "summary":coalesce(summary[$locale],summary.en), number, status, date, externalUrl}`;

const researchCopy = {
  en: { title: "Research & intellectual property", papers: "Research papers", patents: "Patents", emptyPapers: "Research papers and publication links will appear here.", emptyPatents: "Patent details and filing links will appear here.", view: "View details" },
  tr: { title: "Araştırma ve fikri mülkiyet", papers: "Araştırma makaleleri", patents: "Patentler", emptyPapers: "Araştırma makaleleri ve yayın bağlantıları burada yer alacak.", emptyPatents: "Patent bilgileri ve başvuru bağlantıları burada yer alacak.", view: "Detayları gör" },
  ar: { title: "الأبحاث والملكية الفكرية", papers: "الأبحاث", patents: "براءات الاختراع", emptyPapers: "ستظهر هنا الأبحاث وروابط النشر.", emptyPatents: "ستظهر هنا تفاصيل براءات الاختراع وروابطها.", view: "عرض التفاصيل" },
  bg: { title: "Изследвания и интелектуална собственост", papers: "Научни публикации", patents: "Патенти", emptyPapers: "Тук ще се показват публикации и връзки към тях.", emptyPatents: "Тук ще се показват патенти и връзки към тях.", view: "Виж подробности" },
  ru: { title: "Исследования и интеллектуальная собственность", papers: "Научные публикации", patents: "Патенты", emptyPapers: "Здесь появятся публикации и ссылки на них.", emptyPatents: "Здесь появятся сведения о патентах и ссылки на них.", view: "Подробнее" },
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return { alternates: alternatesFor(locale) };
}

export default async function Home({ params }) {
  const { locale } = await params;
  const c = t(locale);
  const research = researchCopy[locale] || researchCopy.en;
  const [projects, posts, experience, profile, publications, patents] = await Promise.all([
    sanityFetch(PROJECTS_QUERY, { locale }),
    sanityFetch(POSTS_QUERY, { locale }),
    sanityFetch(EXPERIENCES_QUERY, { locale }),
    sanityFetch(PROFILE_QUERY, { locale }),
    sanityFetch(PUBLICATIONS_QUERY, { locale }),
    sanityFetch(PATENTS_QUERY, { locale }),
  ]);

  const featuredProjects = (projects || []).slice(0, 3);
  const featuredPosts = (posts || []).slice(0, 3);
  const career = (experience || []).slice(0, 6);

  return (
    <main>
      <SiteHeader locale={locale} locales={locales} copy={c} />

      <section className="hero">
        <div className="hero-copy">
          <div>
            <div className="kicker">{c.eyebrow} · Istanbul / Global</div>
            <h1>{profile?.headline || c.title}</h1>
            <p className="hero-lead">{profile?.bio || c.intro}</p>
          </div>
          <div className="hero-actions">
            <a className="btn btn-primary" href="/Metin_Barut_Resume_Nov_2026.pdf" aria-label="Download Metin Barut CV">{c.cv} ↓</a>
            <a className="btn btn-quiet" href={profile?.linkedin || "https://www.linkedin.com/in/metin-barut-4b707a1/"} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a className="btn btn-quiet" href={profile?.github || "https://github.com/metinbarut"} target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </div>
        <aside className="hero-aside" aria-label="Career summary">
          <div className="kicker aside-label">Field of practice / 2026</div>
          <div className="orbit" aria-hidden="true" />
          <div className="hero-index">
            <div><strong>30+</strong><span>Years building</span></div>
            <div><strong>Edge</strong><span>Cloud & AI</span></div>
            <div><strong>Global</strong><span>Product delivery</span></div>
            <div><strong>Systems</strong><span>Distributed</span></div>
          </div>
        </aside>
      </section>

      <section id="about" className="section">
        <div className="shell profile-grid">
          <div>
            <div className="kicker">01 / Profile</div>
            <p className="profile-quote">From product strategy to systems architecture.</p>
          </div>
          <div className="profile-copy">
            <p>
              Technology and product leader with three decades across telecommunications, software engineering, digital products, cloud platforms and distributed systems. Experience spans Vodafone and Nokia, with recent edge-cloud work in distributed microservices and platform quality.
            </p>
            <p>
              Current interests concentrate on Edge AI, Agentic AI, RAG-enabled applications and resilient hybrid execution across on-device and cloud environments.
            </p>
            <div className="focus-list">
              <div><span>01</span>Hybrid Edge–Cloud</div>
              <div><span>02</span>Agentic & RAG Systems</div>
              <div><span>03</span>Platform Leadership</div>
              <div><span>04</span>Distributed Architecture</div>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="section">
        <div className="shell">
          <div className="section-heading">
            <div><div className="kicker">02 / Selected work</div><h2>{c.projects}</h2></div>
            <span className="section-number">01—03</span>
          </div>
          {featuredProjects.length ? (
            <div className="project-grid">
              {featuredProjects.map((project) => (
                <article className="project-card" key={project._id}>
                  <div>
                    <div className="kicker">{project.category || "Engineering"}</div>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                  </div>
                  <div className="tag-row">
                    {(project.tags || []).slice(0, 5).map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="project-card"><p>{c.fallback} Add project documents in Sanity Studio.</p></div>
          )}
        </div>
      </section>

      <section id="research" className="section">
        <div className="shell">
          <div className="section-heading">
            <div><div className="kicker">03 / Research &amp; IP</div><h2>{research.title}</h2></div>
            <span className="section-number">Papers · Patents</span>
          </div>
          <div className="research-grid">
            <div className="research-panel">
              <div className="research-panel-heading"><span className="kicker">01 / Publications</span><h3>{research.papers}</h3></div>
              {(publications || []).length ? publications.map((paper) => (
                <article className="research-card" key={paper._id}>
                  <div className="research-meta">{[paper.venue, paper.publishedAt?.slice(0, 4)].filter(Boolean).join(" · ")}</div>
                  <h4>{paper.title}</h4>
                  {paper.summary && <p>{paper.summary}</p>}
                  {paper.authors?.length > 0 && <div className="research-authors">{paper.authors.join(" · ")}</div>}
                  {paper.doi && <a className="mono research-link" href={paper.doi} target="_blank" rel="noreferrer">{research.view} ↗</a>}
                </article>
              )) : <p className="research-empty">{research.emptyPapers}</p>}
            </div>
            <div className="research-panel patent-panel">
              <div className="research-panel-heading"><span className="kicker">02 / Invention</span><h3>{research.patents}</h3></div>
              {(patents || []).length ? patents.map((patent) => (
                <article className="research-card" key={patent._id}>
                  <div className="research-meta">{[patent.status, patent.date?.slice(0, 4), patent.number].filter(Boolean).join(" · ")}</div>
                  <h4>{patent.title}</h4>
                  {patent.summary && <p>{patent.summary}</p>}
                  {patent.externalUrl && <a className="mono research-link" href={patent.externalUrl} target="_blank" rel="noreferrer">{research.view} ↗</a>}
                </article>
              )) : <p className="research-empty">{research.emptyPatents}</p>}
            </div>
          </div>
        </div>
      </section>

      <section id="writing" className="section">
        <div className="shell">
          <div className="section-heading">
            <div><div className="kicker">04 / Knowledge feed</div><h2>{c.writing}</h2></div>
            <Link className="btn btn-quiet" href={`/${locale}/writing`}>{c.all} →</Link>
          </div>
          {featuredPosts.length ? (
            <div className="writing-grid">
              {featuredPosts.map((post) => (
                <article className="post-card" key={post._id}>
                  <div className="post-meta">{post.category || "Notes"} · {post.publishedAt?.slice(0, 10)}</div>
                  <div>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                  </div>
                  <Link className="mono" href={`/${locale}/writing/${post.slug}`}>{c.read} →</Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="post-card"><p>{c.fallback} Create posts in Sanity Studio.</p></div>
          )}
        </div>
      </section>

      <section id="experience" className="section">
        <div className="shell">
          <div className="section-heading">
            <div><div className="kicker">05 / Career</div><h2>{c.experience}</h2></div>
            <span className="section-number">1995—2026</span>
          </div>
          {career.length ? (
            <div className="timeline">
              {career.map((item) => (
                <article className="timeline-item" key={item._id}>
                  <div className="timeline-date">{item.startDate?.slice(0, 7)} — {item.endDate ? item.endDate.slice(0, 7) : "Present"}</div>
                  <div className="timeline-role"><h3>{item.role}</h3><span>{item.company}</span></div>
                  <p className="timeline-summary">{item.summary}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="timeline-item"><p className="timeline-summary">Career highlights are available in the CV. Populate detailed localized entries in Sanity Studio.</p></div>
          )}
        </div>
      </section>

      <section id="contact" className="contact-band">
        <div className="shell section">
          <div><div className="kicker">06 / Contact</div><h2>{c.contact}</h2></div>
          <div className="contact-actions">
            <a className="btn" href={`mailto:${profile?.email || "mbarut@gmail.com"}`}>{profile?.email || "mbarut@gmail.com"} ↗</a>
            <a className="btn" href="/Metin_Barut_Cover_Letter_Nov.pdf">{c.letter} ↓</a>
          </div>
        </div>
      </section>

      <SiteFooter locale={locale} />
    </main>
  );
}