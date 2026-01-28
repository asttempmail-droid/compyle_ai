// Navigation Behavior

/**
 * Initialize navigation behavior
 */
export function initNavigation() {
  // Setup scroll-based nav styling
  setupScrollNav()

  // Setup mobile menu toggle
  setupMobileMenu()

  // Setup CTA button behavior
  setupCTAButton()
}

/**
 * Setup navigation scroll behavior (background change on scroll)
 */
function setupScrollNav() {
  const nav = document.querySelector('.main-nav')
  if (!nav) return

  const handleScroll = () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled')
    } else {
      nav.classList.remove('scrolled')
    }
  }

  window.addEventListener('scroll', handleScroll)
  handleScroll() // Initial call
}

/**
 * Setup mobile menu toggle functionality
 */
function setupMobileMenu() {
  const hamburger = document.querySelector('.hamburger')
  const mobileMenu = document.querySelector('.mobile-menu-overlay')
  const menuClose = document.querySelector('.menu-close')
  const mobileLinks = document.querySelectorAll('.mobile-link')

  if (!hamburger || !mobileMenu) return

  // Open mobile menu
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active')
    mobileMenu.classList.toggle('active')

    // Prevent body scroll when menu is open
    if (mobileMenu.classList.contains('active')) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  })

  // Close mobile menu
  menuClose?.addEventListener('click', () => {
    hamburger.classList.remove('active')
    mobileMenu.classList.remove('active')
    document.body.style.overflow = ''
  })

  // Close menu when clicking on a link
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active')
      mobileMenu.classList.remove('active')
      document.body.style.overflow = ''
    })
  })

  // Close menu when clicking outside
  mobileMenu.addEventListener('click', (e) => {
    if (e.target === mobileMenu) {
      hamburger.classList.remove('active')
      mobileMenu.classList.remove('active')
      document.body.style.overflow = ''
    }
  })

  // Close menu on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
      hamburger.classList.remove('active')
      mobileMenu.classList.remove('active')
      document.body.style.overflow = ''
    }
  })
}

/**
 * Setup CTA button behavior (scroll to projects)
 */
function setupCTAButton() {
  const ctaButton = document.querySelector('.cta-button')
  if (!ctaButton) return

  ctaButton.addEventListener('click', () => {
    const projectsSection = document.getElementById('projects')
    if (projectsSection) {
      const navHeight = document.querySelector('.main-nav').offsetHeight
      const targetPosition = projectsSection.offsetTop - navHeight

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      })
    }
  })
}
