let socket;
let token;

function login() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  })
    .then(res => res.json())
    .then(data => {
      token = data.token;
      connectSocket();
    });
}

function register() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const email = username + '@example.com';
  fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password })
  })
    .then(res => res.json())
    .then(data => {
      token = data.token;
      connectSocket();
    });
}

function connectSocket() {
  socket = io({ auth: { token } });
  document.getElementById('login-form').style.display = 'none';
  document.getElementById('chat-container').style.display = 'block';

  socket.on('new_message', addMessage);
  socket.on('user_typing', ({ userId, isTyping }) => {
    const indicator = document.getElementById('typing-indicator');
    indicator.textContent = isTyping ? `${userId} is typing...` : '';
  });

  loadMessages();
}

function loadMessages() {
  fetch('/api/chat/messages', {
    headers: { 'Authorization': `Bearer ${token}` }
  })
    .then(res => res.json())
    .then(messages => messages.forEach(addMessage));
}

function addMessage(msg) {
  const div = document.createElement('div');
  div.className = 'message';
  div.innerHTML = `<span class="username">${msg.username}:</span><span class="content">${msg.content}</span>`;
  document.getElementById('messages').appendChild(div);
}

function sendMessage() {
  const input = document.getElementById('message-input');
  const fileInput = document.getElementById('file-input');
  const file = fileInput.files[0];
  if (file) {
    const formData = new FormData();
    formData.append('file', file);
    fetch('/api/file/upload', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` },
      body: formData
    })
      .then(res => res.json())
      .then(data => {
        socket.emit('send_message', { content: input.value, fileUrl: data.url });
        input.value = '';
        fileInput.value = '';
      });
  } else {
    socket.emit('send_message', { content: input.value });
    input.value = '';
  }
}

document.getElementById('message-input').addEventListener('input', () => {
  socket.emit('typing', { isTyping: true });
  setTimeout(() => socket.emit('typing', { isTyping: false }), 1000);
});