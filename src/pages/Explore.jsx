
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const exploreImages = [
  "photo-1500530855697-b586d89ba3ee",
  "photo-1470770841072-f978cf4d019e",
  "photo-1507525428034-b723cf961d3e",
  "photo-1518837695005-2083093ee35b",
  "photo-1470252649378-9c29740c9fa8",
  "photo-1464822759023-fed622ff2c3b",
];

function Explore() {
  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Navbar />

        <section className="explore-page">
          <h2>Explore</h2>
          <p>Discover interesting photos and creators.</p>

          <div className="explore-grid">
            {exploreImages.map((image, index) => (
              <img
                key={image}
                src={`https://images.unsplash.com/${image}?w=600`}
                alt={`Explore ${index + 1}`}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Explore;
