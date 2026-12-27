// ==========================================
// 1. CONFIGURATION
// ==========================================
const SECRET_NICKNAME = "hubby sir";
const EXACT_NIKKAH_DATE = "2026-06-06"; // 6th June 2026

// Optional: Add your WhatsApp number with country code (no '+' or spaces, e.g., "94771234567")
// Leave empty "" so he can pick your chat from his WhatsApp contact list
const YOUR_WHATSAPP_NUMBER = "";

// Optional: Paste your Formspree URL below if you want email alerts instead of WhatsApp
const FORMSPREE_ENDPOINT = "YOUR_FORMSPREE_URL_HERE";

// ==========================================
// 2. FLOATING HEARTS BACKGROUND GENERATOR
// ==========================================
const heartsContainer = document.getElementById("hearts-container");
const heartSymbols = ["❤️", "💕", "💖", "✨", "💗"];

function createHeart() {
  const heart = document.createElement("span");
  heart.classList.add("floating-heart");
  heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
  
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (Math.random() * 16 + 14) + "px";
  const duration = Math.random() * 5 + 6;
  heart.style.animationDuration = duration + "s";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, duration * 1000);
}
setInterval(createHeart, 500);

// ==========================================
// 3. STEP NAVIGATION & VALIDATION
// ==========================================
const step1 = document.getElementById("step-1");
const step2 = document.getElementById("step-2");
const step3 = document.getElementById("step-3");
const step4 = document.getElementById("step-4");

function switchStep(fromStep, toStep) {
  fromStep.classList.remove("active");
  toStep.classList.add("active");
}

function triggerShake(element) {
  element.classList.remove("shake");
  void element.offsetWidth;
  element.classList.add("shake");
}

// Step 1: Check "Hubby Sir"
const nicknameInput = document.getElementById("nickname-input");
const unlockBtn = document.getElementById("unlock-btn");
const error1 = document.getElementById("error-1");

function verifyNickname() {
  const entered = nicknameInput.value.trim().toLowerCase();
  if (entered === SECRET_NICKNAME) {
    error1.textContent = "";
    switchStep(step1, step2);
  } else {
    triggerShake(step1);
    error1.textContent = "Hmm, that's not it! Think about what I always call you ❤️";
  }
}

unlockBtn.addEventListener("click", verifyNickname);
nicknameInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") verifyNickname();
});

// Step 2: Move from Thankful Letter to Calendar
document.getElementById("to-calendar-btn").addEventListener("click", () => {
  switchStep(step2, step3);
});

// Step 3: Check 6th June 2026 Nikkah Date
const dateInput = document.getElementById("nikkah-date");
const verifyDateBtn = document.getElementById("verify-date-btn");
const error3 = document.getElementById("error-3");
const surpriseVideo = document.getElementById("surprise-video");

verifyDateBtn.addEventListener("click", () => {
  const selectedDate = dateInput.value;

  if (!selectedDate) {
    triggerShake(step3);
    error3.textContent = "Please pick our Nikkah date from the 2026 calendar!";
    return;
  }

  if (selectedDate === EXACT_NIKKAH_DATE) {
    error3.textContent = "";
    switchStep(step3, step4);
    surpriseVideo.play().catch(() => {});
  } else {
    triggerShake(step3);
    error3.textContent = "Not quite right, Hubby Sir! Try picking 6th June 2026 💍";
  }
});

// ==========================================
// 4. SEND HUBBY'S REPLY TO YOU
// ==========================================
const replyInput = document.getElementById("hubby-reply");
const sendReplyBtn = document.getElementById("send-reply-btn");
const replyStatus = document.getElementById("reply-status");

sendReplyBtn.addEventListener("click", async () => {
  const message = replyInput.value.trim();

  if (!message) {
    triggerShake(step4);
    replyStatus.style.color = "#ff8fa3";
    replyStatus.textContent = "Please write a little reply first, Hubby Sir! ❤️";
    return;
  }

  // Option A: Silent Email Delivery via Formspree (if configured)
  if (FORMSPREE_ENDPOINT.startsWith("https://")) {
    sendReplyBtn.disabled = true;
    sendReplyBtn.textContent = "Sending to Wifey...";

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          question: "Why did you stare at me like this?",
          hubby_reply: message
        })
      });

      if (response.ok) {
        replyStatus.style.color = "#86efac";
        replyStatus.textContent = "Sent! Your wifey just received your answer ❤️";
        sendReplyBtn.textContent = "Reply Delivered 💌";
      } else {
        throw new Error("Formspree submission failed");
      }
    } catch (err) {
      replyStatus.style.color = "#ff8fa3";
      replyStatus.textContent = "Could not send via email—check your Formspree link!";
      sendReplyBtn.disabled = false;
      sendReplyBtn.textContent = "Send Reply to Me 💌";
    }
  } else {
    // Option B: Universal WhatsApp Direct Link (works on Android, iPhone, and Desktop)
    const encodedText = encodeURIComponent(
      'My answer to "Why did you stare at me like this?":\n\n"' + message + '" ❤️'
    );

    const waUrl = YOUR_WHATSAPP_NUMBER
      ? "https://whatsapp.com" + YOUR_WHATSAPP_NUMBER + "&text=" + encodedText
      : "https://whatsapp.com" + encodedText;

    replyStatus.style.color = "#86efac";
    replyStatus.textContent = "Opening WhatsApp so you can send your answer directly! ❤️";
    window.open(waUrl, "_blank");
  }
});
