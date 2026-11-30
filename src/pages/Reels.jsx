import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const reels = [
  {
    creator: "@daily.dance",
    caption: "A little dance break 🐈",
    gif: "https://media1.giphy.com/media/woqrb8dZwAGQ2Dy1LK/giphy.gif",
    alt: "Animated dancing cat",
  },
  {
    creator: "@petloops",
    caption: "Tiny paws, big moves",
    gif: "https://media3.giphy.com/media/o22nFNZbA2ycwF61Gs/giphy.gif",
    alt: "Animated cat dancing",
  },
  {
    creator: "@loopclub",
    caption: "Keep the good energy going",
    gif: "https://media3.giphy.com/media/EFkC1O3aSVMjDwTJYg/giphy.gif",
    alt: "Animated cat dancing on stage",
  },
];

function Reels() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <Navbar />
        <section className="reels-page">
          <div className="reels-heading">
            <h1>Reels</h1>
            <p>Quick moments worth watching again.</p>
          </div>
          <div className="reels-grid">
            {reels.map((reel) => (
              <article className="reel-card" key={reel.creator}>
                <img src={reel.gif} alt={reel.alt} />
                <div className="reel-caption">
                  <strong>{reel.creator}</strong>
                  <span>{reel.caption}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Reels;
