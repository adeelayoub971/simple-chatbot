function sendMessage() {
  const input = document.getElementById("user-input");
  const chatBox = document.getElementById("chat-box");

  const userText = input.value.trim();
  if (!userText) return;

  // Display user message
  const userMsgDiv = document.createElement("div");
  userMsgDiv.className = "message user-message";
  userMsgDiv.innerText = userText;
  chatBox.appendChild(userMsgDiv);

  // Simple bot response logic
  let botReply = "I am ProChat AI, here to assist you.";

  if (/hello|hi/i.test(userText)) {
    botReply = "Hello! How can I help you today?";
  } else if (/name/i.test(userText)) {
    botReply = "I am ProChat AI 🤖";
  } else if (/how are you/i.test(userText)) {
    botReply = "I'm doing great! How about you?";
  }

  // Display bot message after delay
  setTimeout(() => {
    const botMsgDiv = document.createElement("div");
    botMsgDiv.className = "message bot-message";
    botMsgDiv.innerText = botReply;
    chatBox.appendChild(botMsgDiv);
    chatBox.scrollTop = chatBox.scrollHeight; // auto scroll
  }, 600);

  // Clear input
  input.value = "";
  input.focus();
}
