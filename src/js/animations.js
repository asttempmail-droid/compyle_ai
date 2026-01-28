// GSAP Scroll Animations

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

/**
 * Initialize GSAP scroll animations
 */
export function initGSAPAnimations() {
  // Animate About section
  animateAboutSection()

  // Animate Projects section
  animateProjectsSection()

  // Animate Skills section
  animateSkillsSection()

  // Animate Contact section
  animateContactSection()
}

/**
 * Animate About section on scroll
 */
function animateAboutSection() {
  const aboutText = document.querySelector('.about-text')
  const aboutVisual = document.querySelector('.about-visual')

  if (aboutText) {
    ScrollTrigger.create({
      trigger: aboutText,
      start: 'top 80%',
      onEnter: () => aboutText.classList.add('visible'),
      once: true
    })
  }

  if (aboutVisual) {
    ScrollTrigger.create({
      trigger: aboutVisual,
      start: 'top 80%',
      onEnter: () => aboutVisual.classList.add('visible'),
      once: true
    })
  }
}

/**
 * Animate Projects section cards with stagger
 */
function animateProjectsSection() {
  const projectCards = document.querySelectorAll('.project-card')

  projectCards.forEach((card, index) => {
    ScrollTrigger.create({
      trigger: card,
      start: 'top 85%',
      onEnter: () => {
        setTimeout(() => {
          card.classList.add('visible')
        }, index * 150) // Stagger delay
      },
      once: true
    })
  })
}

/**
 * Animate Skills section categories and items
 */
function animateSkillsSection() {
  const skillCategories = document.querySelectorAll('.skill-category')

  skillCategories.forEach((category, categoryIndex) => {
    ScrollTrigger.create({
      trigger: category,
      start: 'top 85%',
      onEnter: () => {
        // Animate category container
        setTimeout(() => {
          category.classList.add('visible')

          // Animate individual skill items with stagger
          const skillItems = category.querySelectorAll('.skill-item')
          skillItems.forEach((item, itemIndex) => {
            setTimeout(() => {
              item.classList.add('visible')
            }, itemIndex * 50)
          })
        }, categoryIndex * 100)
      },
      once: true
    })
  })
}

/**
 * Animate Contact section
 */
function animateContactSection() {
  const contactForm = document.querySelector('.contact-form')
  const contactLinks = document.querySelector('.contact-links')

  if (contactForm) {
    ScrollTrigger.create({
      trigger: contactForm,
      start: 'top 80%',
      onEnter: () => contactForm.classList.add('visible'),
      once: true
    })
  }

  if (contactLinks) {
    ScrollTrigger.create({
      trigger: contactLinks,
      start: 'top 85%',
      onEnter: () => contactLinks.classList.add('visible'),
      once: true
    })
  }
}

/**
 * Refresh ScrollTrigger (useful after dynamic content changes)
 */
export function refreshScrollTriggers() {
  ScrollTrigger.refresh()
}
