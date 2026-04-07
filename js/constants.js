// Faraz Pasha's Portfolio Constants
const APP_DATA = {
    name: "Faraz Pasha",
    role: "Software Developer",
    introduction: "I'm a Software Developer specializing in backend development with Java and Spring Boot. Recent Computer Science graduate (VTU, 2025) with hands-on experience from a Full Stack Development internship at Eunoia Labs, Bangalore. Passionate about building scalable, clean code and solving real-world problems.",
    resumeLink: "js/Faraz Pasha – Resume.pdf",
    socialLinks: {
        email: "mailto:farazpasha098@gmail.com",
        linkedin: "https://linkedin.com/in/faraz-pasha-j127",
        github: "https://github.com/Faraz0127"
    },
    projects: [
        {
            title: "Money Manager",
            description: "Full-stack personal finance tracking application with secure user authentication and role-based access control. Built RESTful APIs for income/expense management with Spring Boot. Migrated from MySQL to PostgreSQL for cloud deployment. Deployed on Render (backend) and Netlify (frontend) with Cloudflare domain routing.",
            tech: ["Spring Boot", "REST API", "React", "PostgreSQL", "Tailwind CSS"],
            link: "https://personal-wallet-tracker.netlify.app/",
            image: "images/money-manager.png"
        },
        {
            title: "Quiz Application",
            description: "Backend-driven quiz platform using Spring Boot with RESTful endpoints for quiz creation, retrieval, and scoring. Structured with layered architecture (Controller, Service, Repository) following MVC best practices. Integrated MySQL for data persistence and tested with Postman.",
            tech: ["Spring Boot", "REST API", "Java", "MySQL"],
            link: "https://quizapp-for-programmers.netlify.app/",
            image: "images/quiz-app.png"
        },
        {
            title: "Student Management System",
            description: "Console-based CRUD application for managing student records. Demonstrates strong OOP principles including abstract classes, encapsulation, and inheritance. Built with Java Collections (ArrayList) for data storage with robust input validation and exception handling.",
            tech: ["Core Java", "OOP", "Collections", "Iterator"],
            link: "https://github.com/Faraz0127/student-management-system-java",
            image: "images/student-system.png"
        }
    ],
    experience: [
        {
            role: "Full Stack Development Intern",
            company: "Eunoia Labs",
            date: "September 2024 - December 2024",
            certificateLink: ""
        }
    ],
    skills: [
        { name: "Java", icon: "fa-brands fa-java" },
        { name: "Spring Boot", icon: "fa-solid fa-leaf" },
        { name: "REST APIs", icon: "fa-solid fa-plug" },
        { name: "JavaScript", icon: "fa-brands fa-js" },
        { name: "React", icon: "fa-brands fa-react" },
        { name: "MySQL", icon: "fa-solid fa-database" },
        { name: "PostgreSQL", icon: "fa-solid fa-database" },
        { name: "Git", icon: "fa-brands fa-git-alt" },
        { name: "HTML5", icon: "fa-brands fa-html5" },
        { name: "CSS3", icon: "fa-brands fa-css3-alt" }
    ]
};