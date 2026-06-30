document.addEventListener("DOMContentLoaded", () => {
  setupTyping();
  setupLineNumbers();
  setupMatrixCanvas();
  setupParticlesCanvas();
  setupNavigation();
  setupRevealAnimations();
  setupCounters();
  setupSkillBars();
  setupCursor();
  setupContactForm();
});

function setupTyping() {
  const items = [
    { selector: "#typing-name", text: "Full Stack Developer" },
    { selector: "#typing-role", text: "Senior Software Engineer" },
    { selector: "#typing-passion", text: "Building scalable web apps" },
  ];

  let delay = 300;
  items.forEach((item) => {
    const element = document.querySelector(item.selector);
    if (!element) return;

    window.setTimeout(() => typeText(element, item.text), delay);
    delay += item.text.length * 55 + 450;
  });
}

function typeText(element, text, index = 0) {
  if (index > text.length) return;

  element.textContent = text.slice(0, index);
  window.setTimeout(() => typeText(element, text, index + 1), 55);
}

function setupLineNumbers() {
  const lineNumberContainer = document.querySelector("#about-lines");
  const codeBlock = document.querySelector(".code-content code");
  if (!lineNumberContainer || !codeBlock) return;

  const lineCount = codeBlock.textContent.split("\n").length;
  lineNumberContainer.textContent = Array.from(
    { length: lineCount },
    (_, index) => index + 1,
  ).join("\n");
}

function setupMatrixCanvas() {
  const canvas = document.querySelector("#matrix-canvas");
  if (!(canvas instanceof HTMLCanvasElement)) return;

  const context = canvas.getContext("2d");
  if (!context) return;

  const characters = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ$#@";
  const fontSize = 14;
  let columns = 0;
  let drops = [];

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    columns = Math.floor(canvas.width / fontSize);
    drops = Array.from({ length: columns }, () => Math.random() * canvas.height);
  };

  const draw = () => {
    context.fillStyle = "rgba(10, 10, 10, 0.08)";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#00ff41";
    context.font = `${fontSize}px Fira Code, monospace`;

    drops.forEach((drop, index) => {
      const character = characters[Math.floor(Math.random() * characters.length)];
      context.fillText(character, index * fontSize, drop * fontSize);

      if (drop * fontSize > canvas.height && Math.random() > 0.975) {
        drops[index] = 0;
      } else {
        drops[index] += 1;
      }
    });
  };

  resize();
  window.addEventListener("resize", resize);
  window.setInterval(draw, 50);
}

function setupParticlesCanvas() {
  const canvas = document.querySelector("#particles-canvas");
  if (!(canvas instanceof HTMLCanvasElement)) return;

  const context = canvas.getContext("2d");
  if (!context) return;

  let particles = [];

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const count = Math.min(Math.floor(window.innerWidth / 18), 90);

    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      radius: Math.random() * 2 + 1,
    }));
  };

  const draw = () => {
    context.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle, index) => {
      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
      if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fillStyle = "rgba(0, 212, 255, 0.55)";
      context.fill();

      for (let nextIndex = index + 1; nextIndex < particles.length; nextIndex += 1) {
        const nextParticle = particles[nextIndex];
        const distance = Math.hypot(
          particle.x - nextParticle.x,
          particle.y - nextParticle.y,
        );

        if (distance < 120) {
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(nextParticle.x, nextParticle.y);
          context.strokeStyle = `rgba(0, 212, 255, ${1 - distance / 120})`;
          context.lineWidth = 0.5;
          context.stroke();
        }
      }
    });

    window.requestAnimationFrame(draw);
  };

  resize();
  window.addEventListener("resize", resize);
  draw();
}

function setupNavigation() {
  const links = Array.from(document.querySelectorAll(".nav-link"));
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href") || ""))
    .filter(Boolean);

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href") || "");
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  const updateActiveLink = () => {
    let current = null;

    for (let index = sections.length - 1; index >= 0; index -= 1) {
      if (sections[index].getBoundingClientRect().top <= 120) {
        current = sections[index];
        break;
      }
    }

    if (!current) return;

    links.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current.id}`);
    });
  };

  updateActiveLink();
  window.addEventListener("scroll", updateActiveLink, { passive: true });
}

function setupRevealAnimations() {
  const elements = document.querySelectorAll(
    ".section-header, .terminal-window, .about-stats, .skill-category, .project-card, .contact-terminal, .contact-info",
  );

  elements.forEach((element) => element.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  elements.forEach((element) => observer.observe(element));
}

function setupCounters() {
  const counters = document.querySelectorAll(".stat-number");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const element = entry.target;
        const target = Number(element.getAttribute("data-target") || "0");
        animateCounter(element, target);
        observer.unobserve(element);
      });
    },
    { threshold: 0.6 },
  );

  counters.forEach((counter) => observer.observe(counter));
}

function animateCounter(element, target) {
  let current = 0;
  const step = Math.max(1, Math.ceil(target / 80));

  const tick = () => {
    current = Math.min(target, current + step);
    element.textContent = String(current);

    if (current < target) {
      window.requestAnimationFrame(tick);
    }
  };

  tick();
}

function setupSkillBars() {
  const skills = document.querySelectorAll(".skill-item");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 },
  );

  skills.forEach((skill) => observer.observe(skill));
}

function setupCursor() {
  const cursor = document.querySelector(".custom-cursor");
  const follower = document.querySelector(".cursor-follower");
  if (!cursor || !follower) return;

  window.addEventListener("mousemove", (event) => {
    cursor.style.transform = `translate(${event.clientX - 6}px, ${event.clientY - 6}px)`;
    follower.style.transform = `translate(${event.clientX - 15}px, ${event.clientY - 15}px)`;
  });
}

function setupContactForm() {
  const form = document.querySelector("#contact-form");
  const response = document.querySelector("#form-response");
  if (!(form instanceof HTMLFormElement) || !response) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = getInputValue("#name");
    const email = getInputValue("#email");
    const subject = getInputValue("#subject");
    const message = getInputValue("#message");

    if (!name || !email || !subject || !message) {
      showFormResponse(response, "Please fill out every field.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showFormResponse(response, "Please enter a valid email address.");
      return;
    }

    showFormResponse(response, "Message prepared successfully. Connect a backend endpoint to send it.");
    form.reset();
  });
}

function sanitizeInput(value) {
  return value.replace(/[<>]/g, "").trim();
}

function getInputValue(selector) {
  const field = document.querySelector(selector);
  return field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement
    ? sanitizeInput(field.value)
    : "";
}

function showFormResponse(element, message) {
  element.textContent = message;
  element.classList.add("show");
}
