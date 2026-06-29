const chatWindow = document.getElementById("chatWindow");
const welcomeScreen = document.getElementById("welcomeScreen");
const userInput = document.getElementById("userInput");
const clearBtn = document.getElementById("clearBtn");

// 1. Hooking up your Backend API
async function callBackend(userMessage) {
  try {
    // Send only the clean text question directly
    const response = await fetch("http://localhost:8000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: userMessage }),
    });

    if (!response.ok) throw new Error("Network response was not ok");
    const data = await response.json();

    return data.answer;
  } catch (error) {
    console.error("Backend Error:", error);
    return "Sorry, I'm having trouble connecting to Gov_Schemes_bot right now.";
  }
}

// 2. Handle sending messages
async function handleSend(event) {
  if (event) event.preventDefault();

  const messageText = userInput.value.trim();
  if (!messageText || messageText === "") return; // Stop blanks safely

  if (welcomeScreen) {
    welcomeScreen.style.display = "none";
  }

  appendMessage(messageText, "user");
  userInput.value = "";

  const typingIndicator = appendTypingIndicator();
  chatWindow.scrollTop = chatWindow.scrollHeight;

  try {
    const botReply = await callBackend(messageText);
    typingIndicator.remove();

    if (botReply && botReply.trim() !== "") {
      appendMessage(botReply, "bot");
    } else {
      appendMessage(
        "I couldn't process that response. Please try again.",
        "bot",
      );
    }
  } catch (error) {
    typingIndicator.remove();
    appendMessage("An error occurred while fetching information.", "bot");
  }

  chatWindow.scrollTop = chatWindow.scrollHeight;
}

// 3. Helper: Append text bubbles to UI
function appendMessage(text, sender) {
  const messageDiv = document.createElement("div");
  messageDiv.classList.add("message", sender);

  const textDiv = document.createElement("div");
  textDiv.classList.add("message-text");
  textDiv.innerText = text;

  messageDiv.appendChild(textDiv);
  chatWindow.appendChild(messageDiv);
}

// 4. Helper: Create Typing Bubble Animation
function appendTypingIndicator() {
  const indicatorDiv = document.createElement("div");
  indicatorDiv.classList.add("message", "bot", "typing-container");

  const bubbleDiv = document.createElement("div");
  bubbleDiv.classList.add("message-text");

  const typing = document.createElement("div");
  typing.classList.add("typing-indicator");
  typing.innerHTML = "<span></span><span></span><span></span>";

  bubbleDiv.appendChild(typing);
  indicatorDiv.appendChild(bubbleDiv);
  chatWindow.appendChild(indicatorDiv);

  return indicatorDiv;
}

// 5. Suggestion chip integration
function useSuggestion(text) {
  userInput.value = text;
  handleSend();
}

// 6. Reset Session Active View
clearBtn.addEventListener("click", async () => {
  const messages = chatWindow.querySelectorAll(".message");
  messages.forEach((msg) => msg.remove());
  welcomeScreen.style.display = "flex";

  // Tell backend to clear the server side conversation tracker instance
  try {
    await fetch("http://localhost:5000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reset: true }),
    });
  } catch (err) {
    console.error("Failed to clear backend session context:", err);
  }
});
