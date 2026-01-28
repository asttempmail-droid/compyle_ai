// Contact Form Handling

/**
 * Initialize contact form functionality
 */
export function initContactForm() {
  const form = document.querySelector('.contact-form')
  if (!form) return

  form.addEventListener('submit', handleFormSubmit)

  // Add input validation listeners
  const inputs = form.querySelectorAll('input, textarea')
  inputs.forEach(input => {
    input.addEventListener('blur', () => validateField(input))
    input.addEventListener('input', () => {
      if (input.classList.contains('error')) {
        validateField(input)
      }
    })
  })
}

/**
 * Handle form submission
 * @param {Event} e - Submit event
 */
function handleFormSubmit(e) {
  e.preventDefault()

  const form = e.target
  const formMessage = form.querySelector('.form-message')
  const submitButton = form.querySelector('.submit-button')

  // Validate all fields
  const nameInput = form.querySelector('#name')
  const emailInput = form.querySelector('#email')
  const messageInput = form.querySelector('#message')

  const isNameValid = validateField(nameInput)
  const isEmailValid = validateField(emailInput)
  const isMessageValid = validateField(messageInput)

  if (!isNameValid || !isEmailValid || !isMessageValid) {
    showMessage(formMessage, 'Please fill in all fields correctly.', 'error')
    return
  }

  // Get form data
  const formData = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    message: messageInput.value.trim()
  }

  // Disable submit button
  submitButton.disabled = true
  submitButton.textContent = 'Sending...'

  // Simulate form submission (replace with actual API call)
  setTimeout(() => {
    console.log('Form data:', formData)

    // Show success message
    showMessage(formMessage, 'Thanks! I\'ll get back to you soon.', 'success')

    // Reset form
    form.reset()

    // Re-enable submit button
    submitButton.disabled = false
    submitButton.textContent = 'Send Message'

    // Hide message after 5 seconds
    setTimeout(() => {
      formMessage.style.display = 'none'
    }, 5000)
  }, 1500)
}

/**
 * Validate individual form field
 * @param {HTMLElement} field - Input or textarea element
 * @returns {boolean} - True if valid
 */
function validateField(field) {
  const value = field.value.trim()
  let isValid = true

  // Check if field is empty
  if (value === '') {
    isValid = false
  }

  // Email validation
  if (field.type === 'email') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    isValid = emailRegex.test(value)
  }

  // Update field styling
  if (isValid) {
    field.classList.remove('error')
  } else {
    field.classList.add('error')
  }

  return isValid
}

/**
 * Show form message
 * @param {HTMLElement} messageElement - Message container
 * @param {string} text - Message text
 * @param {string} type - Message type ('success' or 'error')
 */
function showMessage(messageElement, text, type) {
  if (!messageElement) return

  messageElement.textContent = text
  messageElement.className = `form-message ${type}`
  messageElement.style.display = 'block'
}
