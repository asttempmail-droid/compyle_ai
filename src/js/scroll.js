// Smooth Scrolling and Section Detection

/**
 * Initialize smooth scroll behavior
 */
export function initScrollBehavior() {
  // Setup smooth scroll for navigation links
  setupSmoothScroll()

  // Setup section detection with Intersection Observer
  setupSectionDetection()

  // Setup scroll indicator dots
  setupScrollIndicatorDots()
}

/**
 * Setup smooth scrolling for anchor links
 */
function setupSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]')

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault()

      const targetId = link.getAttribute('href')
      if (targetId === '#') return

      const targetSection = document.querySelector(targetId)
      if (!targetSection) return

      // Calculate offset for fixed nav
      const navHeight = document.querySelector('.main-nav').offsetHeight
      const targetPosition = targetSection.offsetTop - navHeight

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      })

      // Close mobile menu if open
      const mobileMenu = document.querySelector('.mobile-menu-overlay')
      if (mobileMenu && mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active')
        document.querySelector('.hamburger').classList.remove('active')
      }
    })
  })
}

/**
 * Setup Intersection Observer for section detection
 */
function setupSectionDetection() {
  const sections = document.querySelectorAll('section[id]')
  const navLinks = document.querySelectorAll('.nav-link')
  const indicatorDots = document.querySelectorAll('.indicator-dot')

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const sectionId = entry.target.getAttribute('id')

        // Update nav links
        navLinks.forEach(link => {
          link.classList.remove('active')
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active')
          }
        })

        // Update indicator dots
        indicatorDots.forEach(dot => {
          dot.classList.remove('active')
          if (dot.getAttribute('data-section') === sectionId) {
            dot.classList.add('active')
          }
        })
      }
    })
  }, observerOptions)

  sections.forEach(section => observer.observe(section))
}

/**
 * Setup scroll indicator dots click behavior
 */
function setupScrollIndicatorDots() {
  const dots = document.querySelectorAll('.indicator-dot')

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const sectionId = dot.getAttribute('data-section')
      const targetSection = document.getElementById(sectionId)

      if (targetSection) {
        const navHeight = document.querySelector('.main-nav').offsetHeight
        const targetPosition = targetSection.offsetTop - navHeight

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        })
      }
    })
  })
}

/**
 * Get current scroll position and progress
 * @returns {Object} - Scroll data
 */
export function getScrollData() {
  const scrollY = window.scrollY
  const windowHeight = window.innerHeight
  const documentHeight = document.documentElement.scrollHeight

  return {
    scrollY,
    windowHeight,
    documentHeight,
    progress: scrollY / (documentHeight - windowHeight)
  }
}
