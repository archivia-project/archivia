
// ========================================
// ARCHIVIA — FIREBASE AUTHENTICATION
// ========================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  sendEmailVerification,
  sendPasswordResetEmail,
  updateProfile,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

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

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

auth.languageCode = "en";

// 3. HEADER

const header = document.querySelector("header");

if (!header) {
  console.error("ARCHIVIA: Header not found.");
}

// 4. ACCOUNT BUTTON

const accountButton = document.createElement("button");

accountButton.id = "archivia-account-button";
accountButton.className = "archivia-account-button";
accountButton.textContent = "♙ LOGIN";

if (header) {
  header.appendChild(accountButton);
}

// 5. AUTHENTICATION DESIGN

const authStyles = document.createElement("style");

authStyles.textContent = `

.archivia-account-button {
  padding: 11px 20px;
  margin-left: auto;
  flex-shrink: 0;
  order: 9999;
  background: transparent;
  color: #e0c27a;
  border: 1px solid #c3a16a;
  border-radius: 4px;
  font-family: Inter, sans-serif;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 1px;
  cursor: pointer;
  transition: .3s ease;
  white-space: nowrap;
}

.archivia-account-button:hover {
  background: #c3a16a;
  color: #08090c;
}

.archivia-modal {
  position: fixed;
  inset: 0;
  z-index: 999999;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(0,0,0,.82);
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
  from {
    opacity: 0;
    transform: translateY(18px) scale(.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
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
  margin-bottom: 9px;
}

.archivia-auth-subtitle {
  color: #aaa49a;
  text-align: center;
  font-size: 12px;
  line-height: 1.8;
  margin-bottom: 25px;
}

.archivia-auth-field {
  display: block;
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
}

.archivia-auth-message.show {
  display: block;
}

/* ACCOUNT DROPDOWN */

.archivia-profile-menu {
  display: none;
  position: fixed;
  top: 85px;
  right: 7%;
  z-index: 100000;
  width: 255px;
  padding: 21px;
  background: #15161b;
  border: 1px solid rgba(195,161,106,.45);
  border-radius: 8px;
  box-shadow: 0 15px 40px rgba(0,0,0,.5);
}

.archivia-profile-menu.open {
  display: block;
}

.archivia-profile-name {
  color: #e0c27a;
  font-family: Georgia,serif;
  font-size: 18px;
  margin-bottom: 8px;
  overflow-wrap: anywhere;
}

.archivia-profile-email {
  color: #aaa49a;
  font-size: 11px;
  overflow-wrap: anywhere;
  margin-bottom: 19px;
}

.archivia-profile-dashboard {
  display: block;
  width: 100%;
  padding: 13px;
  margin-bottom: 10px;
  text-align: center;
  text-decoration: none;
  color: #08090c;
  background: linear-gradient(135deg,#f0d6a2,#c3a16a);
  border-radius: 4px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
}

.archivia-profile-dashboard:hover {
  filter: brightness(1.12);
}

.archivia-profile-logout {
  width: 100%;
  padding: 12px;
  color: #e0c27a;
  background: transparent;
  border: 1px solid #8d7046;
  border-radius: 4px;
  cursor: pointer;
  font-size: 11px;
  letter-spacing: 1px;
}

@media(max-width:650px) {
  .archivia-account-button {
    margin-left: auto;
    padding: 9px 11px;
    font-size: 10px;
  }

  .archivia-auth-card {
    padding: 30px 22px;
  }

  .archivia-profile-menu {
    right: 5%;
    top: 75px;
  }
}

`;

document.head.appendChild(authStyles);

// 6. CREATE LOGIN WINDOW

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

// 7. PROFILE DROPDOWN

const profileMenu = document.createElement("div");
profileMenu.className = "archivia-profile-menu";

profileMenu.innerHTML = `
  <div class="archivia-profile-name" id="profile-name">
    ARCHIVIA Member
  </div>

  <div class="archivia-profile-email" id="profile-email"></div>

  <a href="dashboard.html"
     class="archivia-profile-dashboard">
    MY DASHBOARD
  </a>

  <button class="archivia-profile-logout" id="profile-logout">
    LOG OUT
  </button>
`;

document.body.appendChild(profileMenu);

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

let currentMode = "login";

// 9. MESSAGE HANDLER

function showMessage(message) {
  messageBox.textContent = message;
  messageBox.classList.add("show");
}

function clearMessage() {
  messageBox.textContent = "";
  messageBox.classList.remove("show");
}

function friendlyError(error) {
  const errors = {
    "auth/email-already-in-use":
      "This email already has an account. Please sign in.",
    "auth/invalid-email":
      "Please enter a valid email address.",
    "auth/weak-password":
      "Please choose a stronger password (at least 6 characters).",
    "auth/invalid-credential":
      "Email or password is incorrect.",
    "auth/user-not-found":
      "No account was found with this email.",
    "auth/wrong-password":
      "The password is incorrect.",
    "auth/popup-closed-by-user":
      "Google sign-in was closed before completion.",
    "auth/popup-blocked":
      "Your browser blocked the popup. Allow popups and try again.",
    "auth/network-request-failed":
      "Network problem. Check your internet connection.",
    "auth/too-many-requests":
      "Too many attempts. Please wait and try again."
  };

  return errors[error.code] ||
    "Something went wrong. Please try again.";
}

// 10. OPEN AND CLOSE

function openAuth() {
  profileMenu.classList.remove("open");
  modal.classList.add("open");
  clearMessage();
}

function closeAuth() {
  modal.classList.remove("open");
  clearMessage();
}

accountButton.addEventListener("click", () => {
  if (auth.currentUser) {
    profileMenu.classList.toggle("open");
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
    profileMenu.classList.remove("open");
  }
});

// 11. LOGIN / SIGNUP VIEW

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

// 12. EMAIL SIGNUP AND LOGIN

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
    showMessage(
      error.message.startsWith("Please ") ||
      error.message.startsWith("Password")
        ? error.message
        : friendlyError(error)
    );
  } finally {
    submitButton.disabled = false;
    submitButton.textContent =
      currentMode === "signup" ? "CREATE ACCOUNT" : "SIGN IN";
  }
});

// 13. GOOGLE LOGIN

googleButton.addEventListener("click", async () => {
  clearMessage();
  googleButton.disabled = true;
  googleButton.textContent = "CONNECTING...";

  try {
    await signInWithPopup(auth, googleProvider);
    closeAuth();
  } catch (error) {
    showMessage(friendlyError(error));
  } finally {
    googleButton.disabled = false;
    googleButton.textContent = "Continue with Google";
  }
});

// 14. FORGOT PASSWORD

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
    showMessage(friendlyError(error));
  }
});

// 15. LOGOUT

document.getElementById("profile-logout")
  .addEventListener("click", async () => {
    try {
      await signOut(auth);
      profileMenu.classList.remove("open");
    } catch (error) {
      console.error("ARCHIVIA logout:", error);
    }
  });

// Close dropdown when clicking outside

document.addEventListener("click", event => {
  if (
    !profileMenu.contains(event.target) &&
    !accountButton.contains(event.target)
  ) {
    profileMenu.classList.remove("open");
  }
});

// 16. AUTHENTICATION STATE

onAuthStateChanged(auth, user => {
  if (user) {
    accountButton.textContent = "♙ MY ACCOUNT";

    document.getElementById("profile-name").textContent =
      user.displayName || "ARCHIVIA Member";

    document.getElementById("profile-email").textContent =
      user.email || "";

  } else {
    accountButton.textContent = "♙ LOGIN";
    profileMenu.classList.remove("open");
  }
});

console.log("ARCHIVIA Authentication initialized.");
