
"use strict";

/* =========================================
   ALOE DIGITAL SOLUTION
   WEBSITE MAINTENANCE SYSTEM
========================================= */

const mtMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

/* ================= ALL 18 SERVICES ================= */

const mtServices = [

    {
        icon: "↻",
        title: "Regular Website Maintenance",
        description:
            "Routine website checks, updates and technical maintenance to keep your website functioning reliably."
    },

    {
        icon: "⚙",
        title: "Website Bug Fixing",
        description:
            "Identify and resolve website errors, broken functionality and interface issues."
    },

    {
        icon: "◇",
        title: "Website Security Monitoring",
        description:
            "Review website security configuration and monitor for potential security issues."
    },

    {
        icon: "▣",
        title: "Website Backup & Recovery",
        description:
            "Configure website backups and assist with data restoration when required."
    },

    {
        icon: "ϟ",
        title: "Website Performance Optimization",
        description:
            "Improve website loading speed, resource efficiency and overall user experience."
    },

    {
        icon: "✎",
        title: "Website Content Updates",
        description:
            "Update website text, images, banners, product information and business details."
    },

    {
        icon: "▤",
        title: "Database Maintenance",
        description:
            "Maintain database organization, backups and performance for supported applications."
    },

    {
        icon: "▥",
        title: "Server Monitoring",
        description:
            "Configure server health monitoring and review resource usage and availability."
    },

    {
        icon: "◎",
        title: "Domain Management",
        description:
            "Assist with domain configuration, DNS management and renewal coordination."
    },

    {
        icon: "☁",
        title: "Hosting Management",
        description:
            "Manage agreed hosting configurations and coordinate website hosting requirements."
    },

    {
        icon: "♢",
        title: "SSL Certificate Management",
        description:
            "Assist with SSL certificate configuration, renewal and HTTPS functionality."
    },

    {
        icon: "◉",
        title: "Website Uptime Monitoring",
        description:
            "Configure website availability checks and downtime notifications."
    },

    {
        icon: "↗",
        title: "Broken Link Repair",
        description:
            "Identify broken internal and external links and correct affected website navigation."
    },

    {
        icon: "⬡",
        title: "Plugin & Framework Updates",
        description:
            "Maintain supported plugins, libraries and frameworks with compatibility checks."
    },

    {
        icon: "▧",
        title: "E-Commerce Maintenance",
        description:
            "Maintain online store functionality, product catalogues and checkout integrations."
    },

    {
        icon: "▯",
        title: "Mobile Responsiveness Fixes",
        description:
            "Resolve layout and usability issues across mobile phones, tablets and desktop devices."
    },

    {
        icon: "✦",
        title: "Technical Support",
        description:
            "Provide technical assistance for website issues within the agreed support scope."
    },

    {
        icon: "⌘",
        title: "Custom Maintenance Solutions",
        description:
            "Create a tailored website maintenance strategy based on your business requirements."
    }

];

/* ================= PROJECT DATABASE ================= */

/*
    These are sample project concepts.

    Replace the details with your actual completed
    projects when available.

    All dashboard metrics below are demonstration data.
*/

const mtProjects = [

    {
        name: "Business Website Maintenance",

        description:
            "A maintenance concept for business websites, including content updates, performance optimization, backups and uptime monitoring.",

        uptime: "99.9%",

        speed: "0.8s",

        backup: "Ready",

        health: "Good",

        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "Lighthouse"
        ],

        client: "Not added",

        price: "Not added",

        duration: "Not added",

        status: "Sample concept",

        url: ""
    },

    {
        name: "E-Commerce Store Maintenance",

        description:
            "A maintenance concept covering online store updates, product catalogue management, database backups and checkout functionality checks.",

        uptime: "99.8%",

        speed: "1.2s",

        backup: "Ready",

        health: "Good",

        technologies: [
            "JavaScript",
            "Node.js",
            "MySQL",
            "REST API"
        ],

        client: "Not added",

        price: "Not added",

        duration: "Not added",

        status: "Sample concept",

        url: ""
    },

    {
        name: "Portfolio Website Maintenance",

        description:
            "A maintenance concept for personal portfolios, including responsive layout fixes, project updates, broken link repair and speed optimization.",

        uptime: "99.9%",

        speed: "0.5s",

        backup: "Ready",

        health: "Good",

        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "GitHub"
        ],

        client: "Not added",

        price: "Not added",

        duration: "Not added",

        status: "Sample concept",

        url: ""
    },

    {
        name: "Business Dashboard Maintenance",

        description:
            "A technical maintenance concept for business dashboards, covering application functionality, database health and backend monitoring.",

        uptime: "99.7%",

        speed: "0.9s",

        backup: "Ready",

        health: "Good",

        technologies: [
            "Node.js",
            "MySQL",
            "JavaScript",
            "REST API"
        ],

        client: "Not added",

        price: "Not added",

        duration: "Not added",

        status: "Sample concept",

        url: ""
    },

    {
        name: "Educational Website Maintenance",

        description:
            "A maintenance concept for educational platforms, including course content updates, website availability and responsive interface improvements.",

        uptime: "99.8%",

        speed: "1.0s",

        backup: "Ready",

        health: "Good",

        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "MySQL"
        ],

        client: "Not added",

        price: "Not added",

        duration: "Not added",

        status: "Sample concept",

        url: ""
    },

    {
        name: "3D Website Maintenance",

        description:
            "A maintenance concept for interactive 3D websites, including animation performance, browser compatibility and asset optimization.",

        uptime: "99.9%",

        speed: "1.4s",

        backup: "Ready",

        health: "Good",

        technologies: [
            "Three.js",
            "WebGL",
            "JavaScript",
            "CSS3"
        ],

        client: "Not added",

        price: "Not added",

        duration: "Not added",

        status: "Sample concept",

        url: ""
    }

];

/* ================= COMPANY STATISTICS ================= */

/*
    Enter your verified company statistics here.

    Example:
    completed: 10

    null displays a dash instead of invented data.
*/

const mtStatistics = {

    completed: null,

    clients: null,

    active: null,

    experience: null

};

/* ================= HELPER FUNCTIONS ================= */

function mtSetText(id, value) {

    const element = document.getElementById(id);

    if (element) {

        element.textContent = value;

    }

}

function mtCreateElement(tag, className, text) {

    const element = document.createElement(tag);

    if (className) {

        element.className = className;

    }

    if (text !== undefined) {

        element.textContent = text;

    }

    return element;

}

function mtWrapIndex(index, length) {

    return ((index % length) + length) % length;

}

/* ================= MOBILE NAVIGATION ================= */

function initializeMtNavigation() {

    const toggle = document.getElementById(
        "mtMenuToggle"
    );

    const nav = document.getElementById(
        "mtNavLinks"
    );

    if (!toggle || !nav) return;

    function closeMenu() {

        nav.classList.remove("mt-open");

        toggle.textContent = "☰";

        toggle.setAttribute(
            "aria-expanded",
            "false"
        );

    }

    toggle.addEventListener("click", () => {

        const open = nav.classList.toggle(
            "mt-open"
        );

        toggle.textContent = open ? "✕" : "☰";

        toggle.setAttribute(
            "aria-expanded",
            String(open)
        );

    });

    nav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeMenu();

        }

    });

    document.addEventListener("click", event => {

        if (

            !nav.contains(event.target) &&

            !toggle.contains(event.target)

        ) {

            closeMenu();

        }

    });

    window.addEventListener("resize", () => {

        if (window.innerWidth > 950) {

            closeMenu();

        }

    });

}

/* ================= GENERATE SERVICES ================= */

function initializeMtServices() {

    const grid = document.getElementById(
        "mtServicesGrid"
    );

    if (!grid) return;

    const fragment = document.createDocumentFragment();

    mtServices.forEach((service, index) => {

        const card = mtCreateElement(
            "article",
            "mt-service-card"
        );

        const icon = mtCreateElement(
            "div",
            "mt-service-icon",
            service.icon
        );

        icon.setAttribute("aria-hidden", "true");

        const number = mtCreateElement(

            "span",

            "mt-service-number",

            String(index + 1).padStart(2, "0")

        );

        const title = mtCreateElement(
            "h3",
            "",
            service.title
        );

        const description = mtCreateElement(
            "p",
            "",
            service.description
        );

        card.append(

            icon,

            number,

            title,

            description

        );

        fragment.appendChild(card);

    });

    grid.replaceChildren(fragment);

}

/* ================= PARTICLE SYSTEM ================= */

function initializeMtParticles(canvasId, particleCount) {

    const canvas = document.getElementById(canvasId);

    if (!canvas) return;

    const context = canvas.getContext("2d");

    if (!context) return;

    let width = 0;

    let height = 0;

    let particles = [];

    let visible = true;

    let frame = null;

    let lastTime = 0;

    function createParticles() {

        const count = window.innerWidth < 600

            ? Math.floor(particleCount * 0.45)

            : particleCount;

        particles = Array.from(

            { length: count },

            () => ({

                x: Math.random(),

                y: Math.random(),

                radius: Math.random() * 1.5 + 0.3,

                vx: (Math.random() - 0.5) * 0.015,

                vy: (Math.random() - 0.5) * 0.015,

                opacity: Math.random() * 0.5 + 0.1

            })

        );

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

        context.setTransform(
            dpr, 0, 0, dpr, 0, 0
        );

        draw(0);

    }

    function draw(delta) {

        context.clearRect(0, 0, width, height);

        particles.forEach(particle => {

            particle.x += particle.vx * delta;

            particle.y += particle.vy * delta;

            if (particle.x < 0) particle.x = 1;

            if (particle.x > 1) particle.x = 0;

            if (particle.y < 0) particle.y = 1;

            if (particle.y > 1) particle.y = 0;

            context.beginPath();

            context.arc(

                particle.x * width,

                particle.y * height,

                particle.radius,

                0,

                Math.PI * 2

            );

            context.fillStyle =

                `rgba(131,234,163,${particle.opacity})`;

            context.fill();

        });

    }

    function animate(time) {

        frame = null;

        if (

            !visible ||

            document.hidden ||

            mtMotion.matches

        ) return;

        const delta = lastTime

            ? Math.min((time - lastTime) / 1000, 0.05)

            : 0;

        lastTime = time;

        draw(delta);

        frame = requestAnimationFrame(animate);

    }

    function stop() {

        if (frame !== null) {

            cancelAnimationFrame(frame);

            frame = null;

        }

        lastTime = 0;

    }

    function start() {

        if (

            frame === null &&

            visible &&

            !document.hidden &&

            !mtMotion.matches

        ) {

            frame = requestAnimationFrame(animate);

        }

    }

    createParticles();

    resize();

    if ("ResizeObserver" in window) {

        const resizeObserver = new ResizeObserver(resize);

        resizeObserver.observe(canvas);

    } else {

        window.addEventListener("resize", resize);

    }

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            entries => {

                visible = entries[0].isIntersecting;

                if (visible) {

                    start();

                } else {

                    stop();

                }

            }

        );

        observer.observe(canvas);

    }

    document.addEventListener(

        "visibilitychange",

        () => {

            if (document.hidden) {

                stop();

            } else {

                start();

            }

        }

    );

    mtMotion.addEventListener("change", () => {

        if (mtMotion.matches) {

            stop();

            draw(0);

        } else {

            start();

        }

    });

    start();

}

/* ================= SYSTEM CONTROL CENTRE ================= */

function initializeMtControlCentre() {

    const centre = document.getElementById(
        "mtControlCentre"
    );

    const server = document.getElementById(
        "mtServer"
    );

    const scanBtn = document.getElementById(
        "mtScanBtn"
    );

    const pauseBtn = document.getElementById(
        "mtPauseBtn"
    );

    const resetBtn = document.getElementById(
        "mtResetBtn"
    );

    if (

        !centre ||

        !server ||

        !scanBtn ||

        !pauseBtn ||

        !resetBtn

    ) return;

    let paused = mtMotion.matches;

    let scanTimer = null;

    function updatePause() {

        centre.classList.toggle(

            "mt-paused",

            paused

        );

        pauseBtn.textContent = paused

            ? "Resume"

            : "Pause";

        pauseBtn.setAttribute(

            "aria-pressed",

            String(paused)

        );

    }

    function resetServer() {

        server.style.transform =

            "rotateX(-12deg) rotateY(-30deg)";

    }

    centre.addEventListener("pointermove", event => {

        if (

            paused ||

            mtMotion.matches ||

            event.pointerType === "touch"

        ) return;

        const rect = centre.getBoundingClientRect();

        const x =

            (event.clientX - rect.left) / rect.width - 0.5;

        const y =

            (event.clientY - rect.top) / rect.height - 0.5;

        server.style.transform =

            `rotateX(${-12 - y * 25}deg)

             rotateY(${-30 + x * 45}deg)`;

    });

    centre.addEventListener(

        "pointerleave",

        resetServer

    );

    scanBtn.addEventListener("click", () => {

        clearTimeout(scanTimer);

        centre.classList.remove("mt-scanning");

        if (!mtMotion.matches) {

            paused = false;

            updatePause();

            centre.classList.add("mt-scanning");

        }

        scanBtn.disabled = true;

        mtSetText(

            "mtSystemStatus",

            "◉ SIMULATED SYSTEM SCAN IN PROGRESS"

        );

        scanTimer = setTimeout(() => {

            centre.classList.remove("mt-scanning");

            scanBtn.disabled = false;

            mtSetText(

                "mtSystemStatus",

                "✓ DEMO SCAN COMPLETE"

            );

        }, 3500);

    });

    pauseBtn.addEventListener("click", () => {

        paused = !paused;

        updatePause();

        if (paused) {

            resetServer();

        }

    });

    resetBtn.addEventListener("click", () => {

        clearTimeout(scanTimer);

        centre.classList.remove("mt-scanning");

        paused = mtMotion.matches;

        scanBtn.disabled = false;

        updatePause();

        resetServer();

        mtSetText(

            "mtSystemStatus",

            "● DEMO SYSTEM ONLINE"

        );

    });

    mtMotion.addEventListener("change", () => {

        paused = mtMotion.matches;

        updatePause();

        resetServer();

    });

    updatePause();

}

/* ================= DASHBOARD CHART ================= */

function createMtDashboardChart() {

    const namespace = "http://www.w3.org/2000/svg";

    const svg = document.createElementNS(
        namespace,
        "svg"
    );

    svg.setAttribute("viewBox", "0 0 300 60");

    svg.setAttribute(
        "class",
        "mt-dashboard-chart"
    );

    svg.setAttribute("aria-hidden", "true");

    const area = document.createElementNS(
        namespace,
        "path"
    );

    area.setAttribute(

        "d",

        "M0 48 L25 40 L50 44 L75 25 L100 31 " +

        "L125 18 L150 25 L175 12 L200 20 " +

        "L225 9 L250 15 L275 5 L300 10 " +

        "L300 60 L0 60 Z"

    );

    area.setAttribute(
        "fill",
        "rgba(131,234,163,0.08)"
    );

    const line = document.createElementNS(
        namespace,
        "path"
    );

    line.setAttribute(

        "d",

        "M0 48 L25 40 L50 44 L75 25 L100 31 " +

        "L125 18 L150 25 L175 12 L200 20 " +

        "L225 9 L250 15 L275 5 L300 10"

    );

    line.setAttribute("fill", "none");

    line.setAttribute("stroke", "#83eaa3");

    line.setAttribute("stroke-width", "2");

    line.setAttribute("stroke-linejoin", "round");

    svg.append(area, line);

    return svg;

}

/* ================= CREATE PROJECT CARD ================= */

function createMtProjectCard(project, index) {

    const card = mtCreateElement(

        "button",

        "mt-project-card"

    );

    card.type = "button";

    card.dataset.index = index;

    card.setAttribute(

        "aria-label",

        `Select ${project.name}`

    );

    const header = mtCreateElement(

        "div",

        "mt-dashboard-header"

    );

    header.append(

        mtCreateElement("span", "", "● SYSTEM MONITOR"),

        mtCreateElement("span", "", "DEMO")

    );

    const title = mtCreateElement(

        "h3",

        "mt-dashboard-title",

        project.name

    );

    const metrics = mtCreateElement(

        "div",

        "mt-dashboard-metrics"

    );

    const metricData = [

        ["Uptime", project.uptime],

        ["Load Time", project.speed],

        ["Backup", project.backup],

        ["Health", project.health]

    ];

    metricData.forEach(([label, value]) => {

        const metric = mtCreateElement(

            "div",

            "mt-dashboard-metric"

        );

        metric.append(

            mtCreateElement("span", "", label),

            mtCreateElement("strong", "", value)

        );

        metrics.appendChild(metric);

    });

    card.append(

        header,

        title,

        metrics,

        createMtDashboardChart()

    );

    return card;

}

/* ================= 3D PROJECT CAROUSEL ================= */

function initializeMtProjectCarousel() {

    const showroom = document.getElementById(
        "mtShowroom"
    );

    const stage = document.getElementById(
        "mtProjectStage"
    );

    const previous = document.getElementById(
        "mtProjectPrev"
    );

    const next = document.getElementById(
        "mtProjectNext"
    );

    const play = document.getElementById(
        "mtProjectPlay"
    );

    if (

        !showroom ||

        !stage ||

        !previous ||

        !next ||

        !play ||

        !mtProjects.length

    ) return;

    const total = mtProjects.length;

    let activeIndex = 0;

    let playing = !mtMotion.matches;

    let hovered = false;

    let focused = false;

    let visible = true;

    let autoTimer = null;

    let touchStartX = null;

    const cards = mtProjects.map(

        (project, index) => {

            const card = createMtProjectCard(
                project,
                index
            );

            card.addEventListener("click", () => {

                selectProject(index);

            });

            stage.appendChild(card);

            return card;

        }

    );

    /* Update Project Information */

    function updateDetails() {

        const project = mtProjects[activeIndex];

        mtSetText(

            "mtProjectCounter",

            `${String(activeIndex + 1).padStart(2, "0")}` +

            ` / ${String(total).padStart(2, "0")}`

        );

        mtSetText(

            "mtProjectNumber",

            `PROJECT ${String(activeIndex + 1).padStart(2, "0")}`

        );

        mtSetText(
            "mtProjectName",
            project.name
        );

        mtSetText(
            "mtProjectDescription",
            project.description
        );

        mtSetText(
            "mtProjectClient",
            project.client
        );

        mtSetText(
            "mtProjectPrice",
            project.price
        );

        mtSetText(
            "mtProjectDuration",
            project.duration
        );

        mtSetText(
            "mtProjectStatus",
            project.status
        );

        const technologies = document.getElementById(

            "mtProjectTechnologies"

        );

        if (technologies) {

            technologies.replaceChildren();

            project.technologies.forEach(technology => {

                technologies.appendChild(

                    mtCreateElement(

                        "span",

                        "",

                        technology

                    )

                );

            });

        }

        const visit = document.getElementById(

            "mtProjectVisit"

        );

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

                } catch {

                    console.warn(

                        "Invalid project URL:",

                        project.url

                    );

                }

            }

        }

    }

    /* 3D Positioning */

    function positionCards() {

        const width = stage.clientWidth;

        const mobile = width < 600;

        const gap = mobile

            ? Math.max(110, width * 0.35)

            : Math.min(width * 0.28, 340);

        cards.forEach((card, index) => {

            let distance = index - activeIndex;

            if (distance > total / 2) {

                distance -= total;

            }

            if (distance < -total / 2) {

                distance += total;

            }

            const absolute = Math.abs(distance);

            const active = distance === 0;

            const x = distance * gap;

            const y = active ? -10 : 15;

            const z = active ? 65 : -absolute * 140;

            const rotation = distance * -27;

            const scale = active

                ? 1

                : Math.max(0.5, 0.85 - absolute * 0.08);

            const shown = absolute <= (mobile ? 1 : 2);

            card.style.transform =

                `translate3d(${x}px, ${y}px, ${z}px)

                 rotateY(${rotation}deg)

                 scale(${scale})`;

            card.style.opacity = active

                ? "1"

                : shown

                    ? String(Math.max(0.25, 0.75 - absolute * 0.15))

                    : "0";

            card.style.zIndex = String(20 - absolute);

            card.style.pointerEvents = shown

                ? "auto"

                : "none";

            card.classList.toggle(

                "mt-active",

                active

            );

            card.tabIndex = active ? 0 : -1;

            card.setAttribute(

                "aria-hidden",

                String(!shown)

            );

            card.setAttribute(

                "aria-pressed",

                String(active)

            );

        });

    }

    /* Automatic Carousel */

    function stopAuto() {

        if (autoTimer !== null) {

            clearInterval(autoTimer);

            autoTimer = null;

        }

    }

    function startAuto() {

        stopAuto();

        if (

            !playing ||

            hovered ||

            focused ||

            !visible ||

            document.hidden ||

            mtMotion.matches

        ) return;

        autoTimer = setInterval(() => {

            activeIndex = mtWrapIndex(

                activeIndex + 1,

                total

            );

            positionCards();

            updateDetails();

        }, 4500);

    }

    function updatePlayButton() {

        play.textContent = playing ? "Ⅱ" : "▶";

        play.setAttribute(

            "aria-label",

            playing

                ? "Pause automatic carousel"

                : "Play automatic carousel"

        );

        play.setAttribute(

            "aria-pressed",

            String(playing)

        );

    }

    function selectProject(index) {

        activeIndex = mtWrapIndex(index, total);

        positionCards();

        updateDetails();

        startAuto();

    }

    /* Carousel Controls */

    previous.addEventListener("click", () => {

        selectProject(activeIndex - 1);

    });

    next.addEventListener("click", () => {

        selectProject(activeIndex + 1);

    });

    play.addEventListener("click", () => {

        if (mtMotion.matches) return;

        playing = !playing;

        updatePlayButton();

        startAuto();

    });

    /* Mouse Hover */

    showroom.addEventListener("mouseenter", () => {

        hovered = true;

        stopAuto();

    });

    showroom.addEventListener("mouseleave", () => {

        hovered = false;

        startAuto();

    });

    /* Keyboard Accessibility */

    showroom.addEventListener("focusin", () => {

        focused = true;

        stopAuto();

    });

    showroom.addEventListener("focusout", event => {

        if (!showroom.contains(event.relatedTarget)) {

            focused = false;

            startAuto();

        }

    });

    showroom.addEventListener("keydown", event => {

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            selectProject(activeIndex - 1);

        }

        if (event.key === "ArrowRight") {

            event.preventDefault();

            selectProject(activeIndex + 1);

        }

    });

    /* Mobile Swipe */

    stage.addEventListener(

        "touchstart",

        event => {

            touchStartX = event.changedTouches[0].clientX;

        },

        { passive: true }

    );

    stage.addEventListener(

        "touchend",

        event => {

            if (touchStartX === null) return;

            const difference =

                event.changedTouches[0].clientX -

                touchStartX;

            if (Math.abs(difference) > 45) {

                selectProject(

                    activeIndex + (difference < 0 ? 1 : -1)

                );

            }

            touchStartX = null;

        },

        { passive: true }

    );

    stage.addEventListener("touchcancel", () => {

        touchStartX = null;

    });

    /* Responsive Layout */

    if ("ResizeObserver" in window) {

        const resizeObserver = new ResizeObserver(

            positionCards

        );

        resizeObserver.observe(stage);

    } else {

        window.addEventListener(

            "resize",

            positionCards

        );

    }

    /* Pause When Outside Screen */

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            entries => {

                visible = entries[0].isIntersecting;

                startAuto();

            },

            { threshold: 0.1 }

        );

        observer.observe(showroom);

    }

    document.addEventListener(

        "visibilitychange",

        startAuto

    );

    mtMotion.addEventListener("change", () => {

        playing = !mtMotion.matches;

        play.disabled = mtMotion.matches;

        updatePlayButton();

        startAuto();

    });

    play.disabled = mtMotion.matches;

    positionCards();

    updateDetails();

    updatePlayButton();

    startAuto();

}

/* ================= STATISTICS COUNTER ================= */

function initializeMtStatistics() {

    const statistics = [

        ["mtCompletedCount", mtStatistics.completed],

        ["mtClientCount", mtStatistics.clients],

        ["mtActiveCount", mtStatistics.active],

        ["mtExperienceCount", mtStatistics.experience]

    ];

    statistics.forEach(([id, value]) => {

        const element = document.getElementById(id);

        if (!element) return;

        if (

            value === null ||

            !Number.isFinite(value) ||

            value < 0

        ) {

            element.textContent = "—";

            return;

        }

        function animateCounter() {

            if (mtMotion.matches) {

                element.textContent = String(value);

                return;

            }

            const duration = 1200;

            const start = performance.now();

            function frame(time) {

                const progress = Math.min(

                    (time - start) / duration,

                    1

                );

                const eased =

                    1 - Math.pow(1 - progress, 3);

                element.textContent = String(

                    Math.round(value * eased)

                );

                if (progress < 1) {

                    requestAnimationFrame(frame);

                }

            }

            requestAnimationFrame(frame);

        }

        if ("IntersectionObserver" in window) {

            const observer = new IntersectionObserver(

                entries => {

                    if (entries[0].isIntersecting) {

                        animateCounter();

                        observer.disconnect();

                    }

                },

                { threshold: 0.3 }

            );

            observer.observe(element);

        } else {

            element.textContent = String(value);

        }

    });

}

/* ================= SCROLL REVEAL ================= */

function initializeMtScrollReveal() {

    if (

        mtMotion.matches ||

        !("IntersectionObserver" in window)

    ) return;

    const elements = document.querySelectorAll(

        ".mt-section-heading, " +

        ".mt-service-card, " +

        ".mt-stat-card, " +

        ".mt-technology-grid > div, " +

        ".mt-process-grid article"

    );

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(

                        "mt-visible"

                    );

                    observer.unobserve(entry.target);

                }

            });

        },

        { threshold: 0.08 }

    );

    elements.forEach((element, index) => {

        element.classList.add("mt-reveal");

        element.style.transitionDelay =

            `${(index % 3) * 70}ms`;

        observer.observe(element);

    });

}

/* ================= 3D PRICING TILT ================= */

function initializeMtPricingTilt() {

    const cards = document.querySelectorAll(

        ".mt-price-card"

    );

    cards.forEach(card => {

        card.addEventListener("pointermove", event => {

            if (

                mtMotion.matches ||

                event.pointerType === "touch"

            ) return;

            const rect = card.getBoundingClientRect();

            const x =

                (event.clientX - rect.left) / rect.width - 0.5;

            const y =

                (event.clientY - rect.top) / rect.height - 0.5;

            card.style.transform =

                `perspective(1000px)

                 rotateX(${-y * 7}deg)

                 rotateY(${x * 7}deg)

                 translateY(-4px)`;

        });

        card.addEventListener("pointerleave", () => {

            card.style.transform = "";

        });

    });

}

/* ================= FAQ ================= */

function initializeMtFaq() {

    const items = document.querySelectorAll(

        ".mt-faq details"

    );

    items.forEach(item => {

        item.addEventListener("toggle", () => {

            if (!item.open) return;

            items.forEach(other => {

                if (other !== item && other.open) {

                    other.open = false;

                }

            });

        });

    });

}

/* ================= FOOTER YEAR ================= */

function initializeMtFooter() {

    mtSetText(

        "mtYear",

        new Date().getFullYear()

    );

}

/* ================= INITIALIZE WEBSITE ================= */

function initializeMaintenancePage() {

    const modules = [

        initializeMtNavigation,

        initializeMtServices,

        initializeMtControlCentre,

        initializeMtProjectCarousel,

        initializeMtStatistics,

        initializeMtScrollReveal,

        initializeMtPricingTilt,

        initializeMtFaq,

        initializeMtFooter,

        () => initializeMtParticles(

            "mtHeroCanvas",

            180

        ),

        () => initializeMtParticles(

            "mtProjectCanvas",

            110

        )

    ];

    modules.forEach(initialize => {

        try {

            initialize();

        } catch (error) {

            console.error(

                "Maintenance module error:",

                error

            );

        }

    });

    console.log(

        "ALOE WEBSITE MAINTENANCE SYSTEM ONLINE"

    );

    console.log(

        "ALOE 3D SYSTEM CONTROL CENTRE ONLINE"

    );

    console.log(

        "ALOE LIVE MONITORING DASHBOARD ONLINE"

    );

    console.log(

        "All 18 maintenance services initialized."

    );

}

/* ================= DOM READY ================= */

if (document.readyState === "loading") {

    document.addEventListener(

        "DOMContentLoaded",

        initializeMaintenancePage,

        { once: true }

    );

} else {

    initializeMaintenancePage();

}