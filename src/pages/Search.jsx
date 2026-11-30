import { useMemo, useState } from "react";
import { Search as SearchIcon, X } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const suggestions = [
  { name: "Aarav Mehta", handle: "aarav.mehta", avatar: "https://i.pravatar.cc/100?img=11", detail: "Suggested for you" },
  { name: "Maya Kapoor", handle: "maya.kapoor", avatar: "https://i.pravatar.cc/100?img=47", detail: "Followed by Priya" },
  { name: "Kabir Shah", handle: "kabir.shah", avatar: "https://i.pravatar.cc/100?img=12", detail: "Suggested for you" },
  { name: "Anika Rao", handle: "anika.rao", avatar: "https://i.pravatar.cc/100?img=49", detail: "Popular creator" },
  { name: "Rohan Verma", handle: "rohan.verma", avatar: "https://i.pravatar.cc/100?img=13", detail: "Suggested for you" },
];

function Search() {
  const [query, setQuery] = useState("");
  const [followedPeople, setFollowedPeople] = useState(() => new Set());
  const filteredSuggestions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return suggestions;

    return suggestions.filter((person) =>
      `${person.name} ${person.handle}`.toLowerCase().includes(normalizedQuery),
    );
  }, [query]);

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <Navbar />
        <section className="search-page">
          <div className="search-page-content">
            <h1>Search</h1>
            <label className="search-page-input">
              <SearchIcon size={20} aria-hidden="true" />
              <input
                type="search"
                placeholder="Search people"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                autoComplete="off"
              />
              {query && (
                <button type="button" onClick={() => setQuery("")} aria-label="Clear search">
                  <X size={18} />
                </button>
              )}
            </label>

            <div className="search-recommendations">
              <div className="search-recommendations-heading">
                <h2>{query ? "Search results" : "Suggested for you"}</h2>
                {!query && <span>Discover people to follow</span>}
              </div>
              {filteredSuggestions.length ? (
                filteredSuggestions.map((person) => (
                  <article className="suggested-person" key={person.handle}>
                    <img src={person.avatar} alt="" />
                    <div className="suggested-person-info">
                      <strong>{person.handle}</strong>
                      <span>{person.name} · {person.detail}</span>
                    </div>
                    <button
                      type="button"
                      className={`suggested-follow-button ${followedPeople.has(person.handle) ? "following" : ""}`}
                      onClick={() => {
                        setFollowedPeople((current) => {
                          const next = new Set(current);
                          if (next.has(person.handle)) next.delete(person.handle);
                          else next.add(person.handle);
                          return next;
                        });
                      }}
                    >
                      {followedPeople.has(person.handle) ? "Following" : "Follow"}
                    </button>
                  </article>
                ))
              ) : (
                <p className="search-empty-state">No people found for “{query}”.</p>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Search;
