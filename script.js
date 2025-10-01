// Smooth scroll animation observer
const observerOptions = {
  threshold: 0.3,
  rootMargin: "0px 0px -100px 0px",
}

// Animate skills on scroll
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const skillCircle = entry.target
      const percent = Number.parseInt(skillCircle.dataset.percent)
      const circle = skillCircle.querySelector(".progress-ring-circle")
      const radius = circle.r.baseVal.value
      const circumference = 2 * Math.PI * radius
      const offset = circumference - (percent / 100) * circumference

      // Add gradient definition to SVG
      const svg = skillCircle.querySelector(".progress-ring")
      if (!svg.querySelector("defs")) {
        const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs")
        const gradient = document.createElementNS("http://www.w3.org/2000/svg", "linearGradient")
        gradient.setAttribute("id", "gradient")
        gradient.setAttribute("x1", "0%")
        gradient.setAttribute("y1", "0%")
        gradient.setAttribute("x2", "100%")
        gradient.setAttribute("y2", "100%")

        const stop1 = document.createElementNS("http://www.w3.org/2000/svg", "stop")
        stop1.setAttribute("offset", "0%")
        stop1.setAttribute("style", "stop-color:#667eea;stop-opacity:1")

        const stop2 = document.createElementNS("http://www.w3.org/2000/svg", "stop")
        stop2.setAttribute("offset", "100%")
        stop2.setAttribute("style", "stop-color:#764ba2;stop-opacity:1")

        gradient.appendChild(stop1)
        gradient.appendChild(stop2)
        defs.appendChild(gradient)
        svg.appendChild(defs)
      }

      circle.style.strokeDasharray = circumference
      circle.style.strokeDashoffset = circumference

      setTimeout(() => {
        circle.style.strokeDashoffset = offset
      }, 100)

      skillObserver.unobserve(entry.target)
    }
  })
}, observerOptions)

// Observe all skill circles
document.querySelectorAll(".skill-circle").forEach((circle) => {
  skillObserver.observe(circle)
})


// Feedback Form Submission
const feedbackForm = document.getElementById("feedbackForm")
const formMessage = document.getElementById("formMessage")

feedbackForm.addEventListener("submit", async (e) => {
  e.preventDefault()

  const submitBtn = feedbackForm.querySelector(".submit-btn")
  const btnText = submitBtn.querySelector(".btn-text")
  const btnLoading = submitBtn.querySelector(".btn-loading")

  // Get form data
  const formData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value,
  }

  // Disable button and show loading
  submitBtn.disabled = true
  btnText.style.display = "none"
  btnLoading.style.display = "inline"
  formMessage.style.display = "none"

  try {
    // Send to Make.com webhook
    const response = await fetch("https://hook.eu2.make.com/ddicvof5lh8m7dk9u23ayn20aymby6b8", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })

    if (response.ok) {
      formMessage.textContent = "Thank you for your feedback! I will get back to you soon."
      formMessage.className = "form-message success"
      feedbackForm.reset()
    } else {
      throw new Error("Failed to send feedback")
    }
  } catch (error) {
    formMessage.textContent = "Oops! Something went wrong. Please try again."
    formMessage.className = "form-message error"
  } finally {
    // Re-enable button
    submitBtn.disabled = false
    btnText.style.display = "inline"
    btnLoading.style.display = "none"
  }
})

// Add fade-in animation on scroll for sections
const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  },
  { threshold: 0.1 },
)

document.querySelectorAll(".section").forEach((section) => {
  section.style.opacity = "0"
  section.style.transform = "translateY(30px)"
  section.style.transition = "opacity 0.8s ease, transform 0.8s ease"
  fadeObserver.observe(section)
})
