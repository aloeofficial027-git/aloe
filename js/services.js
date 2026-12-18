
/* ==========================================
   ALOE DIGITAL SOLUTION
   COMPLETE SERVICE PAGE ENGINE
========================================== */

"use strict";

const motionPreference = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


/* ==========================================
   01. WEBSITE INITIALIZATION
========================================== */

function initializeServicePage() {

    const modules = [

        initializeFactoryBackground,

        initializeFactoryInteraction,

        initializeFloatingGallery,

        initializeStatistics,

        initializeScrollAnimations,

        initializePricingCards,

        initializeNavigation,

        initializeFAQ

    ];

    modules.forEach(function (initialize) {

        try {

            initialize();

        } catch (error) {

            console.error(
                "ALOE MODULE ERROR:",
                initialize.name,
                error
            );

        }

    });

    console.log("ALOE SERVICE SYSTEM ONLINE");

}


/* ==========================================
   02. FACTORY PARTICLE BACKGROUND
========================================== */

function initializeFactoryBackground() {

    const canvas =
        document.getElementById("serviceCanvas");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width = 0;
    let height = 0;

    let visible = true;

    const particles = [];

    const particleCount =
        window.innerWidth < 700 ? 80 : 200;

    for (let i = 0; i < particleCount; i++) {

        particles.push({

            x: Math.random(),

            y: Math.random(),

            radius: Math.random() * 1.8 + 0.3,

            speed: Math.random() * 0.015 + 0.005,

            opacity: Math.random() * 0.7 + 0.1,

            phase: Math.random() * Math.PI * 2

        });

    }

    function resize() {

        const rect = canvas.getBoundingClientRect();

        width = rect.width;

        height = rect.height;

        const dpr = Math.min(
            window.devicePixelRatio || 1,
            2
        );

        canvas.width = Math.round(width * dpr);

        canvas.height = Math.round(height * dpr);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    }

    resize();

    window.addEventListener("resize", resize);

    if ("ResizeObserver" in window) {

        new ResizeObserver(resize).observe(canvas);

    }

    if ("IntersectionObserver" in window) {

        new IntersectionObserver(function (entries) {

            visible = entries[0].isIntersecting;

        }).observe(canvas);

    }

    let previousTime = performance.now();

    function animate(time) {

        requestAnimationFrame(animate);

        const delta = Math.min(
            (time - previousTime) / 1000,
            0.05
        );

        previousTime = time;

        if (!visible || document.hidden) return;

        if (!width || !height) return;

        ctx.clearRect(0, 0, width, height);

        particles.forEach(function (particle) {

            if (!motionPreference.matches) {

                particle.y -= particle.speed * delta;

                if (particle.y < 0) {

                    particle.y = 1;

                    particle.x = Math.random();

                }

            }

            const opacity = motionPreference.matches

                ? particle.opacity

                : particle.opacity * (
                    0.7 +
                    Math.sin(
                        time * 0.001 + particle.phase
                    ) * 0.3
                );

            ctx.beginPath();

            ctx.arc(

                particle.x * width,

                particle.y * height,

                particle.radius,

                0,

                Math.PI * 2

            );

            ctx.fillStyle =
                `rgba(131,234,163,${opacity})`;

            ctx.fill();

        });

    }

    requestAnimationFrame(animate);

}


/* ==========================================
   03. INTERACTIVE 3D WEBSITE FACTORY
========================================== */

function initializeFactoryInteraction() {

    const hero =
        document.querySelector(".service-hero");

    const factory =
        document.querySelector(".factory-visual");

    if (!hero || !factory) return;

    factory.style.transition =
        "transform 0.35s ease-out";

    factory.style.transformStyle =
        "preserve-3d";

    hero.addEventListener(
        "pointermove",
        function (event) {

            if (motionPreference.matches) return;

            if (event.pointerType === "touch") return;

            const rect = hero.getBoundingClientRect();

            if (!rect.width || !rect.height) return;

            const x =

                (event.clientX - rect.left)
                / rect.width - 0.5;

            const y =

                (event.clientY - rect.top)
                / rect.height - 0.5;

            factory.style.transform = `

                perspective(1200px)

                rotateX(${-y * 15}deg)

                rotateY(${x * 20}deg)

            `;

        }
    );

    hero.addEventListener(
        "pointerleave",
        function () {

            factory.style.transform =
                "perspective(1200px) rotateX(0deg) rotateY(0deg)";

        }
    );

    motionPreference.addEventListener(
        "change",
        function () {

            if (motionPreference.matches) {

                factory.style.transform = "none";

            }

        }
    );

}


/* ==========================================
   04. PROJECT DATABASE
========================================== */

const aloeProjects = [

    {

        name: "Business Website",

        headline: "Grow Your Business.",

        description:
            "A sample modern business website designed to showcase services and establish a professional digital identity.",

        client: "Not added",

        price: "Not added",

        duration: "Not added",

        status: "Sample concept",

        technologies: [

            "HTML",

            "CSS",

            "JavaScript"

        ],

        image: "",

        url: ""

    },

    {

        name: "Portfolio Website",

        headline: "Beyond Ordinary.",

        description:
            "A sample interactive portfolio showcasing professional skills, achievements and creative projects.",

        client: "Not added",

        price: "Not added",

        duration: "Not added",

        status: "Sample concept",

        technologies: [

            "HTML",

            "CSS",

            "JavaScript"

        ],

        image: "",

        url: ""

    },

    {

        name: "E-Commerce Website",

        headline: "Shop The Future.",

        description:
            "A sample digital storefront featuring modern product displays and a responsive shopping interface.",

        client: "Not added",

        price: "Not added",

        duration: "Not added",

        status: "Sample concept",

        technologies: [

            "HTML",

            "CSS",

            "JavaScript"

        ],

        image: "",

        url: ""

    },

    {

        name: "3D Interactive Website",

        headline: "Enter A New Dimension.",

        description:
            "A sample immersive website featuring three-dimensional visuals and interactive digital experiences.",

        client: "Not added",

        price: "Not added",

        duration: "Not added",

        status: "Sample concept",

        technologies: [

            "CSS 3D",

            "JavaScript",

            "WebGL"

        ],

        image: "",

        url: ""

    }

];


/* ==========================================
   05. FLOATING WEBSITE GALLERY
========================================== */

function initializeFloatingGallery() {

    const universe =
        document.getElementById("fgUniverse");

    const carousel =
        document.getElementById("fgCarousel");

    const canvas =
        document.getElementById("fgCanvas");

    if (!universe || !carousel || !canvas) return;

    if (universe.dataset.initialized === "true") return;

    universe.dataset.initialized = "true";

    const projects = aloeProjects;

    if (!projects.length) return;

    const cards = [];

    const angleStep = 360 / projects.length;

    let selectedIndex = 0;

    let currentRotation = 0;

    let targetRotation = 0;

    let mouseX = 0;

    let mouseY = 0;

    let currentMouseX = 0;

    let currentMouseY = 0;

    let autoRotate = !motionPreference.matches;

    let hovering = false;

    let visible = true;

    let lastSwitch = performance.now();

    const rotationDelay = 4000;


    /* ======================================
       CREATE PROJECT WINDOWS
    ====================================== */

    projects.forEach(function (project, index) {

        const card = document.createElement("button");

        card.type = "button";

        card.className = "fg-card";

        card.setAttribute(
            "aria-label",
            "Explore " + project.name
        );

        card.innerHTML = `

            <div class="fg-browser-bar">

                <span class="fg-dot fg-dot-red"></span>

                <span class="fg-dot fg-dot-yellow"></span>

                <span class="fg-dot fg-dot-green"></span>

                <span class="fg-address">
                    ALOE PROJECT ${index + 1}
                </span>

            </div>

            <div class="fg-screen">

                <div class="fg-mockup">

                    <div class="fg-mockup-nav">

                        <strong>ALOE</strong>

                        <span>
                            HOME · ABOUT · CONTACT
                        </span>

                    </div>

                    <strong class="fg-mockup-title">
                    </strong>

                    <div class="fg-mockup-line"></div>

                    <div class="fg-mockup-line"
                         style="width:45%">
                    </div>

                    <div class="fg-mockup-button">
                        EXPLORE ↗
                    </div>

                </div>

            </div>

            <div class="fg-card-footer">

                <span class="fg-card-name"></span>

                <span>↗</span>

            </div>

        `;

        card.querySelector(
            ".fg-card-name"
        ).textContent = project.name;

        card.querySelector(
            ".fg-mockup-title"
        ).textContent = project.headline;


        /* PROJECT SCREENSHOT */

        if (project.image) {

            const image =
                document.createElement("img");

            image.alt =
                project.name + " preview";

            image.addEventListener(
                "load",
                function () {

                    card.querySelector(
                        ".fg-screen"
                    ).replaceChildren(image);

                },
                { once: true }
            );

            image.src = project.image;

        }

        card.addEventListener(
            "click",
            function () {

                selectProject(index);

                lastSwitch = performance.now();

            }
        );

        carousel.appendChild(card);

        cards.push(card);

    });


    /* ======================================
       POSITION PROJECTS IN 3D SPACE
    ====================================== */

    function positionCards() {

        const availableWidth = universe.clientWidth;

        let radius = 340;

        if (availableWidth < 850) {

            radius = 240;

        }

        if (availableWidth < 550) {

            radius = 150;

        }

        cards.forEach(function (card, index) {

            const angle = index * angleStep;

            card.style.transform = `

                rotateY(${angle}deg)

                translateZ(${radius}px)

            `;

        });

    }

    positionCards();

    window.addEventListener(
        "resize",
        positionCards
    );


    /* ======================================
       UPDATE PROJECT INFORMATION
    ====================================== */

    function setText(id, value) {

        const element =
            document.getElementById(id);

        if (element) {

            element.textContent = value;

        }

    }

    function updateDetails() {

        const project = projects[selectedIndex];

        setText(

            "fgProjectNumber",

            "PROJECT / " +

            String(selectedIndex + 1)
                .padStart(3, "0")

        );

        setText(
            "fgProjectName",
            project.name
        );

        setText(
            "fgProjectDescription",
            project.description
        );

        setText(
            "fgClient",
            project.client
        );

        setText(
            "fgPrice",
            project.price
        );

        setText(
            "fgDuration",
            project.duration
        );

        setText(
            "fgStatus",
            project.status
        );

        setText(

            "fgCounter",

            String(selectedIndex + 1)
                .padStart(2, "0")

            + " / " +

            String(projects.length)
                .padStart(2, "0")

        );


        /* TECHNOLOGY TAGS */

        const technologies =
            document.getElementById(
                "fgTechnologies"
            );

        if (technologies) {

            technologies.replaceChildren();

            project.technologies.forEach(
                function (technology) {

                    const tag =
                        document.createElement("span");

                    tag.textContent = technology;

                    technologies.appendChild(tag);

                }
            );

        }


        /* LIVE WEBSITE BUTTON */

        const visit =
            document.getElementById("fgVisit");

        if (visit) {

            visit.hidden = true;

            visit.removeAttribute("href");

            if (project.url) {

                try {

                    const url = new URL(project.url);

                    if (

                        url.protocol === "https:" ||

                        url.protocol === "http:"

                    ) {

                        visit.href = url.href;

                        visit.hidden = false;

                    }

                } catch (error) {

                    console.warn(
                        "Invalid project URL."
                    );

                }

            }

        }


        /* ACTIVE PROJECT */

        cards.forEach(function (card, index) {

            const active = index === selectedIndex;

            card.classList.toggle(
                "fg-active",
                active
            );

            card.setAttribute(
                "aria-pressed",
                String(active)
            );

            card.tabIndex = active ? 0 : -1;

        });

    }


    /* ======================================
       SELECT PROJECT
    ====================================== */

    function selectProject(index) {

        selectedIndex =

            (index % projects.length + projects.length)
            % projects.length;

        const desiredAngle =
            -selectedIndex * angleStep;

        const difference =

            (
                (
                    desiredAngle - targetRotation
                ) % 360 + 540
            ) % 360 - 180;

        targetRotation += difference;

        updateDetails();

        if (motionPreference.matches) {

            currentRotation = targetRotation;

            renderCarousel();

        }

    }


    /* ======================================
       PREVIOUS / NEXT / PLAY CONTROLS
    ====================================== */

    const prev =
        document.getElementById("fgPrev");

    const next =
        document.getElementById("fgNext");

    const play =
        document.getElementById("fgPlay");

    if (prev) {

        prev.addEventListener(
            "click",
            function () {

                selectProject(selectedIndex - 1);

                lastSwitch = performance.now();

            }
        );

    }

    if (next) {

        next.addEventListener(
            "click",
            function () {

                selectProject(selectedIndex + 1);

                lastSwitch = performance.now();

            }
        );

    }

    function updatePlayButton() {

        if (!play) return;

        play.textContent =
            autoRotate ? "❚❚" : "▶";

        play.setAttribute(

            "aria-label",

            autoRotate

                ? "Pause rotation"

                : "Play rotation"

        );

    }

    if (play) {

        play.addEventListener(
            "click",
            function () {

                autoRotate = !autoRotate;

                lastSwitch = performance.now();

                updatePlayButton();

            }
        );

    }

    updatePlayButton();


    /* KEYBOARD CONTROLS */

    universe.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "ArrowRight") {

                event.preventDefault();

                selectProject(selectedIndex + 1);

                lastSwitch = performance.now();

            }

            if (event.key === "ArrowLeft") {

                event.preventDefault();

                selectProject(selectedIndex - 1);

                lastSwitch = performance.now();

            }

        }
    );


    /* ======================================
       MOUSE-CONTROLLED PERSPECTIVE
    ====================================== */

    universe.addEventListener(
        "pointermove",
        function (event) {

            if (motionPreference.matches) return;

            if (event.pointerType === "touch") return;

            const rect =
                universe.getBoundingClientRect();

            if (!rect.width || !rect.height) return;

            mouseX =

                (
                    (event.clientX - rect.left)
                    / rect.width - 0.5
                ) * 18;

            mouseY =

                (
                    (event.clientY - rect.top)
                    / rect.height - 0.5
                ) * 12;

        }
    );

    universe.addEventListener(
        "pointerenter",
        function (event) {

            if (event.pointerType !== "touch") {

                hovering = true;

            }

        }
    );

    universe.addEventListener(
        "pointerleave",
        function () {

            hovering = false;

            mouseX = 0;

            mouseY = 0;

            lastSwitch = performance.now();

        }
    );


    /* ======================================
       GALLERY ENERGY PARTICLES
    ====================================== */

    const ctx = canvas.getContext("2d");

    let width = 0;

    let height = 0;

    const particles = [];

    for (let i = 0; i < 150; i++) {

        particles.push({

            x: Math.random(),

            y: Math.random(),

            size: Math.random() * 1.5 + 0.5,

            speed: Math.random() * 0.025 + 0.01,

            opacity: Math.random() * 0.65 + 0.15

        });

    }

    function resizeCanvas() {

        const rect =
            canvas.getBoundingClientRect();

        width = rect.width;

        height = rect.height;

        const dpr = Math.min(
            window.devicePixelRatio || 1,
            2
        );

        canvas.width = Math.round(width * dpr);

        canvas.height = Math.round(height * dpr);

        if (ctx) {

            ctx.setTransform(
                dpr, 0, 0, dpr, 0, 0
            );

        }

    }

    resizeCanvas();

    if ("ResizeObserver" in window) {

        new ResizeObserver(function () {

            resizeCanvas();

            positionCards();

        }).observe(universe);

    } else {

        window.addEventListener(
            "resize",
            resizeCanvas
        );

    }

    function drawParticles(delta) {

        if (!ctx || !width || !height) return;

        ctx.clearRect(0, 0, width, height);

        particles.forEach(function (particle) {

            if (!motionPreference.matches) {

                particle.y -= particle.speed * delta;

                if (particle.y < 0) {

                    particle.y = 1;

                    particle.x = Math.random();

                }

            }

            ctx.beginPath();

            ctx.arc(

                particle.x * width,

                particle.y * height,

                particle.size,

                0,

                Math.PI * 2

            );

            ctx.fillStyle =

                `rgba(131,234,163,${particle.opacity})`;

            ctx.fill();

        });

    }


    /* ======================================
       RENDER FLOATING CAROUSEL
    ====================================== */

    function renderCarousel(time = 0) {

        const floating = motionPreference.matches

            ? 0

            : Math.sin(time * 0.0015) * 9;

        carousel.style.transform = `

            translateY(${floating}px)

            rotateX(${-currentMouseY}deg)

            rotateY(
                ${currentRotation + currentMouseX}deg
            )

        `;

    }


    /* ======================================
       PERFORMANCE OPTIMIZATION
    ====================================== */

    if ("IntersectionObserver" in window) {

        new IntersectionObserver(

            function (entries) {

                visible = entries[0].isIntersecting;

                lastSwitch = performance.now();

            },

            {

                rootMargin: "100px"

            }

        ).observe(universe);

    }

    motionPreference.addEventListener(
        "change",
        function () {

            autoRotate = !motionPreference.matches;

            if (motionPreference.matches) {

                currentRotation = targetRotation;

                mouseX = 0;

                mouseY = 0;

                currentMouseX = 0;

                currentMouseY = 0;

            }

            lastSwitch = performance.now();

            updatePlayButton();

        }
    );


    /* ======================================
       MAIN GALLERY ANIMATION LOOP
    ====================================== */

    let previousTime = performance.now();

    function animate(time) {

        requestAnimationFrame(animate);

        const delta = Math.min(

            (time - previousTime) / 1000,

            0.05

        );

        previousTime = time;

        if (!visible || document.hidden) {

            lastSwitch = time;

            return;

        }


        /* AUTOMATIC ROTATION */

        if (

            autoRotate &&

            !hovering &&

            !universe.contains(
                document.activeElement
            ) &&

            time - lastSwitch >= rotationDelay

        ) {

            selectProject(selectedIndex + 1);

            lastSwitch = time;

        }


        /* SMOOTH ROTATION */

        const smoothing =
            1 - Math.exp(-5 * delta);

        if (motionPreference.matches) {

            currentRotation = targetRotation;

        } else {

            currentRotation +=

                (targetRotation - currentRotation)
                * smoothing;

            currentMouseX +=

                (mouseX - currentMouseX)
                * smoothing;

            currentMouseY +=

                (mouseY - currentMouseY)
                * smoothing;

        }

        renderCarousel(time);

        drawParticles(delta);

    }

    updateDetails();

    renderCarousel();

    requestAnimationFrame(animate);

}


/* ==========================================
   06. ANIMATED COMPANY STATISTICS
========================================== */

function initializeStatistics() {

    /*
       Replace null with your actual numbers.

       Example:
       completedCount: 10

       null displays a dash.
    */

    const statistics = {

        completedCount: null,

        clientCount: null,

        activeCount: null,

        experienceCount: null

    };

    function animateCounter(element, target) {

        if (motionPreference.matches) {

            element.textContent = target;

            return;

        }

        const duration = 1800;

        const start = performance.now();

        function update(time) {

            const progress = Math.min(

                (time - start) / duration,

                1

            );

            const eased =
                1 - Math.pow(1 - progress, 3);

            const value =
                Math.round(target * eased);

            element.textContent = value;

            if (progress < 1) {

                requestAnimationFrame(update);

            }

        }

        requestAnimationFrame(update);

    }

    Object.entries(statistics).forEach(

        function ([id, value]) {

            const element =
                document.getElementById(id);

            if (!element) return;

            if (

                value === null ||

                !Number.isFinite(value) ||

                value < 0

            ) {

                element.textContent = "—";

                return;

            }

            if ("IntersectionObserver" in window) {

                const observer =
                    new IntersectionObserver(

                        function (entries) {

                            if (
                                entries[0].isIntersecting
                            ) {

                                animateCounter(
                                    element,
                                    value
                                );

                                observer.disconnect();

                            }

                        },

                        {

                            threshold: 0.3

                        }

                    );

                observer.observe(element);

            } else {

                element.textContent = value;

            }

        }

    );

}


/* ==========================================
   07. SCROLL REVEAL ANIMATIONS
========================================== */

function initializeScrollAnimations() {

    if (motionPreference.matches) return;

    if (!("IntersectionObserver" in window)) return;

    if (typeof Element.prototype.animate !== "function") {

        return;

    }

    const elements = document.querySelectorAll(`

        .feature-card,

        .pricing-card,

        .technology-card,

        .process-card,

        .faq-item,

        .fg-details,

        .stat-card

    `);

    const observer = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (!entry.isIntersecting) return;

                if (!motionPreference.matches) {

                    entry.target.animate(

                        [

                            {

                                opacity: 0,

                                translate: "0 35px"

                            },

                            {

                                opacity: 1,

                                translate: "0 0"

                            }

                        ],

                        {

                            duration: 750,

                            easing:
                                "cubic-bezier(0.2,0.8,0.2,1)"

                        }

                    );

                }

                observer.unobserve(entry.target);

            });

        },

        {

            threshold: 0.1

        }

    );

    elements.forEach(function (element) {

        observer.observe(element);

    });

}


/* ==========================================
   08. INTERACTIVE 3D PRICING CARDS
========================================== */

function initializePricingCards() {

    const cards =
        document.querySelectorAll(".pricing-card");

    cards.forEach(function (card) {

        card.addEventListener(
            "pointermove",
            function (event) {

                if (motionPreference.matches) return;

                if (event.pointerType === "touch") return;

                const rect =
                    card.getBoundingClientRect();

                if (!rect.width || !rect.height) return;

                const x =

                    (event.clientX - rect.left)
                    / rect.width - 0.5;

                const y =

                    (event.clientY - rect.top)
                    / rect.height - 0.5;

                card.style.transform = `

                    perspective(1000px)

                    rotateX(${-y * 10}deg)

                    rotateY(${x * 10}deg)

                    translateY(-5px)

                `;

            }
        );

        card.addEventListener(
            "pointerleave",
            function () {

                card.style.transform = "";

            }
        );

        motionPreference.addEventListener(
            "change",
            function () {

                if (motionPreference.matches) {

                    card.style.transform = "";

                }

            }
        );

    });

}


/* ==========================================
   09. ACTIVE NAVIGATION
========================================== */

function initializeNavigation() {

    const links = document.querySelectorAll(
        '.service-nav-links a[href^="#"]'
    );

    if (!links.length) return;

    const sections = Array.from(links)

        .map(function (link) {

            return document.getElementById(
                link.getAttribute("href").slice(1)
            );

        })

        .filter(Boolean);

    function updateNavigation() {

        const navbar =
            document.querySelector(".service-navbar");

        const offset = navbar

            ? navbar.offsetHeight + 80

            : 150;

        let activeId = "";

        sections.forEach(function (section) {

            if (

                section.getBoundingClientRect().top

                <= offset

            ) {

                activeId = section.id;

            }

        });

        links.forEach(function (link) {

            const active =

                link.getAttribute("href")

                === "#" + activeId;

            link.style.color = active

                ? "#83eaa3"

                : "";

            if (active) {

                link.setAttribute(
                    "aria-current",
                    "location"
                );

            } else {

                link.removeAttribute(
                    "aria-current"
                );

            }

        });

    }

    let ticking = false;

    window.addEventListener(
        "scroll",
        function () {

            if (ticking) return;

            ticking = true;

            requestAnimationFrame(function () {

                updateNavigation();

                ticking = false;

            });

        },
        { passive: true }
    );

    window.addEventListener(
        "resize",
        updateNavigation
    );

    updateNavigation();

}


/* ==========================================
   10. FAQ ACCORDION
========================================== */

function initializeFAQ() {

    const items =
        document.querySelectorAll(".faq-item");

    items.forEach(function (item) {

        item.addEventListener(
            "toggle",
            function () {

                if (!item.open) return;

                items.forEach(function (other) {

                    if (other !== item) {

                        other.open = false;

                    }

                });

            }
        );

    });

}


/* ==========================================
   11. START ALOE SERVICE SYSTEM
========================================== */

if (document.readyState === "loading") {

    document.addEventListener(

        "DOMContentLoaded",

        initializeServicePage,

        { once: true }

    );

} else {

    initializeServicePage();

}

/* =========================================
   ALOE DIGITAL SOLUTION
   SOFTWARE DEVELOPMENT ENGINE
========================================= */

(function () {

    "use strict";

    const swMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* =====================================
       SOFTWARE ARCHITECTURE DATA
    ====================================== */

    const architectureLayers = [

        {
            title: "Frontend Development",

            description:
                "Build responsive user interfaces, interactive dashboards and intuitive application experiences.",

            technologies: [
                "HTML",
                "CSS",
                "JavaScript",
                "React"
            ]
        },

        {
            title: "API Integration",

            description:
                "Connect frontend applications, backend services and supported external systems through structured APIs.",

            technologies: [
                "REST API",
                "JSON",
                "HTTP",
                "WebSocket"
            ]
        },

        {
            title: "Backend Development",

            description:
                "Handle business logic, authentication, application operations and server-side processing.",

            technologies: [
                "Node.js",
                "Python",
                "Express"
            ]
        },

        {
            title: "Database Management",

            description:
                "Organize, store and retrieve application data through structured database systems.",

            technologies: [
                "MySQL",
                "SQL",
                "Data Modeling"
            ]
        }

    ];


    /* =====================================
       SOFTWARE PROJECT DATABASE
    ====================================== */

    const softwareProjects = [

        {
            name: "Business Management System",

            shortName: "MANAGEMENT SYSTEM",

            icon: "▣",

            description:
                "A sample business management application for organizing operations, records, employees and reports.",

            client: "Not added",

            price: "Not added",

            duration: "Not added",

            status: "Sample concept",

            technologies: [
                "JavaScript",
                "Node.js",
                "MySQL"
            ],

            image: "",

            url: ""
        },

        {
            name: "Inventory Management Software",

            shortName: "INVENTORY SYSTEM",

            icon: "▤",

            description:
                "A sample inventory application for managing products, stock availability and inventory reports.",

            client: "Not added",

            price: "Not added",

            duration: "Not added",

            status: "Sample concept",

            technologies: [
                "Python",
                "MySQL",
                "REST API"
            ],

            image: "",

            url: ""
        },

        {
            name: "Billing and Invoice Software",

            shortName: "BILLING SOFTWARE",

            icon: "₹",

            description:
                "A sample billing application designed for invoice generation, transaction records and business reporting.",

            client: "Not added",

            price: "Not added",

            duration: "Not added",

            status: "Sample concept",

            technologies: [
                "JavaScript",
                "Node.js",
                "MySQL"
            ],

            image: "",

            url: ""
        },

        {
            name: "Business Automation Dashboard",

            shortName: "AUTOMATION SYSTEM",

            icon: "⚙",

            description:
                "A sample automation dashboard for simplifying repetitive business tasks and monitoring workflows.",

            client: "Not added",

            price: "Not added",

            duration: "Not added",

            status: "Sample concept",

            technologies: [
                "Python",
                "JavaScript",
                "REST API"
            ],

            image: "",

            url: ""
        }

    ];


    /* =====================================
       HELPER FUNCTIONS
    ====================================== */

    function setText(id, value) {

        const element =
            document.getElementById(id);

        if (element) {

            element.textContent = value;

        }

    }

    function createTags(id, values) {

        const container =
            document.getElementById(id);

        if (!container) return;

        container.replaceChildren();

        values.forEach(function (value) {

            const tag =
                document.createElement("span");

            tag.textContent = value;

            container.appendChild(tag);

        });

    }


    /* =====================================
       01. INTERACTIVE 3D ARCHITECTURE
    ====================================== */

    function initializeSoftwareArchitecture() {

        const architecture =
            document.getElementById("swArchitecture");

        const stack =
            document.getElementById("swStack");

        if (!architecture || !stack) return;

        const layers =
            architecture.querySelectorAll(".sw-layer");

        const controls =
            architecture.querySelectorAll(
                "[data-select-layer]"
            );


        function selectLayer(index) {

            const data = architectureLayers[index];

            if (!data) return;

            layers.forEach(function (layer) {

                const active =
                    Number(layer.dataset.layer) === index;

                layer.classList.toggle(
                    "sw-active",
                    active
                );

                layer.setAttribute(
                    "aria-pressed",
                    String(active)
                );

            });

            controls.forEach(function (button) {

                const active =

                    Number(button.dataset.selectLayer)
                    === index;

                button.classList.toggle(
                    "sw-active",
                    active
                );

                button.setAttribute(
                    "aria-pressed",
                    String(active)
                );

            });

            setText(

                "swLayerNumber",

                "ARCHITECTURE / " +

                String(index + 1).padStart(2, "0")

            );

            setText(
                "swLayerTitle",
                data.title
            );

            setText(
                "swLayerDescription",
                data.description
            );

            createTags(
                "swLayerTechnologies",
                data.technologies
            );

        }


        /* CLICK ARCHITECTURE LAYERS */

        layers.forEach(function (layer) {

            layer.addEventListener(
                "click",
                function () {

                    selectLayer(
                        Number(layer.dataset.layer)
                    );

                }
            );

        });


        /* CLICK CONTROL BUTTONS */

        controls.forEach(function (button) {

            button.addEventListener(
                "click",
                function () {

                    selectLayer(

                        Number(
                            button.dataset.selectLayer
                        )

                    );

                }
            );

        });


        /* MOUSE CONTROLLED PERSPECTIVE */

        const defaultTransform =

            "translate(-50%, -50%) " +

            "rotateX(55deg) rotateZ(-25deg)";

        architecture.addEventListener(
            "pointermove",
            function (event) {

                if (swMotion.matches) return;

                if (event.pointerType === "touch") return;

                const rect =
                    architecture.getBoundingClientRect();

                if (!rect.width || !rect.height) return;

                const x =

                    (event.clientX - rect.left)
                    / rect.width - 0.5;

                const y =

                    (event.clientY - rect.top)
                    / rect.height - 0.5;

                stack.style.transform = `

                    translate(-50%, -50%)

                    rotateX(${55 + y * 14}deg)

                    rotateZ(${-25 + x * 24}deg)

                `;

            }
        );

        architecture.addEventListener(
            "pointerleave",
            function () {

                stack.style.transform =
                    defaultTransform;

            }
        );

        swMotion.addEventListener(
            "change",
            function () {

                if (swMotion.matches) {

                    stack.style.transform =
                        defaultTransform;

                }

            }
        );

        selectLayer(0);

    }


    /* =====================================
       02. CREATE 3D SOFTWARE CUBES
    ====================================== */

    function initializeSoftwareCubes() {

        const universe =
            document.getElementById("swCubeUniverse");

        const stage =
            document.getElementById("swCubeStage");

        if (!universe || !stage) return;

        if (!softwareProjects.length) return;

        if (universe.dataset.initialized === "true") {

            return;

        }

        universe.dataset.initialized = "true";

        const cubes = [];

        let selectedIndex = 0;

        let playing = !swMotion.matches;

        let hovering = false;

        let visible = true;

        let lastSwitch = performance.now();

        const switchDelay = 4500;


        /* CREATE INDIVIDUAL CUBES */

        softwareProjects.forEach(
            function (project, index) {

                const button =
                    document.createElement("button");

                button.type = "button";

                button.className = "sw-cube-unit";

                button.setAttribute(
                    "aria-label",
                    "Explore " + project.name
                );

                button.setAttribute(
                    "aria-pressed",
                    "false"
                );

                button.style.setProperty(

                    "--cube-delay",

                    `${index * -1.2}s`

                );

                button.innerHTML = `

                    <div class="sw-cube-float">

                        <div class="sw-cube">

                            <div class="sw-cube-face sw-face-front">

                                <div class="sw-mini-screen">

                                    <div class="sw-mini-header">

                                        <strong>ALOE</strong>

                                        <span>● ONLINE</span>

                                    </div>

                                    <div class="sw-mini-content">

                                        <div class="sw-mini-sidebar">

                                            <i></i>
                                            <i></i>
                                            <i></i>
                                            <i></i>

                                        </div>

                                        <div class="sw-mini-chart">

                                            <i style="height:35%"></i>

                                            <i style="height:65%"></i>

                                            <i style="height:45%"></i>

                                            <i style="height:90%"></i>

                                            <i style="height:75%"></i>

                                        </div>

                                    </div>

                                    <div class="sw-mini-line"></div>

                                </div>

                            </div>

                            <div class="sw-cube-face sw-face-back"></div>

                            <div class="sw-cube-face sw-face-right"></div>

                            <div class="sw-cube-face sw-face-left"></div>

                            <div class="sw-cube-face sw-face-top"></div>

                            <div class="sw-cube-face sw-face-bottom"></div>

                        </div>

                    </div>

                    <div class="sw-cube-platform"></div>

                    <span class="sw-cube-name"></span>

                `;

                button.querySelector(
                    ".sw-cube-name"
                ).textContent = project.shortName;

                button.querySelector(
                    ".sw-face-right"
                ).textContent = project.icon;

                button.querySelector(
                    ".sw-face-left"
                ).textContent = project.icon;

                button.querySelector(
                    ".sw-face-back"
                ).textContent = project.icon;


                /* ADD REAL SOFTWARE SCREENSHOT */

                if (project.image) {

                    const image =
                        document.createElement("img");

                    image.alt =
                        project.name + " screenshot";

                    image.addEventListener(
                        "load",
                        function () {

                            button.querySelector(
                                ".sw-mini-screen"
                            ).replaceChildren(image);

                        },
                        { once: true }
                    );

                    image.src = project.image;

                }


                /* CUBE CLICK EVENT */

                button.addEventListener(
                    "click",
                    function () {

                        selectProject(index);

                        lastSwitch = performance.now();

                    }
                );

                stage.appendChild(button);

                cubes.push(button);

            }
        );


        /* =================================
           UPDATE PROJECT INFORMATION
        ================================== */

        function selectProject(index) {

            selectedIndex =

                (
                    index % softwareProjects.length
                    + softwareProjects.length
                )

                % softwareProjects.length;

            const project =
                softwareProjects[selectedIndex];

            cubes.forEach(function (cube, i) {

                const active = i === selectedIndex;

                cube.classList.toggle(
                    "sw-selected",
                    active
                );

                cube.setAttribute(
                    "aria-pressed",
                    String(active)
                );

            });

            setText(

                "swCubeCounter",

                String(selectedIndex + 1)
                    .padStart(2, "0")

                + " / " +

                String(softwareProjects.length)
                    .padStart(2, "0")

            );

            setText(

                "swProjectNumber",

                "PROJECT / " +

                String(selectedIndex + 1)
                    .padStart(3, "0")

            );

            setText(
                "swProjectName",
                project.name
            );

            setText(
                "swProjectDescription",
                project.description
            );

            setText(
                "swProjectClient",
                project.client
            );

            setText(
                "swProjectPrice",
                project.price
            );

            setText(
                "swProjectDuration",
                project.duration
            );

            setText(
                "swProjectStatus",
                project.status
            );

            createTags(
                "swProjectTechnologies",
                project.technologies
            );


            /* SOFTWARE DEMO LINK */

            const visit =
                document.getElementById(
                    "swProjectVisit"
                );

            if (visit) {

                visit.hidden = true;

                visit.removeAttribute("href");

                if (project.url) {

                    try {

                        const url =
                            new URL(project.url);

                        if (

                            url.protocol === "https:" ||

                            url.protocol === "http:"

                        ) {

                            visit.href = url.href;

                            visit.hidden = false;

                        }

                    } catch (error) {

                        console.warn(
                            "Invalid software project URL."
                        );

                    }

                }

            }

        }


        /* =================================
           SHOWROOM CONTROLS
        ================================== */

        const prev =
            document.getElementById("swCubePrev");

        const next =
            document.getElementById("swCubeNext");

        const play =
            document.getElementById("swCubePlay");

        if (prev) {

            prev.addEventListener(
                "click",
                function () {

                    selectProject(selectedIndex - 1);

                    lastSwitch = performance.now();

                }
            );

        }

        if (next) {

            next.addEventListener(
                "click",
                function () {

                    selectProject(selectedIndex + 1);

                    lastSwitch = performance.now();

                }
            );

        }

        function updatePlayButton() {

            universe.classList.toggle(
                "sw-paused",
                !playing
            );

            if (!play) return;

            play.textContent =
                playing ? "❚❚" : "▶";

            play.setAttribute(

                "aria-label",

                playing
                    ? "Pause rotation"
                    : "Play rotation"

            );

        }

        if (play) {

            play.addEventListener(
                "click",
                function () {

                    playing = !playing;

                    lastSwitch = performance.now();

                    updatePlayButton();

                }
            );

        }


        /* KEYBOARD CONTROLS */

        universe.addEventListener(
            "keydown",
            function (event) {

                if (event.key === "ArrowRight") {

                    event.preventDefault();

                    selectProject(selectedIndex + 1);

                    lastSwitch = performance.now();

                }

                if (event.key === "ArrowLeft") {

                    event.preventDefault();

                    selectProject(selectedIndex - 1);

                    lastSwitch = performance.now();

                }

            }
        );


        /* PAUSE AUTO SELECTION ON HOVER */

        universe.addEventListener(
            "pointerenter",
            function (event) {

                if (event.pointerType !== "touch") {

                    hovering = true;

                }

            }
        );

        universe.addEventListener(
            "pointerleave",
            function () {

                hovering = false;

                lastSwitch = performance.now();

            }
        );


        /* =================================
           MOUSE CONTROLLED CUBE MOVEMENT
        ================================== */

        universe.addEventListener(
            "pointermove",
            function (event) {

                if (swMotion.matches) return;

                if (event.pointerType === "touch") return;

                const rect =
                    universe.getBoundingClientRect();

                if (!rect.width || !rect.height) return;

                const x =

                    (event.clientX - rect.left)
                    / rect.width - 0.5;

                const y =

                    (event.clientY - rect.top)
                    / rect.height - 0.5;

                cubes.forEach(function (button, index) {

                    const cube =
                        button.querySelector(".sw-cube");

                    const scale =
                        index === selectedIndex
                            ? 1.07
                            : 1;

                    cube.style.transform = `

                        rotateX(${-18 - y * 20}deg)

                        rotateY(${25 + x * 45}deg)

                        scale(${scale})

                    `;

                });

            }
        );

        function resetCubePerspective() {

            cubes.forEach(function (button) {

                button.querySelector(
                    ".sw-cube"
                ).style.transform = "";

            });

        }

        universe.addEventListener(
            "pointerleave",
            resetCubePerspective
        );


        /* =================================
           PERFORMANCE AND AUTO SELECTION
        ================================== */

        if ("IntersectionObserver" in window) {

            new IntersectionObserver(
                function (entries) {

                    visible = entries[0].isIntersecting;

                    lastSwitch = performance.now();

                },
                {
                    rootMargin: "100px"
                }
            ).observe(universe);

        }

        swMotion.addEventListener(
            "change",
            function () {

                if (swMotion.matches) {

                    playing = false;

                    resetCubePerspective();

                }

                lastSwitch = performance.now();

                updatePlayButton();

            }
        );

        function animate(time) {

            requestAnimationFrame(animate);

            if (!visible || document.hidden) {

                lastSwitch = time;

                return;

            }

            if (

                playing &&

                !hovering &&

                !universe.contains(
                    document.activeElement
                ) &&

                time - lastSwitch >= switchDelay

            ) {

                selectProject(selectedIndex + 1);

                lastSwitch = time;

            }

        }

        selectProject(0);

        updatePlayButton();

        requestAnimationFrame(animate);

    }


    /* =====================================
       03. SHOWROOM ENERGY PARTICLES
    ====================================== */

    function initializeSoftwareParticles() {

        const canvas =
            document.getElementById("swCubeCanvas");

        if (!canvas) return;

        const ctx = canvas.getContext("2d");

        if (!ctx) return;

        let width = 0;

        let height = 0;

        let visible = true;

        const count =
            window.innerWidth < 700 ? 80 : 180;

        const particles = [];

        for (let i = 0; i < count; i++) {

            particles.push({

                x: Math.random(),

                y: Math.random(),

                radius: Math.random() * 1.5 + 0.3,

                speed: Math.random() * 0.02 + 0.005,

                opacity: Math.random() * 0.6 + 0.1,

                phase: Math.random() * Math.PI * 2

            });

        }

        function resize() {

            const rect =
                canvas.getBoundingClientRect();

            width = rect.width;

            height = rect.height;

            const dpr = Math.min(

                window.devicePixelRatio || 1,

                2

            );

            canvas.width =
                Math.round(width * dpr);

            canvas.height =
                Math.round(height * dpr);

            ctx.setTransform(
                dpr, 0, 0, dpr, 0, 0
            );

        }

        resize();

        window.addEventListener("resize", resize);

        if ("ResizeObserver" in window) {

            new ResizeObserver(resize).observe(canvas);

        }

        if ("IntersectionObserver" in window) {

            new IntersectionObserver(
                function (entries) {

                    visible = entries[0].isIntersecting;

                }
            ).observe(canvas);

        }

        let previousTime = performance.now();

        function animate(time) {

            requestAnimationFrame(animate);

            const delta = Math.min(

                (time - previousTime) / 1000,

                0.05

            );

            previousTime = time;

            if (!visible || document.hidden) return;

            if (!width || !height) return;

            ctx.clearRect(0, 0, width, height);

            particles.forEach(function (particle) {

                if (!swMotion.matches) {

                    particle.y -=
                        particle.speed * delta;

                    if (particle.y < 0) {

                        particle.y = 1;

                        particle.x = Math.random();

                    }

                }

                const opacity = swMotion.matches

                    ? particle.opacity

                    : particle.opacity * (

                        0.7 +

                        Math.sin(
                            time * 0.001 + particle.phase
                        ) * 0.3

                    );

                ctx.beginPath();

                ctx.arc(

                    particle.x * width,

                    particle.y * height,

                    particle.radius,

                    0,

                    Math.PI * 2

                );

                ctx.fillStyle =

                    `rgba(131,234,163,${opacity})`;

                ctx.fill();

            });

        }

        requestAnimationFrame(animate);

    }


    /* =====================================
       04. SOFTWARE COMPANY STATISTICS
    ====================================== */

    function initializeSoftwareStatistics() {

        /*
           Enter your actual company statistics.

           null displays a dash.

           Example:
           swCompletedCount: 5
        */

        const statistics = {

            swCompletedCount: null,

            swClientCount: null,

            swActiveCount: null,

            swExperienceCount: null

        };

        Object.entries(statistics).forEach(
            function ([id, target]) {

                const element =
                    document.getElementById(id);

                if (!element) return;

                if (

                    target === null ||

                    !Number.isFinite(target) ||

                    target < 0

                ) {

                    element.textContent = "—";

                    return;

                }

                function animateCounter() {

                    if (swMotion.matches) {

                        element.textContent = target;

                        return;

                    }

                    const start = performance.now();

                    const duration = 1600;

                    function update(time) {

                        const progress = Math.min(

                            (time - start) / duration,

                            1

                        );

                        const eased =

                            1 - Math.pow(1 - progress, 3);

                        element.textContent =

                            Math.round(target * eased);

                        if (progress < 1) {

                            requestAnimationFrame(update);

                        }

                    }

                    requestAnimationFrame(update);

                }

                if ("IntersectionObserver" in window) {

                    const observer =
                        new IntersectionObserver(
                            function (entries) {

                                if (
                                    entries[0].isIntersecting
                                ) {

                                    animateCounter();

                                    observer.disconnect();

                                }

                            },
                            {
                                threshold: 0.3
                            }
                        );

                    observer.observe(element);

                } else {

                    element.textContent = target;

                }

            }
        );

    }


    /* =====================================
       05. INITIALIZE SOFTWARE PAGE
    ====================================== */

    function initializeSoftwarePage() {

        if (
            !document.body.classList.contains(
                "software-page"
            )
        ) return;

        const modules = [

            initializeSoftwareArchitecture,

            initializeSoftwareCubes,

            initializeSoftwareParticles,

            initializeSoftwareStatistics

        ];

        modules.forEach(function (initialize) {

            try {

                initialize();

            } catch (error) {

                console.error(

                    "ALOE SOFTWARE MODULE ERROR:",

                    initialize.name,

                    error

                );

            }

        });

        console.log(

            "ALOE SOFTWARE ARCHITECTURE ONLINE"

        );

    }

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initializeSoftwarePage,

            { once: true }

        );

    } else {

        initializeSoftwarePage();

    }

})();

/* =========================================
   ALOE DIGITAL SOLUTION
   UI/UX CREATIVE DESIGN ENGINE
========================================= */

(function () {

    "use strict";

    const motionPreference = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const get = id => document.getElementById(id);

    function setText(id, value) {

        const element = get(id);

        if (element) {

            element.textContent = value;

        }

    }


    /* =====================================
       01. INTERACTIVE CREATIVE STUDIO
    ====================================== */

    function initializeCreativeStudio() {

        const studio = get("uxStudio");

        const stage = get("uxStudioStage");

        if (!studio || !stage) return;

        const colours = studio.querySelectorAll(
            "[data-ux-color]"
        );

        const wireframe = get("uxWireframe");

        const finalDesign = get("uxFinalDesign");

        const fontSelect = get("uxFontSelect");

        const reset = get("uxReset");

        const fonts = {

            sans: "Arial, sans-serif",

            serif: "Georgia, serif",

            mono: "Consolas, monospace"

        };


        /* CHANGE COLOUR PALETTE */

        function selectColour(colour) {

            studio.style.setProperty(
                "--ux-accent",
                colour
            );

            setText(
                "uxColourCode",
                colour.toUpperCase()
            );

            colours.forEach(button => {

                const active =

                    button.dataset.uxColor === colour;

                button.classList.toggle(
                    "ux-selected",
                    active
                );

                button.setAttribute(
                    "aria-pressed",
                    String(active)
                );

            });

        }

        colours.forEach(button => {

            button.addEventListener("click", () => {

                selectColour(
                    button.dataset.uxColor
                );

            });

        });


        /* TYPOGRAPHY SELECTION */

        function selectFont(value) {

            studio.style.setProperty(

                "--ux-font",

                fonts[value] || fonts.sans

            );

        }

        if (fontSelect) {

            fontSelect.addEventListener(
                "change",
                () => {

                    selectFont(fontSelect.value);

                }
            );

        }


        /* WIREFRAME TO FINAL DESIGN */

        function setDesignMode(isWireframe) {

            studio.classList.toggle(
                "ux-wireframe",
                isWireframe
            );

            if (wireframe) {

                wireframe.classList.toggle(
                    "ux-selected",
                    isWireframe
                );

                wireframe.setAttribute(
                    "aria-pressed",
                    String(isWireframe)
                );

            }

            if (finalDesign) {

                finalDesign.classList.toggle(
                    "ux-selected",
                    !isWireframe
                );

                finalDesign.setAttribute(
                    "aria-pressed",
                    String(!isWireframe)
                );

            }

        }

        wireframe?.addEventListener(
            "click",
            () => setDesignMode(true)
        );

        finalDesign?.addEventListener(
            "click",
            () => setDesignMode(false)
        );


        /* RESET STUDIO */

        reset?.addEventListener("click", () => {

            selectColour("#83eaa3");

            selectFont("sans");

            if (fontSelect) {

                fontSelect.value = "sans";

            }

            setDesignMode(false);

            stage.style.transform = "";

        });


        /* 3D MOUSE PARALLAX */

        studio.addEventListener(
            "pointermove",
            event => {

                if (motionPreference.matches) return;

                if (event.pointerType === "touch") return;

                const rect =
                    studio.getBoundingClientRect();

                if (!rect.width || !rect.height) return;

                const x =

                    (event.clientX - rect.left)
                    / rect.width - 0.5;

                const y =

                    (event.clientY - rect.top)
                    / rect.height - 0.5;

                stage.style.transform = `

                    rotateY(${x * 18}deg)

                    rotateX(${-y * 14}deg)

                `;

            }
        );

        studio.addEventListener(
            "pointerleave",
            () => {

                stage.style.transform = "";

            }
        );

        motionPreference.addEventListener(
            "change",
            () => {

                if (motionPreference.matches) {

                    stage.style.transform = "";

                }

            }
        );

        selectColour("#83eaa3");

        selectFont("sans");

        setDesignMode(false);

    }


    /* =====================================
       02. DESIGN PROJECT DATABASE
    ====================================== */

    const designProjects = [

        {
            name: "E-Commerce UI",

            headline: "Discover Your Style.",

            description:
                "A sample shopping interface focused on product discovery, navigation and checkout.",

            background: "#f4e6d5",
            foreground: "#30291e",
            accent: "#d8a97a",
            radius: "50%",

            tags: ["Figma", "E-Commerce", "Web UI"],

            client: "Not added",
            price: "Not added",
            duration: "Not added",
            status: "Sample concept",

            image: "",
            wireframeImage: "",
            prototype: ""
        },

        {
            name: "Mobile Application UI",

            headline: "Your World. Connected.",

            description:
                "A mobile application interface concept with clear navigation and intuitive interactions.",

            background: "#172c48",
            foreground: "#e0edff",
            accent: "#6ca5f5",
            radius: "15px",

            tags: ["Mobile UI", "Figma", "Prototype"],

            client: "Not added",
            price: "Not added",
            duration: "Not added",
            status: "Sample concept",

            image: "",
            wireframeImage: "",
            prototype: ""
        },

        {
            name: "Business Dashboard",

            headline: "Insights That Matter.",

            description:
                "An analytics dashboard concept designed for displaying business performance and reports.",

            background: "#102d1d",
            foreground: "#d5ffe2",
            accent: "#83eaa3",
            radius: "8px",

            tags: ["Dashboard", "Design System", "UI"],

            client: "Not added",
            price: "Not added",
            duration: "Not added",
            status: "Sample concept",

            image: "",
            wireframeImage: "",
            prototype: ""
        },

        {
            name: "Food Ordering UI",

            headline: "Fresh. Fast. Simple.",

            description:
                "A food ordering interface concept with digital menus, order placement and checkout.",

            background: "#fff0d7",
            foreground: "#513021",
            accent: "#ef9855",
            radius: "50%",

            tags: ["Food Ordering", "POS", "Mobile UI"],

            client: "Not added",
            price: "Not added",
            duration: "Not added",
            status: "Sample concept",

            image: "",
            wireframeImage: "",
            prototype: ""
        },

        {
            name: "Creative Portfolio",

            headline: "Beyond Ordinary.",

            description:
                "A professional portfolio interface concept for presenting creative work and achievements.",

            background: "#28203d",
            foreground: "#eee5ff",
            accent: "#b49af1",
            radius: "50%",

            tags: ["Portfolio", "Web Design", "Figma"],

            client: "Not added",
            price: "Not added",
            duration: "Not added",
            status: "Sample concept",

            image: "",
            wireframeImage: "",
            prototype: ""
        },

        {
            name: "Product Landing Page",

            headline: "Build Your Future.",

            description:
                "A landing page design concept focused on clear communication and product presentation.",

            background: "#e2e9ed",
            foreground: "#203541",
            accent: "#8cbbcc",
            radius: "10px",

            tags: ["Landing Page", "Web UI", "Responsive"],

            client: "Not added",
            price: "Not added",
            duration: "Not added",
            status: "Sample concept",

            image: "",
            wireframeImage: "",
            prototype: ""
        },

        {
            name: "Booking Interface",

            headline: "Make Time for More.",

            description:
                "An appointment booking interface concept with a simplified scheduling experience.",

            background: "#35252b",
            foreground: "#ffe9f0",
            accent: "#d891ae",
            radius: "50%",

            tags: ["Booking", "UX", "Prototype"],

            client: "Not added",
            price: "Not added",
            duration: "Not added",
            status: "Sample concept",

            image: "",
            wireframeImage: "",
            prototype: ""
        },

        {
            name: "SaaS Platform",

            headline: "Work Smarter.",

            description:
                "A cloud software interface concept for managing tasks, projects and workflows.",

            background: "#172e30",
            foreground: "#d8f8f3",
            accent: "#72cbbd",
            radius: "8px",

            tags: ["SaaS", "Dashboard", "Design System"],

            client: "Not added",
            price: "Not added",
            duration: "Not added",
            status: "Sample concept",

            image: "",
            wireframeImage: "",
            prototype: ""
        },

        {
            name: "Education Platform",

            headline: "Learn Without Limits.",

            description:
                "An educational interface concept for browsing courses and tracking learning progress.",

            background: "#ede9ff",
            foreground: "#352b57",
            accent: "#9b8be8",
            radius: "20px",

            tags: ["Education", "Web UI", "UX"],

            client: "Not added",
            price: "Not added",
            duration: "Not added",
            status: "Sample concept",

            image: "",
            wireframeImage: "",
            prototype: ""
        },

        {
            name: "Travel Application",

            headline: "Explore Somewhere New.",

            description:
                "A travel application concept for discovering destinations and planning journeys.",

            background: "#17343d",
            foreground: "#d7f5ff",
            accent: "#6dc6db",
            radius: "50%",

            tags: ["Travel", "Mobile UI", "Figma"],

            client: "Not added",
            price: "Not added",
            duration: "Not added",
            status: "Sample concept",

            image: "",
            wireframeImage: "",
            prototype: ""
        },

        {
            name: "Retail POS Interface",

            headline: "Every Sale. Simplified.",

            description:
                "A retail point-of-sale interface concept for billing and managing shop transactions.",

            background: "#293425",
            foreground: "#e5f5dc",
            accent: "#a7ce8b",
            radius: "10px",

            tags: ["POS", "Software UI", "Dashboard"],

            client: "Not added",
            price: "Not added",
            duration: "Not added",
            status: "Sample concept",

            image: "",
            wireframeImage: "",
            prototype: ""
        },

        {
            name: "Creative Agency Website",

            headline: "Ideas Into Reality.",

            description:
                "A creative agency website concept combining expressive typography and modern layouts.",

            background: "#252525",
            foreground: "#f5f5f5",
            accent: "#e5c76b",
            radius: "35% 10% 35% 10%",

            tags: ["Agency", "Web Design", "Typography"],

            client: "Not added",
            price: "Not added",
            duration: "Not added",
            status: "Sample concept",

            image: "",
            wireframeImage: "",
            prototype: ""
        }

    ];


    /* =====================================
       03. CREATE DESIGN SCREEN
    ====================================== */

    function createDesignScreen(project, wire = false) {

        const screen = document.createElement("div");

        screen.className = "ux-design-screen";

        screen.style.setProperty(
            "--design-bg",
            project.background
        );

        screen.style.setProperty(
            "--design-fg",
            project.foreground
        );

        screen.style.setProperty(
            "--design-accent",
            project.accent
        );

        screen.style.setProperty(
            "--design-radius",
            project.radius
        );

        screen.innerHTML = `

            <div class="ux-design-nav">

                <strong>ALOE.</strong>

                <span>HOME · EXPLORE</span>

            </div>

            <h3></h3>

            <div class="ux-design-lines">

                <i></i>
                <i></i>

            </div>

            <div class="ux-design-shape"></div>

        `;

        screen.querySelector("h3").textContent =
            project.headline;


        /* ADD REAL PROJECT SCREENSHOTS */

        const imagePath = wire

            ? project.wireframeImage

            : project.image;

        if (imagePath) {

            const image =
                document.createElement("img");

            image.alt = project.name +

                (wire ? " wireframe" : " design");

            image.addEventListener(

                "load",

                () => screen.replaceChildren(image),

                { once: true }

            );

            image.src = imagePath;

        }

        return screen;

    }


    /* =====================================
       04. INFINITE DESIGN WALL
    ====================================== */

    function initializeDesignWall() {

        const universe = get("uxWallUniverse");

        if (!universe) return;

        if (universe.dataset.initialized === "true") {

            return;

        }

        universe.dataset.initialized = "true";

        const rows = [

            get("uxWallRow1"),

            get("uxWallRow2"),

            get("uxWallRow3")

        ];

        const cards = [];

        let selectedIndex = 0;

        let playing = !motionPreference.matches;


        /* CREATE PROJECT CARD */

        function createCard(project, index, duplicate) {

            const button =
                document.createElement("button");

            button.type = "button";

            button.className = "ux-wall-card";

            button.setAttribute(
                "aria-label",
                "Explore " + project.name
            );

            button.setAttribute(
                "aria-pressed",
                "false"
            );

            if (duplicate) {

                button.tabIndex = -1;

            }

            button.appendChild(
                createDesignScreen(project)
            );

            const footer =
                document.createElement("div");

            footer.className =
                "ux-wall-card-footer";

            const title =
                document.createElement("span");

            title.textContent = project.name;

            const arrow =
                document.createElement("span");

            arrow.textContent = "↗";

            footer.append(title, arrow);

            button.appendChild(footer);

            button.addEventListener(
                "click",
                () => selectProject(index)
            );

            cards.push({

                element: button,

                index: index

            });

            return button;

        }


        /* BUILD THREE INFINITE ROWS */

        rows.forEach((row, rowIndex) => {

            if (!row) return;

            const projectsPerRow = 4;

            const start =
                rowIndex * projectsPerRow;

            const indexes = [];

            for (let i = 0; i < projectsPerRow; i++) {

                indexes.push(

                    (start + i) % designProjects.length

                );

            }

            for (let repeat = 0; repeat < 2; repeat++) {

                const group =
                    document.createElement("div");

                group.className = "ux-wall-group";

                if (repeat === 1) {

                    group.setAttribute(
                        "aria-hidden",
                        "true"
                    );

                }

                indexes.forEach(index => {

                    group.appendChild(

                        createCard(

                            designProjects[index],

                            index,

                            repeat === 1

                        )

                    );

                });

                row.appendChild(group);

            }

        });


        /* UPDATE PROJECT INFORMATION */

        function selectProject(index) {

            selectedIndex =

                (

                    index % designProjects.length

                    + designProjects.length

                ) % designProjects.length;

            const project =
                designProjects[selectedIndex];

            cards.forEach(card => {

                const active =
                    card.index === selectedIndex;

                card.element.classList.toggle(
                    "ux-selected",
                    active
                );

                card.element.setAttribute(
                    "aria-pressed",
                    String(active)
                );

            });

            setText(

                "uxProjectNumber",

                "DESIGN / " +

                String(selectedIndex + 1)
                    .padStart(3, "0")

            );

            setText(
                "uxProjectName",
                project.name
            );

            setText(
                "uxProjectDescription",
                project.description
            );

            setText(
                "uxProjectClient",
                project.client
            );

            setText(
                "uxProjectPrice",
                project.price
            );

            setText(
                "uxProjectDuration",
                project.duration
            );

            setText(
                "uxProjectStatus",
                project.status
            );

            const tags = get("uxProjectTags");

            if (tags) {

                tags.replaceChildren();

                project.tags.forEach(value => {

                    const tag =
                        document.createElement("span");

                    tag.textContent = value;

                    tags.appendChild(tag);

                });

            }


            /* FIGMA PROTOTYPE LINK */

            const prototype =
                get("uxPrototypeLink");

            if (prototype) {

                prototype.hidden = true;

                prototype.removeAttribute("href");

                if (project.prototype) {

                    try {

                        const url =
                            new URL(project.prototype);

                        if (

                            url.protocol === "https:" ||

                            url.protocol === "http:"

                        ) {

                            prototype.href = url.href;

                            prototype.hidden = false;

                        }

                    } catch (error) {

                        console.warn(
                            "Invalid prototype URL."
                        );

                    }

                }

            }

        }


        /* =================================
           WALL CONTROLS
        ================================== */

        const prev = get("uxWallPrev");

        const next = get("uxWallNext");

        const play = get("uxWallPlay");

        prev?.addEventListener(
            "click",
            () => selectProject(selectedIndex - 1)
        );

        next?.addEventListener(
            "click",
            () => selectProject(selectedIndex + 1)
        );

        function updatePlayButton() {

            universe.classList.toggle(
                "ux-paused",
                !playing
            );

            universe.classList.toggle(
                "ux-manual",
                motionPreference.matches
            );

            if (!play) return;

            play.disabled = motionPreference.matches;

            play.textContent =
                playing ? "❚❚" : "▶";

            play.setAttribute(

                "aria-label",

                playing

                    ? "Pause design wall"

                    : "Resume design wall"

            );

        }

        play?.addEventListener("click", () => {

            playing = !playing;

            updatePlayButton();

        });

        motionPreference.addEventListener(
            "change",
            () => {

                playing = !motionPreference.matches;

                updatePlayButton();

            }
        );

        universe.addEventListener(
            "keydown",
            event => {

                if (event.key === "ArrowRight") {

                    event.preventDefault();

                    selectProject(selectedIndex + 1);

                }

                if (event.key === "ArrowLeft") {

                    event.preventDefault();

                    selectProject(selectedIndex - 1);

                }

            }
        );


        /* =================================
           FULL SCREEN PROJECT PREVIEW
        ================================== */

        const dialog = get("uxPreviewDialog");

        const open = get("uxOpenPreview");

        const close = get("uxClosePreview");

        const previewWire = get("uxPreviewWire");

        const previewFinal = get("uxPreviewFinal");

        const previewContent = get("uxPreviewContent");

        function renderPreview(wire) {

            if (!previewContent) return;

            const project =
                designProjects[selectedIndex];

            setText(
                "uxPreviewTitle",
                project.name
            );

            previewContent.classList.toggle(
                "ux-wireframe",
                wire
            );

            previewContent.replaceChildren(

                createDesignScreen(project, wire)

            );

            previewWire?.classList.toggle(
                "ux-selected",
                wire
            );

            previewFinal?.classList.toggle(
                "ux-selected",
                !wire
            );

            previewWire?.setAttribute(
                "aria-pressed",
                String(wire)
            );

            previewFinal?.setAttribute(
                "aria-pressed",
                String(!wire)
            );

        }

        open?.addEventListener("click", () => {

            if (!dialog) return;

            renderPreview(false);

            if (!dialog.open) {

                dialog.showModal();

            }

        });

        close?.addEventListener("click", () => {

            dialog?.close();

        });

        previewWire?.addEventListener(
            "click",
            () => renderPreview(true)
        );

        previewFinal?.addEventListener(
            "click",
            () => renderPreview(false)
        );

        dialog?.addEventListener(
            "click",
            event => {

                if (event.target === dialog) {

                    const rect =
                        dialog.getBoundingClientRect();

                    const outside =

                        event.clientX < rect.left ||

                        event.clientX > rect.right ||

                        event.clientY < rect.top ||

                        event.clientY > rect.bottom;

                    if (outside) {

                        dialog.close();

                    }

                }

            }
        );

        selectProject(0);

        updatePlayButton();

    }


    /* =====================================
       05. ANIMATED DESIGN STATISTICS
    ====================================== */

    function initializeDesignStatistics() {

        /*
            Replace null with verified company data.

            Example:

            uxDesignCount: 10

            Do not enter sample numbers as
            actual company achievements.
        */

        const statistics = {

            uxDesignCount: null,

            uxClientCount: null,

            uxActiveCount: null,

            uxExperienceCount: null

        };

        Object.entries(statistics).forEach(
            ([id, target]) => {

                const element = get(id);

                if (!element) return;

                if (

                    target === null ||

                    !Number.isFinite(target) ||

                    target < 0

                ) {

                    element.textContent = "—";

                    return;

                }

                function animateCounter() {

                    if (motionPreference.matches) {

                        element.textContent = target;

                        return;

                    }

                    const start = performance.now();

                    const duration = 1600;

                    function update(time) {

                        const progress = Math.min(

                            (time - start) / duration,

                            1

                        );

                        const eased =

                            1 - Math.pow(1 - progress, 3);

                        element.textContent =

                            Math.round(target * eased);

                        if (progress < 1) {

                            requestAnimationFrame(update);

                        }

                    }

                    requestAnimationFrame(update);

                }

                if ("IntersectionObserver" in window) {

                    const observer =
                        new IntersectionObserver(

                            entries => {

                                if (
                                    entries[0].isIntersecting
                                ) {

                                    animateCounter();

                                    observer.disconnect();

                                }

                            },

                            { threshold: 0.3 }

                        );

                    observer.observe(element);

                } else {

                    element.textContent = target;

                }

            }
        );

    }


    /* =====================================
       06. SCROLL REVEAL ANIMATIONS
    ====================================== */

    function initializeDesignReveal() {

        if (motionPreference.matches) return;

        if (!("IntersectionObserver" in window)) {

            return;

        }

        const elements = document.querySelectorAll(

            ".ux-service-card, " +

            ".ux-price-card, " +

            ".ux-tool, " +

            ".ux-process-content, " +

            ".ux-project-details"

        );

        const observer =
            new IntersectionObserver(

                entries => {

                    entries.forEach(entry => {

                        if (!entry.isIntersecting) {

                            return;

                        }

                        if (

                            typeof entry.target.animate

                            === "function"

                        ) {

                            entry.target.animate(

                                [

                                    {

                                        opacity: 0,

                                        transform:
                                            "translateY(25px)"

                                    },

                                    {

                                        opacity: 1,

                                        transform:
                                            "translateY(0)"

                                    }

                                ],

                                {

                                    duration: 650,

                                    easing: "ease-out"

                                }

                            );

                        }

                        observer.unobserve(entry.target);

                    });

                },

                { threshold: 0.1 }

            );

        elements.forEach(
            element => observer.observe(element)
        );

    }


    /* =====================================
       07. INITIALIZE UI/UX PAGE
    ====================================== */

    function initializeUIUXPage() {

        if (

            !document.body.classList.contains(
                "uiux-page"
            )

        ) return;

        const modules = [

            initializeCreativeStudio,

            initializeDesignWall,

            initializeDesignStatistics,

            initializeDesignReveal

        ];

        modules.forEach(initialize => {

            try {

                initialize();

            } catch (error) {

                console.error(

                    "ALOE UI/UX MODULE ERROR:",

                    initialize.name,

                    error

                );

            }

        });

        console.log(

            "ALOE CREATIVE DESIGN STUDIO ONLINE"

        );

    }

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initializeUIUXPage,

            { once: true }

        );

    } else {

        initializeUIUXPage();

    }

})();
