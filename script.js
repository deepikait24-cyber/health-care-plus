/* ==========================================================================
   Medicare - Smart Healthcare Appointment System
   Unified JavaScript Application Logic & LocalStorage State Manager
   ========================================================================== */

// --- Default Data Seed ---
const SEED_DOCTORS = [
  {
    id: "doc-1",
    name: "Dr. Sarah Jenkins",
    specialty: "Cardiology",
    experience: "12 Years",
    rating: 4.9,
    reviewsCount: 128,
    fee: "$120",
    availability: "Available Today",
    available: true,
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&auto=format&fit=crop&q=80",
    bio: "Board-certified cardiologist specializing in cardiovascular wellness, preventive cardiology, and non-invasive heart diagnostics.",
    timings: ["09:00 AM", "10:30 AM", "02:00 PM", "04:30 PM"],
    location: "Metro Heart Institute, Suite 402"
  },
  {
    id: "doc-2",
    name: "Dr. Marcus Vance",
    specialty: "Neurology",
    experience: "15 Years",
    rating: 4.8,
    reviewsCount: 95,
    fee: "$150",
    availability: "Available Tomorrow",
    available: true,
    avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&auto=format&fit=crop&q=80",
    bio: "Senior Neurologist focusing on memory disorders, migraine therapy, neuromuscular disorders, and comprehensive nerve conduction studies.",
    timings: ["11:00 AM", "01:30 PM", "03:00 PM", "05:00 PM"],
    location: "Brain & Spine Medical Center, Room 108"
  },
  {
    id: "doc-3",
    name: "Dr. Elena Rostova",
    specialty: "Pediatrics",
    experience: "9 Years",
    rating: 4.95,
    reviewsCount: 210,
    fee: "$90",
    availability: "Available Today",
    available: true,
    avatar: "https://images.unsplash.com/photo-1594824813566-78a9c0499d63?w=300&auto=format&fit=crop&q=80",
    bio: "Compassionate pediatrician devoted to child growth, newborn care, pediatric nutrition, and immunizations.",
    timings: ["08:30 AM", "10:00 AM", "01:00 PM", "03:30 PM"],
    location: "Sunshine Children's Clinic, Block B"
  },
  {
    id: "doc-4",
    name: "Dr. David Kim",
    specialty: "Dermatology",
    experience: "11 Years",
    rating: 4.7,
    reviewsCount: 84,
    fee: "$110",
    availability: "Available Today",
    available: true,
    avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&auto=format&fit=crop&q=80",
    bio: "Expert dermatologist providing cosmetic skin treatments, acne management, laser therapies, and skin oncology screenings.",
    timings: ["09:30 AM", "11:30 AM", "02:30 PM", "04:00 PM"],
    location: "Aesthetic Skin & Laser Hub, Floor 2"
  },
  {
    id: "doc-5",
    name: "Dr. Rachel Adams",
    specialty: "Orthopedics",
    experience: "14 Years",
    rating: 4.85,
    reviewsCount: 164,
    fee: "$140",
    availability: "Available Tomorrow",
    available: true,
    avatar: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=300&auto=format&fit=crop&q=80",
    bio: "Orthopedic surgeon specializing in sports injuries, joint replacement recovery, and arthroscopic surgical procedures.",
    timings: ["10:00 AM", "12:00 PM", "03:00 PM", "05:30 PM"],
    location: "Orthopedic Care Center, Suite 501"
  },
  {
    id: "doc-6",
    name: "Dr. Robert Chen",
    specialty: "General Medicine",
    experience: "8 Years",
    rating: 4.75,
    reviewsCount: 142,
    fee: "$80",
    availability: "Available Today",
    available: true,
    avatar: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=300&auto=format&fit=crop&q=80",
    bio: "General physician focusing on comprehensive health checkups, chronic disease management, diabetes care, and lifestyle medicine.",
    timings: ["09:00 AM", "11:00 AM", "02:00 PM", "04:00 PM"],
    location: "Community Health Care, Room 12"
  }
];

const SEED_APPOINTMENTS = [
  {
    id: "APT-8041",
    doctorId: "doc-1",
    doctorName: "Dr. Sarah Jenkins",
    doctorSpecialty: "Cardiology",
    patientName: "John Doe",
    patientEmail: "patient@medicare.com",
    patientPhone: "+1 (555) 234-5678",
    date: "2026-07-25",
    time: "10:30 AM",
    fee: "$120",
    status: "Confirmed",
    notes: "Routine quarterly cardiac evaluation & ECG check."
  },
  {
    id: "APT-7329",
    doctorId: "doc-4",
    doctorName: "Dr. David Kim",
    doctorSpecialty: "Dermatology",
    patientName: "John Doe",
    patientEmail: "patient@medicare.com",
    patientPhone: "+1 (555) 234-5678",
    date: "2026-07-28",
    time: "02:30 PM",
    fee: "$110",
    status: "Pending",
    notes: "Skin mole examination and routine checkup."
  },
  {
    id: "APT-6190",
    doctorId: "doc-6",
    doctorName: "Dr. Robert Chen",
    doctorSpecialty: "General Medicine",
    patientName: "John Doe",
    patientEmail: "patient@medicare.com",
    patientPhone: "+1 (555) 234-5678",
    date: "2026-06-15",
    time: "11:00 AM",
    fee: "$80",
    status: "Completed",
    notes: "Annual wellness checkup and blood panel."
  }
];

const SEED_RECORDS = [
  {
    id: "REC-101",
    patientEmail: "patient@medicare.com",
    doctorName: "Dr. Sarah Jenkins",
    date: "2026-06-15",
    diagnosis: "Mild Hypertension & Vitamin D Deficiency",
    prescription: "Amlodipine 5mg (1 Daily), Cholecalciferol 60k UI (Weekly)",
    labReport: "Lipid Panel & Cardiac Echo Report.pdf",
    notes: "Patient is advised low-sodium diet and 30 mins morning exercise."
  },
  {
    id: "REC-102",
    patientEmail: "patient@medicare.com",
    doctorName: "Dr. Robert Chen",
    date: "2026-04-10",
    diagnosis: "Acute Bronchitis",
    prescription: "Amoxicillin 500mg (10 Days), Cough Suppressant Syrup",
    labReport: "Chest X-Ray Digital Scan.pdf",
    notes: "Symptoms resolved completely. Lungs clear."
  }
];

const SEED_NOTIFICATIONS = [
  {
    id: "NOTIF-1",
    userEmail: "patient@medicare.com",
    title: "Appointment Reminder",
    message: "Your upcoming appointment with Dr. Sarah Jenkins is scheduled for July 25th at 10:30 AM.",
    time: "2 hours ago",
    read: false,
    type: "info"
  },
  {
    id: "NOTIF-2",
    userEmail: "patient@medicare.com",
    title: "Prescription Updated",
    message: "Dr. Robert Chen uploaded your annual wellness report and renewed prescription.",
    time: "Yesterday",
    read: true,
    type: "success"
  },
  {
    id: "NOTIF-3",
    userEmail: "patient@medicare.com",
    title: "Booking Confirmed",
    message: "Appointment APT-8041 has been officially confirmed by the clinic manager.",
    time: "3 days ago",
    read: true,
    type: "success"
  }
];

// --- LocalStorage Store Initializer ---
function initDataStore() {
  if (!localStorage.getItem("medicare_doctors")) {
    localStorage.setItem("medicare_doctors", JSON.stringify(SEED_DOCTORS));
  }
  if (!localStorage.getItem("medicare_appointments")) {
    localStorage.setItem("medicare_appointments", JSON.stringify(SEED_APPOINTMENTS));
  }
  if (!localStorage.getItem("medicare_records")) {
    localStorage.setItem("medicare_records", JSON.stringify(SEED_RECORDS));
  }
  if (!localStorage.getItem("medicare_notifications")) {
    localStorage.setItem("medicare_notifications", JSON.stringify(SEED_NOTIFICATIONS));
  }
  if (!localStorage.getItem("medicare_currentUser")) {
    // Default patient persona
    localStorage.setItem("medicare_currentUser", JSON.stringify({
      name: "John Doe",
      email: "patient@medicare.com",
      phone: "+1 (555) 234-5678",
      role: "patient"
    }));
  }
}

// --- Data Access Helpers ---
function getDoctors() {
  return JSON.parse(localStorage.getItem("medicare_doctors")) || SEED_DOCTORS;
}

function saveDoctors(data) {
  localStorage.setItem("medicare_doctors", JSON.stringify(data));
}

function getAppointments() {
  return JSON.parse(localStorage.getItem("medicare_appointments")) || SEED_APPOINTMENTS;
}

function saveAppointments(data) {
  localStorage.setItem("medicare_appointments", JSON.stringify(data));
}

function getRecords() {
  return JSON.parse(localStorage.getItem("medicare_records")) || SEED_RECORDS;
}

function saveRecords(data) {
  localStorage.setItem("medicare_records", JSON.stringify(data));
}

function getNotifications() {
  return JSON.parse(localStorage.getItem("medicare_notifications")) || SEED_NOTIFICATIONS;
}

function saveNotifications(data) {
  localStorage.setItem("medicare_notifications", JSON.stringify(data));
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem("medicare_currentUser")) || null;
}

function setCurrentUser(user) {
  localStorage.setItem("medicare_currentUser", JSON.stringify(user));
}

function logoutUser() {
  localStorage.removeItem("medicare_currentUser");
  showToast("Logged out successfully", "info");
  setTimeout(() => { window.location.href = "login.html"; }, 800);
}

// --- Toast Notification UI ---
function showToast(message, type = "info") {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    document.body.appendChild(container);
  }

  const iconMap = {
    success: "✓",
    error: "✕",
    warning: "⚠",
    info: "ℹ"
  };

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <div class="toast-content">
      <span class="toast-icon">${iconMap[type] || 'ℹ'}</span>
      <span class="toast-message">${message}</span>
    </div>
    <span style="cursor:pointer; opacity:0.6;" onclick="this.parentElement.remove()">✕</span>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    if (toast.parentElement) toast.remove();
  }, 4000);
}

// --- Dynamic Modal System ---
function showModal({ title, bodyHTML, onConfirm, confirmText = "Confirm", cancelText = "Cancel", isDanger = false }) {
  let modal = document.getElementById("global-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "global-modal";
    modal.className = "modal-overlay";
    modal.innerHTML = `
      <div class="modal-container">
        <div class="modal-header">
          <h3 id="modal-title">Modal Title</h3>
          <button class="modal-close" onclick="closeModal()">✕</button>
        </div>
        <div class="modal-body" id="modal-body"></div>
        <div class="modal-footer" id="modal-footer">
          <button class="btn btn-secondary" onclick="closeModal()" id="modal-cancel-btn">Cancel</button>
          <button class="btn btn-primary" id="modal-confirm-btn">Confirm</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  document.getElementById("modal-title").innerText = title;
  document.getElementById("modal-body").innerHTML = bodyHTML;

  const confirmBtn = document.getElementById("modal-confirm-btn");
  const cancelBtn = document.getElementById("modal-cancel-btn");

  confirmBtn.innerText = confirmText;
  cancelBtn.innerText = cancelText;

  if (isDanger) {
    confirmBtn.className = "btn btn-danger";
  } else {
    confirmBtn.className = "btn btn-primary";
  }

  confirmBtn.onclick = () => {
    if (onConfirm) onConfirm();
    closeModal();
  };

  modal.classList.add("active");
}

function closeModal() {
  const modal = document.getElementById("global-modal");
  if (modal) modal.classList.remove("active");
}

// --- Dark Mode Controller ---
function initTheme() {
  const theme = localStorage.getItem("medicare_theme") || "light";
  document.documentElement.setAttribute("data-theme", theme);
  updateThemeIcon(theme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("medicare_theme", newTheme);
  updateThemeIcon(newTheme);
  showToast(`Switched to ${newTheme} mode`, "info");
}

function updateThemeIcon(theme) {
  const btns = document.querySelectorAll(".theme-toggle-btn");
  btns.forEach(btn => {
    btn.innerHTML = theme === "dark" ? "☀️" : "🌙";
  });
}

// --- Navigation & Role Switcher Header ---
function setupNavbar() {
  const navContainer = document.querySelector(".nav-actions");
  const currentUser = getCurrentUser();

  if (navContainer) {
    let authHTML = "";
    if (currentUser) {
      authHTML = `
        <div class="user-badge">
          <span>👤</span>
          <span>${currentUser.name} (${currentUser.role})</span>
        </div>
        <button class="btn btn-secondary btn-sm" onclick="logoutUser()">Logout</button>
      `;
    } else {
      authHTML = `
        <a href="login.html" class="btn btn-secondary btn-sm">Login</a>
        <a href="register.html" class="btn btn-primary btn-sm">Register</a>
      `;
    }

    // Add Theme Toggle button
    const themeBtn = `<button class="theme-toggle-btn" onclick="toggleTheme()" title="Toggle Dark/Light Mode">🌙</button>`;

    // Insert or replace
    const existingThemeBtn = navContainer.querySelector(".theme-toggle-btn");
    if (!existingThemeBtn) {
      navContainer.insertAdjacentHTML("afterbegin", themeBtn);
    }

    const existingAuthGroup = navContainer.querySelector(".auth-group");
    if (existingAuthGroup) {
      existingAuthGroup.innerHTML = authHTML;
    } else {
      const authDiv = document.createElement("div");
      authDiv.className = "auth-group";
      authDiv.style.display = "flex";
      authDiv.style.gap = "0.5rem";
      authDiv.style.alignItems = "center";
      authDiv.innerHTML = authHTML;
      navContainer.appendChild(authDiv);
    }
  }

  // Hamburger Toggle for Mobile
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });
  }

  // Highlight Active Link
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link").forEach(link => {
    const href = link.getAttribute("href");
    if (href === currentPath) {
      link.classList.add("active");
    }
  });

  initTheme();
}

// --- Quick Role Switcher for Testing (Login Page) ---
function loginAsRole(role) {
  let user = {
    name: "John Doe",
    email: "patient@medicare.com",
    phone: "+1 (555) 234-5678",
    role: "patient"
  };

  if (role === "doctor") {
    user = {
      name: "Dr. Sarah Jenkins",
      email: "doctor@medicare.com",
      phone: "+1 (555) 987-6543",
      role: "doctor"
    };
  } else if (role === "admin") {
    user = {
      name: "System Admin",
      email: "admin@medicare.com",
      phone: "+1 (555) 000-1122",
      role: "admin"
    };
  }

  setCurrentUser(user);
  showToast(`Logged in as ${user.name} (${user.role.toUpperCase()})`, "success");

  setTimeout(() => {
    if (role === "doctor") window.location.href = "doctor-dashboard.html";
    else if (role === "admin") window.location.href = "admin-dashboard.html";
    else window.location.href = "dashboard.html";
  }, 600);
}

// --- DOM Loaded Central Dispatcher ---
document.addEventListener("DOMContentLoaded", () => {
  initDataStore();
  setupNavbar();
});
