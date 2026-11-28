import Link from "next/link";
import { eras } from "@/lib/eras";

const nextEra: Record<string, string> = {
  aadi: "virasat",
  virasat: "udaan",
  udaan: "vijay",
};

const eraOrder = ["aadi", "virasat", "udaan", "vijay"] as const;

export function EraPage({ slug }: { slug: keyof typeof eras }) {
  const era = eras[slug];
  const next = nextEra[slug];
  const nextChapter = next ? eras[next] : undefined;

  return (
    <div className={`era-experience ${era.theme}`}>
      <section className="era-hero" aria-labelledby={`${slug}-title`}>
        <div className="era-hero__copy">
          <p className="eyebrow">CHAPTER {era.chapter} <span aria-hidden="true">/</span> URJA 2027</p>
          <h1 id={`${slug}-title`}>{era.name}</h1>
          <p className="era-hero__title">{era.title}</p>
          <p className="era-hero__intro">{era.introduction}</p>
        </div>
        <div className="era-mark" aria-hidden="true">
          <span>{era.chapter}</span>
          <span>{era.name}</span>
          <span>THE EVOLUTION OF INDIAN SPORTS</span>
        </div>
      </section>

      <nav className="chapter-progress" aria-label="Journey chapters">
        {eraOrder.map((item, index) => (
          <Link
            aria-current={item === slug ? "step" : undefined}
            className={item === slug ? "is-current" : undefined}
            href={`/${item}`}
            key={item}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            {eras[item].name}
          </Link>
        ))}
      </nav>

      <section className="story-section" aria-labelledby="story-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A SPORTING STORY</p>
            <h2 id="story-title">The spirit of {era.name}</h2>
          </div>
          <p>Every era leaves something for the next.</p>
        </div>
        <div className="story-grid">
          {era.stories.map((story, index) => (
            <article className="story-card" key={story.title}>
              <span className="story-card__index">{String(index + 1).padStart(2, "0")}</span>
              <p className="eyebrow">{story.label}</p>
              <h3>{story.title}</h3>
              <p>{story.description}</p>
            </article>
          ))}
        </div>
      </section>

      {slug === "udaan" && <UdaanHub />}
      {slug === "vijay" && <VijayHub />}
      {slug === "aadi" && (
        <section className="era-callout">
          <div>
            <p className="eyebrow">THE JOURNEY STARTS HERE</p>
            <h2>Find your place in the story.</h2>
            <p>URJA registration details will appear here when the event team opens sign-up.</p>
          </div>
          <span className="callout-seal" aria-hidden="true">A</span>
        </section>
      )}
      {nextChapter ? (
        <Link className="next-chapter" href={`/${nextChapter.slug}`}>
          <span>UP NEXT · CHAPTER {nextChapter.chapter}</span>
          <strong>{nextChapter.name}: {nextChapter.title}</strong>
          <span aria-hidden="true">Continue the journey →</span>
        </Link>
      ) : (
        <Link className="next-chapter" href="/">
          <span>THE STORY CONTINUES</span>
          <strong>The future is yours to shape.</strong>
          <span aria-hidden="true">Back to the beginning →</span>
        </Link>
      )}
    </div>
  );
}

function UdaanHub() {
  return (
    <section className="feature-hub" aria-labelledby="udaan-hub-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">THE URJA ARENA · PREVIEW</p>
          <h2 id="udaan-hub-title">Every match, one place.</h2>
        </div>
        <span className="preview-tag">SAMPLE FIXTURES</span>
      </div>
      <div className="match-list">
        <article className="match-card">
          <div className="match-card__top"><span>MEN’S KABADDI</span><span>12:30 PM · COURT 2</span></div>
          <div className="match-card__teams"><strong>North House</strong><span>VS</span><strong>South House</strong></div>
          <p>Schedule, venue, live scores, and official results will appear here during URJA.</p>
        </article>
        <article className="stream-card">
          <span className="stream-card__symbol" aria-hidden="true">▶</span>
          <div><p className="eyebrow">LIVE FROM THE GROUNDS</p><h3>Be there, even when you can’t be there.</h3><p>Live-stream links will be published by the event team.</p></div>
        </article>
      </div>
    </section>
  );
}

function VijayHub() {
  return (
    <section className="feature-hub" aria-labelledby="vijay-hub-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">YOUR GAME · PREVIEW</p>
          <h2 id="vijay-hub-title">Follow the match. Back your instinct.</h2>
        </div>
        <span className="preview-tag">FEATURE PREVIEW</span>
      </div>
      <div className="vijay-grid">
        <article className="prediction-card">
          <p className="eyebrow">PREDICTIONS</p>
          <h3>Make your call before the first whistle.</h3>
          <ol>
            <li><span>01</span> Pick a winner before the match begins.</li>
            <li><span>02</span> Try optional calls like top scorer or winning margin.</li>
            <li><span>03</span> Predictions lock at match start; harder correct calls can earn more points after the official result.</li>
          </ol>
          <p className="card-note">Example only. Prediction entry will be available when matches are published.</p>
        </article>
        <article className="points-card">
          <p className="eyebrow">YOUR POINTS TABLE</p>
          <strong className="points-card__value">01<span> / EARN</span></strong>
          <p>Correct predictions and match-day attendance verified by photo and location can add to your personal total.</p>
          <div className="points-card__rule" />
          <p className="eyebrow">LEADERBOARD</p>
          <p>See how your score compares with fellow fans.</p>
          <div className="points-card__rule" />
          <p className="eyebrow">REDEEM FOR GOODIES</p>
          <p>Available rewards and redemption details will be shared by the URJA team.</p>
          <p className="card-note">Points and attendance are a concept preview, not a live account.</p>
        </article>
      </div>
    </section>
  );
}
