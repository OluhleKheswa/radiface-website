// RadiFace Interactive JavaScript - Part 3
// Form validation, interactivity, and DOM manipulation

// Form Validation
function validateForm(formData) {
  const errors = []

  if (!formData.firstName || formData.firstName.trim() === "") {
    errors.push("First name is required")
  }

  if (!formData.lastName || formData.lastName.trim() === "") {
    errors.push("Last name is required")
  }

  if (!formData.email || formData.email.trim() === "") {
    errors.push("Email is required")
  } else if (!isValidEmail(formData.email)) {
    errors.push("Please enter a valid email address")
  }

  if (!formData.subject || formData.subject.trim() === "") {
    errors.push("Subject is required")
  }

  if (!formData.message || formData.message.trim() === "") {
    errors.push("Message is required")
  } else if (formData.message.length < 10) {
    errors.push("Message must be at least 10 characters long")
  }

  return errors
}

// Email validation helper
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Handle form submission
function handleFormSubmit(event) {
  event.preventDefault()

  const firstName = document.getElementById("firstName")?.value || ""
  const lastName = document.getElementById("lastName")?.value || ""
  const email = document.getElementById("email")?.value || ""
  const university = document.getElementById("university")?.value || ""
  const subject = document.getElementById("subject")?.value || ""
  const message = document.getElementById("message")?.value || ""

  const formData = { firstName, lastName, email, university, subject, message }
  const errors = validateForm(formData)

  if (errors.length > 0) {
    displayErrorMessage(errors.join("\n"))
    return
  }

  displaySuccessMessage("Thank you! Your message has been sent successfully. We will respond within 24 hours.")
  clearForm()
}

// Display error messages
function displayErrorMessage(message) {
  const messageDiv = document.getElementById("form-message")
  if (messageDiv) {
    messageDiv.innerHTML = `<div class="error-message" style="color: #dc2626; background-color: #fee2e2; border: 1px solid #fca5a5; border-radius: 8px; padding: 12px; margin-bottom: 16px;">${message}</div>`
  }
}

// Display success messages
function displaySuccessMessage(message) {
  const messageDiv = document.getElementById("form-message")
  if (messageDiv) {
    messageDiv.innerHTML = `<div class="success-message" style="color: #059669; background-color: #d1fae5; border: 1px solid #6ee7b7; border-radius: 8px; padding: 12px; margin-bottom: 16px;">${message}</div>`
  }
}

// Clear form fields
function clearForm() {
  const formFields = ["firstName", "lastName", "email", "university", "subject", "message"]
  formFields.forEach((fieldId) => {
    const field = document.getElementById(fieldId)
    if (field) field.value = ""
  })
}

// Smooth scrolling for navigation links
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    })
  })
}

// Toggle mobile navigation menu
function setupMobileMenu() {
  const mobileMenuButton = document.getElementById("mobile-menu-btn")
  const mobileMenu = document.getElementById("mobile-menu")

  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden")
    })
  }
}

// Add interactive hover effects to feature cards
function setupCardInteractivity() {
  const cards = document.querySelectorAll("[data-card]")
  cards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-4px)"
      this.style.transition = "transform 0.3s ease"
    })

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)"
    })
  })
}

// Initialize all interactive features when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  setupSmoothScroll()
  setupMobileMenu()
  setupCardInteractivity()

  // Setup contact form submission
  const contactForm = document.getElementById("contact-form")
  if (contactForm) {
    contactForm.addEventListener("submit", handleFormSubmit)
  }

  // Setup enquiry form submission
  const enquiryForm = document.getElementById("enquiry-form")
  if (enquiryForm) {
    enquiryForm.addEventListener("submit", handleFormSubmit)
  }
})

// Accordion/toggle functionality for FAQ
function setupAccordion() {
  const accordionItems = document.querySelectorAll("[data-accordion]")
  accordionItems.forEach((item) => {
    const toggle = item.querySelector("[data-accordion-toggle]")
    const content = item.querySelector("[data-accordion-content]")

    if (toggle && content) {
      toggle.addEventListener("click", () => {
        const isOpen = content.classList.contains("open")
        content.classList.toggle("open")
        toggle.setAttribute("aria-expanded", !isOpen)
      })
    }
  })
}
