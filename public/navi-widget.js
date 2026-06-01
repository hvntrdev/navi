(function () {
  // 1. EXTRACTION & STATE INITIALIZATION
  const scriptTag = document.currentScript;
  const businessId = scriptTag ? scriptTag.getAttribute("data-business-id") : null;

  // Default Fallback Configurations
  let currentConfig = {
    color: "#111827",
    shape: "50%",
    font: "Inter, sans-serif",
    tone: "concierge"
  };

  // 2. INJECT TRUE LIQUID GLASS CORE STYLES
  const styleSheet = document.createElement("style");
  styleSheet.textContent = `
    :root {
      --navi-primary: #111827;
      --navi-radius: 50%;
      --navi-font: Inter, sans-serif;
    }

    /* THE LAUNCHER */
    #navi-launcher {
      position: fixed;
      bottom: 24px;
      right: 24px;
      width: 60px;
      height: 60px;
      background: rgba(255, 255, 255, 0.4);
      backdrop-filter: blur(20px) saturate(180%);
      -webkit-backdrop-filter: blur(20px) saturate(180%);
      border: 1px solid rgba(255, 255, 255, 0.6);
      box-shadow: 
        inset 0 1px 2px rgba(255, 255, 255, 0.8),
        0 4px 24px rgba(0, 0, 0, 0.08),
        0 1px 2px rgba(0, 0, 0, 0.04);
      border-radius: var(--navi-radius);
      cursor: pointer;
      z-index: 999999;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), border-radius 0.3s ease, background-color 0.3s ease;
    }
    #navi-launcher:hover {
      transform: scale(1.06) translateY(-2px);
      background: rgba(255, 255, 255, 0.6);
    }
    #navi-launcher svg {
      width: 24px;
      height: 24px;
      transition: transform 0.3s ease;
    }

    /* THE LIQUID GLASS WINDOW */
    #navi-window {
      position: fixed;
      bottom: 96px;
      right: 24px;
      width: 380px;
      height: 580px;
      max-height: calc(100vh - 120px);
      background: rgba(255, 255, 255, 0.45);
      backdrop-filter: blur(32px) saturate(190%);
      -webkit-backdrop-filter: blur(32px) saturate(190%);
      border: 1px solid rgba(255, 255, 255, 0.6);
      box-shadow: 
        inset 0 1px 1px rgba(255, 255, 255, 0.9),
        0 20px 40px rgba(15, 23, 42, 0.12),
        0 1px 3px rgba(0, 0, 0, 0.05);
      border-radius: 28px;
      z-index: 999998;
      display: none;
      flex-direction: column;
      overflow: hidden;
      font-family: var(--navi-font);
      opacity: 0;
      transform: translateY(20px) scale(0.95);
      transition: opacity 0.3s ease, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), display 0.3s allow-discrete;
    }
    #navi-window.open {
      display: flex;
      opacity: 1;
      transform: translateY(0) scale(1);
    }

    /* HEADER MECHANICS */
    .navi-header {
      padding: 20px;
      border-b: 1px solid rgba(255, 255, 255, 0.3);
      background: rgba(255, 255, 255, 0.2);
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .navi-avatar {
      width: 36px;
      height: 36px;
      border-radius: 12px;
      background: var(--navi-primary);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: bold;
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
      transition: background-color 0.3s ease;
    }
    .navi-header-info h4 {
      margin: 0;
      font-size: 14px;
      font-weight: 600;
      color: #0f172a;
    }
    .navi-header-info p {
      margin: 2px 0 0 0;
      font-size: 11px;
      color: #64748b;
    }

    /* CHAT STREAM AREA */
    .navi-body {
      flex: 1;
      padding: 20px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .navi-bubble {
      max-width: 80%;
      padding: 12px 16px;
      border-radius: 18px;
      font-size: 13px;
      line-height: 1.5;
      word-wrap: break-word;
    }
    .navi-bubble.agent {
      background: rgba(255, 255, 255, 0.6);
      border: 1px solid rgba(255, 255, 255, 0.8);
      color: #1e293b;
      align-self: flex-start;
      border-top-left-radius: 4px;
      box-shadow: 0 2px 6px rgba(0,0,0,0.01);
    }
    .navi-bubble.user {
      background: var(--navi-primary);
      color: white;
      align-self: flex-end;
      border-top-right-radius: 4px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
      transition: background-color 0.3s ease;
    }

    /* FOOTER LAYER & INPUT FIELD */
    .navi-footer {
      padding: 16px;
      border-top: 1px solid rgba(255, 255, 255, 0.3);
      background: rgba(255, 255, 255, 0.1);
    }
    .navi-input-container {
      display: flex;
      background: rgba(255, 255, 255, 0.7);
      border: 1px solid rgba(0, 0, 0, 0.06);
      border-radius: 16px;
      padding: 4px;
      align-items: center;
      box-shadow: 0 2px 8px rgba(0,0,0,0.02);
    }
    .navi-input-container input {
      flex: 1;
      border: none;
      background: transparent;
      padding: 8px 12px;
      font-size: 13px;
      color: #0f172a;
      outline: none;
      font-family: inherit;
    }
    .navi-send-btn {
      background: var(--navi-primary);
      color: white;
      border: none;
      width: 32px;
      height: 32px;
      border-radius: 12px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.3s ease, transform 0.1s ease;
    }
    .navi-send-btn:active {
      transform: scale(0.95);
    }
    .navi-send-btn svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }
  `;
  document.head.appendChild(styleSheet);

  // 3. GENERATE DOM NODES
  const launcher = document.createElement("div");
  launcher.id = "navi-launcher";
  launcher.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
    </svg>
  `;

  const windowBox = document.createElement("div");
  windowBox.id = "navi-window";
  windowBox.innerHTML = `
    <div class="navi-header">
      <div class="navi-avatar">N</div>
      <div class="navi-header-info">
        <h4 id="navi-header-name">Navi Co-Pilot</h4>
        <p id="navi-header-status">Concierge Persona Active</p>
      </div>
    </div>
    <div class="navi-body" id="navi-chat-body">
      <div class="navi-bubble agent">
        Hello! I am your brand co-pilot. How can I assist you today?
      </div>
    </div>
    <div class="navi-footer">
      <div class="navi-input-container">
        <input type="text" id="navi-input" placeholder="Ask a question..." autocomplete="off" />
        <button class="navi-send-btn" id="navi-send">
          <svg viewBox="0 0 24 24">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
          </svg>
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(launcher);
  document.body.appendChild(windowBox);

  // 4. CHAT TOGGLE INTERACTION & CART SNIFFING
  let currentCartState = null;

  async function sniffEcommerceCart() {
    try {
      if (window.Shopify || document.location.href.includes("myshopify")) {
        const res = await fetch("/cart.js");
        if (res.ok) {
          const cart = await res.json();
          if (cart.items && cart.items.length > 0) {
            currentCartState = cart.items.map(item => `${item.quantity}x ${item.title} ($${(item.price / 100).toFixed(2)})`).join(", ");
            return;
          }
        }
      }
      currentCartState = null;
    } catch (e) {
      console.warn("Navi Cart Sniffer: No active cart detected.");
    }
  }

  launcher.addEventListener("click", () => {
    windowBox.classList.toggle("open");
    const isOpen = windowBox.classList.contains("open");
    launcher.style.transform = isOpen ? "scale(0.9) rotate(45deg)" : "";
    
    // Sniff the cart when the user opens the widget
    if (isOpen) {
      sniffEcommerceCart();
    }
  });

  // 5. UPDATE SYSTEM VALUES DYNAMICALLY
  function updateWidgetProperties(config) {
    currentConfig = { ...currentConfig, ...config };
    
    // Mutate custom variables inside the DOM
    document.documentElement.style.setProperty("--navi-primary", currentConfig.color);
    document.documentElement.style.setProperty("--navi-radius", currentConfig.shape);
    document.documentElement.style.setProperty("--navi-font", currentConfig.font);

    // Dynamic Header Status text alteration based on persona
    const statusText = document.getElementById("navi-header-status");
    if (statusText) {
      if (currentConfig.tone === "concierge") statusText.innerText = "Concierge Persona Active";
      if (currentConfig.tone === "friend") statusText.innerText = "Best Friend Mode Active 😊";
      if (currentConfig.tone === "expert") statusText.innerText = "Data Expert Engine Active";
      if (currentConfig.tone === "custom") statusText.innerText = "Custom Instructions Active";
    }
  }

  // 6. REAL-TIME BROADCASTER HANDLER (Dashboard Messaging)
  window.addEventListener("message", (event) => {
    if (event.data && event.data.type === "NAVI_PREVIEW_UPDATE") {
      updateWidgetProperties({
        color: event.data.color,
        shape: event.data.shape,
        font: event.data.font,
        tone: event.data.tone
      });
    }
  });

  // 7. LIVE AI STREAMING PIPELINE (OpenAI Connection)
  const inputEl = document.getElementById("navi-input");
  const sendBtn = document.getElementById("navi-send");
  const chatBody = document.getElementById("navi-chat-body");

  // Keep track of chat history so the AI has context of the conversation
  let chatHistory = [];

  async function submitMessage() {
    const text = inputEl.value.trim();
    if (!text) return;

    // 1. Build and append the User's speech bubble
    const userBubble = document.createElement("div");
    userBubble.className = "navi-bubble user";
    userBubble.innerText = text;
    chatBody.appendChild(userBubble);
    
    inputEl.value = "";
    chatBody.scrollTop = chatBody.scrollHeight;

    // Add user message to local history array
    chatHistory.push({ role: "user", content: text });

    // 2. Instantiate the Agent's empty bubble with a typing indicator
    const agentBubble = document.createElement("div");
    agentBubble.className = "navi-bubble agent";
    agentBubble.innerHTML = '<span style="opacity: 0.5;">Processing query...</span>';
    chatBody.appendChild(agentBubble);
    chatBody.scrollTop = chatBody.scrollHeight;

    try {
      // Find where the script is hosted to call the correct API URL
      const origin = scriptTag ? scriptTag.src.replace("/navi-widget.js", "") : window.location.origin;

      // 3. Fire the payload to your Next.js backend, including the sniffed cart data
      const res = await fetch(`${origin}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: chatHistory,
          cartState: currentCartState,
          businessId: businessId
        })
      });

      if (!res.body) throw new Error("Stream failure");

      // 4. Read the incoming data stream chunk-by-chunk and type it out live
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let aiText = "";
      agentBubble.innerHTML = ""; // Clear the "Processing..." text

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        aiText += decoder.decode(value, { stream: true });
        agentBubble.innerText = aiText; // Appends the new word instantly
        chatBody.scrollTop = chatBody.scrollHeight;
      }

      // Add the final AI response to the chat history for context on the next question
      chatHistory.push({ role: "assistant", content: aiText });

    } catch (err) {
      console.error("Navi AI Engine Error:", err);
      agentBubble.innerText = "System latency detected. Unable to connect to core architecture.";
    }
  }

  sendBtn.addEventListener("click", submitMessage);
  inputEl.addEventListener("keypress", (e) => {
    if (e.key === "Enter") submitMessage();
  });

  // 8. LIVE DATABASE INITIALIZATION ROW
  if (businessId) {
    // Dynamically locate where the current app is running
    const origin = scriptTag.src.replace("/navi-widget.js", "");
    
    fetch(`${origin}/api/get-config?business_id=${businessId}`)
      .then((res) => res.json())
      .then((dbData) => {
        if (dbData && !dbData.error) {
          // Map DB columns to our local widget configuration state
          updateWidgetProperties({
            color: dbData.theme_color,
            shape: dbData.launcher_shape,
            font: dbData.font_family,
            tone: dbData.persona_tone,
            aiName: dbData.ai_name
          });
          
          // Dynamically change the UI header text to match the database name
          const headerName = document.getElementById("navi-header-name");
          if (headerName) headerName.innerText = `${dbData.ai_name} Co-Pilot`;
          
          // Dynamically set the initial greeting based on the DB name
          const initialBubble = document.querySelector(".navi-bubble.agent");
          if (initialBubble) {
             initialBubble.innerText = `Hello! I am your production agent ${dbData.ai_name}. How can I assist you today?`;
          }
        } else {
          // Fallback to default styling if the business profile isn't active yet
          updateWidgetProperties(currentConfig);
        }
      })
      .catch((err) => {
        console.error("Navi system failed to pull configuration nodes:", err);
        updateWidgetProperties(currentConfig);
      });
  } else {
    // Fallback if no data-business-id attribute is passed to the script
    updateWidgetProperties(currentConfig);
  }
})();