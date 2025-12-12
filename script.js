// Header Scroll Effect
const header = document.getElementById("header")

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 100) {
    header.classList.add("scrolled")
  } else {
    header.classList.remove("scrolled")
  }
})

// Mobile Menu Toggle
const hamburger = document.getElementById("hamburger")
const nav = document.getElementById("nav")

hamburger.addEventListener("click", () => {
  nav.classList.toggle("active")
  hamburger.classList.toggle("active")
})

// Close mobile menu when clicking a link
const navLinks = document.querySelectorAll(".nav-link, .btn-cta, .btn-nav-cta")
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("active")
    hamburger.classList.remove("active")
  })
})

// Typewriter effect for hero title
const typewriterText = document.getElementById("typewriterText")
const cursor = document.getElementById("cursor")
const fullText = "Inteligência que Transforma Redes de Telecom e Processos Corporativos"
let charIndex = 0

function typeWriter() {
  if (charIndex < fullText.length) {
    typewriterText.textContent += fullText.charAt(charIndex)
    charIndex++
    const delay = fullText.charAt(charIndex - 1) === " " ? 40 : Math.random() * 80 + 50
    setTimeout(typeWriter, delay)
  } else {
    setTimeout(() => {
      if (cursor) {
        cursor.classList.add("hidden")
      }
    }, 2000)
  }
}

// Start typewriter when page loads
window.addEventListener("load", () => {
  setTimeout(typeWriter, 1000)
})

// Scroll Animation Observer
const observerOptions = {
  threshold: 0.15,
  rootMargin: "0px 0px -80px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0
      setTimeout(() => {
        entry.target.classList.add("visible")
      }, delay)
      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

// Observe all elements with animation class
document.querySelectorAll(".animate-on-scroll").forEach((el) => {
  observer.observe(el)
})

// Form Submission
const contactForm = document.getElementById("contactForm")

contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  const formData = new FormData(contactForm)
  const data = Object.fromEntries(formData)

  // Create mailto link with form data
  const subject = `Contato do site - ${data.name}`
  const body = `
Nome: ${data.name}
Empresa: ${data.company}
E-mail: ${data.email}
Telefone: ${data.phone}

Mensagem:
${data.message}
    `

  window.location.href = `mailto:carlos.silveira@easytron.com.br?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

  // Reset form
  contactForm.reset()

  // Show success message
  alert("Obrigado pelo contato! Seu cliente de e-mail será aberto para enviar a mensagem.")
})

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      const headerHeight = header.offsetHeight
      const targetPosition = target.offsetTop - headerHeight

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      })
    }
  })
})

// Parallax effect for hero background
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const parallax = document.querySelector(".hero-bg-img")
  if (parallax && window.innerWidth > 768) {
    parallax.style.transform = `translateY(${scrolled * 0.5}px)`
  }
})

// Animate numbers in stats
const animateNumber = (element, target) => {
  let current = 0
  const increment = target / 50
  const timer = setInterval(() => {
    current += increment
    if (current >= target) {
      element.textContent = target + (element.textContent.includes("%") ? "%" : "")
      clearInterval(timer)
    } else {
      element.textContent = Math.floor(current) + (element.textContent.includes("%") ? "%" : "")
    }
  }, 30)
}

// Observe stats section
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const statNumbers = entry.target.querySelectorAll(".stat-number")
        statNumbers.forEach((stat) => {
          const text = stat.textContent
          const number = Number.parseInt(text)
          if (!isNaN(number)) {
            stat.textContent = "0" + (text.includes("%") ? "%" : "")
            animateNumber(stat, number)
          }
        })
        statsObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.5 },
)

const statsGrid = document.querySelector(".stats-grid")
if (statsGrid) {
  statsObserver.observe(statsGrid)
}
