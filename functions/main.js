// main.js
function renderProjects() {
    const grid = document.getElementById("projectsGrid");
    grid.innerHTML = projects.map(project => `
        <div class="project-card">
            <div class="project-image">
                <div class="project-overlay">
                    ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join("")}
                </div>
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tech">
                    ${project.tech.map(t => `<span class="tech-badge">${t}</span>`).join("")}
                </div>
                <div class="project-links">
                    ${project.links.map(link => `
                        <a href="${link.url}" class="project-link ${link.label === "GitHub" ? "project-link-secondary" : "project-link-primary"}">
                            <span>${link.label}</span>
                            <span>${link.icon}</span>
                        </a>
                    `).join("")}
                </div>
            </div>
        </div>
    `).join("");
}

function renderAbout() {
    const aboutContainer = document.getElementById("aboutContainer");

    aboutContainer.innerHTML = `
        <div class="about-grid">
            <div class="profile-section fade-in-left"> 
                <div class="profile-container">
                    <div class="profile-ring"></div>
                    <div class="profile-image">
                        <img src="${aboutData.profileImage}" alt="Profile Image" style="width: 100%; height: 100%; object-fit: cover;">
                    </div>
                </div>
                <div class="stats-grid">
                    <div class="stat-card scale-in">
                        <span class="stat-number">${aboutData.experienceYear}+</span>
                        <span class="stat-label">Years</span>
                    </div>
                    <div class="stat-card scale-in">
                        <span class="stat-number">${aboutData.projectsCount}+</span>
                        <span class="stat-label">Projects</span>
                    </div>
                    <div class="stat-card scale-in">
                        <span class="stat-number">${aboutData.successRate}</span>
                        <span class="stat-label">Success</span>
                    </div>
                </div>
            </div>
            
            <div class="about-content fade-in-right">
                <h2 class="text-gradient">${aboutData.headline}</h2>
                <p class="about-text">
                    ${aboutData.description}
                </p>
                
            <div class="tech-stack">
                ${aboutData.techStack.map(tech => `
                    <div class="tech-item scale-in">
                        <img src="${tech.icon}" alt="${tech.name}" class="tech-icon" />
                        <div class="tech-name">${tech.name}</div>
                        <div class="tech-level">${tech.level}</div>
                    </div>
                `).join("")}
            </div>


            </div>
        </div>
    `;
}

function renderFooter() {
    const footerText = document.getElementById("footerText");
    const socialLinks = document.querySelector(".social-links");

    // Footer text
    footerText.textContent = footerData.text;

    // Social icons
   socialLinks.innerHTML = footerData.socials.map(s => `
    <a href="${s.url}" class="social-link" target="_blank" rel="noopener noreferrer">
        <i class="${s.iconClass}"></i>
    </a>
`).join("");

}

function renderContact() {
    const contactInfo = document.querySelector(".contact-info");
    contactInfo.innerHTML = `
        <h2 class="text-gradient">${contactData.headline}</h2>
        <p class="contact-text">${contactData.description}</p>
        <div class="contact-methods">
            ${contactData.methods.map(m => `
                <div class="contact-method">
         <div class="contact-icon"><i class="${m.iconClass}"></i></div>

                    <div>
                        <div style="font-weight: 600;">${m.label}</div>
                        <div style="color: var(--text-secondary);">
                            ${m.type === "mailto" ? `<a style="text-decoration : none; color : white" href="mailto:${m.value}">${m.value}</a>` : 
                              m.type === "tel" ? `<a style="text-decoration : none; color : white" href="tel:${m.value}">${m.value}</a>` : `<p style="color : white">${m.value}</p>`}
                        </div>
                    </div>
                </div>
            `).join("")}
        </div>
    `;
}

// Form sending using EmailJS (https://www.emailjs.com/)
function handleContactForm() {
    const form = document.getElementById("contactForm");

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const formData = {
            name: form.name.value,
            email: form.email.value,
            subject: form.subject.value,
            message: form.message.value
        };

        // Using EmailJS example
        emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", formData, "YOUR_PUBLIC_KEY")
            .then(() => {
                alert("Message sent successfully! ✨");
                form.reset();
            })
            .catch(err => {
                console.error("Email sending error:", err);
                alert("Failed to send message. Please try again later.");
            });
    });
}



document.addEventListener("DOMContentLoaded", () => {
    renderProjects();
    renderAbout();
    renderContact();
    handleContactForm();
    renderFooter();
});


