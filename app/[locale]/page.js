import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import { getSite } from "../../lib/content";
import { sanityFetch } from "../../lib/sanity";
<<<<<<< HEAD
import { PROJECTS_QUERY, POSTS_QUERY, EXPERIENCES_QUERY, PUBLICATIONS_QUERY, PATENTS_QUERY } from "../../lib/queries";
=======
import { alternatesFor } from "../../lib/seo";
import { PROJECTS_QUERY, POSTS_QUERY, EXPERIENCES_QUERY, PROFILE_QUERY } from "../../lib/queries";
>>>>>>> e0a06ed1de57b54e23e74b6754659e1030c3a1d8

export const revalidate = 60;

const pad = (number) => String(number).padStart(2, "0");

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return { alternates: alternatesFor(locale) };
}

export default async function Home({ params }) {
  const { locale } = await params;
  const [{ texts, profile }, ...lists] = await Promise.all([
    getSite(locale),
    sanityFetch(PROJECTS_QUERY, { locale }),
    sanityFetch(POSTS_QUERY, { locale }),
    sanityFetch(EXPERIENCES_QUERY, { locale }),
    sanityFetch(PUBLICATIONS_QUERY, { locale }),
    sanityFetch(PATENTS_QUERY, { locale }),
  ]);
  const [projects, posts, career, publications, patents] = lists.map((list) => list || []);

  const startYears = career.map((item) => item.startDate?.slice(0, 4)).filter(Boolean).sort();
  const lastYear = career.some((item) => !item.endDate)
    ? texts.present
    : career.map((item) => item.endDate.slice(0, 4)).sort().at(-1);

  return (
    <main>
      <SiteHeader locale={locale} />

      <section className="hero">
        <div className="hero-copy">
          <div>
            <div className="kicker">{texts.eyebrow} · {profile.location}</div>
            <h1>{texts.title}</h1>
            <p className="hero-lead">{texts.intro}</p>
          </div>
          <div className="hero-actions">
            <a className="btn btn-primary" href={profile.cvUrl}>{texts.cv} ↓</a>
            <a className="btn btn-quiet" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a className="btn btn-quiet" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </div>
        <aside className="hero-aside" aria-label={texts.asideLabel}>
          <div className="kicker aside-label">{texts.asideLabel} / {new Date().getFullYear()}</div>
          <div className="orbit" aria-hidden="true" />
          <div className="hero-index">
            {profile.stats.map(({ value, label }, index) => (
              <div key={index}><strong>{value}</strong><span>{label}</span></div>
            ))}
          </div>
        </aside>
      </section>

      <section id="about" className="section">
        <div className="shell profile-grid">
          <div>
            <div className="kicker">01 / {texts.aboutKicker}</div>
            <p className="profile-quote">{profile.headline}</p>
          </div>
          <div className="profile-copy">
            {profile.bio.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            <div className="focus-list">
              {profile.focusAreas.map((area, index) => (
                <div key={index}><span>{pad(index + 1)}</span>{area}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="section">
        <div className="shell">
          <div className="section-heading">
            <div><div className="kicker">02 / {texts.workKicker}</div><h2>{texts.projects}</h2></div>
            {projects.length > 1 && <span className="section-number">01—{pad(projects.length)}</span>}
          </div>
          {projects.length ? (
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project._id}>
                  <div>
                    {project.category && <div className="kicker" lang="en">{project.category}</div>}
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                  </div>
                  <div className="tag-row">
                    {(project.tags || []).map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                    {project.repoUrl && <a className="tag" href={project.repoUrl} target="_blank" rel="noreferrer">{texts.source} ↗</a>}
                    {project.demoUrl && <a className="tag" href={project.demoUrl} target="_blank" rel="noreferrer">{texts.demo} ↗</a>}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="project-card"><p>{texts.emptyProjects}</p></div>
          )}
        </div>
      </section>

      <section id="research" className="section">
        <div className="shell">
          <div className="section-heading">
            <div><div className="kicker">03 / {texts.researchKicker}</div><h2>{texts.researchTitle}</h2></div>
            <span className="section-number">{texts.papers} · {texts.patents}</span>
          </div>
          <div className="research-grid">
            <div className="research-panel">
              <div className="research-panel-heading"><span className="kicker">01 / {texts.publicationsKicker}</span><h3>{texts.papers}</h3></div>
              {publications.length ? publications.map((paper) => (
                <article className="research-card" key={paper._id}>
                  <div className="research-meta">{[paper.venue, paper.publishedAt?.slice(0, 4)].filter(Boolean).join(" · ")}</div>
                  <h4>{paper.title}</h4>
                  {paper.summary && <p>{paper.summary}</p>}
                  {paper.authors?.length > 0 && <div className="research-authors">{paper.authors.join(" · ")}</div>}
                  {paper.doi && <a className="mono research-link" href={paper.doi} target="_blank" rel="noreferrer">{texts.view} ↗</a>}
                </article>
              )) : <p className="research-empty">{texts.emptyPapers}</p>}
            </div>
            <div className="research-panel patent-panel">
              <div className="research-panel-heading"><span className="kicker">02 / {texts.inventionKicker}</span><h3>{texts.patents}</h3></div>
              {patents.length ? patents.map((patent) => (
                <article className="research-card" key={patent._id}>
                  <div className="research-meta">{[patent.status, patent.date?.slice(0, 4), patent.number].filter(Boolean).join(" · ")}</div>
                  <h4>{patent.title}</h4>
                  {patent.summary && <p>{patent.summary}</p>}
                  {patent.externalUrl && <a className="mono research-link" href={patent.externalUrl} target="_blank" rel="noreferrer">{texts.view} ↗</a>}
                </article>
              )) : <p className="research-empty">{texts.emptyPatents}</p>}
            </div>
          </div>
        </div>
      </section>

      <section id="writing" className="section">
        <div className="shell">
          <div className="section-heading">
            <div><div className="kicker">04 / {texts.writingKicker}</div><h2>{texts.writing}</h2></div>
            <Link className="btn btn-quiet" href={`/${locale}/writing`}>{texts.all} →</Link>
          </div>
          {posts.length ? (
            <div className="writing-grid">
              {posts.map((post) => (
                <article className="post-card" key={post._id}>
                  <div className="post-meta" lang={post.category ? "en" : undefined}>{post.category || texts.note} · {post.publishedAt?.slice(0, 10)}</div>
                  <div>
                    <h3 dir="auto">{post.title}</h3>
                    <p dir="auto">{post.excerpt}</p>
                  </div>
                  <Link className="mono" href={`/${locale}/writing/${post.slug}`}>{texts.read} →</Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="post-card"><p>{texts.emptyPosts}</p></div>
          )}
        </div>
      </section>

      <section id="experience" className="section">
        <div className="shell">
          <div className="section-heading">
            <div><div className="kicker">05 / {texts.careerKicker}</div><h2>{texts.experience}</h2></div>
            {startYears.length > 0 && <span className="section-number">{startYears[0]}—{lastYear}</span>}
          </div>
          {career.length ? (
            <div className="timeline">
              {career.map((item) => (
                <article className="timeline-item" key={item._id}>
                  <div className="timeline-date">{item.startDate?.slice(0, 7)} — {item.endDate ? item.endDate.slice(0, 7) : texts.present}</div>
                  <div className="timeline-role"><h3>{item.role}</h3><span>{item.company}</span></div>
                  <p className="timeline-summary">{item.summary}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="timeline-item"><p className="timeline-summary">{texts.emptyCareer}</p></div>
          )}
        </div>
      </section>

      <section id="contact" className="contact-band">
        <div className="shell section">
          <div><div className="kicker">06 / {texts.contactKicker}</div><h2>{texts.contact}</h2></div>
          <div className="contact-actions">
<<<<<<< HEAD
            <a className="btn" href={`mailto:${profile.email}`}>{profile.email} ↗</a>
            <a className="btn" href={profile.coverLetterUrl}>{texts.letter} ↓</a>
=======
            <a className="btn" href={`mailto:${profile?.email || "mbarut@gmail.com"}`}>{profile?.email || "mbarut@gmail.com"} ↗</a>
            <a className="btn" href="/Metin_Barut_Cover_Letter_Nov.pdf">{c.letter} ↓</a>
>>>>>>> e0a06ed1de57b54e23e74b6754659e1030c3a1d8
          </div>
        </div>
      </section>

      <SiteFooter locale={locale} />
    </main>
  );
}