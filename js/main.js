document.addEventListener('DOMContentLoaded', () => {
    // ===== Loader =====
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 800);

    // ===== Cursor Glow Effect =====
    const cursorGlow = document.getElementById('cursor-glow');
    if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
        document.addEventListener('mousemove', (e) => {
            cursorGlow.style.left = e.clientX + 'px';
            cursorGlow.style.top = e.clientY + 'px';
        });
    }

    // ===== Mobile Menu Toggle =====
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('open');
            navLinks.classList.toggle('open');
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('open');
                navLinks.classList.remove('open');
            });
        });
    }

    // ===== Navbar Scroll Effect =====
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ===== Populate Hero =====
    const heroName = document.getElementById('hero-name');
    const heroRole = document.getElementById('hero-role');
    const heroIntro = document.getElementById('hero-intro');
    const resumeBtn = document.getElementById('resume-btn');
    const footerName = document.getElementById('footer-name');
    const codeContent = document.getElementById('code-content');

    heroName.textContent = APP_DATA.name;
    heroRole.textContent = APP_DATA.role;
    heroIntro.textContent = APP_DATA.introduction;
    resumeBtn.href = APP_DATA.resumeLink;
    footerName.textContent = APP_DATA.name;

    // ===== Code Editor Typing Effect =====
    const codeText = `const developer = {
  name: "${APP_DATA.name}",
  role: "${APP_DATA.role}",
  focus: [
    "Backend Development",
    "Java & Spring Boot",
    "REST APIs"
  ],
  passion: "Building scalable solutions"
};`;

    let charIndex = 0;
    function typeCode() {
        if (charIndex < codeText.length) {
            codeContent.innerHTML += codeText.charAt(charIndex);
            charIndex++;
            const delay = codeText.charAt(charIndex - 1) === '\n' ? 80 : 25;
            setTimeout(typeCode, delay);
        }
    }
    typeCode();

    // ===== Populate Projects =====
    const projectsContainer = document.getElementById('projects-container');
    APP_DATA.projects.forEach(project => {
        const card = document.createElement('div');
        card.classList.add('project-card');

        const techTags = project.tech
            .map(t => `<span class="tech-tag">${t}</span>`)
            .join('');

        card.innerHTML = `
            <div class="project-img-wrapper">
                <img src="${project.image}" alt="${project.title}" class="project-img">
            </div>
            <div class="project-info">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-tech">${techTags}</div>
                <a href="${project.link}" target="_blank" class="project-link">
                    View Project <span class="arrow">→</span>
                </a>
            </div>
        `;
        projectsContainer.appendChild(card);
    });

    // ===== Populate Experience =====
    const experienceContainer = document.getElementById('experience-container');
    APP_DATA.experience.forEach(exp => {
        const item = document.createElement('div');
        item.classList.add('experience-item');
        item.innerHTML = `
            <h3>${exp.role}</h3>
            <p class="company">${exp.company}</p>
            <p class="date">${exp.date}</p>
        `;
        experienceContainer.appendChild(item);
    });

    // ===== Populate Skills =====
    const skillsContainer = document.getElementById('skills-container');
    APP_DATA.skills.forEach((skill, index) => {
        const chip = document.createElement('div');
        chip.classList.add('skill-chip');
        chip.innerHTML = `<i class="${skill.icon}"></i> <span>${skill.name}</span>`;
        chip.style.animationDelay = `${index * 0.05}s`;
        skillsContainer.appendChild(chip);
    });

    // ===== Populate Contact =====
    const contactContainer = document.getElementById('contact-container');
    const { email, github, linkedin } = APP_DATA.socialLinks;
    contactContainer.innerHTML = `
        <p>Let's connect! I'm always open to discussing new projects, opportunities, or just having a great conversation.</p>
        <div class="contact-links">
            <a href="${email}" class="contact-link">
                <i class="fa-solid fa-envelope"></i> Email
            </a>
            <a href="${github}" target="_blank" class="contact-link">
                <i class="fa-brands fa-github"></i> GitHub
            </a>
            <a href="${linkedin}" target="_blank" class="contact-link">
                <i class="fa-brands fa-linkedin-in"></i> LinkedIn
            </a>
        </div>
    `;

    // ===== Scroll Reveal Animation =====
    const sections = document.querySelectorAll('section');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active-reveal');
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        section.classList.add('reveal');
        revealObserver.observe(section);
    });

    // ===== Active Navbar Link Highlighting =====
    const allNavLinks = document.querySelectorAll('.nav-links a');
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                allNavLinks.forEach(link => link.classList.remove('active'));
                const id = entry.target.getAttribute('id');
                const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, { threshold: 0.3 });

    sections.forEach(section => {
        navObserver.observe(section);
    });
});