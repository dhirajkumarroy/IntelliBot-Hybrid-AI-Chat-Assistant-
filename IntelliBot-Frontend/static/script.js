// Element selectors
const messages = document.getElementById("messages");
const input = document.getElementById("input");
const sendBtn = document.getElementById("sendBtn");
const voiceBtn = document.getElementById("voiceBtn");
const toggleMode = document.getElementById("toggleMode");
const themeSelect = document.getElementById("themeSelect");
const avatarSelect = document.getElementById("avatarSelect");
const downloadBtn = document.getElementById("downloadPDF");
const typingSound = document.getElementById("typing-sound");
const particlesBG = document.getElementById("particles-js");
const starsBG = document.getElementById("stars-bg");

const bgSelect = document.getElementById("bgSelect");
const blobsBG = document.getElementById("blobs-bg");
const particlesJSContainer = document.getElementById("particles-js");
const starsCanvas = document.getElementById("stars-bg");
const stopBtn = document.getElementById("stopBtn");

const funnyChar = document.createElement("div");
funnyChar.id = "funny-character";
funnyChar.innerHTML = '<img src="/static/avatar/rubber-hose-old-cartoons.gif" width="40">';
messages.appendChild(funnyChar);

let botAvatar = "🤖";
let stopTyping = false;

window.addEventListener("load", () => {
  const splash = document.getElementById("rocket-splash");
  const launchSound = document.getElementById("launch-sound");
  const cinematicMusic = document.getElementById("cinematic-music");

  launchSound.play();
  cinematicMusic.volume = 0.3;
  cinematicMusic.play();

  setTimeout(() => {
    document.getElementById("splash").style.display = "none";
    document.getElementById("rocket-splash").style.display = "none";
    document.getElementById("intellibot-splash").style.display = "none";
    document.getElementById("chatbox").style.display = "flex";
    cinematicMusic.pause();
  }, 4200);
});

function scrollToBottom() {
  messages.scrollTop = messages.scrollHeight;
}

function addMessage(content, sender) {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("message", `${sender}-msg`);

  const avatarDiv = document.createElement("div");
  avatarDiv.classList.add("avatar", `${sender}-avatar`);
  avatarDiv.textContent = sender === "user" ? "🧑" : botAvatar;

  const bubbleDiv = document.createElement("div");
  bubbleDiv.classList.add("bubble");

  msgDiv.appendChild(avatarDiv);
  msgDiv.appendChild(bubbleDiv);
  messages.appendChild(msgDiv);
  scrollToBottom();

  if (sender === "bot") {
    stopTyping = false;
    stopBtn.style.display = "inline-block";
    let i = 0;
    function typeChar() {
      if (stopTyping) {
        stopBtn.style.display = "none";
        return;
      }
      if (i < content.length) {
        bubbleDiv.innerHTML += content.charAt(i);
        i++;
        typingSound.play();
        setTimeout(typeChar, 10);
      } else {
        stopBtn.style.display = "none";
      }
    }
    typeChar();
  } else {
    bubbleDiv.innerHTML = content;
  }
}

stopBtn.addEventListener("click", () => {
  stopTyping = true;
});

function launchRocket() {
  const rocket = document.getElementById("rocket-launch");
  rocket.classList.add("animate");
  setTimeout(() => {
    rocket.classList.remove("animate");
  }, 1000);
}

async function sendMessage() {
  const msg = input.value.trim();
  if (!msg) return;

  addMessage(msg, "user");
  input.value = "";

  const typingDiv = document.createElement("div");
  typingDiv.className = "message bot-msg typing";
  typingDiv.innerHTML = `
    <div class="avatar bot-avatar typing-avatar">${botAvatar}</div>
    <div class="bubble">Typing...</div>
  `;
  messages.appendChild(typingDiv);
  scrollToBottom();
  typingSound.play();

  try {
    const res = await fetch("/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: msg })
    });

    const data = await res.json();
    typingDiv.remove();
    addMessage(data.response, "bot");
    launchRocket();
  } catch {
    typingDiv.remove();
    addMessage("⚠️ Something went wrong. Try again.", "bot");
  }
}

sendBtn.addEventListener("click", sendMessage);
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

voiceBtn.addEventListener("click", () => {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = "en-US";
  recognition.start();
  recognition.onresult = (event) => {
    input.value = event.results[0][0].transcript;
    sendMessage();
  };
});

toggleMode.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

themeSelect.addEventListener("change", () => {
  const theme = themeSelect.value;
  document.body.className = "";
  if (theme !== "default") document.body.classList.add(`theme-${theme}`);
});

avatarSelect.addEventListener("change", () => {
  botAvatar = avatarSelect.value;
});

downloadBtn.addEventListener("click", () => {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  let y = 10;
  document.querySelectorAll(".message").forEach(msg => {
    const text = msg.innerText;
    doc.text(text, 10, y);
    y += 10;
  });
  doc.save("intellibot-chat.pdf");
});

function setBackground(bg) {
  blobsBG.style.display = "none";
  particlesJSContainer.style.display = "none";
  starsCanvas.style.display = "none";

  if (bg === "blobs") {
    blobsBG.style.display = "block";
  } else if (bg === "particles") {
    particlesJSContainer.style.display = "block";
    particlesJSContainer.style.zIndex = "-1";

    particlesJS("particles-js", {
      particles: {
        number: { value: 60 },
        size: { value: 3 },
        color: { value: "#ffffff" },
        line_linked: { enable: true, color: "#ffffff" },
        move: { enable: true, speed: 1 }
      },
      interactivity: {
        events: { onhover: { enable: true, mode: "repulse" } }
      }
    });
  } else if (bg === "stars") {
    starsCanvas.style.display = "block";
    renderStars();
  }
}

bgSelect.addEventListener("change", () => {
  setBackground(bgSelect.value);
});

setBackground("blobs");

function renderStars() {
  const ctx = starsCanvas.getContext("2d");
  const stars = [];
  const starCount = 100;

  starsCanvas.width = window.innerWidth;
  starsCanvas.height = window.innerHeight;

  for (let i = 0; i < starCount; i++) {
    stars.push({
      x: Math.random() * starsCanvas.width,
      y: Math.random() * starsCanvas.height,
      radius: Math.random() * 1.5,
      speed: Math.random() * 0.5 + 0.2
    });
  }

  function animate() {
    ctx.clearRect(0, 0, starsCanvas.width, starsCanvas.height);
    ctx.fillStyle = "#ffffff";
    stars.forEach(star => {
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fill();
      star.y += star.speed;
      if (star.y > starsCanvas.height) star.y = 0;
    });
    requestAnimationFrame(animate);
  }

  animate();
}

window.addEventListener("DOMContentLoaded", initAvatarParticles);

function initAvatarParticles() {
  const canvas = document.getElementById("avatarParticles");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const particles = [];

  for (let i = 0; i < 30; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 2 + 1,
      dx: (Math.random() - 0.5) * 1.5,
      dy: (Math.random() - 0.5) * 1.5,
      hue: Math.random() * 360
    });
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of particles) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `hsl(${p.hue}, 100%, 70%)`;
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;

      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    }
    requestAnimationFrame(drawParticles);
  }

  drawParticles();
}
