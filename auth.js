
// ================================================
// ARCHIVIA — PREMIUM AUTHENTICATION SYSTEM
// Firebase Auth + Firestore Profile + Profile Photo
// ================================================

import {
  initializeApp, getApps, getApp
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
signInWithPopup,
reauthenticateWithPopup,
  sendEmailVerification,
  sendPasswordResetEmail,
  updateProfile,
  reauthenticateWithCredential,
  EmailAuthProvider,
  updatePassword,
deleteUser,
signOut,
onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
  getFirestore, doc, getDoc, setDoc, deleteDoc
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

// 1. FIREBASE CONFIGURATION

const firebaseConfig = {
  apiKey: "AIzaSyBv-YKUuHuNOiM3AebmMvZjExwv5c2JIHg",
  authDomain: "archivia-c4dc6.firebaseapp.com",
  projectId: "archivia-c4dc6",
  storageBucket: "archivia-c4dc6.firebasestorage.app",
  messagingSenderId: "79420833246",
  appId: "1:79420833246:web:7dcb71818bcd35cbbe314f"
};

// 2. INITIALIZE FIREBASE

const app = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

auth.languageCode = "en";

// 3. HEADER

const header = document.querySelector("header");
const logo = header?.querySelector(".logo");
const nav = header?.querySelector("nav");

if (!header || !logo) {
  console.error("ARCHIVIA: Header or logo not found.");
}

// Only style the main header when navigation exists.
// Story-page headers without navigation remain separate.
if (header && nav) {
  header.classList.add("archivia-main-header");
}

// 4. ACCOUNT BUTTON

const accountButton = document.createElement("button");

accountButton.id = "archivia-account-button";
accountButton.className = "archivia-account-button";
accountButton.type = "button";
accountButton.textContent = "♙ LOGIN";
accountButton.setAttribute("aria-expanded", "false");


const headerActions = document.createElement("div");
headerActions.className = "archivia-header-actions";

headerActions.style.cssText = `
  display: flex;
  align-items: center;
  justify-self: end;
  gap: 10px;
  position: relative;
`;

headerActions.appendChild(accountButton);

// THEME DROPDOWN
const themeBox = document.createElement("div");
themeBox.className = "archivia-theme";

const themeButton = document.createElement("button");
themeButton.type = "button";
themeButton.className = "archivia-theme-button";
themeButton.textContent = "THEME ▾";
themeButton.setAttribute("aria-expanded", "false");

const themeMenu = document.createElement("div");
themeMenu.className = "archivia-theme-menu";

themeMenu.innerHTML = `
  <button type="button" class="archivia-theme-option" data-theme-choice="light">
    ☀ LIGHT
  </button>
  <button type="button" class="archivia-theme-option" data-theme-choice="dark">
    ☾ DARK
  </button>
`;

themeBox.append(themeButton, themeMenu);
headerActions.appendChild(themeBox);

if (header) {
  header.appendChild(headerActions);
}

// HEADER LAYOUT
const themeLayoutStyle = document.createElement("style");

themeLayoutStyle.textContent = `
  .archivia-main-header > .archivia-header-actions {
    justify-self: end;
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }

  @media(max-width:560px) {
    .archivia-main-header > .archivia-header-actions {
      grid-column: 2;
      grid-row: 1;
    }
  }
`;

document.head.appendChild(themeLayoutStyle);

// APPLY THEME
function applyArchiviaTheme(theme) {
  const selectedTheme = theme === "light" ? "light" : "dark";

  document.documentElement.setAttribute("data-theme", selectedTheme);
  themeButton.textContent = selectedTheme.toUpperCase() + " ▾";
  localStorage.setItem("archivia-theme", selectedTheme);

  themeMenu.querySelectorAll(".archivia-theme-option").forEach(option => {
    option.classList.toggle(
      "active",
      option.dataset.themeChoice === selectedTheme
    );
  });
}

// RESTORE SAVED THEME
const savedTheme = localStorage.getItem("archivia-theme") || "dark";
applyArchiviaTheme(savedTheme);

// OPEN / CLOSE MENU
themeButton.addEventListener("click", event => {
  event.stopPropagation();

  const isOpen = themeMenu.classList.toggle("open");
  themeButton.setAttribute("aria-expanded", String(isOpen));
});

// SELECT THEME
themeMenu.querySelectorAll(".archivia-theme-option").forEach(option => {
  option.addEventListener("click", () => {
    applyArchiviaTheme(option.dataset.themeChoice);

    themeMenu.classList.remove("open");
    themeButton.setAttribute("aria-expanded", "false");
  });
});

// CLOSE WHEN CLICKING OUTSIDE
document.addEventListener("click", event => {
  if (!themeBox.contains(event.target)) {
    themeMenu.classList.remove("open");
    themeButton.setAttribute("aria-expanded", "false");
  }
});

// 5. PREMIUM STYLES

const authStyles = document.createElement("style");

authStyles.textContent = `

/* MAIN HOMEPAGE HEADER */

.archivia-main-header {
  display: grid !important;
  grid-template-columns: minmax(0,1fr) auto minmax(0,1fr);
  align-items: center;
  gap: 18px;
}

.archivia-main-header > .logo {
  justify-self: start;
  min-width: 0;
}

.archivia-main-header > nav {
  position: static !important;
  left: auto !important;
  top: auto !important;
  transform: none !important;
  justify-self: center;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 30px;
  white-space: nowrap;
}

.archivia-main-header > .archivia-account-button {
  justify-self: end;
  margin-left: 0;
}

/* ACCOUNT BUTTON */

.archivia-account-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  padding: 12px 19px;
  background: transparent;
  color: #e0c27a;
  border: 1px solid #c3a16a;
  border-radius: 4px;
  font-family: Inter, sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
  cursor: pointer;
  white-space: nowrap;
  transition: .3s ease;
  position: relative;
  z-index: 20;
}

.archivia-account-button:hover {
  background: linear-gradient(135deg,#f0d6a2,#c3a16a);
  color: #08090c;
  box-shadow: 0 5px 20px rgba(195,161,106,.2);
}

/* AUTH MODAL */

.archivia-modal {
  position: fixed;
  inset: 0;
  z-index: 999999;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(0,0,0,.84);
  backdrop-filter: blur(12px);
}

.archivia-modal.open {
  display: flex;
}

.archivia-auth-card {
  position: relative;
  width: 100%;
  max-width: 440px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 38px;
  background: linear-gradient(145deg,#191a20,#090a0e);
  border: 1px solid rgba(216,183,126,.45);
  border-radius: 12px;
  box-shadow: 0 25px 90px rgba(0,0,0,.65);
  animation: archiviaAuthIn .3s ease;
}

@keyframes archiviaAuthIn {
  from { opacity: 0; transform: translateY(18px) scale(.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.archivia-auth-close {
  position: absolute;
  top: 15px;
  right: 18px;
  border: 0;
  background: none;
  color: #aaa;
  font-size: 26px;
  cursor: pointer;
}

.archivia-auth-logo {
  text-align: center;
  color: #e0c27a;
  font-family: Georgia,serif;
  font-size: 25px;
  font-weight: bold;
  letter-spacing: 4px;
  margin-bottom: 25px;
}

.archivia-auth-title {
  color: #f5ead5;
  font-family: Georgia,serif;
  font-size: 30px;
  text-align: center;
  margin: 0 0 9px;
}

.archivia-auth-subtitle {
  color: #aaa49a;
  text-align: center;
  font-size: 12px;
  line-height: 1.8;
  margin: 0 0 25px;
}

.archivia-auth-field {
  display: block;
  box-sizing: border-box;
  width: 100%;
  margin: 13px 0;
  padding: 15px;
  color: #f5ead5;
  background: #1c1d23;
  border: 1px solid rgba(195,161,106,.25);
  border-radius: 5px;
  outline: none;
  font-family: Inter,sans-serif;
  font-size: 13px;
}

.archivia-auth-field:focus {
  border-color: #d8b77e;
  box-shadow: 0 0 0 3px rgba(195,161,106,.09);
}

.archivia-auth-main,
.archivia-auth-google {
  box-sizing: border-box;
  width: 100%;
  padding: 15px;
  margin-top: 14px;
  border-radius: 5px;
  cursor: pointer;
  font-family: Inter,sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
  transition: .25s ease;
}

.archivia-auth-main {
  color: #08090c;
  background: linear-gradient(135deg,#f0d6a2,#c3a16a);
  border: 0;
}

.archivia-auth-main:hover {
  filter: brightness(1.12);
  transform: translateY(-2px);
}

.archivia-auth-main:disabled,
.archivia-auth-google:disabled {
  opacity: .6;
  cursor: wait;
  transform: none;
}

.archivia-auth-google {
  color: #e8dfd0;
  background: transparent;
  border: 1px solid rgba(195,161,106,.4);
}

.archivia-auth-google:hover {
  background: rgba(195,161,106,.1);
}

.archivia-auth-switch {
  margin-top: 22px;
  color: #aaa49a;
  text-align: center;
  font-size: 12px;
  line-height: 2;
}

.archivia-auth-link {
  color: #e0c27a;
  background: none;
  border: 0;
  cursor: pointer;
  font: inherit;
}

.archivia-auth-message {
  display: none;
  margin-top: 15px;
  padding: 12px;
  border-radius: 5px;
  color: #e0c27a;
  background: rgba(195,161,106,.1);
  font-size: 12px;
  line-height: 1.7;
  overflow-wrap: anywhere;
}

.archivia-auth-message.show {
  display: block;
}

/* PROFILE MENU */

.archivia-profile-menu {
  display: none;
  position: fixed;
  top: 100px;
  right: 5%;
  z-index: 100000;
  width: 270px;
  max-height: 80vh;
  overflow-y: auto;
  padding: 22px;
  box-sizing: border-box;
  background: linear-gradient(145deg,#1b1c22,#0a0b0f);
  border: 1px solid rgba(195,161,106,.45);
  border-radius: 9px;
  box-shadow: 0 15px 45px rgba(0,0,0,.6);
  animation: archiviaMenuIn .2s ease;
}

.archivia-profile-menu.open {
  display: block;
}

@keyframes archiviaMenuIn {
  from { opacity: 0; transform: translateY(-8px); }
  to { opacity: 1; transform: translateY(0); }
}

/* PROFILE PHOTO */

.archivia-profile-avatar-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 20px;
}

.archivia-profile-photo {
  width: 88px;
  height: 88px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #c3a16a;
  background: #24242a;
  margin-bottom: 12px;
}

.archivia-photo-edit,
.archivia-photo-remove {
  color: #e0c27a;
  background: transparent;
  border: 1px solid #8d7046;
  padding: 8px 12px;
  border-radius: 4px;
  font-size: 9px;
  letter-spacing: 1px;
  cursor: pointer;
  margin: 4px;
  font-family: Inter,sans-serif;
}

.archivia-photo-edit:hover,
.archivia-photo-remove:hover {
  background: rgba(195,161,106,.12);
}

.archivia-profile-name {
  color: #e0c27a;
  font-family: Georgia,serif;
  font-size: 19px;
  margin-bottom: 8px;
  overflow-wrap: anywhere;
}
.archivia-verified-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  margin-left: 7px;
  border-radius: 50%;
  background: #1877F2;
  color: white;
  font-family: Arial, sans-serif;
  font-size: 12px;
  font-weight: 800;
  vertical-align: middle;
}

.archivia-profile-email {
  color: #aaa49a;
  font-size: 11px;
  line-height: 1.6;
  overflow-wrap: anywhere;
  margin-bottom: 20px;
}

.archivia-profile-divider {
  height: 1px;
  background: rgba(195,161,106,.2);
  margin-bottom: 16px;
}

/* ARCHIVIA MEMBERSHIP LEVEL & JOURNEY */

.archivia-membership-card,
.archivia-journey-slot {
  box-sizing: border-box;
  width: 100%;
  border: 1px solid var(--tier-border);
  border-radius: 9px;
  background: var(--tier-bg);
  color: var(--tier-color);
  box-shadow: 0 5px 18px rgba(0,0,0,.2);
}

.archivia-membership-card {
  padding: 13px 15px;
  margin: 12px 0 9px;
  text-align: left;
}

.archivia-membership-label {
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 2px;
  margin-bottom: 7px;
  color: var(--tier-color);
}

.archivia-membership-level {
  display: flex;
  align-items: center;
  gap: 9px;
  font-family: Georgia, serif;
  font-size: 17px;
  font-weight: bold;
  letter-spacing: 2px;
  color: var(--tier-color);
}

#archivia-membership-symbol {
  color: var(--tier-color);
  font-size: 19px;
  line-height: 1;
}

.archivia-membership-status {
  font-size: 10px;
  margin-top: 5px;
  color: var(--tier-muted);
}

.archivia-journey-slot {
  margin: 0 0 17px;
  overflow: hidden;
}

.archivia-journey-toggle {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px;
  border: 0;
  background: transparent;
  color: var(--tier-color);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
  cursor: pointer;
  text-align: left;
}

.archivia-journey-panel {
  padding: 0 15px 16px;
  text-align: center;
}

.archivia-journey-panel[hidden] {
  display: none;
}

.archivia-journey-title {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
  color: var(--tier-color);
  margin-bottom: 10px;
}

.archivia-membership-duration {
  font-family: Georgia,serif;
  font-size: 27px;
  font-weight: bold;
  color: var(--tier-color);
}

.archivia-membership-caption {
  font-size: 9px;
  letter-spacing: 2px;
  margin-top: 4px;
  color: var(--tier-muted);
}

.archivia-membership-line {
  width: 65%;
  height: 1px;
  margin: 13px auto;
  background: var(--tier-border);
}

.archivia-membership-date {
  font-size: 9px;
  letter-spacing: 2px;
  margin-bottom: 6px;
  color: var(--tier-muted);
}

.archivia-membership-since {
  font-family: Georgia,serif;
  font-size: 12px;
  letter-spacing: 1px;
  color: var(--tier-color);
}

.archivia-membership-footer {
  font-size: 8px;
  letter-spacing: 1px;
  margin-top: 13px;
  color: var(--tier-muted);
}

/* MEMBERSHIP COLOUR THEMES */

.archivia-tier-member {
  --tier-color: #c7c7c7;
  --tier-muted: #999999;
  --tier-border: rgba(199,199,199,.35);
  --tier-bg: linear-gradient(135deg,#242424,#111111);
}

.archivia-tier-elite {
  --tier-color: #65baff;
  --tier-muted: #9bcfff;
  --tier-border: rgba(101,186,255,.4);
  --tier-bg: linear-gradient(135deg,#152b43,#0b111c);
}

.archivia-tier-premium {
  --tier-color: #c99aff;
  --tier-muted: #d8baff;
  --tier-border: rgba(201,154,255,.4);
  --tier-bg: linear-gradient(135deg,#291d3b,#110d1b);
}

.archivia-tier-vip {
  --tier-color: #f3cc68;
  --tier-muted: #d9bd7c;
  --tier-border: rgba(243,204,104,.55);
  --tier-bg: linear-gradient(135deg,#302410,#100d07);
}

.archivia-profile-dashboard {
  display: block;
  box-sizing: border-box;
  width: 100%;
  padding: 14px;
  margin-bottom: 11px;
  text-align: center;
  text-decoration: none;
  color: #08090c;
  background: linear-gradient(135deg,#f0d6a2,#c3a16a);
  border-radius: 4px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
}

.archivia-profile-logout {
  width: 100%;
  padding: 13px;
  color: #e0c27a;
  background: transparent;
  border: 1px solid #8d7046;
  border-radius: 4px;
  cursor: pointer;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1px;
}

.archivia-profile-logout:hover {
  background: rgba(195,161,106,.12);
}

/* MOBILE */

@media(max-width:850px) {
  .archivia-account-button {
    padding: 10px 12px;
    font-size: 9px;
  }

  .archivia-main-header > nav {
    gap: 16px;
  }
}

@media(max-width:560px) {
  .archivia-main-header {
    grid-template-columns: minmax(0,1fr) auto;
    row-gap: 12px;
  }

  .archivia-main-header > .logo {
    grid-column: 1;
    grid-row: 1;
  }

  .archivia-main-header > .archivia-account-button {
    grid-column: 2;
    grid-row: 1;
  }

  .archivia-main-header > nav {
    grid-column: 1 / -1;
    grid-row: 2;
    justify-self: center;
    flex-wrap: wrap;
    gap: 20px;
  }

  .archivia-account-button {
    padding: 9px 11px;
    font-size: 9px;
  }

  .archivia-profile-menu {
    top: 115px;
    right: 5%;
    width: min(270px,90vw);
  }

  .archivia-auth-card {
    padding: 30px 22px;
  }
}

`;

document.head.appendChild(authStyles);

// 6. LOGIN MODAL

const modal = document.createElement("div");
modal.className = "archivia-modal";

modal.innerHTML = `
  <div class="archivia-auth-card">
    <button class="archivia-auth-close" type="button"
      aria-label="Close">&times;</button>

    <div class="archivia-auth-logo">ARCHIVIA</div>

    <h2 class="archivia-auth-title" id="auth-title">
      Welcome Back
    </h2>

    <p class="archivia-auth-subtitle" id="auth-subtitle">
      Sign in to your personal world of knowledge.
    </p>

    <form id="archivia-auth-form">
      <input class="archivia-auth-field"
        id="auth-name" type="text"
        placeholder="Full Name" autocomplete="name"
        maxlength="80" hidden>

      <input class="archivia-auth-field"
        id="auth-email" type="email"
        placeholder="Email Address"
        autocomplete="email" required>

      <input class="archivia-auth-field"
        id="auth-password" type="password"
        placeholder="Password"
        autocomplete="current-password" required>

      <input class="archivia-auth-field"
        id="auth-confirm" type="password"
        placeholder="Confirm Password"
        autocomplete="new-password" hidden>

      <button class="archivia-auth-link"
        id="auth-forgot" type="button"
        style="display:block;margin:8px 0 0 auto;font-size:12px;">
        Forgot Password?
      </button>

      <button class="archivia-auth-main"
        id="auth-submit" type="submit">
        SIGN IN
      </button>
    </form>

    <button class="archivia-auth-google"
      id="auth-google" type="button">
      Continue with Google
    </button>

    <div class="archivia-auth-message"
      id="auth-message" role="status"
      aria-live="polite"></div>

    <div class="archivia-auth-switch">
      <span id="auth-switch-text">New to ARCHIVIA?</span>
      <button class="archivia-auth-link"
        id="auth-switch" type="button">
        Create Account
      </button>
    </div>
  </div>
`;

document.body.appendChild(modal);
// ================================================
// ARCHIVIA — EDIT PROFILE MODAL
// ================================================

const editProfileModal = document.createElement("div");
editProfileModal.className = "archivia-modal";
editProfileModal.id = "edit-profile-modal";

editProfileModal.innerHTML = `
  <div class="archivia-auth-card">

    <button class="archivia-auth-close"
      id="edit-profile-close"
      type="button"
      aria-label="Close">&times;</button>

    <div class="archivia-auth-logo">ARCHIVIA</div>

    <h2 class="archivia-auth-title">
      Edit Profile
    </h2>

    <p class="archivia-auth-subtitle">
      Update your personal information.
    </p>

    <form id="edit-profile-form">

      <label style="color:#e0c27a;font-size:12px;">
        Full Name
      </label>

      <input
        class="archivia-auth-field"
        id="edit-profile-name"
        type="text"
        placeholder="Enter your full name"
        maxlength="80"
        autocomplete="name"
        required
      >

      <button
        class="archivia-auth-main"
        id="edit-profile-save"
        type="submit">
        SAVE CHANGES
      </button>

    </form>

    <div
      class="archivia-auth-message"
      id="edit-profile-message"
      role="status"
      aria-live="polite">
    </div>

  </div>
`;

document.body.appendChild(editProfileModal);
// ================================================
// ARCHIVIA — CHANGE PASSWORD MODAL
// ================================================

const changePasswordModal = document.createElement("div");
changePasswordModal.className = "archivia-modal";
changePasswordModal.id = "change-password-modal";

changePasswordModal.innerHTML = `
  <div class="archivia-auth-card">

    <button class="archivia-auth-close"
      id="change-password-close"
      type="button"
      aria-label="Close">&times;</button>

    <div class="archivia-auth-logo">ARCHIVIA</div>

    <h2 class="archivia-auth-title">Change Password</h2>

    <p class="archivia-auth-subtitle">
      Update your account password.
    </p>

    <form id="change-password-form">

      <input
        class="archivia-auth-field"
        id="current-password"
        type="password"
        placeholder="Current Password"
        autocomplete="current-password"
        required
      >

      <input
        class="archivia-auth-field"
        id="new-password"
        type="password"
        placeholder="New Password"
        autocomplete="new-password"
        minlength="8"
        required
      >

      <input
        class="archivia-auth-field"
        id="confirm-new-password"
        type="password"
        placeholder="Confirm New Password"
        autocomplete="new-password"
        minlength="8"
        required
      >

      <button
        class="archivia-auth-main"
        id="change-password-save"
        type="submit">
        UPDATE PASSWORD
      </button>

    </form>

    <div
      class="archivia-auth-message"
      id="change-password-message"
      role="status"
      aria-live="polite">
    </div>

  </div>
`;

document.body.appendChild(changePasswordModal);

// ================================================
// ARCHIVIA — DELETE ACCOUNT MODAL
// ================================================

const deleteAccountModal = document.createElement("div");
deleteAccountModal.className = "archivia-modal";
deleteAccountModal.id = "delete-account-modal";

deleteAccountModal.innerHTML = `
  <div class="archivia-auth-card">

    <button class="archivia-auth-close"
      id="delete-account-close"
      type="button"
      aria-label="Close">&times;</button>

    <div class="archivia-auth-logo">ARCHIVIA</div>

    <h2 class="archivia-auth-title">Delete Account</h2>

    <p class="archivia-auth-subtitle">
      Are you sure you want to permanently delete your account?
      This action cannot be undone.
    </p>

    <form id="delete-account-form">

      <input
        class="archivia-auth-field"
        id="delete-account-password"
        type="password"
        placeholder="Enter your current password"
        autocomplete="current-password"
        required
      >

      <button
        class="archivia-auth-main"
        id="delete-account-confirm"
        type="submit">
        DELETE MY ACCOUNT
      </button>

    </form>

    <div
      class="archivia-auth-message"
      id="delete-account-message"
      role="status"
      aria-live="polite">
    </div>

  </div>
`;

document.body.appendChild(deleteAccountModal);


// 7. PROFILE MENU

const profileMenu = document.createElement("div");
profileMenu.className = "archivia-profile-menu";

profileMenu.innerHTML = `
  <div class="archivia-profile-avatar-area">
    <img id="profile-photo"
      class="archivia-profile-photo"
      alt="Profile Photo">

    <label for="profile-photo-input"
      class="archivia-photo-edit">
      CHANGE PHOTO
    </label>

    <input type="file"
      id="profile-photo-input"
      accept="image/jpeg,image/png,image/webp"
      hidden>

    <button id="profile-photo-remove"
      class="archivia-photo-remove"
      type="button">
      REMOVE PHOTO
    </button>
  </div>

  <div class="archivia-profile-name" id="profile-name">
    ARCHIVIA Member
  </div>

  <div class="archivia-profile-email" id="profile-email"></div>


<!-- ARCHIVIA MEMBERSHIP LEVEL -->

<div class="archivia-membership-card archivia-tier-member"
     id="archivia-membership-card">

  <div class="archivia-membership-label">
    MEMBERSHIP LEVEL
  </div>

  <div class="archivia-membership-level">
    <span id="archivia-membership-level">MEMBER</span>
    <span id="archivia-membership-symbol">♙</span>
  </div>

  <div class="archivia-membership-status">
    Your current ARCHIVIA status
  </div>

</div>


<!-- MY ARCHIVIA JOURNEY -->

<div class="archivia-journey-slot archivia-tier-member"
     id="archivia-journey-slot">

  <button class="archivia-journey-toggle"
          id="archivia-journey-toggle"
          type="button"
          aria-expanded="false">

    <span>
      <span id="archivia-journey-symbol">♙</span>
      MY ARCHIVIA JOURNEY
    </span>

    <span id="archivia-journey-arrow">⌄</span>

  </button>

  <div class="archivia-journey-panel"
       id="archivia-journey-panel"
       hidden>

    <div class="archivia-journey-title">
      ✦ YOUR ARCHIVIA JOURNEY ✦
    </div>

    <div class="archivia-membership-duration"
         id="archivia-membership-duration">
      0 DAYS
    </div>

    <div class="archivia-membership-caption">
      WITH ARCHIVIA
    </div>

    <div class="archivia-membership-line"></div>

    <div class="archivia-membership-date">
      MEMBER SINCE
    </div>

    <div class="archivia-membership-since"
         id="archivia-membership-since">
      LOADING...
    </div>

    <div class="archivia-membership-footer">
      KNOWLEDGE • HISTORY • DISCOVERY
    </div>

  </div>

</div>


  <div class="archivia-profile-divider"></div>

  <a href="dashboard.html"
     class="archivia-profile-dashboard">
    MY DASHBOARD
  </a>
  <button class="archivia-profile-dashboard"
        id="edit-profile-button"
        type="button"
        style="margin-bottom:11px;">
  EDIT PROFILE
</button>

<button class="archivia-profile-dashboard"
        id="change-password-button"
        type="button"
        style="margin-bottom:11px;">
  CHANGE PASSWORD
</button>
<button class="archivia-profile-dashboard"
        id="delete-account-button"
        type="button"
        style="margin-bottom:11px; color:#ffffff; background:#dc2626; border:1px solid #dc2626;">
  DELETE ACCOUNT
</button>

<button class="archivia-profile-logout" id="profile-logout">
  LOG OUT
</button>
`;

document.body.appendChild(profileMenu);
// MY ARCHIVIA JOURNEY — EXPAND / COLLAPSE

const journeyToggle = document.getElementById("archivia-journey-toggle");
const journeyPanel = document.getElementById("archivia-journey-panel");
const journeyArrow = document.getElementById("archivia-journey-arrow");

if (journeyToggle && journeyPanel && journeyArrow) {
  journeyToggle.addEventListener("click", () => {
    const isOpen = !journeyPanel.hidden;

    journeyPanel.hidden = isOpen;
    journeyToggle.setAttribute("aria-expanded", String(!isOpen));
    journeyArrow.textContent = isOpen ? "⌄" : "⌃";
  });
}

// 8. ELEMENT REFERENCES

const authForm = document.getElementById("archivia-auth-form");
const nameInput = document.getElementById("auth-name");
const emailInput = document.getElementById("auth-email");
const passwordInput = document.getElementById("auth-password");
const confirmInput = document.getElementById("auth-confirm");
const forgotButton = document.getElementById("auth-forgot");
const submitButton = document.getElementById("auth-submit");
const googleButton = document.getElementById("auth-google");
const switchButton = document.getElementById("auth-switch");
const messageBox = document.getElementById("auth-message");
const title = document.getElementById("auth-title");
const subtitle = document.getElementById("auth-subtitle");
const closeButton = modal.querySelector(".archivia-auth-close");

const profilePhoto = document.getElementById("profile-photo");
const profilePhotoInput = document.getElementById("profile-photo-input");
const profilePhotoRemove = document.getElementById("profile-photo-remove");

let currentMode = "login";

 // ================================================
// DELETE ACCOUNT — ELEMENT REFERENCES
// ================================================

const deleteAccountButton =
  document.getElementById("delete-account-button");

const deleteAccountForm =
  document.getElementById("delete-account-form");

const deleteAccountPassword =
  document.getElementById("delete-account-password");

const deleteAccountConfirm =
  document.getElementById("delete-account-confirm");

const deleteAccountMessage =
  document.getElementById("delete-account-message");

const deleteAccountClose =
  document.getElementById("delete-account-close");

function showDeleteAccountMessage(message) {
  deleteAccountMessage.textContent = message;
  deleteAccountMessage.classList.add("show");
}

function clearDeleteAccountMessage() {
  deleteAccountMessage.textContent = "";
  deleteAccountMessage.classList.remove("show");
}

// ================================================
// CHANGE PASSWORD — ELEMENT REFERENCES
// ================================================

const changePasswordButton =
  document.getElementById("change-password-button");

const changePasswordForm =
  document.getElementById("change-password-form");

const currentPasswordInput =
  document.getElementById("current-password");

const newPasswordInput =
  document.getElementById("new-password");

const confirmNewPasswordInput =
  document.getElementById("confirm-new-password");

const changePasswordSave =
  document.getElementById("change-password-save");

const changePasswordMessage =
  document.getElementById("change-password-message");

const changePasswordClose =
  document.getElementById("change-password-close");

function showChangePasswordMessage(message) {
  changePasswordMessage.textContent = message;
  changePasswordMessage.classList.add("show");
}

function clearChangePasswordMessage() {
  changePasswordMessage.textContent = "";
  changePasswordMessage.classList.remove("show");
}
// ================================================
// EDIT PROFILE — ELEMENT REFERENCES
// ================================================

const editProfileButton =
  document.getElementById("edit-profile-button");

const editProfileForm =
  document.getElementById("edit-profile-form");

const editProfileName =
  document.getElementById("edit-profile-name");

const editProfileSave =
  document.getElementById("edit-profile-save");

const editProfileMessage =
  document.getElementById("edit-profile-message");

const editProfileClose =
  document.getElementById("edit-profile-close");

function showEditProfileMessage(message) {
  editProfileMessage.textContent = message;
  editProfileMessage.classList.add("show");
}

function clearEditProfileMessage() {
  editProfileMessage.textContent = "";
  editProfileMessage.classList.remove("show");
}

// 9. MESSAGE AND ERROR HANDLERS

function showMessage(message) {
  messageBox.textContent = message;
  messageBox.classList.add("show");
}

function clearMessage() {
  messageBox.textContent = "";
  messageBox.classList.remove("show");
}

function friendlyError(error) {
  const code = error?.code || "";

  const errors = {
    "auth/email-already-in-use":
      "This email already has an account. Please sign in.",
    "auth/invalid-email":
      "Please enter a valid email address.",
    "auth/weak-password":
      "Please choose a stronger password (at least 6 characters).",
    "auth/invalid-credential":
      "Email or password is incorrect. Please check and try again.",
    "auth/user-not-found":
      "No account was found with this email.",
    "auth/wrong-password":
      "The password is incorrect.",
    "auth/user-disabled":
      "This account has been disabled.",
    "auth/too-many-requests":
      "Too many attempts. Please wait and try again.",
    "auth/popup-closed-by-user":
      "Google sign-in was closed before completion.",
    "auth/popup-blocked":
      "Your browser blocked the popup. Allow popups and try again.",
    "auth/network-request-failed":
      "Network problem. Check your internet connection.",
    "auth/operation-not-allowed":
      "This sign-in method is not enabled in Firebase.",
    "auth/invalid-api-key":
      "Firebase API key is invalid. Check Firebase configuration.",
    "auth/unauthorized-domain":
      "This website domain is not authorized in Firebase.",
    "permission-denied":
      "Permission denied. Please check Firestore rules.",
    "resource-exhausted":
      "Storage limit reached. Try a smaller photo."
  };

  if (errors[code]) return errors[code];

  if (error?.message) return error.message;

  return "An unexpected error occurred. Please try again.";
}

function reportError(label, error) {
  console.error("ARCHIVIA " + label + ":", error);
  console.error("Error code:", error?.code || "No Firebase error code");
  console.error("Error message:", error?.message || "No error message");
}

// 10. DEFAULT PROFILE PHOTO

const defaultAvatar = "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="256" height="256">
      <rect width="100%" height="100%" fill="#24242a"/>
      <circle cx="128" cy="94" r="45" fill="#c3a16a"/>
      <path d="M38 256c8-62 42-92 90-92s82 30 90 92"
        fill="#c3a16a"/>
    </svg>
  `);

function showProfilePhoto(url) {
  profilePhoto.src = url || defaultAvatar;
}

async function loadProfilePhoto(user) {
  showProfilePhoto(user.photoURL || defaultAvatar);

  try {
    const userRef = doc(db, "users", user.uid);
    const snapshot = await getDoc(userRef);

    if (auth.currentUser?.uid !== user.uid) return;

    if (snapshot.exists()) {
      const savedPhoto = snapshot.data().profilePhotoData;

      if (
        typeof savedPhoto === "string" &&
        savedPhoto.startsWith("data:image/")
      ) {
        showProfilePhoto(savedPhoto);
      }
    }
  } catch (error) {
    reportError("PROFILE PHOTO LOAD", error);
  }
}

// 11. IMAGE COMPRESSION

function compressImage(file) {
  return new Promise((resolve, reject) => {
    const imageURL = URL.createObjectURL(file);
    const image = new Image();

    image.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        const size = 256;

        canvas.width = size;
        canvas.height = size;

        const context = canvas.getContext("2d");

        if (!context) {
          URL.revokeObjectURL(imageURL);
          reject(new Error("Image processing is unavailable."));
          return;
        }

        const cropSize = Math.min(image.width, image.height);
        const sx = (image.width - cropSize) / 2;
        const sy = (image.height - cropSize) / 2;

        context.drawImage(
          image,
          sx, sy, cropSize, cropSize,
          0, 0, size, size
        );

        canvas.toBlob(blob => {
          URL.revokeObjectURL(imageURL);

          if (!blob) {
            reject(new Error("Could not compress image."));
            return;
          }

          if (blob.size > 120 * 1024) {
            reject(new Error(
              "Photo is too large after compression. Try another image."
            ));
            return;
          }

          const reader = new FileReader();

          reader.onload = () => resolve(reader.result);
          reader.onerror = () => reject(
            new Error("Could not read the photo.")
          );

          reader.readAsDataURL(blob);

        }, "image/jpeg", 0.72);

      } catch (error) {
        URL.revokeObjectURL(imageURL);
        reject(error);
      }
    };

    image.onerror = () => {
      URL.revokeObjectURL(imageURL);
      reject(new Error("Could not open this image."));
    };

    image.src = imageURL;
  });
}

// 12. UPLOAD PROFILE PHOTO

profilePhotoInput.addEventListener("change", async () => {
  const file = profilePhotoInput.files?.[0];
  const user = auth.currentUser;

  if (!file || !user) return;

  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    alert("Please select a JPG, PNG or WebP image.");
    profilePhotoInput.value = "";
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    alert("Please choose a photo smaller than 5 MB.");
    profilePhotoInput.value = "";
    return;
  }

  profilePhotoRemove.disabled = true;
  profilePhotoInput.disabled = true;

  try {
    const compressedPhoto = await compressImage(file);

    await setDoc(
      doc(db, "users", user.uid),
      { profilePhotoData: compressedPhoto },
      { merge: true }
    );

    if (auth.currentUser?.uid === user.uid) {
      showProfilePhoto(compressedPhoto);
      alert("Profile photo updated successfully!");
    }

  } catch (error) {
    reportError("PHOTO UPLOAD", error);
    alert(friendlyError(error));
  } finally {
    profilePhotoInput.value = "";
    profilePhotoInput.disabled = false;
    profilePhotoRemove.disabled = false;
  }
});

// 13. REMOVE PROFILE PHOTO

profilePhotoRemove.addEventListener("click", async () => {
  const user = auth.currentUser;

  if (!user) return;

  const confirmed = confirm(
    "Are you sure you want to remove your profile photo?"
  );

  if (!confirmed) return;

  profilePhotoRemove.disabled = true;

  try {
    await setDoc(
      doc(db, "users", user.uid),
      { profilePhotoData: null },
      { merge: true }
    );

    if (auth.currentUser?.uid === user.uid) {
      showProfilePhoto(user.photoURL || defaultAvatar);
      alert("Profile photo removed.");
    }

  } catch (error) {
    reportError("PHOTO REMOVE", error);
    alert(friendlyError(error));
  } finally {
    profilePhotoRemove.disabled = false;
  }
});

// 14. OPEN AND CLOSE

function openAuth() {
  profileMenu.classList.remove("open");
  accountButton.setAttribute("aria-expanded", "false");
  modal.classList.add("open");
  clearMessage();
}

function closeAuth() {
  modal.classList.remove("open");
  clearMessage();
}

function closeProfileMenu() {
  profileMenu.classList.remove("open");
  accountButton.setAttribute("aria-expanded", "false");
}

function toggleProfileMenu() {
  const isOpen = profileMenu.classList.toggle("open");
  accountButton.setAttribute("aria-expanded", String(isOpen));
}

accountButton.addEventListener("click", () => {
  if (auth.currentUser) {
    closeAuth();
    toggleProfileMenu();
  } else {
    currentMode = "login";
    updateAuthView();
    openAuth();
  }
});

closeButton.addEventListener("click", closeAuth);

modal.addEventListener("click", event => {
  if (event.target === modal) closeAuth();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeAuth();
    closeProfileMenu();
  }
});

// 15. LOGIN / SIGNUP VIEW

function updateAuthView() {
  clearMessage();

  const isSignup = currentMode === "signup";

  nameInput.hidden = !isSignup;
  confirmInput.hidden = !isSignup;
  forgotButton.style.display = isSignup ? "none" : "block";

  passwordInput.autocomplete =
    isSignup ? "new-password" : "current-password";

  title.textContent = isSignup
    ? "Create Your Account"
    : "Welcome Back";

  subtitle.textContent = isSignup
    ? "Join ARCHIVIA and build your personal library."
    : "Sign in to your personal world of knowledge.";

  submitButton.textContent = isSignup
    ? "CREATE ACCOUNT"
    : "SIGN IN";

  document.getElementById("auth-switch-text").textContent =
    isSignup ? "Already have an account?" : "New to ARCHIVIA?";

  switchButton.textContent =
    isSignup ? "Sign In" : "Create Account";
}

switchButton.addEventListener("click", () => {
  currentMode = currentMode === "login" ? "signup" : "login";
  updateAuthView();
});

// 16. EMAIL SIGNUP AND LOGIN

authForm.addEventListener("submit", async event => {
  event.preventDefault();
  clearMessage();

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  submitButton.disabled = true;
  submitButton.textContent = "PLEASE WAIT...";

  try {
    if (currentMode === "signup") {
      const fullName = nameInput.value.trim();
      const confirmPassword = confirmInput.value;

      if (!fullName) {
        throw new Error("Please enter your full name.");
      }

      if (password.length < 6) {
        throw new Error("Password must be at least 6 characters.");
      }

      if (password !== confirmPassword) {
        throw new Error("Passwords do not match.");
      }

      const result = await createUserWithEmailAndPassword(
        auth, email, password
      );

      await updateProfile(result.user, {
        displayName: fullName
      });

      await sendEmailVerification(result.user);
      await signOut(auth);

      authForm.reset();
      currentMode = "login";
      updateAuthView();

      showMessage(
        "Account created! A verification link has been sent to your email. Verify it, then sign in."
      );

    } else {
      const result = await signInWithEmailAndPassword(
        auth, email, password
      );

      if (!result.user.emailVerified) {
        await sendEmailVerification(result.user);
        await signOut(auth);

        showMessage(
          "Your email is not verified yet. We sent you a new verification link. Check your inbox."
        );
      } else {
        closeAuth();
      }
    }

  } catch (error) {
    reportError("EMAIL AUTHENTICATION", error);

    if (error.code) {
      showMessage(friendlyError(error) + " [" + error.code + "]");
    } else {
      showMessage(error.message || "Something went wrong.");
    }

  } finally {
    submitButton.disabled = false;
    submitButton.textContent =
      currentMode === "signup" ? "CREATE ACCOUNT" : "SIGN IN";
  }
});

// 17. GOOGLE LOGIN

googleButton.addEventListener("click", async () => {
  clearMessage();
  googleButton.disabled = true;
  googleButton.textContent = "CONNECTING...";

  try {
    await signInWithPopup(auth, googleProvider);
    closeAuth();
  } catch (error) {
    reportError("GOOGLE SIGN-IN", error);
    showMessage(friendlyError(error));
  } finally {
    googleButton.disabled = false;
    googleButton.textContent = "Continue with Google";
  }
});

// 18. FORGOT PASSWORD

forgotButton.addEventListener("click", async () => {
  clearMessage();

  const email = emailInput.value.trim();

  if (!email) {
    showMessage("Enter your email address first.");
    emailInput.focus();
    return;
  }

  try {
    await sendPasswordResetEmail(auth, email);

    showMessage(
      "Password reset email sent. Check your inbox."
    );
  } catch (error) {
    reportError("PASSWORD RESET", error);
    showMessage(friendlyError(error));
  }
});

// 19. LOGOUT

document.getElementById("profile-logout")
  .addEventListener("click", async () => {
    try {
      closeProfileMenu();
      await signOut(auth);
    } catch (error) {
      reportError("LOGOUT", error);
      alert(friendlyError(error));
    }
  });

// 20. CLOSE DROPDOWN OUTSIDE

document.addEventListener("click", event => {
  if (
    !profileMenu.contains(event.target) &&
    !accountButton.contains(event.target)
  ) {
    closeProfileMenu();
  }
});


// ================================================
// ARCHIVIA — EDIT PROFILE FUNCTIONALITY
// ================================================

// Open Edit Profile
editProfileButton.addEventListener("click", () => {
  const user = auth.currentUser;

  if (!user) return;

  clearEditProfileMessage();

  editProfileName.value = user.displayName || "";
  closeProfileMenu();

  editProfileModal.classList.add("open");
  editProfileName.focus();
});

// Close Edit Profile
editProfileClose.addEventListener("click", () => {
  editProfileModal.classList.remove("open");
  clearEditProfileMessage();
});

// Close when clicking outside
editProfileModal.addEventListener("click", event => {
  if (event.target === editProfileModal) {
    editProfileModal.classList.remove("open");
    clearEditProfileMessage();
  }
});

// Save Profile Name
editProfileForm.addEventListener("submit", async event => {
  event.preventDefault();

  clearEditProfileMessage();

  const user = auth.currentUser;
  const newName = editProfileName.value.trim();

  if (!user) {
    showEditProfileMessage("Please sign in again.");
    return;
  }

  if (!newName) {
    showEditProfileMessage("Please enter your name.");
    return;
  }

  if (newName.length > 80) {
    showEditProfileMessage("Name must be 80 characters or fewer.");
    return;
  }

  if (newName === (user.displayName || "")) {
    showEditProfileMessage("Your name is already up to date.");
    return;
  }

  editProfileSave.disabled = true;
  editProfileSave.textContent = "SAVING...";

  try {
    // Update Firebase Authentication profile
    await updateProfile(user, {
      displayName: newName
    });

    // Save name in Firestore
    await setDoc(
      doc(db, "users", user.uid),
      { displayName: newName },
      { merge: true }
    );

    // Update visible profile name
    const profileName = document.getElementById("profile-name");
    profileName.textContent = newName;

    // Preserve the genuine verification badge
    if (user.emailVerified === true) {
      const verifiedBadge = document.createElement("span");

      verifiedBadge.className = "archivia-verified-badge";
      verifiedBadge.textContent = "✓";
      verifiedBadge.title = "Email verified";
      verifiedBadge.setAttribute("aria-label", "Email verified");

      profileName.appendChild(verifiedBadge);
    }

    showEditProfileMessage("Your profile name was updated successfully!");

    editProfileSave.textContent = "SAVED";

    setTimeout(() => {
      editProfileModal.classList.remove("open");
      clearEditProfileMessage();
      editProfileSave.textContent = "SAVE CHANGES";
    }, 1200);

  } catch (error) {
    reportError("EDIT PROFILE", error);
    showEditProfileMessage(friendlyError(error));

  } finally {
    editProfileSave.disabled = false;

    if (editProfileSave.textContent === "SAVING...") {
      editProfileSave.textContent = "SAVE CHANGES";
    }
  }
});
// ================================================
// ARCHIVIA — CHANGE PASSWORD FUNCTIONALITY
// ================================================

// Open Change Password
changePasswordButton.addEventListener("click", () => {
  const user = auth.currentUser;

  if (!user) return;

  const hasPasswordProvider = user.providerData.some(
    provider => provider.providerId === "password"
  );

  if (!hasPasswordProvider) {
    alert("Your account uses Google Sign-In. Please manage your password through your Google Account.");
    return;
  }

  clearChangePasswordMessage();
  changePasswordForm.reset();

  closeProfileMenu();

  changePasswordModal.classList.add("open");
  currentPasswordInput.focus();
});

// Close Change Password
changePasswordClose.addEventListener("click", () => {
  changePasswordModal.classList.remove("open");
  clearChangePasswordMessage();
  changePasswordForm.reset();
});

// Close when clicking outside
changePasswordModal.addEventListener("click", event => {
  if (event.target === changePasswordModal) {
    changePasswordModal.classList.remove("open");
    clearChangePasswordMessage();
    changePasswordForm.reset();
  }
});

// Save New Password
changePasswordForm.addEventListener("submit", async event => {
  event.preventDefault();

  clearChangePasswordMessage();

  const user = auth.currentUser;
  const currentPassword = currentPasswordInput.value;
  const newPassword = newPasswordInput.value;
  const confirmPassword = confirmNewPasswordInput.value;

  if (!user) {
    showChangePasswordMessage("Please sign in again.");
    return;
  }

  if (newPassword.length < 8) {
    showChangePasswordMessage(
      "New password must contain at least 8 characters."
    );
    return;
  }

  if (newPassword !== confirmPassword) {
    showChangePasswordMessage(
      "New passwords do not match."
    );
    return;
  }

  if (currentPassword === newPassword) {
    showChangePasswordMessage(
      "Your new password must be different from your current password."
    );
    return;
  }

  changePasswordSave.disabled = true;
  changePasswordSave.textContent = "UPDATING...";

  try {
    // Verify current password
    const credential = EmailAuthProvider.credential(
      user.email,
      currentPassword
    );

    await reauthenticateWithCredential(user, credential);

    // Update password in Firebase Authentication
    await updatePassword(user, newPassword);

    changePasswordForm.reset();

    showChangePasswordMessage(
      "Your password was changed successfully!"
    );

    changePasswordSave.textContent = "UPDATED";

    setTimeout(() => {
      changePasswordModal.classList.remove("open");
      clearChangePasswordMessage();
      changePasswordSave.textContent = "UPDATE PASSWORD";
    }, 1500);

  } catch (error) {
    reportError("CHANGE PASSWORD", error);

    if (error.code === "auth/wrong-password" ||
        error.code === "auth/invalid-credential") {
      showChangePasswordMessage(
        "Your current password is incorrect."
      );
    } else if (error.code === "auth/weak-password") {
      showChangePasswordMessage(
        "Please choose a stronger password."
      );
    } else if (error.code === "auth/requires-recent-login") {
      showChangePasswordMessage(
        "Please sign out and sign in again, then try changing your password."
      );
    } else {
      showChangePasswordMessage(friendlyError(error));
    }

  } finally {
    changePasswordSave.disabled = false;

    if (changePasswordSave.textContent === "UPDATING...") {
      changePasswordSave.textContent = "UPDATE PASSWORD";
    }
  }
});

// ================================================
// ARCHIVIA — DELETE ACCOUNT FUNCTIONALITY
// ================================================

// Open Delete Account Modal
deleteAccountButton.addEventListener("click", () => {
  const user = auth.currentUser;

  if (!user) return;

  clearDeleteAccountMessage();
  deleteAccountForm.reset();

  const hasPasswordProvider = user.providerData.some(
    provider => provider.providerId === "password"
  );

  const hasGoogleProvider = user.providerData.some(
    provider => provider.providerId === "google.com"
  );

  // Show password field only for password accounts
  deleteAccountPassword.hidden = !hasPasswordProvider;
  deleteAccountPassword.required = hasPasswordProvider;
  deleteAccountPassword.style.display =
  hasPasswordProvider ? "block" : "none";

  if (!hasPasswordProvider && !hasGoogleProvider) {
    alert("This sign-in method is not supported for account deletion yet.");
    return;
  }

  closeProfileMenu();

  deleteAccountModal.classList.add("open");

  if (hasPasswordProvider) {
    deleteAccountPassword.focus();
  }
});

// Close Delete Account Modal
deleteAccountClose.addEventListener("click", () => {
  deleteAccountModal.classList.remove("open");
  clearDeleteAccountMessage();
  deleteAccountForm.reset();
});

// Close when clicking outside
deleteAccountModal.addEventListener("click", event => {
  if (event.target === deleteAccountModal) {
    deleteAccountModal.classList.remove("open");
    clearDeleteAccountMessage();
    deleteAccountForm.reset();
  }
});

// Confirm and Delete Account
deleteAccountForm.addEventListener("submit", async event => {
  event.preventDefault();

  clearDeleteAccountMessage();

  const user = auth.currentUser;

  if (!user) {
    showDeleteAccountMessage("Please sign in again.");
    return;
  }

  const hasPasswordProvider = user.providerData.some(
    provider => provider.providerId === "password"
  );

  const hasGoogleProvider = user.providerData.some(
    provider => provider.providerId === "google.com"
  );

  const currentPassword = deleteAccountPassword.value;

  if (hasPasswordProvider && !currentPassword) {
    showDeleteAccountMessage("Please enter your current password.");
    return;
  }

  const confirmed = confirm(
    "FINAL WARNING: Your ARCHIVIA account will be permanently deleted. This action cannot be undone. Continue?"
  );

  if (!confirmed) return;

  deleteAccountConfirm.disabled = true;
  deleteAccountConfirm.textContent = "DELETING...";

  try {
    // Verify account ownership again
    if (hasPasswordProvider) {
      const credential = EmailAuthProvider.credential(
        user.email,
        currentPassword
      );

      await reauthenticateWithCredential(user, credential);

    } else if (hasGoogleProvider) {
      await reauthenticateWithPopup(user, googleProvider);
    }

    // Remove the user's Firestore profile document
    await deleteDoc(doc(db, "users", user.uid));

    // Permanently delete Firebase Authentication account
    await deleteUser(user);

    deleteAccountModal.classList.remove("open");
    closeProfileMenu();

    deleteAccountForm.reset();

    alert("Your ARCHIVIA account has been permanently deleted.");

  } catch (error) {
    reportError("DELETE ACCOUNT", error);

    if (
      error.code === "auth/wrong-password" ||
      error.code === "auth/invalid-credential"
    ) {
      showDeleteAccountMessage("Your password is incorrect.");
    } else if (error.code === "auth/popup-closed-by-user") {
      showDeleteAccountMessage("Google verification was cancelled.");
    } else if (error.code === "auth/requires-recent-login") {
      showDeleteAccountMessage(
        "Please sign in again and retry account deletion."
      );
    } else {
      showDeleteAccountMessage(friendlyError(error));
    }

  } finally {
    deleteAccountConfirm.disabled = false;
    deleteAccountConfirm.textContent = "DELETE MY ACCOUNT";
  }
});



function updateMembershipCard(user) {
  const levelElement = document.getElementById("archivia-membership-level");
  const durationElement = document.getElementById("archivia-membership-duration");
  const sinceElement = document.getElementById("archivia-membership-since");

  const card = document.getElementById("archivia-membership-card");
  const journey = document.getElementById("archivia-journey-slot");

  const levelSymbol = document.getElementById("archivia-membership-symbol");
  const journeySymbol = document.getElementById("archivia-journey-symbol");

  if (!levelElement || !durationElement || !sinceElement) return;

  const creationTime = user?.metadata?.creationTime;
  const created = creationTime ? new Date(creationTime) : null;

  const tiers = {
    member: {
      name: "MEMBER",
      className: "archivia-tier-member",
      symbol: "♙"
    },
    elite: {
      name: "ELITE MEMBER",
      className: "archivia-tier-elite",
      symbol: "✧"
    },
    premium: {
      name: "PREMIUM MEMBER",
      className: "archivia-tier-premium",
      symbol: "✦"
    },
    vip: {
      name: "VIP MEMBER",
      className: "archivia-tier-vip",
      symbol: "♛"
    }
  };

  function applyTier(tier) {
    [card, journey].forEach(element => {
      if (!element) return;

      element.classList.remove(
        "archivia-tier-member",
        "archivia-tier-elite",
        "archivia-tier-premium",
        "archivia-tier-vip"
      );

      element.classList.add(tier.className);
    });

    if (levelSymbol) levelSymbol.textContent = tier.symbol;
    if (journeySymbol) journeySymbol.textContent = tier.symbol;

    levelElement.textContent = tier.name;
  }

  if (!created || Number.isNaN(created.getTime())) {
    applyTier(tiers.member);
    durationElement.textContent = "DATE UNAVAILABLE";
    sinceElement.textContent = "UNKNOWN";
    return;
  }

  const now = new Date();

  let years = now.getFullYear() - created.getFullYear();
  let months = now.getMonth() - created.getMonth();
  let days = now.getDate() - created.getDate();

  if (days < 0) {
    months--;
    days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  const totalMonths = years * 12 + months;

  let tier;

  if (years >= 1) {
    tier = tiers.vip;
    durationElement.textContent =
      `${years} ${years === 1 ? "YEAR" : "YEARS"}`;

  } else if (totalMonths >= 6) {
    tier = tiers.premium;
    durationElement.textContent = `${totalMonths} MONTHS`;

  } else if (totalMonths >= 1) {
    tier = tiers.elite;
    durationElement.textContent = `${totalMonths} MONTHS`;

  } else {
    tier = tiers.member;

    const elapsedDays = Math.max(
      0,
      Math.floor((now - created) / 86400000)
    );

    durationElement.textContent =
      `${elapsedDays} ${elapsedDays === 1 ? "DAY" : "DAYS"}`;
  }

  applyTier(tier);

  sinceElement.textContent = created.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  }).toUpperCase();
}


// 21. AUTHENTICATION STATE

onAuthStateChanged(auth, async user => {
  const profileName = document.getElementById("profile-name");

  // Always clear previous profile data and badge
  profileName.textContent = "";

  if (user) {
    accountButton.textContent = "♙ MY ACCOUNT";

    try {
      // Refresh Firebase user verification status
      await user.reload();

      // Get latest authenticated user
      const currentUser = auth.currentUser;

      if (!currentUser || currentUser.uid !== user.uid) return;
      updateMembershipCard(currentUser);

      profileName.textContent =
        currentUser.displayName || "ARCHIVIA Member";

      // Show badge only after genuine email verification
      if (currentUser.emailVerified === true) {
        const verifiedBadge = document.createElement("span");

        verifiedBadge.className = "archivia-verified-badge";
        verifiedBadge.textContent = "✓";
        verifiedBadge.title = "Email verified";
        verifiedBadge.setAttribute("aria-label", "Email verified");

        profileName.appendChild(verifiedBadge);
      }

      document.getElementById("profile-email").textContent =
        currentUser.email || "";

      await loadProfilePhoto(currentUser);

    } catch (error) {
      reportError("VERIFICATION STATUS", error);

      profileName.textContent =
        user.displayName || "ARCHIVIA Member";
      updateMembershipCard(user);

      document.getElementById("profile-email").textContent =
        user.email || "";
    }

  } else {
    accountButton.textContent = "♙ LOGIN";
    closeProfileMenu();

    profileName.textContent = "ARCHIVIA Member";
    document.getElementById("profile-email").textContent = "";
    document.getElementById("archivia-membership-level").textContent = "MEMBER";

document.getElementById("archivia-membership-duration").textContent = "0 DAYS";

document.getElementById("archivia-membership-since").textContent = "MEMBER SINCE";

    showProfilePhoto(defaultAvatar);
  }
});

console.log("ARCHIVIA Authentication initialized.");

