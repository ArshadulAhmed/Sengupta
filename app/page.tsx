import Header from "../components/Header";
import Publications from "../components/Publications";
import { doctor, institutions, milestones } from "../data/profile";
import { canonicalUrl } from "../data/site";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: doctor.name,
    jobTitle: "Psychiatrist",
    description: doctor.about,
    ...(canonicalUrl ? { url: canonicalUrl } : {}),
    hasCredential: [
      { "@type": "EducationalOccupationalCredential", name: "MBBS" },
      { "@type": "EducationalOccupationalCredential", name: "MD (Psychiatry)" },
    ],
    knowsAbout: ["Psychiatry", "Mental health", "Medical education", "Mental health research"],
  };

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <section id="home" className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span className="status-dot" /> Psychiatrist · Medical educator · Researcher</p>
              <h1>Dr. Soumik<br />Sengupta<span className="hero-period">.</span></h1>
              <p className="degrees">{doctor.degrees}</p>
              <p className="hero-lead">A professional journey centred on mental health, clinical practice and the advancement of psychiatric knowledge.</p>
              <div className="hero-actions">
                <a className="button" href="#consultation">Consultation information <span aria-hidden="true">→</span></a>
                <a className="button button-outline" href="#about">Explore profile <span aria-hidden="true">↓</span></a>
              </div>
              <p className="hero-location"><span aria-hidden="true">◎</span> Tezpur · Guwahati · Assam</p>
            </div>
            <div className="hero-art">
              <div className="image-wrap">
                <img src="/assam-landscape.webp" alt="A serene landscape of a misty river and forested hills, inspired by Assam" width={1050} height={1312} fetchPriority="high" />
              </div>
              <div className="illustration-note">Landscape illustration</div>
            </div>
          </div>
          <div className="container identity-strip">
            <div><span className="identity-label">Clinical practice</span><strong>Psychiatry</strong></div>
            <div><span className="identity-label">Academic association</span><strong>LGBRIMH, Tezpur</strong></div>
            <div><span className="identity-label">Research focus</span><strong>Mental health</strong></div>
          </div>
        </section>
        <section className="section about-section" id="about">
          <div className="container split-heading">
            <div>
              <p className="eyebrow">Professional profile</p>
              <h2>Medicine, education<br className="desktop-only" /> &amp; research<span className="hero-period">.</span></h2>
            </div>
            <div className="about-content">
              <p className="lead">{doctor.about}</p>
              <p>His published work explores clinical psychiatry, medication safety, behavioural health and community mental health in Assam. His academic contributions include postgraduate medical education at the LGB Regional Institute of Mental Health.</p>
              <a className="text-link" href="#academic">Discover the academic journey <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <div className="container identity-cards">
            <article><span className="line-symbol" aria-hidden="true">✳</span><h3>Clinical practice</h3><p>Qualified in psychiatry and listed as a consultant with healthcare institutions in Assam.</p></article>
            <article><span className="line-symbol" aria-hidden="true">◇</span><h3>Medical education</h3><p>Documented academic and postgraduate responsibilities at LGBRIMH, Tezpur.</p></article>
            <article><span className="line-symbol" aria-hidden="true">⌘</span><h3>Scientific research</h3><p>Published research and case reports spanning psychiatry and community mental health.</p></article>
          </div>
        </section>
        <section className="section academic-section" id="academic">
          <div className="container academic-grid">
            <div className="academic-intro">
              <p className="eyebrow">Academic journey</p>
              <h2>A commitment to<br className="desktop-only" /> mental health.</h2>
              <p>Selected milestones from published research and institutional records.</p>
            </div>
            <div className="timeline">
              {milestones.map(m => (
                <article className="timeline-item" key={m.year}>
                  <span className="timeline-year">{m.year}</span>
                  <div className="timeline-detail"><h3>{m.title}</h3><p>{m.description}</p><a href={m.source} target="_blank" rel="noopener noreferrer" className="text-link">View source <span aria-hidden="true">→</span></a></div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section research-section" id="research">
          <div className="container">
            <div className="section-heading"><div><p className="eyebrow">Research &amp; publications</p><h2>Advancing understanding.</h2></div><p className="section-intro">Explore selected research and clinical publications, with links to the original journals and records.</p></div>
            <Publications />
            <p className="footnote">This is a selected bibliography, not a complete publication record.</p>
          </div>
        </section>
        <section className="section affiliations-section" id="consultation">
          <div className="container">
            <div className="section-heading"><div><p className="eyebrow">Institutions &amp; consultation</p><h2>Where to connect.</h2></div><p className="section-intro">Publicly listed professional affiliations and direct links to the institutions. Confirm availability before visiting.</p></div>
            <div className="affiliation-list">
              {institutions.map(i => (
                <article className="affiliation" key={i.name}>
                  <div className="institution-mark" aria-hidden="true">{i.shortName}</div>
                  <div><p className="affiliation-location">{i.location} · {i.role}</p><h3>{i.name}</h3><p>{i.description}</p></div>
                  <a className="text-link" href={i.url} target="_blank" rel="noopener noreferrer">Institution website <span aria-hidden="true">→</span></a>
                </article>
              ))}
            </div>
            <div className="contact-panel">
              <div><h3>Consultation enquiries</h3><p>Contact Medicity Guwahati’s appointment team to confirm consultation details and availability.</p></div>
              <div className="contact-actions">
                <a className="button button-light" href={"tel:" + doctor.appointmentNumber}>Call {doctor.appointmentPhone} <span aria-hidden="true">→</span></a>
                <a className="contact-link" href={doctor.medicityProfile} target="_blank" rel="noopener noreferrer">Official hospital profile <span aria-hidden="true">→</span></a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <div><a className="brand footer-brand" href="#home"><span className="monogram" aria-hidden="true">S<span>S</span></span><span className="brand-copy"><strong>Dr. Soumik Sengupta</strong><small>MBBS, MD (Psychiatry)</small></span></a><p>Professional information only. This site does not provide medical advice or emergency care.</p></div>
          <div className="footer-links"><a href="#about">Profile</a><a href="#academic">Academic journey</a><a href="#research">Research</a><a href="#consultation">Consultation</a></div>
        </div>
        <div className="container footer-bottom"><span>Assam, India</span><span>Content derived from public institutional and journal sources.</span></div>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    </>
  );
}
