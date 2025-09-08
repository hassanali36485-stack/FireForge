function save889() {
  alert('save successful')
}
// ✅ Set default login password once
if (!localStorage.getItem("loginPassword")) {
  localStorage.setItem("loginPassword", "13579");
}

// ✅ LOGIN FUNCTION
function login() {
  const password = document.getElementById("password").value.trim();
  const gamertag = document.getElementById("gamertag").value.trim();
  const savedPassword = localStorage.getItem("loginPassword");

  // 🎮 Save gamertag
  if (gamertag) {
    let storedTags = JSON.parse(localStorage.getItem("storedGamertags")) || [];
    const exists = storedTags.find(entry => entry.tag === gamertag);
    if (!exists) {
      storedTags.push({ tag: gamertag, savedAt: Date.now() });
      localStorage.setItem("storedGamertags", JSON.stringify(storedTags));
      alert("🎮 Gamertag saved: " + gamertag);
    } else {
      alert("🎮 Gamertag already saved: " + gamertag);
    }
  }

  // 🔐 Password check
  if (password === savedPassword) {
    alert("✅ LOGIN SUCCESSFUL");
    window.location.href = "page1.html";
  } else if (password === "c81ee") {
    alert("🔄 UPDATE MODE ACTIVATED");
    window.location.href = "update.html";
  } else {
    alert("❌ PASSWORD incorrect");
    alert("📺 Watch video to get password");
    window.open("https://youtu.be/2qtUDeSesn0");
  }
}

// ✅ UPDATE PASSWORD FUNCTION (used in update.html)
function updatePassword() {
  const newPassword = document.getElementById("newPassword").value.trim();
  if (newPassword.length >= 5) {
    localStorage.setItem("loginPassword", 'newPassword');
    alert("✅ Login password updated to: " + 'newPassword');
  } else {
    alert("❌ Password must be at least 5 characters");
  }
}

// ✅ PROMISE PAGE REDIRECT
function agree() {
  alert("DON'T break your promise 🔥");
  window.location.href = "page2.html";
}

// ✅ UPDATE SERVER INFO INSIDE IFRAME
function updateServerInfo() {
  const ip = document.getElementById("newIp").value;
  const port = document.getElementById("newPort").value;
  const frame = document.getElementById("infoFrame");
  const doc = frame.contentDocument || frame.contentWindow.document;

  if (ip) doc.getElementById("ip").textContent = ip;
  if (port) doc.getElementById("port").textContent = port;
}

// ✅ COPY TEXT TO CLIPBOARD
function copyText(id) {
  const text = document.getElementById(id).textContent;
  navigator.clipboard.writeText(text).then(() => {
    alert(id.toUpperCase() + " copied: " + text);
  });
}

// ✅ UPDATE IP/PORT DISPLAY + SAVE TO LOCALSTORAGE
function updateInfo() {
  const newIp = document.getElementById("ipInput").value;
  const newPort = document.getElementById("portInput").value;

  if (newIp) {
    localStorage.setItem("smp_ip", newIp);
    document.getElementById("ip").textContent = newIp;
  }
  if (newPort) {
    localStorage.setItem("smp_port", newPort);
    document.getElementById("port").textContent = newPort;
  }
}

// ✅ LOAD SAVED IP/PORT ON PAGE LOAD
window.onload = function () {
  const savedIp = localStorage.getItem("smp_ip");
  const savedPort = localStorage.getItem("smp_port");

  if (savedIp) document.getElementById("ip").textContent = savedIp;
  if (savedPort) document.getElementById("port").textContent = savedPort;
}