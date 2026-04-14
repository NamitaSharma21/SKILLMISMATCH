document.addEventListener("DOMContentLoaded", function () {

    // ================= LOGIN =================
    const loginForm = document.querySelector(".login-box form");

    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const username = document.querySelector(".login-box input[type='text']").value.trim();
            const password = document.querySelector(".login-box input[type='password']").value.trim();

            if (username === "" || password === "") {
                alert("Please enter both username and password.");
                return;
            }

            localStorage.setItem("username", username);
            window.location.href = "domain.html";
        });
    }

    // ================= SIGNUP =================
    const signupForm = document.querySelector(".signup-box form");

    if (signupForm) {
        signupForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const username = document.querySelector(".signup-box input[type='text']").value.trim();
            const email = document.querySelector(".signup-box input[type='email']").value.trim();
            const password = document.querySelector(".signup-box input[type='password']").value.trim();

            if (username === "" || email === "" || password === "") {
                alert("Please fill all fields");
                return;
            }

            localStorage.setItem("user", username);
            window.location.href = "login.html";
        });
    }

    // ================= DOMAIN =================
    const select = document.querySelector(".domain-box select");
    const form = document.querySelector(".domain-box form");
    const cards = document.querySelectorAll(".domain-card");

    function normalizeDomain(value) {
        if (value === "web") return "Web Development";
        if (value === "cyber") return "Cybersecurity";
        if (value === "data") return "Data Science";
        if (value === "devops") return "DevOps";
        return value;
    }

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            let value = select.value;

            if (!value) {
                alert("Please select a domain");
                return;
            }

            value = normalizeDomain(value);

            localStorage.setItem("domain", value);
            window.location.href = "roadmap.html";
        });
    }

    if (cards.length > 0) {
        cards.forEach(card => {
            card.addEventListener("click", function () {
                const domain = card.querySelector("h3").innerText;
                localStorage.setItem("domain", domain);
                window.location.href = "roadmap.html";
            });
        });
    }

    // ================= ROADMAP =================
    const domainTitle = document.getElementById("domainTitle");
    const roadmapContent = document.getElementById("roadmapContent");

    if (domainTitle && roadmapContent) {

        let domain = localStorage.getItem("domain");
        domain = normalizeDomain(domain);

        domainTitle.innerText = domain || "Select Domain";

        let content = "";

        if (domain === "Web Development") {
            content = `
                <div class="roadmap-card scroll-animate">HTML Basics</div>
                <div class="roadmap-card scroll-animate">CSS Basics</div>
                <div class="roadmap-card scroll-animate">JavaScript Basics</div>
                <div class="roadmap-card scroll-animate">Mini Projects</div>
            `;
        }

        else if (domain === "Cybersecurity") {
            content = `
                <div class="roadmap-card scroll-animate">Networking Basics</div>
                <div class="roadmap-card scroll-animate">Linux Basics</div>
                <div class="roadmap-card scroll-animate">Ethical Hacking Intro</div>
                <div class="roadmap-card scroll-animate">Tools: Nmap, Wireshark</div>
            `;
        }

        else if (domain === "Data Science") {
            content = `
                <div class="roadmap-card scroll-animate">Python Basics</div>
                <div class="roadmap-card scroll-animate">Statistics Basics</div>
                <div class="roadmap-card scroll-animate">Data Analysis</div>
                <div class="roadmap-card scroll-animate">Machine Learning Intro</div>
            `;
        }

        else if (domain === "DevOps") {
            content = `
                <div class="roadmap-card scroll-animate">Linux</div>
                <div class="roadmap-card scroll-animate">Git & GitHub</div>
                <div class="roadmap-card scroll-animate">CI/CD Basics</div>
                <div class="roadmap-card scroll-animate">Docker Intro</div>
            `;
        }

        else {
            content = `<p>Please select a domain first.</p>`;
        }

        roadmapContent.innerHTML = content;
    }

    // ================= TEST SYSTEM =================
    const formTest = document.querySelector(".test-box form");
    const container = document.getElementById("questionContainer");

    if (formTest && container) {

        let domain = localStorage.getItem("domain");
        domain = normalizeDomain(domain);

        let questions = [];

        if (domain === "Web Development") {
            questions = [
                {
                    q: "Which language structures a webpage?",
                    options: ["HTML", "Python", "C++"],
                    answer: "HTML"
                },
                {
                    q: "CSS is used for?",
                    options: ["Styling", "Logic", "Database"],
                    answer: "Styling"
                }
            ];
        }

        else if (domain === "Cybersecurity") {
            questions = [
                {
                    q: "Tool for network scanning?",
                    options: ["Nmap", "Photoshop", "Excel"],
                    answer: "Nmap"
                },
                {
                    q: "Wireshark is used for?",
                    options: ["Packet Analysis", "Video Editing", "Coding"],
                    answer: "Packet Analysis"
                }
            ];
        }

        else if (domain === "Data Science") {
            questions = [
                {
                    q: "Python is used in?",
                    options: ["Data Science", "Only Web", "Only Games"],
                    answer: "Data Science"
                },
                {
                    q: "ML stands for?",
                    options: ["Machine Learning", "Main Logic", "Math Level"],
                    answer: "Machine Learning"
                }
            ];
        }

        else {
            questions = [
                {
                    q: "Default Question",
                    options: ["Option A", "Option B", "Option C"],
                    answer: "Option A"
                }
            ];
        }

        let finalHTML = "";

        questions.forEach((item, index) => {

            let html = `<div class="question scroll-animate">
                <p>${index + 1}. ${item.q}</p>`;

            item.options.forEach(opt => {
                html += `
                <label>
                    <input type="radio" name="q${index}" value="${opt}">
                    ${opt}
                </label>`;
            });

            html += `</div>`;
            finalHTML += html;
        });

        container.innerHTML = finalHTML;

        formTest.addEventListener("submit", function (e) {
            e.preventDefault();

            let score = 0;

            questions.forEach((item, index) => {
                const selected = document.querySelector(`input[name="q${index}"]:checked`);
                if (selected && selected.value === item.answer) {
                    score++;
                }
            });

            localStorage.setItem("testScore", score);
            window.location.href = "result.html";
        });
    }

    // ================= RESULT =================
    const resultText = document.getElementById("resultText");
    const badge = document.getElementById("badge");

    if (resultText && badge) {

        const score = parseInt(localStorage.getItem("testScore")) || 0;
        const domain = localStorage.getItem("domain");

        if (score >= 2) {
            resultText.innerText = "Good understanding of " + domain;
            badge.innerText = "GOOD";
            badge.className = "strong";
        }
        else if (score === 1) {
            resultText.innerText = "Average understanding of " + domain;
            badge.innerText = "NEED IMPROVEMENT";
            badge.className = "medium";
        }
        else {
            resultText.innerText = "Weak understanding of " + domain;
            badge.innerText = "WEAK";
            badge.className = "weak";
        }
    }

    // ================= SCROLL ANIMATION =================
    const elements = document.querySelectorAll(".scroll-animate");

    if (elements.length > 0) {
        window.addEventListener("scroll", () => {
            elements.forEach(el => {
                const position = el.getBoundingClientRect().top;
                const screenHeight = window.innerHeight;

                if (position < screenHeight - 100) {
                    el.classList.add("show");
                }
            });
        });
    }

});