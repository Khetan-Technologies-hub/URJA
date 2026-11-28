import Link from "next/link";

const chapters = [
  {
    number: "01",
    name: "AADI",
    subtitle: "The Origin",
    description: "Ancient skills. The first spark of India's sporting story.",
    href: "/aadi",
    className: "chapter-card--aadi",
  },
  {
    number: "02",
    name: "VIRASAT",
    subtitle: "The Legacy",
    description: "Traditions, legends, and the moments that stay with us.",
    href: "/virasat",
    className: "chapter-card--virasat",
  },
  {
    number: "03",
    name: "UDAAN",
    subtitle: "The Transformation",
    description: "From local grounds to the world's biggest arenas.",
    href: "/udaan",
    className: "chapter-card--udaan",
  },
  {
    number: "04",
    name: "VIJAY",
    subtitle: "The Future",
    description: "The next generation of champions starts here.",
    href: "/vijay",
    className: "chapter-card--vijay",
  },
];

export default function Home() {
  return (
    <div className="home-page era--aadi">
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="home-hero__copy">
          <p className="eyebrow">URJA 2027 · THE EVOLUTION OF INDIAN SPORTS</p>
          <h1 id="hero-title" aria-label="Every champion begins somewhere.">
            Every champion
            <br />
            begins <em>somewhere.</em>
          </h1>
          <p className="home-hero__description">
            Travel from the roots of Indian sport to the champions shaping
            tomorrow. Four eras. One shared spirit.
          </p>
          <div className="hero-actions">
            <Link className="button button--primary" href="/aadi">
              Explore the journey <span aria-hidden="true">→</span>
            </Link>
            <span className="hero-note">A story still being written</span>
          </div>
        </div>
        <div className="origin-art" role="img" aria-label="An archery target in an earthy landscape">
          <div className="origin-art__sun" />
          <div className="origin-art__target">
            <span />
            <span />
            <span />
          </div>
          <div className="origin-art__arrow" />
          <p>THE FIRST MOVE</p>
          <span className="origin-art__caption">AADI · 01 / 04</span>
        </div>
      </section>

      <section className="chapter-section" aria-labelledby="chapters-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">FOUR CHAPTERS. ONE JOURNEY.</p>
            <h2 id="chapters-title">Where will sport take you?</h2>
          </div>
          <p>Move through India&apos;s sporting story, one era at a time.</p>
        </div>
        <ol className="chapter-grid">
          {chapters.map((chapter) => (
            <li className={`chapter-card ${chapter.className}`} key={chapter.name}>
              <Link href={chapter.href}>
                <span className="chapter-card__number">{chapter.number}</span>
                <span className="chapter-card__name">{chapter.name}</span>
                <span className="chapter-card__subtitle">{chapter.subtitle}</span>
                <span className="chapter-card__description">{chapter.description}</span>
                <span className="chapter-card__arrow" aria-hidden="true">↗</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="home-join" aria-labelledby="join-title">
        <div>
          <p className="eyebrow">YOUR STORY BELONGS HERE</p>
          <h2 id="join-title">The next chapter is yours.</h2>
        </div>
        <Link className="button button--light" href="/aadi">
          Start your URJA journey <span aria-hidden="true">→</span>
        </Link>
      </section>
    </div>
  );
}
