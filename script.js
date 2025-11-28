// QA Database for AI Chat
const QA_DATABASE = [
  {
    keywords: ["hello", "hi", "hey", "greetings"],
    answer:
      "Hey there! 👋 I'm Oko's AI Assistant. I'm here to answer questions about Oko's skills, projects, services, and experience. What would you like to know?",
  },
  {
    keywords: ["who", "yourself", "oko", "about", "tell me"],
    answer:
      "I'm Oko Monday Ekaneze, a self-taught Frontend Developer from Cross River State, Nigeria. I'm also a Business Administration & Management student at ISA Mustafa Agwai I Polytechnic in Lafia and a Content Creator. I'm passionate about building clean, usable, and impactful digital experiences that solve real-world problems.",
  },
  {
    keywords: ["skills", "what can you do", "expertise", "technologies"],
    answer:
      "My core frontend skills include:\n\n📌 Frontend: HTML, CSS, Tailwind CSS, JavaScript, React.js\n📌 Learning Backend: Node.js, Express.js, MongoDB\n📌 Creative Skills: UI/UX Design, Logo & Brand Design, Digital Marketing Design, Video Editing\n📌 Tools: Figma, Canva, Photoshop, CapCut\n\nI'm always learning and staying updated with the latest technologies!",
  },
  {
    keywords: ["projects", "portfolio", "work", "done", "created"],
    answer:
      "I've worked on several amazing projects:\n\n✨ Personal portfolio websites\n✨ School project management websites\n✨ Business landing pages for SMEs\n✨ Logo and brand identity packages\n✨ Social media marketing campaigns\n✨ Full branding solutions\n\nEach project is crafted with attention to detail and a focus on delivering real results!",
  },
  {
    keywords: ["services", "what do you offer", "hire", "work together"],
    answer:
      "I offer a complete range of services:\n\n✅ Frontend Development (React, Next.js, HTML, CSS)\n✅ UI/UX Design & Prototyping\n✅ Logo & Brand Identity Design\n✅ Digital Marketing Design\n✅ Full Branding Solutions\n✅ Video Editing & Content Creation\n\nWhether you're a startup, SME, or individual, I can help bring your ideas to life!",
  },
  {
    keywords: ["contact", "email", "phone", "whatsapp", "reach"],
    answer:
      "You can reach me through multiple channels:\n\n📧 Email: ekanezemonday@gmail.com\n📱 WhatsApp: +234 815 593 1801\n\nI'm available for remote collaboration worldwide and typically respond within 24 hours!",
  },
  {
    keywords: ["remote", "location", "where", "based", "work"],
    answer:
      "I'm based in Nigeria, but I work remotely with clients worldwide! No matter where you are, we can collaborate seamlessly using modern tools and communication platforms to bring your projects to life.",
  },
  {
    keywords: ["thanks", "thank you", "appreciate", "help", "great"],
    answer:
      "You're welcome! 😊 Feel free to ask me anything else about Oko's skills, services, or projects. If you'd like to get in touch, reach out via email or WhatsApp!",
  },
]

// Projects Data
const projectsData = [
  {
    title: "Personal Portfolio Website",
    description: "A modern, responsive portfolio website showcasing projects and skills",
    image: "/modern-portfolio-website.jpg",
    tags: ["React", "Tailwind CSS", "Next.js"],
    links: { live: "#", github: "#" },
  },
  {
    title: "School Project Management",
    description: "Frontend for a collaborative project management tool for students",
    image: "/project-management-app.jpg",
    tags: ["React", "JavaScript", "CSS"],
    links: { live: "#", github: "#" },
  },
  {
    title: "Business Landing Pages",
    description: "Professional landing pages for SMEs with modern design",
    image: "/professional-business-landing-page.jpg",
    tags: ["HTML", "CSS", "JavaScript"],
    links: { live: "#", github: "#" },
  },
  {
    title: "Brand Identity Package",
    description: "Logo and brand identity design for a tech startup",
    image: "/brand-identity-logo-design.jpg",
    tags: ["Figma", "Design"],
    links: { live: "#", github: "#" },
  },
  {
    title: "Social Media Campaign",
    description: "Creative digital marketing designs for social platforms",
    image: "/social-media-marketing-design.jpg",
    tags: ["Canva", "Creative"],
    links: { live: "#", github: "#" },
  },
  {
    title: "E-Commerce Store",
    description: "Responsive e-commerce frontend with modern UI",
    image: "/ecommerce-store-product-page.jpg",
    tags: ["React", "Tailwind", "Next.js"],
    links: { live: "#", github: "#" },
  },
]

// FAQ Data
const faqData = [
  {
    question: "Why web development?",
    answer:
      "Because I love turning ideas into real interactive experiences. There's something magical about creating something that people can see, touch, and interact with online.",
  },
  {
    question: "Do you work remotely?",
    answer:
      "Yes, absolutely! I work with clients worldwide. Remote collaboration allows me to serve amazing projects regardless of location.",
  },
  {
    question: "Can you handle full branding for businesses?",
    answer:
      "I offer complete branding solutions including design, website development, and online presence strategy to help businesses stand out.",
  },
  {
    question: "What's your turnaround time?",
    answer:
      "Turnaround time depends on project scope. Simple projects typically take 1-2 weeks, while complex ones may take 3-4 weeks. I'll provide a detailed timeline during our consultation.",
  },
  {
    question: "Do you provide ongoing support?",
    answer:
      "Yes! I offer post-launch support and maintenance packages to ensure your digital presence stays up-to-date and performs optimally.",
  },
  {
    question: "How do you price projects?",
    answer:
      "I offer flexible pricing based on project scope and requirements. Contact me for a free consultation to discuss your project and get a custom quote.",
  },
]

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  initializeNavigation()
  renderProjects()
  renderFAQ()
  initializeContactForm()
  initializeChat()
})

// Navigation
function initializeNavigation() {
  const menuToggle = document.getElementById("menuToggle")
  const mobileMenu = document.getElementById("mobileMenu")
  const menuBackdrop = document.getElementById("menuBackdrop")
  const menuIcon = document.querySelector(".menu-icon")
  const closeIcon = document.querySelector(".close-icon")
  const mobileLinks = document.querySelectorAll(".mobile-menu-link")

  function closeMenu() {
    mobileMenu.classList.add("hidden")
    menuIcon.classList.remove("hidden")
    closeIcon.classList.add("hidden")
  }

  menuToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden")
    menuIcon.classList.toggle("hidden")
    closeIcon.classList.toggle("hidden")
  })

  menuBackdrop.addEventListener("click", closeMenu)

  mobileLinks.forEach((link) => {
    link.addEventListener("click", closeMenu)
  })

  // Navbar scroll effect
  window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar")
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled")
    } else {
      navbar.classList.remove("scrolled")
    }
  })

  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({ behavior: "smooth" })
      }
    })
  })
}

// Render Projects
function renderProjects() {
  const projectsGrid = document.getElementById("projectsGrid")
  projectsGrid.innerHTML = projectsData
    .map(
      (project) => `
        <div class="project-card">
            <div class="project-image">
                <img src="${project.image}" alt="${project.title}">
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tags">
                    ${project.tags.map((tag) => `<span class="project-tag">${tag}</span>`).join("")}
                </div>
            </div>
        </div>
    `,
    )
    .join("")
}

// Render FAQ
function renderFAQ() {
  const faqContainer = document.getElementById("faqContainer")
  faqContainer.innerHTML = faqData
    .map(
      (faq, idx) => `
        <button class="faq-item faq-question" onclick="toggleFAQ(${idx})">
            <span>${faq.question}</span>
            <svg class="faq-toggle" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
        </button>
        <div class="faq-answer" id="faq-${idx}">
            <div class="faq-answer-text">${faq.answer}</div>
        </div>
    `,
    )
    .join("")

  // Open first FAQ by default
  if (faqData.length > 0) {
    toggleFAQ(0)
  }
}

function toggleFAQ(index) {
  const answer = document.getElementById(`faq-${index}`)
  const question = answer.previousElementSibling
  const toggle = question.querySelector(".faq-toggle")

  // Close all other FAQs
  document.querySelectorAll(".faq-answer").forEach((item, i) => {
    if (i !== index) {
      item.classList.remove("open")
      item.previousElementSibling.querySelector(".faq-toggle").classList.remove("open")
    }
  })

  answer.classList.toggle("open")
  toggle.classList.toggle("open")
}

// Contact Form
function initializeContactForm() {
  const contactForm = document.getElementById("contactForm")
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    const formData = {
      name: contactForm.querySelector('input[name="name"]').value,
      email: contactForm.querySelector('input[name="email"]').value,
      subject: contactForm.querySelector('input[name="subject"]').value,
      message: contactForm.querySelector('textarea[name="message"]').value,
    }

    // Simulate form submission
    const submitBtn = contactForm.querySelector('button[type="submit"]')
    submitBtn.disabled = true
    document.getElementById("submitText").textContent = "Sending..."

    setTimeout(() => {
      showSuccessPopup(formData.name)
      contactForm.reset()
      submitBtn.disabled = false
      document.getElementById("submitText").textContent = "Send Message"
    }, 1000)
  })
}

function showSuccessPopup(clientName) {
  const popup = document.getElementById("successPopup")
  document.getElementById("clientNameDisplay").textContent = clientName
  popup.classList.remove("hidden")
}

function closeSuccessPopup() {
  document.getElementById("successPopup").classList.add("hidden")
}

// AI Chat
function initializeChat() {
  const chatToggle = document.getElementById("chatToggle")
  const chatWindow = document.getElementById("chatWindow")
  const chatForm = document.getElementById("chatForm")
  const chatInput = document.getElementById("chatInput")
  const chatMessages = document.getElementById("chatMessages")
  const chatIcon = chatToggle.querySelector(".chat-icon")
  const closeIcon = chatToggle.querySelector(".close-icon")

  chatToggle.addEventListener("click", () => {
    chatWindow.classList.toggle("open")
    chatIcon.classList.toggle("hidden")
    closeIcon.classList.toggle("hidden")
    if (chatWindow.classList.contains("open")) {
      chatInput.focus()
    }
  })

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault()
    const message = chatInput.value.trim()

    if (!message) return

    // Add user message
    addChatMessage(message, "user")
    chatInput.value = ""

    // Simulate bot response delay
    setTimeout(() => {
      const botResponse = findAnswer(message)
      addChatMessage(botResponse, "bot")
    }, 500)
  })

  function addChatMessage(text, sender) {
    const messageDiv = document.createElement("div")
    messageDiv.className = `chat-message ${sender}`
    messageDiv.innerHTML = `<div class="chat-message-content">${text}</div>`
    chatMessages.appendChild(messageDiv)
    chatMessages.scrollTop = chatMessages.scrollHeight
  }

  function findAnswer(userText) {
    const lowerText = userText.toLowerCase()

    for (const qa of QA_DATABASE) {
      if (qa.keywords.some((keyword) => lowerText.includes(keyword))) {
        return qa.answer
      }
    }

    return "That's a great question! I might not have a specific answer for that, but feel free to reach out directly to Oko at ekanezemonday@gmail.com or WhatsApp +234 815 593 1801. They'd love to chat with you about your project!"
  }
}

// Scroll to top on page load
window.scrollTo(0, 0)
