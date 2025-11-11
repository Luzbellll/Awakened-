// ===============================
// Awakened - Main Script (script.js)
// ===============================

// Saat semua konten siap
document.addEventListener('DOMContentLoaded', function() {
  // Smooth scroll untuk navigasi
  const navLinks = document.querySelectorAll('.nav-link');
  const socialLinks = document.querySelectorAll('.social-link');

  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Social link alert
  socialLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      alert('Social media links would open in new windows in a live implementation');
    });
  });

  // Steam effect di hero section
  const heroSection = document.querySelector('section.bg-gradient-to-r');
  if (heroSection) {
    setInterval(() => {
      const steam = document.createElement('div');
      steam.className = 'absolute w-4 h-16 bg-steam opacity-30 rounded-full';
      steam.style.left = Math.random() * 100 + '%';
      steam.style.bottom = '0';
      heroSection.appendChild(steam);

      // Animasi steam
      steam.animate(
        [
          { transform: 'translateY(0) scale(1)', opacity: 0.3 },
          { transform: 'translateY(-100px) scale(1.5)', opacity: 0 }
        ],
        {
          duration: 2000,
          easing: 'ease-out'
        }
      ).onfinish = () => steam.remove();
    }, 1000);
  }

  // Forum data (dummy)
  const forumPosts = [
    { id: 1, title: "The Brass Cathedral Heist", author: "Professor Cogsworth", replies: 24, lastPost: "2 hours ago" },
    { id: 2, title: "Aetheric Anomalies in London", author: "Lady Steamwell", replies: 18, lastPost: "4 hours ago" },
    { id: 3, title: "New Steam-Powered Inventions", author: "Dr. Gearhart", replies: 12, lastPost: "1 day ago" }
  ];

  // Announcements (dummy)
  const announcements = [
    { id: 1, title: "New Faction: Clockwork Collective", content: "Join the mechanical revolution", timestamp: "2 hours ago" },
    { id: 2, title: "Aether Storm Warning", content: "Increased activity detected", timestamp: "1 day ago" },
    { id: 3, title: "Server Maintenance", content: "Scheduled for next Tuesday", timestamp: "2 days ago" }
  ];

  const announcementContainer = document.getElementById('announcements-container');
  if (announcementContainer) {
    announcementContainer.innerHTML = '';
    announcements.forEach(item => {
      const div = document.createElement('div');
      div.className = 'border-l-4 border-brass pl-4';
      div.innerHTML = `
        <h4 class="font-cinzel text-steam">${item.title}</h4>
        <p class="text-steam text-sm">${item.content}</p>
        <span class="text-brass text-xs">${item.timestamp}</span>
      `;
      announcementContainer.appendChild(div);
    });
  }

  console.log("✅ DOM fully loaded and scripts initialized.");
});

// ===============================
// Jam Real-time WIB/WITA/WIT
// ===============================
function updateTime() {
  const opt = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
  const wib = new Date().toLocaleTimeString('id-ID', { ...opt, timeZone: 'Asia/Jakarta' });
  const wita = new Date().toLocaleTimeString('id-ID', { ...opt, timeZone: 'Asia/Makassar' });
  const wit = new Date().toLocaleTimeString('id-ID', { ...opt, timeZone: 'Asia/Jayapura' });

  const wibEl = document.getElementById("wib");
  const witaEl = document.getElementById("wita");
  const witEl = document.getElementById("wit");

  if (wibEl && witaEl && witEl) {
    wibEl.textContent = `WIB : ${wib}`;
    witaEl.textContent = `WITA : ${wita}`;
    witEl.textContent = `WIT : ${wit}`;
  }
}

setInterval(updateTime, 1000);
updateTime();

  // Menu toggle (hamburger)
  const toggle = document.querySelector("#menu-toggle");
const menu = document.querySelector("#nav-menu");
const overlay = document.querySelector("#menu-overlay");
const links = document.querySelectorAll(".nav-link");

if (toggle && menu && overlay) {
  toggle.addEventListener("click", () => {
    const isHidden = menu.classList.contains("hidden");

    if (isHidden) {
      // 1️⃣ Tampilkan dulu menu & overlay
      menu.classList.remove("hidden");
      menu.classList.add("flex");
      overlay.classList.remove("hidden");

      // 2️⃣ Paksa browser reflow (biar animasi jalan dari awal)
      void menu.offsetWidth;

      // 3️⃣ Jalankan animasi buka
      menu.classList.remove("menu-close");
      menu.classList.add("menu-open");

    } else {
      // 4️⃣ Tutup animasi
      menu.classList.remove("menu-open");
      menu.classList.add("menu-close");

      // 5️⃣ Setelah animasi selesai, sembunyikan menu
      setTimeout(() => {
        menu.classList.add("hidden");
        menu.classList.remove("flex");
      }, 450);

      overlay.classList.add("hidden");
    }
  });

  overlay.addEventListener("click", () => {
    menu.classList.remove("menu-open");
    menu.classList.add("menu-close");
    setTimeout(() => {
      menu.classList.add("hidden");
      menu.classList.remove("flex");
    }, 450);
    overlay.classList.add("hidden");
  });

  // Klik salah satu menu → scroll + tutup + hilang blur
  links.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href").substring(1);
      const target = document.getElementById(targetId);

      menu.classList.remove("menu-open");
      menu.classList.add("menu-close");
      overlay.classList.add("hidden");

      setTimeout(() => {
        menu.classList.add("hidden");
        menu.classList.remove("flex");
        if (target) target.scrollIntoView({ behavior: "smooth" });
      }, 450);
    });
  });
}

// Background stars animation
document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("stars-bg");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let stars = [];
  let w, h;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    stars = Array.from({ length: 120 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.2,
      s: Math.random() * 0.8 + 0.2
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#ffffff";
    stars.forEach(star => {
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fill();
      star.y -= star.s;
      if (star.y < 0) {
        star.y = h;
        star.x = Math.random() * w;
      }
    });
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
});

// PASTE INI DI script.js (pastikan dipanggil setelah DOM ready)
async function loadAnnouncementsFromSheet(sheetUrl) {
  // util: parser CSV sederhana tapi kuat (meng-handle quoted fields dan newline di dalam quotes)
  function parseCSV(text) {
    const rows = [];
    let cur = '';
    let row = [];
    let inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      const next = text[i + 1];

      if (ch === '"') {
        if (inQuotes && next === '"') { // escaped quote ""
          cur += '"';
          i++; // skip next quote
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === ',' && !inQuotes) {
        row.push(cur);
        cur = '';
      } else if ((ch === '\n' || (ch === '\r' && next === '\n')) && !inQuotes) {
        row.push(cur);
        rows.push(row);
        row = [];
        cur = '';
        if (ch === '\r' && next === '\n') i++;
      } else {
        cur += ch;
      }
    }
    // akhir file
    if (cur !== '' || row.length) {
      row.push(cur);
      rows.push(row);
    }
    return rows;
  }

  try {
    const res = await fetch(`https://api.allorigins.win/raw?url=${encodeURIComponent(sheetUrl)}`, { cache: 'no-store' }); // no-store biar selalu fresh
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const text = await res.text();
    const rows = parseCSV(text).filter(r => r.length > 0);
    if (rows.length < 2) return console.warn('Sheet kosong atau hanya header');

    const headers = rows[0].map(h => (h || '').toString().trim().toLowerCase());
    const data = rows.slice(1).map(r => {
      const obj = {};
      headers.forEach((h, i) => obj[h] = (r[i] || '').toString().trim());
      return obj;
    });

    const container = document.getElementById('announcement-container') || document.getElementById('announcements-container');
    if (!container) {
      console.warn('Announcement container not found. Pastikan ada element id="announcement-container" atau id="announcements-container"');
      return;
    }
    container.innerHTML = ''; // kosongi dulu

    data.forEach(item => {
      // safety: fallback jika header beda
      const title = item.title || item.judul || 'Untitled';
      const content = item.content || item.isi || '';
      const date = item.date || item.tanggal || '';

      const card = document.createElement('div');
      card.className = 'border-l-4 border-brass pl-4 mb-4 transition duration-300 hover:scale-[1.02]';
      card.innerHTML = `
        <h4 class="font-cinzel neon-title">${escapeHtml(title)}</h4>
        <p class="neon-text text-sm">${escapeHtml(content)}</p>
        <span class="neon-time text-xs">${escapeHtml(date)}</span>
      `;
      container.appendChild(card);
    });

  } catch (err) {
    console.error('Gagal memuat announcements dari sheet:', err);
    const container = document.getElementById('announcement-container') || document.getElementById('announcements-container');
    if (container) container.innerHTML = '<p class="text-red-400">Gagal memuat pengumuman.</p>';
  }

  // helper escape sederhana
  function escapeHtml(str) {
    return (str || '').replace(/&/g, '&amp;')
                      .replace(/</g, '&lt;')
                      .replace(/>/g, '&gt;');
  }
}

// === Announcement Loader dari Google Sheets ===
document.addEventListener('DOMContentLoaded', () => {
  const SHEET_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQw8lzMUqH1n9ylSMhHWMTcuHzyugUxjP-qhrATtLGDLadn0rL0a2JL9sn0fe9Bruh-BIJvVVUaTaJX/pub?output=csv';
  loadAnnouncementsFromSheet(SHEET_CSV_URL);
});
document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("toggle-chronicles");
  const content = document.getElementById("chronicles-content");
  const arrow = document.getElementById("arrow-icon");
  const closeBtn = document.getElementById("close-chronicles");

  if (toggleBtn && content && arrow) {
    // Fungsi umum buat buka/tutup konten
    const toggleContent = (isOpen) => {
      content.classList.toggle("open", isOpen);
      content.style.maxHeight = isOpen ? content.scrollHeight + "px" : "0";
      arrow.style.transform = isOpen ? "rotate(180deg)" : "rotate(0deg)";
    };

    // Klik tombol buka lore
    toggleBtn.addEventListener("click", () => {
      const isCurrentlyOpen = content.classList.contains("open");
      toggleContent(!isCurrentlyOpen);
      if (!isCurrentlyOpen) {
        // Scroll otomatis biar transisi kelihatan smooth
        content.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    // Klik tombol tutup lore (yang di bawah)
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        toggleContent(false);
        // Scroll balik ke judul bagian atas
        toggleBtn.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }
  }
});

console.log("✅ script.js loaded successfully.");