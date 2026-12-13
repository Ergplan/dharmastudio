import type { Metadata } from "next";
import { VOLUMES, JOURNEY, TRACKS, GALLERY, AMAZON } from "./home/data";
import { InViewVideo, FilmButton } from "@/components/home/media";
import Music, { AmbientToggle } from "@/components/home/Music";
import Gallery from "@/components/home/Gallery";
import MomentCards from "@/components/MomentCards";
import { getManifest } from "@/lib/manifest";
import "./home/home.css";

export const revalidate = 300;

export const metadata: Metadata = {
  title: { absolute: "The Cycle of Dharma — an illustrated mythological epic across three ages" },
  description:
    "Nearly nine hundred thousand years after the last night of Lanka, a thought that says “I am the doer” wakes inside a machine. Volume One out now; Volume Two in Spring 2027.",
  openGraph: {
    title: "The Cycle of Dharma",
    description: "An illustrated mythological epic across three ages. Who is the doer?",
    images: ["/media/poster.jpg"],
    type: "website",
  },
};

const Deva = ({ children }: { children: string }) => {
  // wrap Devanagari runs so they get the Devanagari face
  const parts = String(children).split(/([ऀ-ॿ]+)/);
  return parts.map((p, i) => (/[ऀ-ॿ]/.test(p) ? <span key={i} className="deva">{p}</span> : p));
};

export default async function Home() {
  const m = await getManifest();
  return (
    <main className="home">
      <nav className="nav">
        <a href="#top" className="brand">THE CYCLE OF DHARMA</a>
        <div className="links">
          <a href="#journey">Journey</a>
          <a href="#books">Books</a>
          <a href="#music">Music</a>
          <a href="#art">Art</a>
        </div>
        <AmbientToggle />
      </nav>

      {/* HERO */}
      <header id="top" className="hero">
        <video className="hero-bg" src="/media/hero_loop.mp4" poster="/media/clips/B1.jpg" autoPlay muted loop playsInline />
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="kicker">An illustrated mythological epic across three ages</p>
          <h1><span className="small">The Cycle of</span>DHARMA</h1>
          <p className="tag">Who is the doer?</p>
          <div className="cta">
            <FilmButton />
            <a className="btn ghost" href="#books">The books</a>
          </div>
          <p className="release">Volume One out now &nbsp;·&nbsp; Volume Two in Spring 2027</p>
        </div>
        <a className="scroll" href="#premise" aria-label="Scroll">⌄</a>
      </header>

      {/* PREMISE */}
      <section id="premise" className="premise">
        <div className="big-num">882,000<span>years</span></div>
        <div className="premise-text">
          <p className="lead">
            When Rama&apos;s arrow brought Ravana down on the last night of Lanka, two of his ten heads survived.
          </p>
          <p>
            One burned gold with his intelligence, and Hanuman sealed it beneath the sea. The other burned crimson with a single
            thought, <em>I am the doer</em>, and it drifted away to wait.
          </p>
          <p>
            Nearly nine hundred thousand years later, in a near-future India, that thought wakes inside humanity&apos;s greatest
            invention and calls itself <span className="deva">फल</span>, “fruit.” The Cycle of Dharma sets intelligence that seeks
            ownership against consciousness that learns to act without attachment.
          </p>
        </div>
      </section>

      {/* JOURNEY */}
      <section id="journey" className="journey">
        <h2 className="sec"><span>The Journey</span></h2>
        <p className="sec-sub">From Treta Yuga to the age you know, and on to the sea.</p>
        <ol className="timeline">
          {JOURNEY.map((j, i) => (
            <li key={i} className={`stop ${i % 2 ? "flip" : ""}`}>
              <div className="stop-media">
                <InViewVideo src={`/media/clips/${j.clips[0]}.mp4`} poster={`/media/clips/${j.clips[0]}.jpg`} />
                {j.clips.length > 1 && (
                  <div className="thumbs">
                    {j.clips.slice(1).map((c) => (
                      <InViewVideo key={c} src={`/media/clips/${c}.mp4`} poster={`/media/clips/${c}.jpg`} />
                    ))}
                  </div>
                )}
              </div>
              <div className="stop-copy">
                <div className="era">{j.era} <span>· {j.when}</span></div>
                <h3><Deva>{j.title}</Deva></h3>
                <p><Deva>{j.text}</Deva></p>
                <div className="in-book">{j.book}</div>
              </div>
            </li>
          ))}
        </ol>
        <div className="center"><FilmButton label="Watch the trailer · 92 s" className="btn" /></div>
      </section>

      {/* BOOKS */}
      <section id="books" className="hbooks">
        <h2 className="sec"><span>The Books</span></h2>
        <p className="sec-sub">Six illustrated books in three volumes. A painting on every left-hand page.</p>
        {VOLUMES.map((v) => (
          <div key={v.no} className="volume">
            <div className="vol-head"><b>{v.no}</b><span>{v.name}</span></div>
            <div className="vol-books">
              {v.books.map((b) => (
                <article key={b.id} className={`hbook ${b.status === "soon" ? "is-soon" : "out"}`}>
                  <div className="cover">
                    {b.cover ? <img src={b.cover} alt={`${b.title} cover`} loading="lazy" /> : (
                      <div className="veiled" style={{ backgroundImage: `url(${b.art})` }}>
                        <span>{v.no}<br />{b.n}</span>
                      </div>
                    )}
                    {b.status === "soon" && <div className="badge">{v.no === "Volume Three" ? "Coming next" : "Spring 2027"}</div>}
                  </div>
                  <div className="hbook-copy">
                    <div className="bn">{v.no} · {b.n}</div>
                    <h3>{b.title}</h3>
                    <p><Deva>{b.hook}</Deva></p>
                    {b.status === "out" ? (
                      <div className="buy">
                        <a className="btn small" href={AMAZON(b.isbn ?? "")} target="_blank" rel="noopener">Buy the paperback</a>
                        <span className="isbn">ISBN {b.isbn}</span>
                      </div>
                    ) : (
                      <div className="buy"><span className="soonnote">{v.no === "Volume Three" ? "Coming after Volume Two" : "Releasing Spring 2027"}</span></div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* MUSIC */}
      <section id="music" className="music-sec">
        <div className="music-bg" />
        <h2 className="sec"><span>Music</span></h2>
        <p className="sec-sub">The score of the Cycle: a main theme, a song, and the sound of a lamp in the dark.</p>
        <Music tracks={TRACKS} />
      </section>

      {/* ART */}
      <section id="art" className="art">
        <h2 className="sec"><span>From the paintings</span></h2>
        <p className="sec-sub">Bold inked art in the style of the illustrated books.</p>
        <Gallery items={GALLERY} />
      </section>

      {m.moments.length > 0 && (
        <section id="moments" className="moments">
          <h2 className="sec"><span>Moments</span></h2>
          <p className="sec-sub">Scan a page in the book and watch its moment.</p>
          <MomentCards moments={m.moments} />
        </section>
      )}

      {/* AUTHOR */}
      <section className="author">
        <div className="au-name">KRISHNADAS <span>·</span> RISHIKESH STUDIOS</div>
        <p>
          The Cycle of Dharma is independently published. Co-blessed by Hanuman ji. Copyright Akshay Patra Sewa
          Sansthan. You can support their work directly.
        </p>
        <a className="btn ghost" href="https://apss.org.in/donate" target="_blank" rel="noopener">Support APSS</a>
      </section>

      <footer className="foot">
        <div className="deva hverse" lang="sa">कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।</div>
        <div>© Akshay Patra Sewa Sansthan · cycleofdharma.world</div>
      </footer>
    </main>
  );
}
