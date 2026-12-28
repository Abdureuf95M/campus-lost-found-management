/* ==========================================================================
   Client-Side Form Validation Helpers (assets/js/utils/validators.js)
   Reusable pure validation functions for Phase 1 frontend prototypes.
   ========================================================================== */

window.AMUValidators = (() => {
  /**
   * Checks that a text input contains a non-empty value after trimming.
   * @param {string} value
   * @param {string} fieldLabel
   * @returns {{ valid: boolean, message: string }}
   */
  function validateRequired(value, fieldLabel) {
    const trimmed = String(value || "").trim();
    if (!trimmed) {
      return { valid: false, message: `${fieldLabel} is required.` };
    }
    return { valid: true, message: "" };
  }

  /**
   * Checks that an email address is provided and matches standard email syntax.
   * @param {string} value
   * @param {string} [fieldLabel="Email address"]
   * @returns {{ valid: boolean, message: string }}
   */
  function validateEmail(value, fieldLabel = "Email address") {
    const required = validateRequired(value, fieldLabel);
    if (!required.valid) return required;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(value.trim())) {
      return {
        valid: false,
        message: "Please enter a valid email address (e.g., name@amu.edu.et)."
      };
    }
    return { valid: true, message: "" };
  }

  /**
   * Checks that a phone number is provided and contains 9 to 15 digits.
   * Allows optional leading '+' as well as spaces or hyphens.
   * @param {string} value
   * @returns {{ valid: boolean, message: string }}
   */
  function validatePhone(value) {
    const required = validateRequired(value, "Phone number");
    if (!required.valid) return required;

    const trimmed = value.trim();
    const formatPattern = /^\+?[\d\s-]{9,20}$/;
    const digitCount = trimmed.replace(/\D/g, "").length;

    if (!formatPattern.test(trimmed) || digitCount < 9 || digitCount > 15) {
      return {
        valid: false,
        message: "Please enter a valid phone number (9–15 digits, e.g., +251 912 345 678)."
      };
    }
    return { valid: true, message: "" };
  }

  /**
   * Checks that a password is provided and meets the minimum character length.
   * @param {string} value
   * @param {number} [minLength=8]
   * @returns {{ valid: boolean, message: string }}
   */
  function validatePasswordLength(value, minLength = 8) {
    if (!value) {
      return { valid: false, message: "Password is required." };
    }
    if (value.length < minLength) {
      return {
        valid: false,
        message: `Password must be at least ${minLength} characters long.`
      };
    }
    return { valid: true, message: "" };
  }

  /**
   * Checks that password confirmation is provided and matches the password.
   * @param {string} password
   * @param {string} confirmPassword
   * @returns {{ valid: boolean, message: string }}
   */
  function validatePasswordMatch(password, confirmPassword) {
    if (!confirmPassword) {
      return { valid: false, message: "Please confirm your password." };
    }
    if (password !== confirmPassword) {
      return { valid: false, message: "Passwords do not match." };
    }
    return { valid: true, message: "" };
  }

  /**
   * Checks that a required checkbox (such as Terms & Conditions) is checked.
   * @param {boolean} isChecked
   * @param {string} message
   * @returns {{ valid: boolean, message: string }}
   */
  function validateChecked(isChecked, message) {
    if (!isChecked) {
      return { valid: false, message };
    }
    return { valid: true, message: "" };
  }

  /**
   * Checks that one option in a radio button group is selected.
   * @param {NodeListOf<HTMLInputElement>} radioInputs
   * @param {string} message
   * @returns {{ valid: boolean, message: string }}
   */
  function validateRadioSelected(radioInputs, message) {
    const hasSelection = Array.from(radioInputs || []).some((input) => input.checked);
    if (!hasSelection) {
      return { valid: false, message };
    }
    return { valid: true, message: "" };
  }

  /**
   * Checks that a date string is provided and is not in the future.
   * @param {string} value - YYYY-MM-DD date string
   * @param {string} [fieldLabel="Date"]
   * @returns {{ valid: boolean, message: string }}
   */
  function validatePastOrTodayDate(value, fieldLabel = "Date") {
    const required = validateRequired(value, fieldLabel);
    if (!required.valid) return required;

    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    const todayStr = `${yyyy}-${mm}-${dd}`;

    if (value > todayStr) {
      return {
        valid: false,
        message: `${fieldLabel} cannot be in the future.`
      };
    }
    return { valid: true, message: "" };
  }

  /**
   * Validates an uploaded image file's presence (when required), MIME type, and size.
   * @param {File|null|undefined} file
   * @param {{ required?: boolean, maxBytes?: number, allowedTypes?: string[] }} [options]
   * @returns {{ valid: boolean, message: string }}
   */
  function validateImageFile(file, options = {}) {
    const {
      required = false,
      maxBytes = 2 * 1024 * 1024, // 2 MB
      allowedTypes = ["image/jpeg", "image/png", "image/webp"]
    } = options;

    if (!file) {
      if (required) {
        return {
          valid: false,
          message: "Please select a photograph of the found item (JPG, PNG, or WEBP)."
        };
      }
      return { valid: true, message: "" };
    }

    if (!allowedTypes.includes(file.type)) {
      return {
        valid: false,
        message: "Unsupported file format. Please choose a JPG, PNG, or WEBP image."
      };
    }

    if (file.size > maxBytes) {
      const maxMb = (maxBytes / (1024 * 1024)).toFixed(0);
      return {
        valid: false,
        message: `Image file is too large. Maximum allowed size is ${maxMb} MB.`
      };
    }

    return { valid: true, message: "" };
  }

  return {
    validateRequired,
    validateEmail,
    validatePhone,
    validatePasswordLength,
    validatePasswordMatch,
    validateChecked,
    validateRadioSelected,
    validatePastOrTodayDate,
    validateImageFile
  };
})();
