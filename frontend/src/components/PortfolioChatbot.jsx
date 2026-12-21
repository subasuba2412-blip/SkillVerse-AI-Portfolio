
import React, { useState } from "react";

const suggestedQuestions = [
  "Tell me about Suba",
  "What are her technical skills?",
  "Show me her projects",
  "What opportunities is she looking for?",
];

export default function PortfolioChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: "Hi! 👋 I'm Suba's AI portfolio assistant. Ask me about her skills, projects, education, or certificates.",
    },
  ]);

  const sendMessage = async (value = input) => {
    const question = value.trim();

    if (!question || isLoading) return;

    const userId = Date.now();
    const botId = userId + 1;

    const history = messages.map((message) => ({
      role: message.sender === "user" ? "user" : "model",
      text: message.text,
    }));

    setMessages((current) => [
      ...current,
      { id: userId, sender: "user", text: question },
      { id: botId, sender: "bot", text: "Thinking..." },
    ]);

    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("https://skillverse-ai-portfolio.onrender.com/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: question,
          history,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setMessages((current) =>
        current.map((message) =>
          message.id === botId
            ? { ...message, text: data.reply }
            : message
        )
      );
    } catch (error) {
      console.error("Chatbot error:", error);

      setMessages((current) =>
        current.map((message) =>
          message.id === botId
            ? {
                ...message,
                text: "Sorry! AI assistant is temporarily unavailable. Please try again.",
              }
            : message
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="portfolio-chatbot">
      {isOpen && (
        <section
          className="portfolio-chat-window"
          aria-label="Portfolio chat assistant"
        >
          <header className="portfolio-chat-header">
            <div className="portfolio-chat-avatar">AI</div>

            <div className="portfolio-chat-heading">
              <strong>SkillVerse AI Assistant</strong>
              <span><i /> Powered by Gemini AI</span>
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
                    disabled={isLoading}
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
              disabled={isLoading}
            />

            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
            >
              {isLoading ? "..." : "➤"}
            </button>
          </form>

          <p className="portfolio-chat-note">
            AI-powered portfolio assistant
          </p>
        </section>
      )}

      <button
        className={`portfolio-chat-launcher ${isOpen ? "is-open" : ""}`}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={
          isOpen ? "Close portfolio assistant" : "Open portfolio assistant"
        }
      >
        {isOpen ? "×" : "✦"}
        {!isOpen && <span>Ask me</span>}
      </button>
    </div>
  );
}
