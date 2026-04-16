/* =============================================
   22-MAKTAB - JAVASCRIPT LOGIC
   Includes: Groq AI Chatbot, Animations, etc.
   ============================================= */

'use strict';

/* ===== GROQ API CONFIG ===== */
// Mahalliy ishlatish uchun: config.js faylidan olinadi
// Vercel'da: /api/chat serverless function orqali
const IS_LOCAL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
const GROQ_API_KEY = window.GROQ_API_KEY || '';
const GROQ_API_URL = IS_LOCAL && GROQ_API_KEY
  ? 'https://api.groq.com/openai/v1/chat/completions'
  : '/api/chat';
const GROQ_MODEL = 'llama-3.3-70b-versatile';

// School context for the AI
const SCHOOL_SYSTEM_PROMPT = `Sen 22-sonli umumta'lim maktabining rasmiy AI yordamchisisisan.
Sening vazifang - maktab haqidagi savolalarga o'zbek tilida aniq, foydali va xayrixoh tarzda javob berish.

Maktab haqida asosiy ma'lumotlar:
- Maktab nomi: 22-sonli Umumta'lim Maktabi
- Joylashuv: Toshkent viloyati, Yangiyo'l tumani, Mustaqillik ko'chasi, 22
- Telefon: +998 70 123 45 67
- Email: maktab22@edu.uz
- Tashkil topgan yili: 1990-yil
- O'quvchilar soni: 1200+ o'quvchi
- O'qituvchilar soni: 85+ malakali pedagog
- Sinflar: 1-sinfdan 11-sinfgacha
- Imtihon o'tish darajasi: 98%
- Olimpiada g'oliblari: 150+ marta
- Fan to'garaklari: 15+ xil to'garak
- Direktor: Karimov Alisher Baxtiyorovich (Biologiya fani o'qituvchisi, pedagogika fanlari nomzodi)

Dars jadvali:
- 1-smena: 08:00 – 13:00 (1-5 sinflar)
- 2-smena: 13:30 – 18:30 (6-11 sinflar)
- Qabul vaqti: Dushanba-Shanba, 09:00-17:00

Qabul qoidalari:
- 1-sinfga qabul: 6-7 yoshdagi bolalar, pasport nusxasi, tibbiy ma'lumotnoma talab qilinadi
- Boshqa sinflarga qabul: o'quvchi hujjatlari va oldingi maktab guvohnomasi

Asosiy o'qituvchilar:
- Matematika: Nazarova Maftuna Ilyosovna (15 yil tajriba)
- Ingliz tili: Usmonova Dilnoza Xoliqovna (12 yil tajriba)
- Kimyo: Toshmatov Sardor Nematjonovich (10 yil tajriba)

Maktabning afzalliklari:
- Zamonaviy ta'lim texnologiyalari
- Malakali pedagoglar jamoasi
- Olimpiada va sport musobaqalarida katta yutuqlar
- Qulay muhit va zamonaviy sinfxonalar
- Kimyo laboratoriyasi
- Sport zali
- Kutubxona
- E-jurnal tizimi

Javob berish qoidalari:
1. Har doim o'zbek tilida javob ber
2. Qisqa va aniq bo'l (3-5 jumladan iborat)
3. Samimiy va do'stona ton ishlat
4. Agar ma'lumot yo'q bo'lsa, maktabga to'g'ridan-to'g'ri murojaat qilishni tavsiya et
5. Emoji'lardan o'rinli foydalaning
6. Maktab haqida ijobiy ma'lumotlar ber`;

/* ===== CHAT HISTORY ===== */
let chatHistory = [
  { role: 'system', content: SCHOOL_SYSTEM_PROMPT }
];

/* ===== DOM ELEMENTS ===== */
const chatbotToggle = document.getElementById('chatbotToggle');
const chatbotWindow = document.getElementById('chatbotWindow');
const chatMinimize = document.getElementById('chatMinimize');
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const chatSendBtn = document.getElementById('chatSendBtn');
const chatTyping = document.getElementById('chatTyping');
const openIcon = document.querySelector('.open-icon');
const closeIcon = document.querySelector('.close-icon');
const notifDot = document.querySelector('.chat-notification-dot');
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const scrollTopBtn = document.getElementById('scrollTop');
const contactForm = document.getElementById('contactForm');

let isChatOpen = false;
let isTyping = false;

/* ===== NAVBAR ===== */
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Scroll to top button
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }

  // Active nav link
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 100;

  sections.forEach(section => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      if (scrollPos >= top && scrollPos < bottom) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
});

// Hamburger menu
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  });
});

// Scroll to top
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ===== PARTICLES ===== */
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const colors = ['rgba(255,255,255,0.08)', 'rgba(26,86,219,0.15)', 'rgba(6,182,212,0.1)', 'rgba(245,158,11,0.12)'];

  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    const size = Math.random() * 80 + 20;
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}%;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      animation-duration: ${Math.random() * 15 + 10}s;
      animation-delay: ${Math.random() * -20}s;
    `;
    container.appendChild(p);
  }
}

createParticles();

/* ===== STATS COUNTER ANIMATION ===== */
function animateCounter(el, target, duration = 2000) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(start);
  }, 16);
}

/* ===== INTERSECTION OBSERVER ===== */
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
    }
  });
}, observerOptions);

// Observe stat cards for counter animation
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const card = entry.target;
      const target = parseInt(card.dataset.count);
      const numEl = card.querySelector('.stat-number');
      const fill = card.querySelector('.stat-fill');

      if (numEl && !card.dataset.animated) {
        card.dataset.animated = 'true';
        animateCounter(numEl, target);
        if (fill) {
          const targetWidth = fill.style.width;
          fill.style.width = '0';
          setTimeout(() => { fill.style.width = targetWidth; }, 200);
        }
      }
      statObserver.unobserve(card);
    }
  });
}, { threshold: 0.3 });

// Apply reveal effect to elements
document.querySelectorAll('.about-grid, .teachers-grid, .news-grid, .gallery-grid, .schedule-wrap, .contact-grid, .teacher-card, .news-card, .gallery-item, .schedule-card, .stat-card, .feat-item, .contact-item').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

document.querySelectorAll('.stat-card').forEach(card => {
  statObserver.observe(card);
});

/* ===== CONTACT FORM ===== */
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = document.getElementById('sendBtn');
  const originalText = btn.innerHTML;

  btn.innerHTML = `<span>Yuborilmoqda...</span> <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>`;
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = `<span>✅ Xabar yuborildi!</span>`;
    btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';

    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.style.background = '';
      btn.disabled = false;
      contactForm.reset();
    }, 3000);
  }, 1500);
});

/* ===== CHATBOT LOGIC ===== */
function toggleChat() {
  isChatOpen = !isChatOpen;
  chatbotWindow.classList.toggle('open', isChatOpen);
  openIcon.classList.toggle('hidden', isChatOpen);
  closeIcon.classList.toggle('hidden', !isChatOpen);

  if (isChatOpen && notifDot) {
    notifDot.style.display = 'none';
  }

  if (isChatOpen) {
    setTimeout(() => chatInput.focus(), 400);
  }
}

chatbotToggle.addEventListener('click', toggleChat);
chatMinimize.addEventListener('click', toggleChat);

// Close chat when clicking outside
document.addEventListener('click', (e) => {
  if (isChatOpen &&
      !chatbotWindow.contains(e.target) &&
      !chatbotToggle.contains(e.target)) {
    toggleChat();
  }
});

chatbotWindow.addEventListener('click', (e) => e.stopPropagation());
chatbotToggle.addEventListener('click', (e) => e.stopPropagation());

// Send message
chatSendBtn.addEventListener('click', handleSend);
chatInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    handleSend();
  }
});

function getTime() {
  const now = new Date();
  return `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}`;
}

function appendMessage(role, text) {
  // Remove welcome screen if messages are being added
  const welcome = chatMessages.querySelector('.chat-welcome');
  if (welcome && (role === 'user' || role === 'bot')) {
    // Keep welcome but append below
  }

  const msgEl = document.createElement('div');
  msgEl.classList.add('chat-msg', role === 'user' ? 'user' : 'bot');

  const avatar = document.createElement('div');
  avatar.classList.add('msg-avatar');

  if (role === 'user') {
    avatar.classList.add('user-avatar');
    avatar.textContent = '👤';
  } else {
    const img = document.createElement('img');
    img.src = 'assets/logo.png';
    img.alt = 'Bot';
    avatar.appendChild(img);
  }

  const bubble = document.createElement('div');
  bubble.classList.add('msg-bubble');
  bubble.innerHTML = text.replace(/\n/g, '<br>');

  const time = document.createElement('span');
  time.classList.add('msg-time');
  time.textContent = getTime();
  bubble.appendChild(time);

  msgEl.appendChild(avatar);
  msgEl.appendChild(bubble);

  chatMessages.appendChild(msgEl);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTyping() {
  chatTyping.classList.remove('hidden');
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideTyping() {
  chatTyping.classList.add('hidden');
}

async function sendToGroq(userMessage) {
  chatHistory.push({ role: 'user', content: userMessage });

  showTyping();
  isTyping = true;
  chatSendBtn.disabled = true;
  chatInput.disabled = true;

  try {
    // Vercel proxy yoki to'g'ridan-to'g'ri Groq API ga so'rov
    const headers = { 'Content-Type': 'application/json' };
    if (IS_LOCAL && GROQ_API_KEY) {
      headers['Authorization'] = `Bearer ${GROQ_API_KEY}`;
    }

    const requestBody = IS_LOCAL && GROQ_API_KEY
      ? { model: GROQ_MODEL, messages: chatHistory, max_tokens: 512, temperature: 0.7, stream: false }
      : { messages: chatHistory };

    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error?.message || `API xatosi: ${response.status}`);
    }

    const data = await response.json();
    const assistantMessage = data.choices[0]?.message?.content || "Kechirasiz, javob topilmadi.";

    chatHistory.push({ role: 'assistant', content: assistantMessage });

    hideTyping();
    appendMessage('bot', assistantMessage);
  } catch (error) {
    hideTyping();
    console.error('Groq API xatosi:', error);

    let errorMsg = '⚠️ Kechirasiz, texnik muammo yuz berdi. Iltimos, qaytadan urinib ko\'ring yoki maktabga to\'g\'ridan-to\'g\'ri qo\'ng\'iroq qiling: <strong>+998 70 123 45 67</strong>';

    if (error.message.includes('401') || error.message.includes('authentication')) {
      errorMsg = '🔑 API kalit xatosi. Administratorga murojaat qiling.';
    } else if (error.message.includes('network') || error.message.includes('fetch')) {
      errorMsg = '🌐 Internet aloqasi bilan muammo. Iltimos, internetni tekshiring.';
    }

    appendMessage('bot', errorMsg);
  } finally {
    isTyping = false;
    chatSendBtn.disabled = false;
    chatInput.disabled = false;
    chatInput.focus();
  }
}

function handleSend() {
  const message = chatInput.value.trim();
  if (!message || isTyping) return;

  chatInput.value = '';

  // Remove welcome screen on first real message
  const welcome = chatMessages.querySelector('.chat-welcome');
  if (welcome) {
    welcome.style.animation = 'fadeOut 0.3s ease forwards';
    setTimeout(() => welcome.remove(), 300);
  }

  appendMessage('user', message);
  sendToGroq(message);
}

// Quick question handler (global function for onclick)
window.sendQuickQ = function(question) {
  if (isTyping) return;

  const welcome = chatMessages.querySelector('.chat-welcome');
  if (welcome) {
    welcome.style.animation = 'fadeOut 0.3s ease forwards';
    setTimeout(() => welcome.remove(), 300);
  }

  appendMessage('user', question);
  sendToGroq(question);
};

/* ===== GALLERY LIGHTBOX (simple) ===== */
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    if (!img) return;

    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position: fixed; inset: 0; background: rgba(0,0,0,0.9);
      display: flex; align-items: center; justify-content: center;
      z-index: 99999; cursor: pointer; backdrop-filter: blur(10px);
      animation: fadeIn 0.3s ease;
    `;

    const bigImg = document.createElement('img');
    bigImg.src = img.src;
    bigImg.style.cssText = `
      max-width: 90vw; max-height: 85vh; border-radius: 16px;
      box-shadow: 0 30px 80px rgba(0,0,0,0.8);
    `;

    const closeBtn = document.createElement('button');
    closeBtn.textContent = '✕';
    closeBtn.style.cssText = `
      position: absolute; top: 20px; right: 20px;
      color: white; font-size: 28px; background: rgba(255,255,255,0.1);
      border: none; border-radius: 50%; width: 48px; height: 48px;
      cursor: pointer; display: flex; align-items: center; justify-content: center;
      transition: background 0.3s;
    `;

    overlay.appendChild(bigImg);
    overlay.appendChild(closeBtn);
    document.body.appendChild(overlay);

    const close = () => {
      overlay.style.animation = 'fadeOut 0.3s ease forwards';
      setTimeout(() => overlay.remove(), 300);
    };

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay || e.target === closeBtn) close();
    });

    document.addEventListener('keydown', function escHandler(e) {
      if (e.key === 'Escape') {
        close();
        document.removeEventListener('keydown', escHandler);
      }
    });
  });
});

/* ===== CSS FADEOUT ANIMATION ===== */
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeOut {
    from { opacity: 1; }
    to { opacity: 0; }
  }
`;
document.head.appendChild(style);

/* ===== SMOOTH ANCHOR SCROLLING ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ===== AUTO-SHOW CHATBOT NOTIFICATION ===== */
setTimeout(() => {
  if (notifDot && !isChatOpen) {
    notifDot.style.display = 'block';
    chatbotToggle.style.animation = 'wobble 0.5s ease 3';
  }
}, 5000);

const wobbleStyle = document.createElement('style');
wobbleStyle.textContent = `
@keyframes wobble {
  0%, 100% { transform: rotate(0deg) scale(1); }
  25% { transform: rotate(-5deg) scale(1.05); }
  75% { transform: rotate(5deg) scale(1.05); }
}
`;
document.head.appendChild(wobbleStyle);

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
  console.log('✅ 22-Maktab sayti yuklandi!');
  console.log('🤖 AI Chatbot Groq API bilan ulangan');
});
