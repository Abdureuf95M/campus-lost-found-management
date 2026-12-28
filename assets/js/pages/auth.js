/* ==========================================================================
   Authentication Pages Prototype Script (assets/js/pages/auth.js)
   Handles client-side validation and show/hide password toggles on
   login.html and register.html.
   NOTE: Phase 1 frontend prototype only — no authentication, sessions,
   or localStorage/sessionStorage persistence is performed.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initPasswordToggles();
  initForgotPasswordPlaceholder();
  initLoginForm();
  initRegisterForm();
});

/**
 * Attaches click handlers to all show/hide password toggle buttons.
 */
function initPasswordToggles() {
  const toggleButtons = document.querySelectorAll("[data-toggle-password]");

  toggleButtons.forEach((button) => {
    const targetId = button.getAttribute("data-toggle-password");
    const input = document.getElementById(targetId);
    if (!input) return;

    button.addEventListener("click", () => {
      const isHidden = input.type === "password";
      input.type = isHidden ? "text" : "password";
      button.textContent = isHidden ? "Hide" : "Show";
      button.setAttribute("aria-pressed", String(isHidden));
      button.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
    });
  });
}

/**
 * Displays an informational notice when the placeholder "Forgot password?"
 * link is clicked in Phase 1.
 */
function initForgotPasswordPlaceholder() {
  const forgotLink = document.getElementById("forgot-password-link");
  const feedbackEl = document.getElementById("login-feedback");
  if (!forgotLink || !feedbackEl) return;

  forgotLink.addEventListener("click", (event) => {
    event.preventDefault();
    showFormFeedback(
      feedbackEl,
      "info",
      "Password recovery is a placeholder link in Phase 1. Backend email reset will be implemented in Phase 2 with PHP and MySQL."
    );
  });
}

/**
 * Applies or clears an inline validation error on a form control.
 * @param {HTMLElement|null} inputEl
 * @param {HTMLElement|null} errorEl
 * @param {string} message
 */
function setFieldError(inputEl, errorEl, message) {
  if (inputEl) {
    inputEl.classList.toggle("is-invalid", Boolean(message));
    if (message) {
      inputEl.setAttribute("aria-invalid", "true");
    } else {
      inputEl.removeAttribute("aria-invalid");
    }
  }
  if (errorEl) {
    errorEl.textContent = message;
  }
}

/**
 * Renders a prototype feedback banner above the form.
 * @param {HTMLElement|null} containerEl
 * @param {"error"|"valid"|"info"} type
 * @param {string} message
 */
function showFormFeedback(containerEl, type, message) {
  if (!containerEl) return;

  if (!message) {
    containerEl.innerHTML = "";
    containerEl.hidden = true;
    return;
  }

  containerEl.hidden = false;
  containerEl.className = `notice-banner notice-banner--${type}`;
  containerEl.setAttribute("role", type === "error" ? "alert" : "status");
  containerEl.textContent = message;
}

/**
 * Initializes client-side validation for login.html.
 */
function initLoginForm() {
  const form = document.getElementById("login-form");
  if (!form || !window.AMUValidators) return;

  const V = window.AMUValidators;
  const emailInput = document.getElementById("login-email");
  const passwordInput = document.getElementById("login-password");
  const emailError = document.getElementById("login-email-error");
  const passwordError = document.getElementById("login-password-error");
  const feedbackEl = document.getElementById("login-feedback");

  const validateEmailField = () => {
    const result = V.validateEmail(emailInput.value, "Email");
    setFieldError(emailInput, emailError, result.message);
    return result.valid;
  };

  const validatePasswordField = () => {
    const result = V.validatePasswordLength(passwordInput.value, 8);
    setFieldError(passwordInput, passwordError, result.message);
    return result.valid;
  };

  emailInput.addEventListener("blur", validateEmailField);
  passwordInput.addEventListener("blur", validatePasswordField);

  emailInput.addEventListener("input", () => {
    if (emailInput.classList.contains("is-invalid")) validateEmailField();
  });
  passwordInput.addEventListener("input", () => {
    if (passwordInput.classList.contains("is-invalid")) validatePasswordField();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const isEmailValid = validateEmailField();
    const isPasswordValid = validatePasswordField();

    if (!isEmailValid || !isPasswordValid) {
      showFormFeedback(
        feedbackEl,
        "error",
        "Please fix the highlighted fields before continuing."
      );
      if (!isEmailValid) {
        emailInput.focus();
      } else {
        passwordInput.focus();
      }
      return;
    }

    callAuth("login", { email: emailInput.value, password: passwordInput.value }, feedbackEl, (data) => {
      window.location.href = data.role === "admin" ? "admin/dashboard.html" : "dashboard.html";
    });
  });
}

/**
 * Initializes client-side validation for register.html.
 */
function initRegisterForm() {
  const form = document.getElementById("register-form");
  if (!form || !window.AMUValidators) return;

  const V = window.AMUValidators;
  const fullNameInput = document.getElementById("reg-fullname");
  const emailInput = document.getElementById("reg-email");
  const phoneInput = document.getElementById("reg-phone");
  const passwordInput = document.getElementById("reg-password");
  const confirmInput = document.getElementById("reg-confirm-password");
  const termsCheckbox = document.getElementById("reg-terms");
  const accountTypeRadios = form.querySelectorAll('input[name="account_type"]');

  const fullNameError = document.getElementById("reg-fullname-error");
  const emailError = document.getElementById("reg-email-error");
  const phoneError = document.getElementById("reg-phone-error");
  const accountTypeError = document.getElementById("reg-account-type-error");
  const passwordError = document.getElementById("reg-password-error");
  const confirmError = document.getElementById("reg-confirm-password-error");
  const termsError = document.getElementById("reg-terms-error");
  const feedbackEl = document.getElementById("register-feedback");

  const validators = {
    fullName: () => {
      const res = V.validateRequired(fullNameInput.value, "Full name");
      setFieldError(fullNameInput, fullNameError, res.message);
      return res.valid;
    },
    email: () => {
      const res = V.validateEmail(emailInput.value, "University email");
      setFieldError(emailInput, emailError, res.message);
      return res.valid;
    },
    phone: () => {
      const res = V.validatePhone(phoneInput.value);
      setFieldError(phoneInput, phoneError, res.message);
      return res.valid;
    },
    accountType: () => {
      const res = V.validateRadioSelected(
        accountTypeRadios,
        "Please select Student or Staff."
      );
      setFieldError(null, accountTypeError, res.message);
      return res.valid;
    },
    password: () => {
      const res = V.validatePasswordLength(passwordInput.value, 8);
      setFieldError(passwordInput, passwordError, res.message);
      return res.valid;
    },
    confirmPassword: () => {
      const res = V.validatePasswordMatch(passwordInput.value, confirmInput.value);
      setFieldError(confirmInput, confirmError, res.message);
      return res.valid;
    },
    terms: () => {
      const res = V.validateChecked(
        termsCheckbox.checked,
        "You must agree to the campus platform terms and conditions."
      );
      setFieldError(termsCheckbox, termsError, res.message);
      return res.valid;
    }
  };

  fullNameInput.addEventListener("blur", validators.fullName);
  emailInput.addEventListener("blur", validators.email);
  phoneInput.addEventListener("blur", validators.phone);
  passwordInput.addEventListener("blur", () => {
    validators.password();
    if (confirmInput.value) validators.confirmPassword();
  });
  confirmInput.addEventListener("blur", validators.confirmPassword);

  fullNameInput.addEventListener("input", () => {
    if (fullNameInput.classList.contains("is-invalid")) validators.fullName();
  });
  emailInput.addEventListener("input", () => {
    if (emailInput.classList.contains("is-invalid")) validators.email();
  });
  phoneInput.addEventListener("input", () => {
    if (phoneInput.classList.contains("is-invalid")) validators.phone();
  });
  passwordInput.addEventListener("input", () => {
    if (passwordInput.classList.contains("is-invalid")) validators.password();
    if (confirmInput.value) validators.confirmPassword();
  });
  confirmInput.addEventListener("input", () => {
    if (confirmInput.classList.contains("is-invalid") || confirmInput.value) {
      validators.confirmPassword();
    }
  });
  accountTypeRadios.forEach((radio) => {
    radio.addEventListener("change", validators.accountType);
  });
  termsCheckbox.addEventListener("change", validators.terms);

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const results = [
      { valid: validators.fullName(), focusEl: fullNameInput },
      { valid: validators.email(), focusEl: emailInput },
      { valid: validators.phone(), focusEl: phoneInput },
      { valid: validators.accountType(), focusEl: accountTypeRadios[0] },
      { valid: validators.password(), focusEl: passwordInput },
      { valid: validators.confirmPassword(), focusEl: confirmInput },
      { valid: validators.terms(), focusEl: termsCheckbox }
    ];

    const firstInvalid = results.find((item) => !item.valid);
    if (firstInvalid) {
      showFormFeedback(
        feedbackEl,
        "error",
        "Please correct the errors below before continuing."
      );
      if (firstInvalid.focusEl) firstInvalid.focusEl.focus();
      return;
    }

    callAuth("register", {
      full_name: fullNameInput.value,
      email: emailInput.value,
      phone: phoneInput.value,
      account_type: form.querySelector('input[name="account_type"]:checked').value,
      password: passwordInput.value
    }, feedbackEl, () => {
      window.location.href = "login.html";
    });
  });
}

/** Sends login/register data to the PHP API and shows any error. */
async function callAuth(action, body, feedbackEl, onSuccess) {
  try {
    const res = await fetch(`api/auth.php?action=${action}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const data = await res.json();
    if (!res.ok) return showFormFeedback(feedbackEl, "error", data.error);
    onSuccess(data);
  } catch (err) {
    showFormFeedback(feedbackEl, "error", "Could not reach the server. Please try again.");
  }
}
