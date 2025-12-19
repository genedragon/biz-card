/**
 * Validates message text according to business requirements
 * Requirements: 2.3, 2.4
 * 
 * @param {string} text - The message text to validate
 * @returns {{valid: boolean, error?: string}} Validation result
 */
function validateMessage(text) {
  // Check if text is provided and is a string
  if (typeof text !== 'string') {
    return {
      valid: false,
      error: 'Message must be a string'
    };
  }

  // Check for empty string
  if (text.length === 0) {
    return {
      valid: false,
      error: 'Message cannot be empty'
    };
  }

  // Check for whitespace-only strings
  if (text.trim().length === 0) {
    return {
      valid: false,
      error: 'Message cannot contain only whitespace'
    };
  }

  // Check minimum length (1 character after trimming)
  if (text.length < 1) {
    return {
      valid: false,
      error: 'Message must be at least 1 character'
    };
  }

  // Check maximum length (1000 characters)
  if (text.length > 1000) {
    return {
      valid: false,
      error: 'Message cannot exceed 1000 characters'
    };
  }

  // All validations passed
  return {
    valid: true
  };
}

module.exports = { validateMessage };
