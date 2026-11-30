import { useState } from "react";
import { ArrowLeft, Send } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const people = [
  { id: "priya", name: "Priya Sharma", handle: "priya_sharma", avatar: "https://i.pravatar.cc/100?img=47", preview: "That looks amazing!" },
  { id: "aarav", name: "Aarav Mehta", handle: "aarav.mehta", avatar: "https://i.pravatar.cc/100?img=11", preview: "Are you free this weekend?" },
  { id: "maya", name: "Maya Kapoor", handle: "maya.kapoor", avatar: "https://i.pravatar.cc/100?img=49", preview: "Thanks for sharing 😊" },
  { id: "kabir", name: "Kabir Shah", handle: "kabir.shah", avatar: "https://i.pravatar.cc/100?img=12", preview: "See you soon!" },
];

const starterMessages = {
  priya: [{ id: 1, text: "That looks amazing!", own: false }],
  aarav: [{ id: 1, text: "Are you free this weekend?", own: false }],
  maya: [{ id: 1, text: "Thanks for sharing 😊", own: false }],
  kabir: [{ id: 1, text: "See you soon!", own: false }],
};

function Messages() {
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState(starterMessages);

  const sendMessage = (event) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text || !selectedPerson) return;

    setMessages((current) => ({
      ...current,
      [selectedPerson.id]: [
        ...(current[selectedPerson.id] || []),
        { id: Date.now(), text, own: true },
      ],
    }));
    setDraft("");
  };

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <Navbar />
        <section className="messages-page">
          <h1>Messages</h1>
          <div className="messages-panel">
            <aside className={`message-contacts ${selectedPerson ? "contact-hidden-mobile" : ""}`}>
              <h2>Chats</h2>
              {people.map((person) => (
                <button
                  type="button"
                  className={`message-contact ${selectedPerson?.id === person.id ? "selected" : ""}`}
                  key={person.id}
                  onClick={() => setSelectedPerson(person)}
                >
                  <img src={person.avatar} alt="" />
                  <span className="message-contact-info">
                    <strong>{person.name}</strong>
                    <small>{person.preview}</small>
                  </span>
                </button>
              ))}
            </aside>

            <div className="chat-window">
              {selectedPerson ? (
                <>
                  <header className="chat-header">
                    <button className="chat-back-button" type="button" onClick={() => setSelectedPerson(null)} aria-label="Back to chats">
                      <ArrowLeft size={20} />
                    </button>
                    <img src={selectedPerson.avatar} alt="" />
                    <div>
                      <strong>{selectedPerson.name}</strong>
                      <span>@{selectedPerson.handle}</span>
                    </div>
                  </header>
                  <div className="chat-messages" aria-live="polite">
                    {(messages[selectedPerson.id] || []).map((message) => (
                      <p className={`chat-bubble ${message.own ? "own-message" : ""}`} key={message.id}>
                        {message.text}
                      </p>
                    ))}
                  </div>
                  <form className="chat-composer" onSubmit={sendMessage}>
                    <input
                      value={draft}
                      onChange={(event) => setDraft(event.target.value)}
                      placeholder={`Message ${selectedPerson.name}...`}
                      aria-label="Write a message"
                    />
                    <button type="submit" disabled={!draft.trim()} aria-label="Send message">
                      <Send size={19} />
                    </button>
                  </form>
                </>
              ) : (
                <div className="chat-empty-state">
                  <div className="chat-empty-icon"><Send size={24} /></div>
                  <h2>Your messages</h2>
                  <p>Select a person to open a chat.</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Messages;
