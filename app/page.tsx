import { Animations } from "@/components/Animations";
import { CartProvider } from "@/components/Cart";
import { Faq } from "@/components/Faq";
import { Film } from "@/components/Film";
import { Giant } from "@/components/Giant";
import { Arrow, Logo, Star } from "@/components/Icons";
import { Menu } from "@/components/Menu";
import { OrderButton } from "@/components/OrderButton";
import { Split } from "@/components/Split";
import { TopBar } from "@/components/TopBar";
import { REVIEWS, WORDS } from "@/lib/content";

function Reviews() {
  const cards = REVIEWS.concat(REVIEWS);
  // The list is rendered twice so the strip can loop seamlessly; the copy is hidden from screen readers.
  return (
    <div className="track" id="track">
      {[false, true].map((copy) =>
        cards.map((t, i) => (
          <figure key={`${copy}-${i}`} className="rev" style={{ margin: 0 }} aria-hidden={copy || undefined}>
            <div className="stars">
              {Array.from({ length: 5 }, (_, s) => (
                <Star key={s} />
              ))}
            </div>
            <blockquote>“{t}”</blockquote>
            <p>Customer name</p>
          </figure>
        )),
      )}
    </div>
  );
}

export default function Home() {
  return (
    <CartProvider>
      <div className="guides" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>

      <TopBar />

      <header className="nav">
        <nav aria-label="Main">
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="logo" href="#top" aria-label="Kavora home">
          <Logo cup="#ff8342" fill="#7d2c0f" />
          <span>Kavora</span>
        </a>
        <OrderButton />
      </header>

      <main>
        <section className="hero">
          <Split as="h1" mode="chars">
            Slow poured<br />for fast days
          </Split>
          <div className="hero-art">
            <img className="splash" src="/images/hero-splash.webp" alt="" />
            <div className="cup-wrap">
              <img className="cup" src="/images/hero-cup.webp" alt="Iced oat latte with caramel ribbons in a tall glass" />
            </div>
          </div>
          <div className="hero-side left">
            <img src="/images/hero-bag.webp" alt="Bag of Kavora coffee beans" />
            <p>
              Small batches,
              <br />
              roasted every week
            </p>
          </div>
          <div className="hero-side right">
            <img src="/images/hero-beans.webp" alt="Scattered coffee beans" />
            <h2>The roast</h2>
            <p>Every drink starts with beans we pick by taste.</p>
          </div>
        </section>

        <section className="statement" id="about">
          <h2 className="eyebrow" data-fade>
            About Kavora
          </h2>
          <Split as="p" mode="words" className="display">
            Good coffee <img src="/images/inline-cup.webp" alt="" className="i-cup" /> should slow the day down. We start with honest beans{" "}
            <img src="/images/inline-bean.webp" alt="" className="i-bean" /> and take our time with the rest
          </Split>
        </section>

        <section className="menu panel" id="menu">
          <div className="head">
            <Split as="h2" mode="words" className="display">
              Pick your<br />daily pour
            </Split>
            <p data-fade>Eighteen cold drinks, made to order and easy to love.</p>
          </div>
          <Menu />
        </section>

        <section className="standard">
          <Split as="h2" mode="words" className="display center">
            Cold coffee,<br />taken seriously
          </Split>
          <div className="film-row">
            <p className="tag" data-fade>
              Steeped
              <br />
              18 hours
            </p>
            <Film />
            <p className="tag low" data-fade>
              Never
              <br />
              too sweet
            </p>
          </div>
          <Split as="p" mode="fade" className="lead">
            Ice is easy. Balance is the hard part. We brew low and slow, chill without watering down, then finish each glass with just enough cream to round off the edges.
          </Split>
          <div className="cards">
            <article data-fade>
              <span className="badge">01</span>
              <h3>
                Beans worth
                <br />
                waiting for
              </h3>
              <p>We taste every lot before we buy it, and roast only what we can serve that week.</p>
            </article>
            <article data-fade>
              <span className="badge">02</span>
              <h3>
                Made by
                <br />
                patient hands
              </h3>
              <p>Long steeps, weighed doses and cream whipped in house, several times a day.</p>
            </article>
            <article data-fade>
              <span className="badge">03</span>
              <h3>
                A seat with
                <br />
                your name on it
              </h3>
              <p>Stay for ten minutes or a whole afternoon. The good chairs are never reserved.</p>
            </article>
          </div>
        </section>

        <section className="chill panel">
          <h2>
            <Split className="ln" mode="flip">Shake off the slow</Split>
            <Split className="ln" mode="flip">mornings and</Split>
            <span className="sticker" data-pop="5">
              Cool down
            </span>
            <Split className="ln" mode="flip">with a tall glass</Split>
            <Split className="ln" mode="flip">of something good</Split>
          </h2>
          <span className="pill p1" data-pop="9">
            Deep roast
          </span>
          <span className="pill p2" data-pop="-10">
            Single origin
          </span>
          <span className="pill p3" data-pop="9">
            Silky finish
          </span>
          <span className="pill p4" data-pop="-9">
            Ground to order
          </span>
          <Split as="p" mode="fade">
            Bright, cold and a little indulgent. It is the part of the afternoon you will look forward to.
          </Split>
        </section>

        <section className="reviews">
          <div className="head">
            <Split as="h2" mode="words" className="display">
              Regulars<br />say it best
            </Split>
            <p data-fade>Sample quotes for layout. Swap in real customer reviews before launch.</p>
          </div>
          <div className="strip">
            <Reviews />
          </div>
        </section>

        <section className="info">
          <div className="pic" data-fade>
            <img src="/images/cafe-interior.webp" alt="A sunlit café corner with leather armchairs around a small table" />
          </div>
          <div>
            <Split as="h2" mode="words" className="display">
              A room built around the perfect pause
            </Split>
            <p data-fade>
              Warm light, deep chairs and a counter where you can watch it all happen. Come in for the coffee and stay for the quiet corner by the window.
            </p>
            <a className="btn" href="#faq" data-fade>
              Plan your visit <Arrow />
            </a>
          </div>
        </section>

        <section className="faq" id="faq">
          <div className="head">
            <Split as="h2" mode="words" className="display">
              Asked over<br />the counter
            </Split>
            <p data-fade>Quick answers to the things people ask us most.</p>
          </div>
          <Faq />
        </section>

        <section className="cta">
          <img className="g1" src="/images/cta-drink-left.webp" alt="Layered caramel mocha topped with whipped cream" />
          <img className="g2" src="/images/cta-drink-right.webp" alt="Iced caramel macchiato topped with whipped cream" />
          <h2>
            <span className="bar b1">
              <Split mode="words">Your next cup</Split>
            </span>
            <span className="bar b2">
              <Split mode="words">is on ice</Split>
            </span>
          </h2>
          <p data-fade>Order ahead and we will have it cold, capped and waiting when you arrive.</p>
          <a className="btn" href="#menu" data-fade>
            Order now <Arrow />
          </a>
        </section>
      </main>

      <div className="marquee" aria-hidden="true">
        <div id="marq">
          {Array.from({ length: 6 }, (_, r) =>
            WORDS.map((w, i) => [<span key={`${r}-${i}`}>{w}</span>, <i key={`${r}-${i}-dot`} />]),
          )}
        </div>
      </div>

      <footer>
        <div className="f-top">
          <a className="logo" href="#top" aria-label="Kavora home">
            <Logo cup="#fcf7ee" fill="#ff8342" />
            <span>Kavora</span>
          </a>
          <p>
            Cold coffee for
            <br />
            unhurried people
          </p>
        </div>
        <div className="f-cols">
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#faq">Questions</a></li>
            <li><a href="#top">Home</a></li>
          </ul>
          <div>
            <h3>Contact</h3>
            <p>
              hello@example.com
              <br />
              +00 000 000 0000
            </p>
            <h3>Kavora Coffee</h3>
            <p>
              Your street address
              <br />
              City, Postcode
            </p>
          </div>
          <ul>
            <li><a href="https://www.instagram.com/">Instagram</a></li>
            <li><a href="https://www.facebook.com/">Facebook</a></li>
            <li><a href="https://www.tiktok.com/">TikTok</a></li>
            <li><a href="https://www.pinterest.com/">Pinterest</a></li>
          </ul>
        </div>
        <div className="f-low">
          <span>© 2026 Kavora. Placeholder brand and contact details.</span>
          <a href="#top">Back to top</a>
        </div>
        <Giant text="Kavora cafe" />
      </footer>

      <Animations />
    </CartProvider>
  );
}
