// Countdown Timer
const targetDate = new Date("2025-12-27T12:00:00").getTime();
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

let weddingBlastTriggered = false;

function updateCountdown() {
  const now = new Date().getTime();
  const diff = targetDate - now;

  if (diff <= 0 && !weddingBlastTriggered) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    weddingBlastTriggered = true;
    bigWeddingBlast();
    return;
  }

  if (diff > 0) {
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    daysEl.textContent = days.toString().padStart(2, "0");
    hoursEl.textContent = hours.toString().padStart(2, "0");
    minutesEl.textContent = minutes.toString().padStart(2, "0");
    secondsEl.textContent = seconds.toString().padStart(2, "0");
  }
}

setInterval(updateCountdown, 1000);
updateCountdown();

// Music Toggle
const musicBtn = document.getElementById("musicBtn");
const bgm = document.getElementById("bgm");
let isPlaying = false;

musicBtn.addEventListener("click", () => {
  if (isPlaying) {
    bgm.pause();
    musicBtn.textContent = "🎵 Play Music";
  } else {
    bgm.play();
    musicBtn.textContent = "⏸️ Pause Music";
  }
  isPlaying = !isPlaying;
});

// Calendar Button
document.getElementById("calendarBtn").addEventListener("click", addToCalendar);

function addToCalendar() {
  const eventDetails = {
    title: "Thulani & Nyiko's Wedding",
    start: "20251227T120000Z", // December 27, 2025, 12:00 UTC
    end: "20251227T180000Z",   // December 27, 2025, 18:00 UTC
    description: "Join us as we celebrate the union of Thulani Mathebula and Nyiko Maluleke at Nsimbhi AFM Church, South Africa.",
    location: "Nsimbhi AFM Church, South Africa"
  };

  // Create ICS file content
  const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Wedding Invitation//EN
BEGIN:VEVENT
UID:wedding-${Date.now()}@example.com
DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z
DTSTART:${eventDetails.start}
DTEND:${eventDetails.end}
SUMMARY:${eventDetails.title}
DESCRIPTION:${eventDetails.description}
LOCATION:${eventDetails.location}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

  // Create and download ICS file
  const blob = new Blob([icsContent], { type: 'text/calendar' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Thulani-Nyiko-Wedding.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
  
  // Show confirmation
  alert("📅 Wedding date added to your calendar! Check your downloads folder.");
}

// Photo Slideshow
let slideIndex = 1;
showSlides(slideIndex);

function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let slides = document.getElementsByClassName("slide");
  let dots = document.getElementsByClassName("dot");
  
  if (n > slides.length) { slideIndex = 1 }
  if (n < 1) { slideIndex = slides.length }
  
  for (let i = 0; i < slides.length; i++) {
    slides[i].classList.remove("active");
  }
  
  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.remove("active");
  }
  
  slides[slideIndex - 1].classList.add("active");
  dots[slideIndex - 1].classList.add("active");
}

// Auto-advance slideshow
setInterval(() => {
  slideIndex++;
  if (slideIndex > document.getElementsByClassName("slide").length) {
    slideIndex = 1;
  }
  showSlides(slideIndex);
}, 5000);

// Lightbox Functions
function openLightbox(imageSrc) {
  document.getElementById('lightbox').style.display = 'block';
  document.getElementById('lightbox-img').src = imageSrc;
}

function closeLightbox() {
  document.getElementById('lightbox').style.display = 'none';
}

// Falling Hearts Animation
function createHeart() {
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.innerHTML = '💖';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
  heart.style.opacity = Math.random();
  document.getElementById('heartsContainer').appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}

// Falling Rose Petals Animation
function createPetal() {
  const petal = document.createElement('div');
  petal.className = 'petal';
  petal.style.left = Math.random() * 100 + 'vw';
  petal.style.animationDuration = (Math.random() * 3 + 2) + 's';
  petal.style.opacity = Math.random();
  document.getElementById('petalsContainer').appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, 5000);
}

// Create hearts and petals periodically
setInterval(createHeart, 2000);
setInterval(createPetal, 3000);

// Flying Quotes Animation
const weddingQuotes = [
  "Love is patient, love is kind",
  "Two souls, one heart ❤️",
  "Happily ever after starts here",
  "Together is a beautiful place to be",
  "Love brought us together 💕",
  "Forever begins today",
  "You are my today and all my tomorrows",
  "In you, I've found my perfect match",
  "Our love story continues...",
  "Two hearts beating as one",
  "Love is the greatest adventure",
  "Today, tomorrow, always together"
];

function createQuote() {
  const quote = document.createElement('div');
  quote.className = 'quote';
  quote.textContent = weddingQuotes[Math.floor(Math.random() * weddingQuotes.length)];
  quote.style.top = Math.random() * 80 + 10 + 'vh';
  quote.style.animationDuration = (Math.random() * 5 + 8) + 's';
  document.getElementById('quotesContainer').appendChild(quote);

  setTimeout(() => {
    quote.remove();
  }, 13000);
}

// Create quotes periodically
setInterval(createQuote, 4000);

// Replace ONLY the RSVP submit handler with this:

document.getElementById('rsvpForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const formData = {
    name: this.name.value,
    email: this.email.value,
    attendance: this.attendance.value,
    guests: this.guests.value,
    message: this.message.value
  };

  fetch("https://script.google.com/macros/s/AKfycbwXMynLhpjTgkm7_URJsGnCPVfJTlmb0SdKfNQfzUgitwCC_D3ymAqOhG3wTwt_tymC/exec", {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData)
  })
  .then(() => {
    document.getElementById('rsvpMsg').textContent =
      "💌 Thank you! Your RSVP has been recorded.";
    this.reset();
  })
  .catch(err => {
    document.getElementById('rsvpMsg').textContent =
      "⚠️ Something went wrong. Please try again.";
    console.error(err);
  });
});





// YouTube API Player
let player;
function onYouTubeIframeAPIReady() {
  player = new YT.Player('inviteVideo', {
    events: {
      'onStateChange': onPlayerStateChange
    }
  });
}

function onPlayerStateChange(event) {
  if (event.data === YT.PlayerState.PLAYING) {
    launchConfetti();
  }
}

// Confetti Functions
function launchConfetti() {
  const duration = 3000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ['#ff69b4', '#9333ea', '#d4af37']
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ['#ff69b4', '#9333ea', '#d4af37']
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}

function bigWeddingBlast() {
  const duration = 5000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

  function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  const interval = setInterval(function() {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);
    confetti(Object.assign({}, defaults, { 
      particleCount, 
      origin: { x: randomInRange(0, 1), y: Math.random() - 0.2 },
      colors: ['#ff69b4', '#9333ea', '#d4af37', '#ff1493', '#7e22ce']
    }));
  }, 250);

  alert("💍 The Wedding Day Has Arrived! 🎉💕");
}

// Background Particles
const canvas = document.getElementById("backgroundCanvas");
const ctx = canvas.getContext("2d");
let particlesArray;

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  initParticles();
});

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 3 + 1;
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.speedY = (Math.random() - 0.5) * 0.3;
    this.opacity = Math.random() * 0.5 + 0.2;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.x > canvas.width) this.x = 0;
    if (this.x < 0) this.x = canvas.width;
    if (this.y > canvas.height) this.y = 0;
    if (this.y < 0) this.y = canvas.height;
  }
  draw() {
    ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function initParticles() {
  particlesArray = [];
  for (let i = 0; i < 80; i++) {
    particlesArray.push(new Particle());
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particlesArray.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// QR Code Generation
function generateQRCode() {
  const invitationURL = window.location.href || 'https://thulani-nyiko-wedding.com';
  const qrContainer = document.getElementById('qrcode');
  
  // Clear any existing QR code
  qrContainer.innerHTML = '';
  
  // Check if QRCode library is available
  if (typeof QRCode === 'undefined') {
    console.log('QRCode library not loaded yet, retrying...');
    setTimeout(generateQRCode, 500);
    return;
  }
  
  try {
    QRCode.toCanvas(qrContainer, invitationURL, {
      width: 200,
      height: 200,
      margin: 2,
      color: {
        dark: '#4b2e83',
        light: '#ffffff'
      },
      errorCorrectionLevel: 'M'
    }, function (error) {
      if (error) {
        console.error('QR Code generation failed:', error);
        // Fallback: create a simple QR code using alternative method
        createFallbackQR(qrContainer, invitationURL);
      } else {
        console.log('QR Code generated successfully!');
      }
    });
  } catch (error) {
    console.error('QR Code creation error:', error);
    createFallbackQR(qrContainer, invitationURL);
  }
}

function createFallbackQR(container, url) {
  // Fallback: Use Google Charts API for QR code
  const qrSize = 200;
  const qrImg = document.createElement('img');
  qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}x${qrSize}&data=${encodeURIComponent(url)}&color=4b2e83&bgcolor=ffffff`;
  qrImg.alt = 'Wedding Invitation QR Code';
  qrImg.style.width = qrSize + 'px';
  qrImg.style.height = qrSize + 'px';
  qrImg.style.border = '2px solid #4b2e83';
  qrImg.style.borderRadius = '10px';
  container.appendChild(qrImg);
}

// Initialize QR code when page loads and library is ready
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(generateQRCode, 1000); // Give time for libraries to load
});

function downloadQR() {
  const canvas = document.querySelector('#qrcode canvas');
  const img = document.querySelector('#qrcode img');
  
  if (canvas) {
    // Download from canvas
    const link = document.createElement('a');
    link.download = 'wedding-invitation-qr.png';
    link.href = canvas.toDataURL();
    link.click();
  } else if (img) {
    // Download from image (fallback method)
    const link = document.createElement('a');
    link.download = 'wedding-invitation-qr.png';
    link.href = img.src;
    link.target = '_blank';
    link.click();
  } else {
    alert('QR code not found. Please wait for it to load and try again.');
  }
}

function shareInvitation() {
  const invitationURL = window.location.href || 'https://your-wedding-invitation-url.com';
  const shareText = "🎉 You're invited to Thulani & Nyiko's Wedding on December 27, 2025! 💕";
  
  if (navigator.share) {
    navigator.share({
      title: "Wedding Invitation - Thulani & Nyiko",
      text: shareText,
      url: invitationURL
    }).catch(console.error);
  } else {
    // Fallback: copy to clipboard
    navigator.clipboard.writeText(`${shareText} ${invitationURL}`).then(() => {
      alert("Wedding invitation link copied to clipboard! 📋");
    }).catch(() => {
      // Final fallback: show the URL
      prompt("Copy this wedding invitation link:", invitationURL);
    });
  }
}