

/// projects.js
let projects = [
    {
        title: "EcoTracker - Sustainability App",
        description: "A comprehensive Flutter application that helps users track their environmental impact with real-time analytics, social features, and gamification elements.",
        tags: ["Featured", "Mobile"],
        tech: ["Flutter", "Firebase", "Charts", "Bloc"],
        links: [
            { label: "Live Demo", icon: "🔗", url: "#" },
            { label: "GitHub", icon: "📂", url: "#" }
        ]
    },
    {
        title: "TaskFlow - Project Management API",
        description: "Scalable REST API built with Laravel featuring real-time notifications, team collaboration tools, and advanced analytics dashboard.",
        tags: ["Backend", "API"],
        tech: ["Laravel", "PostgreSQL", "Redis", "WebSocket"],
        links: [
            { label: "Documentation", icon: "📖", url: "#" },
            { label: "GitHub", icon: "📂", url: "#" }
        ]
    }
    // ... add more
];

// about.js
let aboutData = {
    experienceYear: 1,
    projectsCount: projects.length,
    successRate: "100%",
    headline: "Crafting Digital Experiences",
    description: `
        I'm a passionate developer specializing in creating seamless mobile and web applications. 
        With expertise in Flutter, Laravel, and modern fullstack technologies, I transform ideas 
        into powerful, scalable solutions that users love.
    `,
    profileImage: "./img/profile.png",
    techStack: [
        { icon: "https://cdn.simpleicons.org/flutter/02569B", name: "Flutter", level: "Advanced" },
        { icon: "https://cdn.simpleicons.org/laravel/FF2D20", name: "Laravel", level: "Advanced" },
        { icon: "https://cdn.simpleicons.org/postgresql/316192", name: "PostgreSQL", level: "Intermediate" },
        { icon: "https://cdn.simpleicons.org/firebase/FFCA28", name: "Firebase", level: "Intermediate" },
        { icon: "https://cdn.simpleicons.org/next.js/000000", name: "Next.js", level: "Expected" },
        { icon: "https://cdn.simpleicons.org/docker/2496ED", name: "Docker", level: "Intermediate" }
    ]
};



// footer.js
let footerData = {
    text: "© 2025 Bhone Thit. Crafted with passion and cutting-edge technology ✨",
    socials: [
        { iconClass: "fab fa-github", url: "https://github.com/yourusername" },
        { iconClass: "fab fa-linkedin", url: "https://linkedin.com/in/yourusername" },
        { iconClass: "fab fa-twitter", url: "https://twitter.com/yourusername" },
        // { iconClass: "fab fa-instagram", url: "https://instagram.com/yourusername" }
    ]
};

// contact.js
let contactData = {
    headline: "Let's Create Something Amazing",
    description: `
        Ready to bring your ideas to life? I'm always excited to work on innovative projects 
        and collaborate with forward-thinking teams. Let's discuss your next big idea!
    `,
methods: [
    { iconClass: "fas fa-envelope", label: "Email", value: "alex@example.com", type: "mailto" },
    { iconClass: "fas fa-phone", label: "Phone", value: "+1 (555) 123-4567", type: "tel" },
    { iconClass: "fas fa-map-marker-alt", label: "Location", value: "San Francisco, CA", type: "text" }
]

};


