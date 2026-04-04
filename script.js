// =============================================
// AI DEMO ASSISTANT - BRAIN (script.js)
// Yeh rule-based AI hai — keyword matching use karta hai
// =============================================

// Knowledge base — yahi hai AI ki "memory"
const knowledgeBase = [
  {
    keywords: ["hello", "hi", "hey", "namaste", "hii"],
    response: "Hello! 👋 I'm your demo AI assistant. I can explain programming languages and how AI works. What would you like to know?"
  },
  {
    keywords: ["python"],
    response: "🐍 <b>Python</b> is a high-level programming language created in 1991. It reads almost like English, making it perfect for beginners.<br><br><b>Used for:</b> Web development, AI/ML, data science, automation.<br><br><b>Why popular?</b> Simple syntax, huge community, thousands of free libraries."
  },
  {
    keywords: ["html"],
    response: "🌐 <b>HTML</b> (HyperText Markup Language) is the skeleton of every website. It's NOT a programming language — it's a markup language.<br><br>It tells the browser: <i>'This is a heading, this is a paragraph, this is a button.'</i><br><br>This very demo is built with HTML!"
  },
  {
    keywords: ["css"],
    response: "🎨 <b>CSS</b> (Cascading Style Sheets) is what makes websites look good. HTML is the skeleton, CSS is the clothes and makeup.<br><br>Colors, fonts, animations, layouts — all CSS. The dark theme you're looking at right now? Pure CSS."
  },
  {
    keywords: ["javascript", "js"],
    response: "⚡ <b>JavaScript</b> is what makes websites interactive. HTML = structure, CSS = style, JS = behavior.<br><br>When you click a button and something happens? That's JavaScript. This AI assistant's logic is written entirely in JavaScript!"
  },
  {
    keywords: ["ai", "artificial intelligence", "machine learning", "ml"],
    response: "🤖 <b>How AI works (simplified):</b><br><br>1. <b>Training</b> — AI learns from millions of examples<br>2. <b>Patterns</b> — It finds patterns in data<br>3. <b>Prediction</b> — Given new input, it predicts output<br><br>This demo uses <b>rule-based AI</b> (keyword matching). Real AI like ChatGPT uses <b>neural networks</b> trained on billions of words."
  },
  {
    keywords: ["rule based", "rule-based", "how are you made", "how do you work"],
    response: "⚙️ I'm a <b>rule-based AI</b> — the simplest form!<br><br>My logic: <code>if input contains keyword → return response</code><br><br>Real AI uses math (neural networks, transformers) to understand context. I just match words. But both are valid AI approaches — just different levels of complexity!"
  },
  {
    keywords: ["flask", "django", "backend", "server"],
    response: "🖥️ <b>Backend</b> is the server-side of web apps — the part users don't see.<br><br>Python frameworks like <b>Flask</b> and <b>Django</b> help build backends. Flask is lightweight and perfect for beginners. You've actually built a Flask app — 'Discover India' — which is impressive!"
  },
  {
    keywords: ["what can you do", "features", "help", "capabilities"],
    response: "💡 I can explain:<br>• Programming languages (Python, HTML, CSS, JS)<br>• How AI works<br>• Backend vs frontend concepts<br><br>I'm a demo — my brain is 50 lines of JavaScript. Real AI has billions of parameters!"
  },
  {
    keywords: ["git", "github", "version control"],
    response: "📦 <b>Git</b> is a version control system — it tracks changes in your code.<br><br><b>Why use it?</b><br>• Save snapshots of your project<br>• Work with others without conflicts<br>• Go back if something breaks<br><br><b>GitHub</b> is a cloud platform to store Git repositories online. It's like Google Drive for code!"
  },
  {
    keywords: ["react", "reactjs", "frontend"],
    response: "⚛️ <b>React</b> is a JavaScript library for building user interfaces.<br><br>Created by Facebook, it's the most popular frontend framework.<br><br><b>Key concepts:</b><br>• <b>Components</b> — reusable UI pieces<br>• <b>Virtual DOM</b> — fast updates<br>• <b>JSX</b> — write HTML in JavaScript<br><br>Used by Instagram, Netflix, WhatsApp Web and more!"
  },
  {
    keywords: ["sql", "database", "db"],
    response: "🗄️ <b>SQL</b> (Structured Query Language) is used to manage data in databases.<br><br><b>What can it do?</b><br>• <b>SELECT</b> — fetch data<br>• <b>INSERT</b> — add new data<br>• <b>UPDATE</b> — modify data<br>• <b>DELETE</b> — remove data<br><br>Think of it as Excel but with superpowers and for apps!"
  },
  {
    keywords: ["api", "rest api", "endpoint"],
    response: "🌐 <b>API</b> (Application Programming Interface) allows two apps to talk to each other.<br><br><b>Example:</b> Your frontend (HTML/JS) → calls API → gets data from server<br><br><b>REST API</b> is the most common style — uses HTTP methods:<br>• GET (fetch)<br>• POST (create)<br>• PUT (update)<br>• DELETE (remove)"
  }
];

// Default response jab kuch match na ho
const defaultResponses = [
  "Hmm, I don't have that in my knowledge base yet! Try asking about Python, HTML, CSS, JavaScript, AI, Flask, Git, React, SQL, or API.",
  "That's outside my demo scope! I'm a simple rule-based AI. Try: 'What is Python?' or 'How does AI work?' or 'Explain Git'.",
  "I couldn't find a match for that. Remember, I use keyword matching — try simpler terms like: python, html, css, js, flask, git, react, api"
];

// =============================================
// Core Functions
// =============================================

function getResponse(input) {
  const lower = input.toLowerCase().trim();

  // Keyword matching — yahi AI ka logic hai
  for (let item of knowledgeBase) {
    for (let keyword of item.keywords) {
      if (lower.includes(keyword)) {
        return item.response;
      }
    }
  }

  // Random default response
  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

function addMessage(text, sender) {
  const chatArea = document.getElementById("chatArea");

  const msgDiv = document.createElement("div");
  msgDiv.classList.add("message", sender === "user" ? "user-message" : "bot-message");

  const bubble = document.createElement("div");
  bubble.classList.add("bubble");
  bubble.innerHTML = text;

  msgDiv.appendChild(bubble);
  chatArea.appendChild(msgDiv);

  // Auto scroll to bottom
  chatArea.scrollTop = chatArea.scrollHeight;
}

function sendMessage() {
  const input = document.getElementById("userInput");
  const thinking = document.getElementById("thinking");
  const userText = input.value.trim();

  if (!userText) return;

  // Show user message
  addMessage(userText, "user");
  input.value = "";

  // Show "thinking" animation
  thinking.classList.add("visible");

  // Simulate AI processing delay (0.8 - 1.5 seconds)
  const delay = 800 + Math.random() * 700;

  setTimeout(() => {
    thinking.classList.remove("visible");
    const response = getResponse(userText);
    addMessage(response, "bot");
  }, delay);
}

// Enter key support
document.getElementById("userInput").addEventListener("keypress", function(e) {
  if (e.key === "Enter") sendMessage();
});
