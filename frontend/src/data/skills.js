import React, { useMemo, useState } from "react";
import "./PortfolioChatbot.css";

const suggestedQuestions = [
  "Tell me about Suba",
  "What are her technical skills?",
  "Show me her projects",
  "What opportunities is she looking for?",
];

function getReply(question) {
  const q = question.toLowerCase();

  if (/(^|\b)(hi|hello|hey|vanakkam)(\b|$)/.test(q)) {
    return "Hi! 👋 I'm SkillVerse AI, Suba's portfolio assistant. You can ask me about her education, skills, projects, certificates, or career interests.";
  }

  if (q.includes("who") || q.includes("about") || q.includes("suba") || q.includes("education")) {
    return "Suba is a third-year B.Sc. Artificial Intelligence student. She is interested in Artificial Intelligence, Machine Learning, Python, and Full Stack Development. She enjoys learning through practical projects and is working towards a career in the IT field.";
  }

  if (q.includes("skill") || q.includes("technology") || q.includes("technical")) {
    return "Suba's current skills and learning areas include Python, HTML, CSS, JavaScript, Machine Learning basics, Deep Learning basics, MS Office, and Canva. She is continuing to strengthen her programming and full-stack development skills.";
  }

  if (q.includes("project") || q.includes("aidea") || q.includes("interview copilot") || q.includes("skillverse")) {
    return "Here are Suba's featured projects:\n\n• AIDEA – an AI-powered digital evidence analysis project.\n• AI Interview Copilot – an interview preparation platform focused on interview practice, resume analysis, and coding assessment workflows.\n• SkillVerse AI – her personal portfolio with an interactive 3D Skill Universe.\n\nYou can explore the Projects section on this page for more details.";
  }

  if (q.includes("certificate") || q.includes("certification") || q.includes("course") || q.includes("training")) {
    return "Suba's portfolio lists training and certificates in ServiceNow Administration Fundamentals, Python (Udemy), Full Stack Development (NoviTech), and the Professional AI Program (AIGENXT). Please visit the Certificates section to view the available documents.";
  }

  if (q.includes("career") || q.includes("job") || q.includes("intern") || q.includes("opportunit")) {
    return "Suba is interested in fresher IT opportunities and internships where she can continue learning and contribute to real projects, especially in AI and Full Stack Development.";
  }

  if (q.includes("contact") || q.includes("email") || q.includes("github") || q.includes("linkedin")) {
    return "You can contact Suba using the Email, GitHub, and LinkedIn links in the Contact section of this portfolio.";
  }

  return "I can help with information about Suba's education, technical skills, projects, certificates, and career interests. Try one of the suggested questions below. 😊";
}

export default function PortfolioChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: "Hi! 👋 I'm Suba's portfolio assistant. Ask me about her skills, projects, education, or certificates.",
    },
  ]);

  const nextId = useMemo(
    () => messages.reduce((max, message) => Math.max(max, message.id), 0) + 1,
    [messages]
  );

  const sendMessage = (value = input) => {
    const question = value.trim();
    if (!question) return;

    const answer = getReply(question);
    setMessages((current) => [
      ...current,
      { id: nextId, sender: "user", text: question },
      { id: nextId + 1, sender: "bot", text: answer },
    ]);
    setInput("");
  };

  return (
    <div className="portfolio-chatbot">
      {isOpen && (
        <section className="portfolio-chat-window" aria-label="Portfolio chat assistant">
          <header className="portfolio-chat-header">
            <div className="portfolio-chat-avatar">AI</div>
            <div className="portfolio-chat-heading">
              <strong>SkillVerse AI Assistant</strong>
              <span><i /> Here to answer portfolio questions</span>
            </div>
            <button
              className="portfolio-chat-close"
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
            >
              ×
            </button>
          </header>

          <div className="portfolio-chat-messages" aria-live="polite">
            {messages.map((message) => (
              <div
                className={`portfolio-chat-message ${message.sender}`}
                key={message.id}
              >
                {message.text}
              </div>
            ))}
            {messages.length === 1 && (
              <div className="portfolio-chat-suggestions">
                <span>Try asking</span>
                {suggestedQuestions.map((question) => (
                  <button
                    type="button"
                    key={question}
                    onClick={() => sendMessage(question)}
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            className="portfolio-chat-input-area"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about Suba..."
              aria-label="Type your question"
            />
            <button type="submit" disabled={!input.trim()} aria-label="Send message">
              ➤
            </button>
          </form>
          <p className="portfolio-chat-note">Portfolio information assistant</p>
        </section>
      )}

      <button
        className={`portfolio-chat-launcher ${isOpen ? "is-open" : ""}`}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Close portfolio assistant" : "Open portfolio assistant"}
      >
        {isOpen ? "×" : "✦"}
        {!isOpen && <span>Ask me</span>}
      </button>
    </div>
  );
}

