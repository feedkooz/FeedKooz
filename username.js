
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  updateDoc,
  setDoc,
  deleteDoc,
  collection,
  query,
  where,
  getDocs,
  serverTimestamp,
  runTransaction
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const firebaseConfig = {
  apiKey: "AIzaSyBCDzReyVw6kugBysr376whoVaXsOISuR4",
  authDomain: "feedkooz1.firebaseapp.com",
  projectId: "feedkooz1",
  storageBucket: "feedkooz1.firebasestorage.app",
  messagingSenderId: "827914155299",
  appId: "1:827914155299:web:0e941a50f7e25de46a8896",
  measurementId: "G-K4G6VGBSR0"
};
const WORKER_API_BASE_URL = "";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const LANG_STORAGE_KEY = "language";
const USERNAME_REGEX = /^[a-zA-Z0-9_]{4,59}$/;
const DEBOUNCE_MS = 350;

const I18N = {
  english: {
    pageTitle: "Username Settings",
    slogan: "Your Feed, Your World",
    footerTagline: "FeedKooz — Your Feed, Your World.",
    errorStateTitle: "Unable to Load Account",
    errorStateDesc: "A network or database error occurred while verifying your account status. Your profile was not modified.",
    retryButton: "Retry",
    reviewTitle: "Account Under Review",
    underReviewMessage: "Your account is currently under review. Username creation will become available once your account is approved.",
    createHeading: "Create Your Username",
    createDescription: "Choose a unique username that represents you across FeedKooz.",
    updateHeading: "Manage Your Username",
    updateDescription: "Update your FeedKooz username. Your old username remains active until your new one is secured.",
    currentUsernameLabel: "Current Username",
    usernameLabel: "Username",
    createPlaceholder: "Enter your username",
    updatePlaceholder: "Enter a new username",
    createButton: "Create Username",
    updateButton: "Update Username",
    ruleLength: "4 to 59 characters",
    ruleChars: "Letters (a-z, A-Z), numbers (0-9), and underscore (_) only",
    ruleNoSpaces: "No spaces allowed",
    statusChecking: "Checking availability...",
    statusAvailable: "Username available.",
    statusTaken: "Username is already taken.",
    statusInvalid: "Username is invalid.",
    statusSpaces: "Username cannot contain spaces.",
    statusCheckFailed: "Could not verify availability right now. Please try again.",
    createdSuccess: "Your username has been successfully created!",
    updatedSuccess: "Your username has been successfully updated!",
    successTitle: "Success",
    errorModalTitle: "Action Failed",
    doneButton: "Done",
    closeButton: "Close",
    resumeButton: "Resume Pending Operation",
    progressCreateTitle: "Username Creation",
    progressUpdateTitle: "Username Update",
    stepPending: "Pending",
    stepWaiting: "Waiting",
    stepProcessing: "Processing",
    stepCompleted: "Completed",
    stepError: "Failed",
    createSteps: {
      validate: "Validating username & account approval",
      reserve: "Reserving username document",
      owner: "Creating username owner record",
      profile: "Updating user profile",
      complete: "Completing final steps"
    },
    updateSteps: {
      validate: "Validating session, ownership & availability",
      reserve: "Reserving new username document",
      owner: "Updating username owner record",
      profile: "Updating user profile",
      release: "Releasing previous username document",
      complete: "Completing final steps"
    },
    errAuthRequired: "Authentication session is missing or expired.",
    errReviewRequired: "Your account is currently under review. Username creation will become available once your account is approved.",
    errInvalidFormat: "Username is invalid. Use 4-59 letters, numbers, or underscores with no spaces.",
    errHasSpaces: "Username cannot contain spaces.",
    errAlreadyTaken: "Username is already taken.",
    errSameAsCurrent: "Enter a different username to update.",
    errOwnerMismatch: "Ownership verification failed for the previous username.",
    errStepFailed: "An operation step failed mid-process. Your existing identity is protected; you can resume safely."
  },
  bangla: {
    pageTitle: "ইউজারনেম সেটিংস",
    slogan: "Your Feed, Your World",
    footerTagline: "FeedKooz — Your Feed, Your World.",
    errorStateTitle: "অ্যাকাউন্ট লোড করা যাচ্ছে না",
    errorStateDesc: "আপনার অ্যাকাউন্ট যাচাই করার সময় নেটওয়ার্ক বা ডাটাবেস ত্রুটি ঘটেছে। আপনার প্রোফাইল পরিবর্তন করা হয়নি।",
    retryButton: "আবার চেষ্টা করুন",
    reviewTitle: "অ্যাকাউন্ট পর্যালোচনাধীন",
    underReviewMessage: "Your account is currently under review. Username creation will become available once your account is approved.",
    createHeading: "আপনার ইউজারনেম তৈরি করুন",
    createDescription: "FeedKooz-এ আপনাকে প্রতিনিধিত্ব করে এমন একটি ইউনিক ইউজারনেম বেছে নিন।",
    updateHeading: "আপনার ইউজারনেম পরিচালনা করুন",
    updateDescription: "আপনার FeedKooz ইউজারনেম পরিবর্তন করুন। নতুন ইউজারনেম নিশ্চিত না হওয়া পর্যন্ত পুরোনো ইউজারনেম সুরক্ষিত থাকবে।",
    currentUsernameLabel: "বর্তমান ইউজারনেম",
    usernameLabel: "ইউজারনেম",
    createPlaceholder: "Enter your username",
    updatePlaceholder: "Enter a new username",
    createButton: "Create Username",
    updateButton: "Update Username",
    ruleLength: "৪ থেকে ৫৯ অক্ষরের মধ্যে হতে হবে",
    ruleChars: "শুধুমাত্র ইংরেজি অক্ষর (a-z, A-Z), সংখ্যা (0-9) এবং আন্ডারস্কোর (_) ব্যবহার করা যাবে",
    ruleNoSpaces: "কোনো স্পেস ব্যবহার করা যাবে না",
    statusChecking: "Checking availability...",
    statusAvailable: "Username available.",
    statusTaken: "Username is already taken.",
    statusInvalid: "Username is invalid.",
    statusSpaces: "Username cannot contain spaces.",
    statusCheckFailed: "এই মুহূর্তে উপলব্ধতা যাচাই করা যাচ্ছে না। আবার চেষ্টা করুন।",
    createdSuccess: "Your username has been successfully created!",
    updatedSuccess: "Your username has been successfully updated!",
    successTitle: "সফল হয়েছে",
    errorModalTitle: "কার্যক্রম ব্যর্থ হয়েছে",
    doneButton: "সম্পন্ন",
    closeButton: "বন্ধ করুন",
    resumeButton: "অসম্পন্ন কার্যক্রম পুনরায় শুরু করুন",
    progressCreateTitle: "ইউজারনেম তৈরি",
    progressUpdateTitle: "Username Update",
    stepPending: "অপেক্ষমাণ",
    stepWaiting: "Waiting",
    stepProcessing: "Processing",
    stepCompleted: "Completed",
    stepError: "ব্যর্থ",
    createSteps: {
      validate: "Validating username",
      reserve: "Checking availability & reserving username",
      owner: "Creating username owner document",
      profile: "Updating account profile",
      complete: "Completing final steps"
    },
    updateSteps: {
      validate: "Validating username",
      reserve: "Checking availability & reserving new username",
      owner: "Updating username owner document",
      profile: "Updating account profile",
      release: "Releasing previous username document",
      complete: "Completing final steps"
    },
    errAuthRequired: "লগইন সেশন পাওয়া যায়নি বা মেয়াদোত্তীর্ণ হয়েছে।",
    errReviewRequired: "Your account is currently under review. Username creation will become available once your account is approved.",
    errInvalidFormat: "Username is invalid.",
    errHasSpaces: "Username cannot contain spaces.",
    errAlreadyTaken: "Username is already taken.",
    errSameAsCurrent: "নতুন ইউজারনেম বর্তমান ইউজারনেম থেকে ভিন্ন হতে হবে।",
    errOwnerMismatch: "পুরোনো ইউজারনেমের মালিকানা যাচাই করা যায়নি।",
    errStepFailed: "মাঝপথে একটি ধাপ ব্যর্থ হয়েছে। আপনার পূর্বের ইউজারনেম সুরক্ষিত আছে; আপনি পুনরায় চালিয়ে যেতে পারেন।"
  }
};

// DOM References
const els = {
  btnLangEn: document.getElementById("btnLangEn"),
  btnLangBn: document.getElementById("btnLangBn"),
  loadingSkeleton: document.getElementById("loadingSkeleton"),
  fatalErrorCard: document.getElementById("fatalErrorCard"),
  fatalErrorTitle: document.getElementById("fatalErrorTitle"),
  fatalErrorMessage: document.getElementById("fatalErrorMessage"),
  btnRetryGate: document.getElementById("btnRetryGate"),
  underReviewCard: document.getElementById("underReviewCard"),
  usernameCard: document.getElementById("usernameCard"),
  formHeading: document.getElementById("formHeading"),
  formDescription: document.getElementById("formDescription"),
  currentUsernameBox: document.getElementById("currentUsernameBox"),
  currentUsernameValue: document.getElementById("currentUsernameValue"),
  usernameForm: document.getElementById("usernameForm"),
  usernameInput: document.getElementById("usernameInput"),
  inputStateIcon: document.getElementById("inputStateIcon"),
  usernameStatus: document.getElementById("usernameStatus"),
  ruleLength: document.getElementById("ruleLength"),
  ruleChars: document.getElementById("ruleChars"),
  ruleNoSpaces: document.getElementById("ruleNoSpaces"),
  submitUsernameBtn: document.getElementById("submitUsernameBtn"),
  submitBtnText: document.getElementById("submitBtnText"),
  progressSection: document.getElementById("progressSection"),
  progressTitle: document.getElementById("progressTitle"),
  progressSummary: document.getElementById("progressSummary"),
  progressStepsList: document.getElementById("progressStepsList"),
  progressRecoveryBar: document.getElementById("progressRecoveryBar"),
  progressErrorText: document.getElementById("progressErrorText"),
  btnResumeOperation: document.getElementById("btnResumeOperation"),
  successModal: document.getElementById("successModal"),
  successModalMessage: document.getElementById("successModalMessage"),
  btnCloseSuccessModal: document.getElementById("btnCloseSuccessModal"),
  errorModal: document.getElementById("errorModal"),
  errorModalMessage: document.getElementById("errorModalMessage"),
  btnCloseErrorModal: document.getElementById("btnCloseErrorModal"),
  btnModalRetry: document.getElementById("btnModalRetry")
};

// Application State
const state = {
  lang: "english",
  user: null,
  uid: null,
  userDoc: null,
  currentUsername: null, // normalized string or null
  mode: "create", // "create" | "update"
  isSubmitting: false,
  isCheckingAvailability: false,
  lastAvailabilityResult: {
    checkedFor: "",
    available: false,
    reason: ""
  },
  debounceTimer: null,
  availabilitySeq: 0,
  steps: [],
  pendingOp: null,
  modalRetryAction: null
};

// SVG Icon Builders (No Emoji anywhere)
function svgCheck() {
  return `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
}

function svgCross() {
  return `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
}

function svgSpinner() {
  return `<svg class="fk-spinner-svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"></path></svg>`;
}

function svgPendingDot() {
  return `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><circle cx="12" cy="12" r="5"></circle></svg>`;
}

// Language Handling
function getInitialLanguage() {
  const saved = localStorage.getItem(LANG_STORAGE_KEY);
  return saved === "bangla" ? "bangla" : "english";
}

function t(key) {
  const dict = I18N[state.lang] || I18N.english;
  return dict[key] ?? I18N.english[key] ?? key;
}

function applyLanguage(lang) {
  state.lang = lang === "bangla" ? "bangla" : "english";
  localStorage.setItem(LANG_STORAGE_KEY, state.lang);
  document.documentElement.setAttribute("data-lang", state.lang);
  document.documentElement.setAttribute("lang", state.lang === "bangla" ? "bn" : "en");

  els.btnLangEn.classList.toggle("is-active", state.lang === "english");
  els.btnLangBn.classList.toggle("is-active", state.lang === "bangla");

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const k = node.getAttribute("data-i18n");
    if (k && I18N[state.lang][k]) {
      node.textContent = I18N[state.lang][k];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    const k = node.getAttribute("data-i18n-placeholder");
    if (k && I18N[state.lang][k]) {
      node.setAttribute("placeholder", I18N[state.lang][k]);
    }
  });

  syncModeTexts();
  if (state.steps.length > 0) {
    renderSteps();
  }
  evaluateInputState(false);
}

function syncModeTexts() {
  if (state.mode === "update") {
    els.formHeading.textContent = t("updateHeading");
    els.formDescription.textContent = t("updateDescription");
    els.usernameInput.setAttribute("placeholder", t("updatePlaceholder"));
    els.submitBtnText.textContent = t("updateButton");
    els.currentUsernameBox.classList.remove("is-hidden");
    els.currentUsernameValue.textContent = state.currentUsername || "";
  } else {
    els.formHeading.textContent = t("createHeading");
    els.formDescription.textContent = t("createDescription");
    els.usernameInput.setAttribute("placeholder", t("createPlaceholder"));
    els.submitBtnText.textContent = t("createButton");
    els.currentUsernameBox.classList.add("is-hidden");
    els.currentUsernameValue.textContent = "";
  }
}

// Pending Operation Storage (Per UID)
function getPendingStorageKey(uid) {
  return `feedkooz_pending_username_op_${uid}`;
}

function savePendingOp(uid, payload) {
  if (!uid) return;
  try {
    localStorage.setItem(getPendingStorageKey(uid), JSON.stringify(payload));
  } catch (_) {
    // Ignore storage quota errors
  }
  state.pendingOp = payload;
}

function loadPendingOp(uid) {
  if (!uid) return null;
  try {
    const raw = localStorage.getItem(getPendingStorageKey(uid));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.uid === uid) {
      return parsed;
    }
  } catch (_) {
    return null;
  }
  return null;
}

function clearPendingOp(uid) {
  if (!uid) return;
  try {
    localStorage.removeItem(getPendingStorageKey(uid));
  } catch (_) {
    // Ignore
  }
  state.pendingOp = null;
}

// Modals (Zero native alert / confirm / prompt)
function openSuccessModal(message) {
  els.successModalMessage.textContent = message;
  els.successModal.classList.remove("is-hidden");
  els.btnCloseSuccessModal.focus();
}

function closeSuccessModal() {
  els.successModal.classList.add("is-hidden");
}

function openErrorModal(message, retryFn = null) {
  els.errorModalMessage.textContent = message;
  state.modalRetryAction = typeof retryFn === "function" ? retryFn : null;
  if (state.modalRetryAction) {
    els.btnModalRetry.classList.remove("is-hidden");
  } else {
    els.btnModalRetry.classList.add("is-hidden");
  }
  els.errorModal.classList.remove("is-hidden");
  els.btnCloseErrorModal.focus();
}

function closeErrorModal() {
  els.errorModal.classList.add("is-hidden");
  state.modalRetryAction = null;
}

// UI Section Switching
function showSection(targetSection) {
  [els.loadingSkeleton, els.fatalErrorCard, els.underReviewCard, els.usernameCard].forEach((sec) => {
    sec.classList.add("is-hidden");
  });
  if (targetSection) {
    targetSection.classList.remove("is-hidden");
  }
}

function redirectTo(path) {
  window.location.replace(path);
}

// Authentication & Access Gate
async function runAccessGate(authUser) {
  showSection(els.loadingSkeleton);

  if (!authUser) {
    redirectTo("/login");
    return;
  }

  let activeUser = authUser;
  if (activeUser.emailVerified === false) {
    try {
      await activeUser.reload();
      activeUser = auth.currentUser || activeUser;
    } catch (_) {
      // If reload fails due to transient error, check current flag; if still false redirect
    }
    if (activeUser.emailVerified === false) {
      redirectTo("/signup1");
      return;
    }
  }

  state.user = activeUser;
  state.uid = activeUser.uid;

  try {
    const userRef = doc(db, "users", activeUser.uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      redirectTo("/signup1");
      return;
    }

    const userData = userSnap.data() || {};
    state.userDoc = userData;

    const rawExistingUsername = typeof userData.username === "string" ? userData.username.trim() : "";
    const normalizedExisting = rawExistingUsername ? rawExistingUsername.toLowerCase() : null;

    if (!normalizedExisting) {
      // First-Time Username Creation path: check review === true
      if (userData.review !== true) {
        showSection(els.underReviewCard);
        return;
      }
      state.mode = "create";
      state.currentUsername = null;
    } else {
      state.mode = "update";
      state.currentUsername = normalizedExisting;
    }

    showSection(els.usernameCard);
    syncModeTexts();

    // Check if there is an interrupted update/create operation for this user
    const existingPending = loadPendingOp(state.uid);
    if (existingPending) {
      state.pendingOp = existingPending;
      hydrateProgressFromPendingOp(existingPending);
    }
  } catch (err) {
    // Firestore read error must NEVER be treated as missing document
    els.fatalErrorTitle.textContent = t("errorStateTitle");
    els.fatalErrorMessage.textContent = `${t("errorStateDesc")} (${err?.code || "firestore-error"})`;
    showSection(els.fatalErrorCard);
  }
}

// Validation Helpers
function normalizeUsername(rawValue) {
  return typeof rawValue === "string" ? rawValue.trim().toLowerCase() : "";
}

function validateUsernameFormat(rawValue) {
  const str = typeof rawValue === "string" ? rawValue : "";
  const trimmed = str.trim();
  const normalized = trimmed.toLowerCase();

  const hasLeadingOrTrailingSpace = str !== trimmed;
  const hasAnySpace = /\s/.test(str);
  const validLength = normalized.length >= 4 && normalized.length <= 59;
  const validPattern = USERNAME_REGEX.test(normalized);

  let reasonKey = null;
  if (hasAnySpace || hasLeadingOrTrailingSpace) {
    reasonKey = "statusSpaces";
  } else if (!validLength || !validPattern) {
    reasonKey = "statusInvalid";
  }

  return {
    isValid: !reasonKey && validPattern,
    normalized,
    reasonKey,
    checks: {
      length: validLength,
      chars: /^[a-zA-Z0-9_]*$/.test(normalized) && normalized.length > 0,
      noSpaces: !hasAnySpace && !hasLeadingOrTrailingSpace
    }
  };
}

function updateRuleIndicators(checks) {
  els.ruleLength.classList.toggle("is-pass", Boolean(checks.length));
  els.ruleChars.classList.toggle("is-pass", Boolean(checks.chars));
  els.ruleNoSpaces.classList.toggle("is-pass", Boolean(checks.noSpaces));
}

function setStatusMessage(text, typeClass = "") {
  els.usernameStatus.textContent = text;
  els.usernameStatus.className = "fk-status";
  if (typeClass) {
    els.usernameStatus.classList.add(typeClass);
  }
}

function setInputVisualState(mode) {
  els.usernameInput.classList.remove("is-valid", "is-invalid");
  els.inputStateIcon.classList.remove("is-valid", "is-invalid");
  els.inputStateIcon.innerHTML = "";

  if (mode === "checking") {
    els.inputStateIcon.innerHTML = svgSpinner();
  } else if (mode === "valid") {
    els.usernameInput.classList.add("is-valid");
    els.inputStateIcon.classList.add("is-valid");
    els.inputStateIcon.innerHTML = svgCheck();
  } else if (mode === "invalid") {
    els.usernameInput.classList.add("is-invalid");
    els.inputStateIcon.classList.add("is-invalid");
    els.inputStateIcon.innerHTML = svgCross();
  }
}

function updateSubmitButtonState() {
  const raw = els.usernameInput.value;
  const fmt = validateUsernameFormat(raw);
  const normalized = fmt.normalized;

  const isSameAsCurrent =
    state.mode === "update" &&
    state.currentUsername &&
    normalized === state.currentUsername;

  const availabilityOk =
    state.lastAvailabilityResult.checkedFor === normalized &&
    state.lastAvailabilityResult.available === true;

  const canSubmit =
    !state.isSubmitting &&
    !state.isCheckingAvailability &&
    fmt.isValid &&
    !isSameAsCurrent &&
    availabilityOk;

  els.submitUsernameBtn.disabled = !canSubmit;
}

// Availability Check (usernames/{username} AND username_owner query)
async function checkUsernameAvailability(normalizedUsername) {
  const seq = ++state.availabilitySeq;
  state.isCheckingAvailability = true;
  updateSubmitButtonState();
  setInputVisualState("checking");
  setStatusMessage(t("statusChecking"), "fk-status--checking");

  // Re-entering own current username is valid for self, though updating to same is skipped
  if (state.mode === "update" && state.currentUsername && normalizedUsername === state.currentUsername) {
    if (seq !== state.availabilitySeq) return;
    state.isCheckingAvailability = false;
    state.lastAvailabilityResult = {
      checkedFor: normalizedUsername,
      available: true,
      reason: "current_user"
    };
    setInputVisualState("valid");
    setStatusMessage(t("statusAvailable"), "fk-status--available");
    updateSubmitButtonState();
    return;
  }

  try {
    // 1. Check usernames/{username}
    const usernameDocRef = doc(db, "usernames", normalizedUsername);
    const usernameDocSnap = await getDoc(usernameDocRef);

    if (seq !== state.availabilitySeq) return;

    if (usernameDocSnap.exists()) {
      state.isCheckingAvailability = false;
      state.lastAvailabilityResult = {
        checkedFor: normalizedUsername,
        available: false,
        reason: "taken_in_usernames"
      };
      setInputVisualState("invalid");
      setStatusMessage(t("statusTaken"), "fk-status--error");
      updateSubmitButtonState();
      return;
    }

    // 2. Query username_owner where("username", "==", normalizedUsername)
    const ownerQuery = query(
      collection(db, "username_owner"),
      where("username", "==", normalizedUsername)
    );
    const ownerQuerySnap = await getDocs(ownerQuery);

    if (seq !== state.availabilitySeq) return;

    let takenByOther = false;
    ownerQuerySnap.forEach((docSnap) => {
      const data = docSnap.data() || {};
      const ownerId = data.ownerUid || docSnap.id;
      if (ownerId !== state.uid) {
        takenByOther = true;
      }
    });

    state.isCheckingAvailability = false;

    if (takenByOther) {
      state.lastAvailabilityResult = {
        checkedFor: normalizedUsername,
        available: false,
        reason: "taken_in_owner"
      };
      setInputVisualState("invalid");
      setStatusMessage(t("statusTaken"), "fk-status--error");
    } else {
      state.lastAvailabilityResult = {
        checkedFor: normalizedUsername,
        available: true,
        reason: "available"
      };
      setInputVisualState("valid");
      setStatusMessage(t("statusAvailable"), "fk-status--available");
    }
    updateSubmitButtonState();
  } catch (_) {
    if (seq !== state.availabilitySeq) return;
    state.isCheckingAvailability = false;
    state.lastAvailabilityResult = {
      checkedFor: "",
      available: false,
      reason: "error"
    };
    setInputVisualState("invalid");
    setStatusMessage(t("statusCheckFailed"), "fk-status--error");
    updateSubmitButtonState();
  }
}

function evaluateInputState(scheduleAvailability = true) {
  if (state.debounceTimer) {
    clearTimeout(state.debounceTimer);
    state.debounceTimer = null;
  }

  const raw = els.usernameInput.value;
  if (!raw || raw.length === 0) {
    state.isCheckingAvailability = false;
    state.lastAvailabilityResult = { checkedFor: "", available: false, reason: "" };
    updateRuleIndicators({ length: false, chars: false, noSpaces: true });
    setInputVisualState("none");
    setStatusMessage("");
    updateSubmitButtonState();
    return;
  }

  const fmt = validateUsernameFormat(raw);
  updateRuleIndicators(fmt.checks);

  if (!fmt.isValid) {
    state.isCheckingAvailability = false;
    state.lastAvailabilityResult = { checkedFor: "", available: false, reason: fmt.reasonKey };
    setInputVisualState("invalid");
    setStatusMessage(t(fmt.reasonKey || "statusInvalid"), "fk-status--error");
    updateSubmitButtonState();
    return;
  }

  if (state.mode === "update" && state.currentUsername && fmt.normalized === state.currentUsername) {
    state.isCheckingAvailability = false;
    state.lastAvailabilityResult = {
      checkedFor: fmt.normalized,
      available: true,
      reason: "current_user"
    };
    setInputVisualState("valid");
    setStatusMessage(t("statusAvailable"), "fk-status--available");
    updateSubmitButtonState();
    return;
  }

  if (state.lastAvailabilityResult.checkedFor === fmt.normalized && state.lastAvailabilityResult.reason !== "error") {
    setInputVisualState(state.lastAvailabilityResult.available ? "valid" : "invalid");
    setStatusMessage(
      state.lastAvailabilityResult.available ? t("statusAvailable") : t("statusTaken"),
      state.lastAvailabilityResult.available ? "fk-status--available" : "fk-status--error"
    );
    updateSubmitButtonState();
    return;
  }

  // Mark unavailable until availability query completes
  state.lastAvailabilityResult = { checkedFor: "", available: false, reason: "pending_check" };
  updateSubmitButtonState();

  if (scheduleAvailability) {
    state.debounceTimer = setTimeout(() => {
      checkUsernameAvailability(fmt.normalized);
    }, DEBOUNCE_MS);
  }
}

// Sequential Progress UI Renderer
function buildStepDefinitions(mode) {
  if (mode === "update") {
    return [
      { id: "validate", labelKey: "validate", status: "pending" },
      { id: "reserve", labelKey: "reserve", status: "pending" },
      { id: "owner", labelKey: "owner", status: "pending" },
      { id: "profile", labelKey: "profile", status: "pending" },
      { id: "release", labelKey: "release", status: "pending" },
      { id: "complete", labelKey: "complete", status: "pending" }
    ];
  }
  return [
    { id: "validate", labelKey: "validate", status: "pending" },
    { id: "reserve", labelKey: "reserve", status: "pending" },
    { id: "owner", labelKey: "owner", status: "pending" },
    { id: "profile", labelKey: "profile", status: "pending" },
    { id: "complete", labelKey: "complete", status: "pending" }
  ];
}

function renderSteps() {
  els.progressSection.classList.remove("is-hidden");
  els.progressTitle.textContent =
    state.mode === "update" ? t("progressUpdateTitle") : t("progressCreateTitle");

  const completedCount = state.steps.filter((s) => s.status === "completed").length;
  els.progressSummary.textContent = `${completedCount} / ${state.steps.length}`;

  const dictSteps =
    state.mode === "update" ? I18N[state.lang].updateSteps : I18N[state.lang].createSteps;

  els.progressStepsList.innerHTML = state.steps
    .map((step) => {
      let cls = "fk-step-item";
      let badge = t("stepWaiting");
      let icon = svgPendingDot();

      if (step.status === "processing") {
        cls += " is-processing";
        badge = t("stepProcessing");
        icon = svgSpinner();
      } else if (step.status === "completed") {
        cls += " is-completed";
        badge = t("stepCompleted");
        icon = svgCheck();
      } else if (step.status === "error") {
        cls += " is-error";
        badge = t("stepError");
        icon = svgCross();
      }

      const labelText = dictSteps[step.labelKey] || step.id;
      return `
        <li class=" ${cls}" data-step-id="${step.id}">
          <div class="fk-step-left">
            <span class="fk-step-indicator" aria-hidden="true">${icon}</span>
            <span class="fk-step-label">${labelText}</span>
          </div>
          <span class="fk-step-badge">${badge}</span>
        </li>
      `;
    })
    .join("");
}

function setStepStatus(stepId, newStatus) {
  const target = state.steps.find((s) => s.id === stepId);
  if (target) {
    target.status = newStatus;
    renderSteps();
  }
}

function hydrateProgressFromPendingOp(pending) {
  state.steps = buildStepDefinitions(pending.mode);
  const completedSet = new Set(pending.completedSteps || []);
  let foundError = false;

  for (const step of state.steps) {
    if (completedSet.has(step.id)) {
      step.status = "completed";
    } else if (!foundError) {
      step.status = "error";
      foundError = true;
    } else {
      step.status = "pending";
    }
  }

  if (pending.targetUsername) {
    els.usernameInput.value = pending.targetUsername;
  }

  renderSteps();
  els.progressErrorText.textContent = t("errStepFailed");
  els.progressRecoveryBar.classList.remove("is-hidden");
  updateSubmitButtonState();
}

// Optional Cloudflare Worker API Call
async function callWorkerUsernameApi(endpointPath, bodyPayload) {
  if (!auth.currentUser) {
    throw new Error(t("errAuthRequired"));
  }
  const idToken = await auth.currentUser.getIdToken(true);
  const response = await fetch(`${WORKER_API_BASE_URL}${endpointPath}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${idToken}`
    },
    body: JSON.stringify(bodyPayload)
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.ok) {
    const err = new Error(data.message || `Worker request failed (${response.status})`);
    err.code = data.code || "worker-error";
    throw err;
  }
  return data;
}

// Final Transaction Reservation Helper
async function reserveUsernameInTransaction(uid, targetUsername, expectedOwnerUid = null) {
  const usernameRef = doc(db, "usernames", targetUsername);
  await runTransaction(db, async (tx) => {
    const snap = await tx.get(usernameRef);
    if (snap.exists()) {
      const data = snap.data() || {};
      if (expectedOwnerUid && data.owner_Uid === expectedOwnerUid) {
        return;
      }
      const takenErr = new Error(t("errAlreadyTaken"));
      takenErr.code = "username-taken";
      throw takenErr;
    }

    tx.set(usernameRef, {
      owner_Uid: uid,
      username: targetUsername,
      createdAt: serverTimestamp()
    });
  });
}

// Sequential Creation Execution
async function executeCreationFlow(targetUsername, existingPending = null) {
  const uid = state.uid;
  const completed = new Set(existingPending?.completedSteps || []);
  els.progressRecoveryBar.classList.add("is-hidden");

  const persist = () => {
    savePendingOp(uid, {
      uid,
      mode: "create",
      targetUsername,
      completedSteps: Array.from(completed)
    });
  };

  try {
    // Step 1: Final Validation
    if (!completed.has("validate")) {
      setStepStatus("validate", "processing");
      if (!auth.currentUser || auth.currentUser.uid !== uid) {
        throw new Error(t("errAuthRequired"));
      }
      if (auth.currentUser.emailVerified === false) {
        await auth.currentUser.reload();
        if (auth.currentUser.emailVerified === false) {
          redirectTo("/signup1");
          return;
        }
      }

      const freshUserSnap = await getDoc(doc(db, "users", uid));
      if (!freshUserSnap.exists()) {
        redirectTo("/signup1");
        return;
      }
      const freshUserData = freshUserSnap.data() || {};
      if (freshUserData.review !== true) {
        const revErr = new Error(t("errReviewRequired"));
        revErr.code = "under-review";
        throw revErr;
      }

      const fmt = validateUsernameFormat(targetUsername);
      if (!fmt.isValid) {
        throw new Error(t(fmt.reasonKey || "errInvalidFormat"));
      }

      // Availability check across both collections
      const uSnap = await getDoc(doc(db, "usernames", targetUsername));
      if (uSnap.exists()) {
        const takenErr = new Error(t("errAlreadyTaken"));
        takenErr.code = "username-taken";
        throw takenErr;
      }
      const ownerQ = query(collection(db, "username_owner"), where("username", "==", targetUsername));
      const ownerSnap = await getDocs(ownerQ);
      for (const d of ownerSnap.docs) {
        const oData = d.data() || {};
        if ((oData.ownerUid || d.id) !== uid) {
          const takenErr = new Error(t("errAlreadyTaken"));
          takenErr.code = "username-taken";
          throw takenErr;
        }
      }

      completed.add("validate");
      persist();
      setStepStatus("validate", "completed");
    }

    // Step 2: Reserve usernames/{username} via Transaction (or Worker if configured)
    if (!completed.has("reserve")) {
      setStepStatus("reserve", "processing");
      if (WORKER_API_BASE_URL) {
        await callWorkerUsernameApi("/api/username/create", {
          username: targetUsername,
          step: "reserve"
        });
      } else {
        await reserveUsernameInTransaction(uid, targetUsername, uid);
      }
      completed.add("reserve");
      persist();
      setStepStatus("reserve", "completed");
    }

    // Step 3: Create username_owner/{uid}
    if (!completed.has("owner")) {
      setStepStatus("owner", "processing");
      await setDoc(doc(db, "username_owner", uid), {
        username: targetUsername,
        ownerUid: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      completed.add("owner");
      persist();
      setStepStatus("owner", "completed");
    }

    // Step 4: Update users/{uid} (only username field)
    if (!completed.has("profile")) {
      setStepStatus("profile", "processing");
      await updateDoc(doc(db, "users", uid), {
        username: targetUsername
      });
      completed.add("profile");
      persist();
      setStepStatus("profile", "completed");
    }

    // Step 5: Complete
    setStepStatus("complete", "processing");
    state.currentUsername = targetUsername;
    state.mode = "update";
    clearPendingOp(uid);
    setStepStatus("complete", "completed");
    syncModeTexts();
    els.usernameInput.value = "";
    evaluateInputState(false);
    openSuccessModal(t("createdSuccess"));
  } catch (err) {
    const activeStep = state.steps.find((s) => s.status === "processing") || state.steps[0];
    if (activeStep) {
      setStepStatus(activeStep.id, "error");
    }
    els.progressErrorText.textContent = err?.message || t("errStepFailed");
    els.progressRecoveryBar.classList.remove("is-hidden");
    openErrorModal(err?.message || t("errStepFailed"), () => {
      closeErrorModal();
      resumeCurrentOperation();
    });
  }
}

// Sequential Update Execution
// Safe ordering: reserve new usernames/{newUsername} -> update username_owner/{uid} -> update users/{uid} -> delete old usernames/{oldUsername} (after owner_Uid check)
async function executeUpdateFlow(newUsername, existingPending = null) {
  const uid = state.uid;
  const oldUsername = existingPending?.oldUsername || state.currentUsername;
  const completed = new Set(existingPending?.completedSteps || []);
  els.progressRecoveryBar.classList.add("is-hidden");

  const persist = () => {
    savePendingOp(uid, {
      uid,
      mode: "update",
      oldUsername,
      targetUsername: newUsername,
      completedSteps: Array.from(completed)
    });
  };

  try {
    // Step 1: Validate
    if (!completed.has("validate")) {
      setStepStatus("validate", "processing");
      if (!auth.currentUser || auth.currentUser.uid !== uid) {
        throw new Error(t("errAuthRequired"));
      }
      if (auth.currentUser.emailVerified === false) {
        await auth.currentUser.reload();
        if (auth.currentUser.emailVerified === false) {
          redirectTo("/signup1");
          return;
        }
      }

      const freshUserSnap = await getDoc(doc(db, "users", uid));
      if (!freshUserSnap.exists()) {
        redirectTo("/signup1");
        return;
      }

      const fmt = validateUsernameFormat(newUsername);
      if (!fmt.isValid) {
        throw new Error(t(fmt.reasonKey || "errInvalidFormat"));
      }

      if (oldUsername && newUsername === oldUsername) {
        throw new Error(t("errSameAsCurrent"));
      }

      // Re-check availability in both collections
      const newDocSnap = await getDoc(doc(db, "usernames", newUsername));
      if (newDocSnap.exists()) {
        const d = newDocSnap.data() || {};
        if (d.owner_Uid !== uid) {
          const takenErr = new Error(t("errAlreadyTaken"));
          takenErr.code = "username-taken";
          throw takenErr;
        }
      }

      const ownerQ = query(collection(db, "username_owner"), where("username", "==", newUsername));
      const ownerSnap = await getDocs(ownerQ);
      for (const d of ownerSnap.docs) {
        const oData = d.data() || {};
        if ((oData.ownerUid || d.id) !== uid) {
          const takenErr = new Error(t("errAlreadyTaken"));
          takenErr.code = "username-taken";
          throw takenErr;
        }
      }

      completed.add("validate");
      persist();
      setStepStatus("validate", "completed");
    }

    // Step 2: Reserve new usernames/{newUsername} via Transaction (or Worker)
    if (!completed.has("reserve")) {
      setStepStatus("reserve", "processing");
      if (WORKER_API_BASE_URL) {
        await callWorkerUsernameApi("/api/username/update", {
          oldUsername,
          newUsername,
          step: "reserve"
        });
      } else {
        await reserveUsernameInTransaction(uid, newUsername, uid);
      }
      completed.add("reserve");
      persist();
      setStepStatus("reserve", "completed");
    }

    // Step 3: Update username_owner/{uid} (preserve ownerUid & createdAt)
    if (!completed.has("owner")) {
      setStepStatus("owner", "processing");
      const ownerDocRef = doc(db, "username_owner", uid);
      const ownerDocSnap = await getDoc(ownerDocRef);
      if (ownerDocSnap.exists()) {
        await updateDoc(ownerDocRef, {
          username: newUsername,
          updatedAt: serverTimestamp()
        });
      } else {
        await setDoc(ownerDocRef, {
          username: newUsername,
          ownerUid: uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      }
      completed.add("owner");
      persist();
      setStepStatus("owner", "completed");
    }

    // Step 4: Update users/{uid} (only username field)
    if (!completed.has("profile")) {
      setStepStatus("profile", "processing");
      await updateDoc(doc(db, "users", uid), {
        username: newUsername
      });
      completed.add("profile");
      persist();
      setStepStatus("profile", "completed");
    }

    // Step 5: Delete old usernames/{oldUsername} only after verifying owner_Uid === uid
    if (!completed.has("release")) {
      setStepStatus("release", "processing");
      if (oldUsername && oldUsername !== newUsername) {
        const oldDocRef = doc(db, "usernames", oldUsername);
        const oldDocSnap = await getDoc(oldDocRef);
        if (oldDocSnap.exists()) {
          const oldData = oldDocSnap.data() || {};
          if (oldData.owner_Uid !== uid) {
            throw new Error(t("errOwnerMismatch"));
          }
          await deleteDoc(oldDocRef);
        }
      }
      completed.add("release");
      persist();
      setStepStatus("release", "completed");
    }

    // Step 6: Complete
    setStepStatus("complete", "processing");
    state.currentUsername = newUsername;
    state.mode = "update";
    clearPendingOp(uid);
    setStepStatus("complete", "completed");
    syncModeTexts();
    els.usernameInput.value = "";
    evaluateInputState(false);
    openSuccessModal(t("updatedSuccess"));
  } catch (err) {
    const activeStep = state.steps.find((s) => s.status === "processing") || state.steps[0];
    if (activeStep) {
      setStepStatus(activeStep.id, "error");
    }
    els.progressErrorText.textContent = err?.message || t("errStepFailed");
    els.progressRecoveryBar.classList.remove("is-hidden");
    openErrorModal(err?.message || t("errStepFailed"), () => {
      closeErrorModal();
      resumeCurrentOperation();
    });
  }
}

async function resumeCurrentOperation() {
  if (state.isSubmitting) return;
  const pending = state.pendingOp || loadPendingOp(state.uid);
  if (!pending) return;

  state.isSubmitting = true;
  els.usernameInput.disabled = true;
  updateSubmitButtonState();

  if (!state.steps.length) {
    state.steps = buildStepDefinitions(pending.mode);
  }
  state.steps.forEach((s) => {
    if (s.status === "error") {
      s.status = "pending";
    }
  });
  renderSteps();

  try {
    if (pending.mode === "update") {
      await executeUpdateFlow(pending.targetUsername, pending);
    } else {
      await executeCreationFlow(pending.targetUsername, pending);
    }
  } finally {
    state.isSubmitting = false;
    els.usernameInput.disabled = false;
    updateSubmitButtonState();
  }
}

// Form Submit Handler
async function handleFormSubmit(event) {
  event.preventDefault();
  if (state.isSubmitting || state.isCheckingAvailability) return;

  const fmt = validateUsernameFormat(els.usernameInput.value);
  if (!fmt.isValid) {
    openErrorModal(t(fmt.reasonKey || "errInvalidFormat"));
    return;
  }

  const normalized = fmt.normalized;
  if (state.mode === "update" && state.currentUsername === normalized) {
    openErrorModal(t("errSameAsCurrent"));
    return;
  }

  state.isSubmitting = true;
  els.usernameInput.disabled = true;
  updateSubmitButtonState();
  state.steps = buildStepDefinitions(state.mode);
  renderSteps();

  try {
    if (state.mode === "update") {
      await executeUpdateFlow(normalized, null);
    } else {
      await executeCreationFlow(normalized, null);
    }
  } finally {
    state.isSubmitting = false;
    els.usernameInput.disabled = false;
    updateSubmitButtonState();
  }
}

// Event Listeners
function bindEvents() {
  els.btnLangEn.addEventListener("click", () => applyLanguage("english"));
  els.btnLangBn.addEventListener("click", () => applyLanguage("bangla"));

  els.usernameInput.addEventListener("input", () => {
    evaluateInputState(true);
  });

  els.usernameForm.addEventListener("submit", handleFormSubmit);

  els.btnResumeOperation.addEventListener("click", () => {
    resumeCurrentOperation();
  });

  els.btnRetryGate.addEventListener("click", () => {
    runAccessGate(auth.currentUser);
  });

  els.btnCloseSuccessModal.addEventListener("click", closeSuccessModal);
  els.btnCloseErrorModal.addEventListener("click", closeErrorModal);
  els.btnModalRetry.addEventListener("click", () => {
    if (state.modalRetryAction) {
      const fn = state.modalRetryAction;
      closeErrorModal();
      fn();
    }
  });
}

// Initialize
bindEvents();
applyLanguage(getInitialLanguage());

onAuthStateChanged(auth, (user) => {
  runAccessGate(user);
});
