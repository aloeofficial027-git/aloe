
"use strict";

/* ==========================================
   ALOE SEO OPTIMIZATION
   MAIN JAVASCRIPT SYSTEM
========================================== */

const seoMotionPreference = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


/* ==========================================
   HELPER FUNCTIONS
========================================== */

function seoGet(id) {
    return document.getElementById(id);
}

function seoSetText(id, value) {

    const element = seoGet(id);

    if (element) {
        element.textContent = value;
    }

}

function seoClamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
}

function seoWrap(index, length) {
    return ((index % length) + length) % length;
}

function seoCanvasSize(canvas, context) {

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    const pixelWidth = Math.round(width * dpr);
    const pixelHeight = Math.round(height * dpr);

    if (
        canvas.width !== pixelWidth ||
        canvas.height !== pixelHeight
    ) {

        canvas.width = pixelWidth;
        canvas.height = pixelHeight;

    }

    context.setTransform(
        dpr, 0, 0, dpr, 0, 0
    );

    return {
        width,
        height,
        dpr
    };

}


/* ==========================================
   SEO PROJECT DATABASE

   Replace sample information with verified
   project details when available.
========================================== */

const seoProjects = [

    {
        name: "Business Website SEO",

        description:
            "Sample business website transformation focusing " +
            "on technical health, content structure, search " +
            "visibility and website performance.",

        client: "Not added",
        price: "Not added",
        duration: "Not added",
        status: "Sample concept",

        technologies: [
            "Google Search Console",
            "On-Page SEO",
            "Lighthouse",
            "XML Sitemap"
        ],

        before: {
            score: 32,
            performance: 35,
            technical: 28,
            content: 40,
            mobile: 45,
            traffic: [120, 135, 125, 150, 145, 160]
        },

        after: {
            score: 78,
            performance: 85,
            technical: 80,
            content: 76,
            mobile: 92,
            traffic: [160, 190, 225, 260, 300, 350]
        },

        url: ""
    },

    {
        name: "E-Commerce SEO",

        description:
            "Sample online store optimization focusing on " +
            "product page metadata, category structure, " +
            "structured data and organic product discovery.",

        client: "Not added",
        price: "Not added",
        duration: "Not added",
        status: "Sample concept",

        technologies: [
            "E-Commerce SEO",
            "Structured Data",
            "Google Analytics",
            "Technical SEO"
        ],

        before: {
            score: 41,
            performance: 38,
            technical: 42,
            content: 48,
            mobile: 52,
            traffic: [180, 200, 195, 210, 205, 230]
        },

        after: {
            score: 89,
            performance: 88,
            technical: 92,
            content: 87,
            mobile: 95,
            traffic: [230, 280, 310, 390, 450, 520]
        },

        url: ""
    },

    {
        name: "Local Business SEO",

        description:
            "Sample local business visibility project focusing " +
            "on relevant location-based keywords, business " +
            "profile information and local search optimization.",

        client: "Not added",
        price: "Not added",
        duration: "Not added",
        status: "Sample concept",

        technologies: [
            "Local SEO",
            "Google Business Profile",
            "Keyword Research",
            "Content SEO"
        ],

        before: {
            score: 25,
            performance: 40,
            technical: 30,
            content: 25,
            mobile: 48,
            traffic: [60, 65, 70, 68, 75, 80]
        },

        after: {
            score: 76,
            performance: 82,
            technical: 79,
            content: 80,
            mobile: 88,
            traffic: [80, 110, 135, 170, 205, 240]
        },

        url: ""
    },

    {
        name: "Portfolio Website SEO",

        description:
            "Sample personal portfolio optimization covering " +
            "metadata, semantic HTML, sitemap submission, " +
            "website performance and personal brand visibility.",

        client: "Not added",
        price: "Not added",
        duration: "Not added",
        status: "Sample concept",

        technologies: [
            "HTML5",
            "Google Search Console",
            "Robots.txt",
            "PageSpeed Insights"
        ],

        before: {
            score: 35,
            performance: 48,
            technical: 35,
            content: 38,
            mobile: 55,
            traffic: [25, 30, 35, 32, 40, 45]
        },

        after: {
            score: 82,
            performance: 94,
            technical: 85,
            content: 82,
            mobile: 96,
            traffic: [45, 60, 80, 105, 125, 160]
        },

        url: ""
    },

    {
        name: "Technical SEO Audit",

        description:
            "Sample technical audit addressing crawlability, " +
            "page performance, internal linking, structured " +
            "data and website architecture.",

        client: "Not added",
        price: "Not added",
        duration: "Not added",
        status: "Sample concept",

        technologies: [
            "Lighthouse",
            "Technical SEO",
            "Core Web Vitals",
            "Structured Data"
        ],

        before: {
            score: 46,
            performance: 42,
            technical: 45,
            content: 55,
            mobile: 50,
            traffic: [200, 210, 205, 220, 215, 230]
        },

        after: {
            score: 94,
            performance: 96,
            technical: 97,
            content: 91,
            mobile: 98,
            traffic: [230, 280, 320, 370, 420, 480]
        },

        url: ""
    }

];


/* ==========================================
   COMPANY STATISTICS

   null = information not provided.
   Enter only actual company statistics.
========================================== */

const seoStatistics = {

    seoCompletedCount: null,

    seoClientCount: null,

    seoActiveCount: null,

    seoExperienceCount: null

};


/* ==========================================
   PARTICLE BACKGROUND ENGINE
========================================== */

function initializeSeoParticles(
    canvasId,
    desktopCount,
    mobileCount
) {

    const canvas = seoGet(canvasId);

    if (!canvas) return;

    const context = canvas.getContext("2d");

    if (!context) return;

    let width = 0;
    let height = 0;

    let visible = true;
    let lastTime = 0;

    let particles = [];

    function createParticles() {

        const count = window.innerWidth < 700
            ? mobileCount
            : desktopCount;

        particles = Array.from(
            { length: count },
            () => ({

                x: Math.random(),
                y: Math.random(),

                radius: Math.random() * 1.5 + 0.3,

                vx: (Math.random() - 0.5) * 0.018,
                vy: (Math.random() - 0.5) * 0.018,

                alpha: Math.random() * 0.6 + 0.1,

                phase: Math.random() * Math.PI * 2

            })
        );

    }

    function resize() {

        const size = seoCanvasSize(
            canvas,
            context
        );

        width = size.width;
        height = size.height;

        if (!particles.length) {
            createParticles();
        }

        draw(0, 0);

    }

    function draw(delta, time) {

        if (!width || !height) return;

        context.clearRect(
            0, 0, width, height
        );

        particles.forEach(particle => {

            particle.x += particle.vx * delta;
            particle.y += particle.vy * delta;

            particle.x = seoWrap(
                particle.x, 1
            );

            particle.y = seoWrap(
                particle.y, 1
            );

            const alpha = particle.alpha *
                (
                    0.75 +
                    Math.sin(
                        time * 1.2 + particle.phase
                    ) * 0.25
                );

            context.beginPath();

            context.arc(
                particle.x * width,
                particle.y * height,
                particle.radius,
                0,
                Math.PI * 2
            );

            context.fillStyle =
                `rgba(131,234,163,${alpha})`;

            context.fill();

        });

    }

    function animate(now) {

        requestAnimationFrame(animate);

        const delta = lastTime
            ? Math.min(
                (now - lastTime) / 1000,
                0.05
            )
            : 0;

        lastTime = now;

        if (
            !visible ||
            document.hidden ||
            seoMotionPreference.matches
        ) {
            return;
        }

        draw(delta, now / 1000);

    }

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            entries => {

                visible = entries[0].isIntersecting;

            }
        );

        observer.observe(canvas);

    }

    if ("ResizeObserver" in window) {

        const resizeObserver = new ResizeObserver(
            resize
        );

        resizeObserver.observe(canvas);

    } else {

        window.addEventListener(
            "resize",
            resize
        );

    }

    resize();

    requestAnimationFrame(animate);

}


/* ==========================================
   SEARCH ENGINE RADAR
========================================== */

function initializeSeoRadar() {

    const canvas = seoGet("seoRadarCanvas");

    const container = seoGet(
        "seoRadarContainer"
    );

    const stage = seoGet("seoRadarStage");

    const scene = seoGet("seoRadarScene");

    const pauseButton = seoGet("seoRadarPause");

    const speedInput = seoGet("seoRadarSpeed");

    const resetButton = seoGet("seoRadarReset");

    if (
        !canvas ||
        !container ||
        !stage ||
        !scene
    ) {
        return;
    }

    const context = canvas.getContext("2d");

    if (!context) return;

    const TAU = Math.PI * 2;

    let width = 0;
    let height = 0;

    let angle = -Math.PI / 2;

    let speed = 1;

    let playing = !seoMotionPreference.matches;

    let visible = true;

    let lastTime = 0;

    let elapsed = 0;

    let detectedCount = 0;

    let lastReadingUpdate = 0;


    /* WEBSITE DISCOVERY NODES */

    const nodes = [

        {
            label: "KEYWORDS",
            angle: -1.1,
            distance: 0.70,
            intensity: 0,
            detected: false
        },

        {
            label: "INDEXING",
            angle: -0.25,
            distance: 0.54,
            intensity: 0,
            detected: false
        },

        {
            label: "TRAFFIC",
            angle: 0.75,
            distance: 0.72,
            intensity: 0,
            detected: false
        },

        {
            label: "CONTENT",
            angle: 1.75,
            distance: 0.48,
            intensity: 0,
            detected: false
        },

        {
            label: "TECHNICAL",
            angle: 2.7,
            distance: 0.73,
            intensity: 0,
            detected: false
        },

        {
            label: "RANKING",
            angle: 3.65,
            distance: 0.52,
            intensity: 0,
            detected: false
        },

        {
            label: "LOCAL SEO",
            angle: 4.3,
            distance: 0.36,
            intensity: 0,
            detected: false
        },

        {
            label: "BACKLINKS",
            angle: 0.2,
            distance: 0.30,
            intensity: 0,
            detected: false
        }

    ];


    function updateControls() {

        if (pauseButton) {

            pauseButton.textContent =
                playing ? "Pause" : "Resume";

            pauseButton.setAttribute(
                "aria-label",
                playing
                    ? "Pause radar animation"
                    : "Resume radar animation"
            );

        }

        container.classList.toggle(
            "is-paused",
            !playing
        );

        seoSetText(
            "seoRadarStatus",
            playing ? "● SCANNING" : "● PAUSED"
        );

    }


    function resize() {

        const size = seoCanvasSize(
            canvas,
            context
        );

        width = size.width;
        height = size.height;

        drawRadar();

    }


    function drawCircle(
        x,
        y,
        radius,
        color,
        lineWidth = 1
    ) {

        context.beginPath();

        context.arc(
            x,
            y,
            radius,
            0,
            TAU
        );

        context.strokeStyle = color;
        context.lineWidth = lineWidth;

        context.stroke();

    }


    function drawRadar() {

        if (!width || !height) return;

        const cx = width / 2;
        const cy = height / 2;

        const radius =
            Math.min(width, height) * 0.43;

        context.clearRect(
            0, 0, width, height
        );


        /* RADAR BACKGROUND */

        const background =
            context.createRadialGradient(
                cx, cy, 0,
                cx, cy, radius
            );

        background.addColorStop(
            0,
            "rgba(35,105,58,0.24)"
        );

        background.addColorStop(
            1,
            "rgba(3,12,8,0.75)"
        );

        context.beginPath();

        context.arc(
            cx, cy, radius, 0, TAU
        );

        context.fillStyle = background;
        context.fill();


        /* RADAR GRID */

        for (let i = 1; i <= 5; i++) {

            drawCircle(
                cx,
                cy,
                radius * i / 5,
                "rgba(131,234,163,0.23)"
            );

        }

        for (let i = 0; i < 12; i++) {

            const direction = i * TAU / 12;

            context.beginPath();

            context.moveTo(cx, cy);

            context.lineTo(

                cx + Math.cos(direction) * radius,

                cy + Math.sin(direction) * radius

            );

            context.strokeStyle =
                "rgba(131,234,163,0.12)";

            context.lineWidth = 1;

            context.stroke();

        }


        /* OUTER RINGS */

        drawCircle(
            cx,
            cy,
            radius,
            "rgba(131,234,163,0.8)",
            1.5
        );

        drawCircle(
            cx,
            cy,
            radius + 7,
            "rgba(131,234,163,0.16)"
        );


        /* OUTER DEGREE MARKINGS */

        for (let i = 0; i < 72; i++) {

            const tickAngle = i * TAU / 72;

            const major = i % 6 === 0;

            const inner = radius + 3;

            const outer =
                radius + (major ? 13 : 8);

            context.beginPath();

            context.moveTo(

                cx + Math.cos(tickAngle) * inner,

                cy + Math.sin(tickAngle) * inner

            );

            context.lineTo(

                cx + Math.cos(tickAngle) * outer,

                cy + Math.sin(tickAngle) * outer

            );

            context.strokeStyle = major

                ? "rgba(131,234,163,0.75)"

                : "rgba(131,234,163,0.25)";

            context.stroke();

        }


        /* RADAR SCANNING BEAM */

        const sweepWidth = 1.15;

        const segments = 55;

        for (let i = 0; i < segments; i++) {

            const start =
                angle - sweepWidth +
                sweepWidth * i / segments;

            const end =
                start + sweepWidth / segments;

            context.beginPath();

            context.moveTo(cx, cy);

            context.arc(
                cx,
                cy,
                radius,
                start,
                end
            );

            context.closePath();

            const alpha =
                (i / segments) * 0.32;

            context.fillStyle =
                `rgba(131,234,163,${alpha})`;

            context.fill();

        }


        /* LEADING SCAN LINE */

        context.save();

        context.shadowColor = "#83eaa3";
        context.shadowBlur = 12;

        context.beginPath();

        context.moveTo(cx, cy);

        context.lineTo(

            cx + Math.cos(angle) * radius,

            cy + Math.sin(angle) * radius

        );

        context.strokeStyle = "#a4f5ba";
        context.lineWidth = 2;

        context.stroke();

        context.restore();


        /* WEBSITE NODES */

        nodes.forEach(node => {

            const x =
                cx +
                Math.cos(node.angle) *
                radius *
                node.distance;

            const y =
                cy +
                Math.sin(node.angle) *
                radius *
                node.distance;

            const intensity = node.intensity;

            const glowRadius =
                8 + intensity * 12;

            const glow =
                context.createRadialGradient(
                    x, y, 0,
                    x, y, glowRadius
                );

            glow.addColorStop(
                0,
                `rgba(131,234,163,${0.4 + intensity * 0.4})`
            );

            glow.addColorStop(
                1,
                "rgba(131,234,163,0)"
            );

            context.beginPath();

            context.arc(
                x,
                y,
                glowRadius,
                0,
                TAU
            );

            context.fillStyle = glow;
            context.fill();

            context.beginPath();

            context.arc(
                x,
                y,
                3 + intensity * 2,
                0,
                TAU
            );

            context.fillStyle = "#a4f5ba";
            context.fill();


            /* NODE SIGNAL RINGS */

            if (intensity > 0.05) {

                drawCircle(

                    x,

                    y,

                    6 + (1 - intensity) * 15,

                    `rgba(131,234,163,${intensity * 0.6})`

                );

            }


            /* NODE LABELS */

            const fontSize =
                width < 350 ? 8 : 10;

            context.font =
                `600 ${fontSize}px Arial`;

            context.textAlign = "center";

            context.fillStyle =
                intensity > 0.2

                    ? "#f0fff5"

                    : "#a9c3b2";

            context.fillText(
                node.label,
                x,
                y - 12
            );

        });


        /* SMALL CENTRAL SIGNAL */

        context.beginPath();

        context.arc(
            cx,
            cy,
            4,
            0,
            TAU
        );

        context.fillStyle = "#d9ffe4";
        context.fill();

        drawCircle(
            cx,
            cy,
            11 + Math.sin(elapsed * 2) * 2,
            "rgba(131,234,163,0.4)"
        );


        /* DIRECTION LABELS */

        context.font = "10px Arial";
        context.textAlign = "center";
        context.fillStyle = "#83eaa3";

        context.fillText(
            "000",
            cx,
            cy - radius - 18
        );

        context.fillText(
            "180",
            cx,
            cy + radius + 25
        );

    }


    /* RADAR ANIMATION LOOP */

    function animate(now) {

        requestAnimationFrame(animate);

        const delta = lastTime

            ? Math.min(
                (now - lastTime) / 1000,
                0.05
            )

            : 0;

        lastTime = now;

        if (
            !visible ||
            document.hidden ||
            !playing
        ) {
            return;
        }

        elapsed += delta;

        angle = seoWrap(
            angle + delta * speed * 0.85,
            TAU
        );

        nodes.forEach(node => {

            const difference = Math.abs(

                Math.atan2(

                    Math.sin(angle - node.angle),

                    Math.cos(angle - node.angle)

                )

            );

            if (difference < 0.065) {

                node.intensity = 1;

                if (!node.detected) {

                    node.detected = true;

                    detectedCount++;

                }

            } else {

                node.intensity = Math.max(
                    0,
                    node.intensity - delta * 0.45
                );

            }

        });

        drawRadar();

        if (now - lastReadingUpdate > 100) {

            const degrees = Math.floor(

                seoWrap(
                    angle + Math.PI / 2,
                    TAU
                ) * 180 / Math.PI

            );

            seoSetText(

                "seoScanAngle",

                String(degrees).padStart(3, "0") +
                "°"

            );

            seoSetText(

                "seoNodeCount",

                String(detectedCount).padStart(2, "0")

            );

            lastReadingUpdate = now;

        }

    }


    /* PAUSE AND RESUME */

    pauseButton?.addEventListener(
        "click",
        () => {

            playing = !playing;

            updateControls();

        }
    );


    /* SPEED CONTROL */

    speedInput?.addEventListener(
        "input",
        () => {

            speed = seoClamp(
                Number(speedInput.value),
                0.25,
                2
            );

        }
    );


    /* RESET RADAR */

    resetButton?.addEventListener(
        "click",
        () => {

            angle = -Math.PI / 2;

            elapsed = 0;
            detectedCount = 0;
            speed = 1;

            nodes.forEach(node => {

                node.detected = false;
                node.intensity = 0;

            });

            if (speedInput) {
                speedInput.value = "1";
            }

            seoSetText("seoScanAngle", "000°");

            seoSetText("seoNodeCount", "00");

            scene.style.transform =
                "rotateX(8deg) rotateY(0deg)";

            drawRadar();

        }
    );


    /* 3D MOUSE INTERACTION */

    stage.addEventListener(
        "pointermove",
        event => {

            if (
                seoMotionPreference.matches ||
                event.pointerType === "touch"
            ) {
                return;
            }

            const rect =
                stage.getBoundingClientRect();

            const x =

                (event.clientX - rect.left) /
                rect.width - 0.5;

            const y =

                (event.clientY - rect.top) /
                rect.height - 0.5;

            scene.style.transform =

                `rotateX(${8 - y * 24}deg) ` +

                `rotateY(${x * 28}deg)`;

        }
    );

    stage.addEventListener(
        "pointerleave",
        () => {

            scene.style.transform =
                "rotateX(8deg) rotateY(0deg)";

        }
    );


    /* VISIBILITY OPTIMIZATION */

    if ("IntersectionObserver" in window) {

        const observer =
            new IntersectionObserver(
                entries => {

                    visible =
                        entries[0].isIntersecting;

                }
            );

        observer.observe(container);

    }


    /* RESIZE */

    if ("ResizeObserver" in window) {

        const observer =
            new ResizeObserver(resize);

        observer.observe(canvas);

    } else {

        window.addEventListener(
            "resize",
            resize
        );

    }


    /* REDUCED MOTION */

    seoMotionPreference.addEventListener(
        "change",
        event => {

            if (event.matches) {

                playing = false;

                scene.style.transform = "none";

                updateControls();

                drawRadar();

            }

        }
    );

    resize();

    updateControls();

    requestAnimationFrame(animate);

}


/* ==========================================
   PROJECT TRANSFORMATION GALLERY
========================================== */

function initializeSeoGallery() {

    const gallery = seoGet("seoGallery");

    const stage = seoGet("seoGalleryStage");

    const previousButton =
        seoGet("seoGalleryPrev");

    const nextButton =
        seoGet("seoGalleryNext");

    const playButton =
        seoGet("seoGalleryPlay");

    const beforeButton =
        seoGet("seoBeforeButton");

    const afterButton =
        seoGet("seoAfterButton");

    if (!gallery || !stage) return;

    let selectedIndex = 0;

    let comparisonMode = "after";

    let autoPlay = !seoMotionPreference.matches;

    let hovering = false;

    let visible = true;

    let lastSwitch = performance.now();

    let pointerX = 0;

    let pointerY = 0;

    let touchStartX = null;

    const switchDelay = 5500;

    const cards = [];


    /* CREATE MINI PERFORMANCE PANEL */

    function createMiniPanel(
        label,
        score,
        isAfter
    ) {

        const panel =
            document.createElement("div");

        panel.className =

            "seo-mini-panel" +

            (isAfter ? " after" : "");

        const title =
            document.createElement("span");

        title.textContent = label;

        const value =
            document.createElement("strong");

        value.textContent = score;

        const bars =
            document.createElement("div");

        bars.className = "seo-mini-bars";

        for (let i = 0; i < 6; i++) {

            const bar =
                document.createElement("i");

            const height = seoClamp(

                score * (0.45 + i * 0.1),

                8,

                100

            );

            bar.style.height = height + "%";

            bars.appendChild(bar);

        }

        panel.append(
            title,
            value,
            bars
        );

        return panel;

    }


    /* GENERATE PROJECT CARDS */

    seoProjects.forEach((project, index) => {

        const card =
            document.createElement("button");

        card.type = "button";

        card.className = "seo-project-card";

        card.setAttribute(
            "aria-label",
            `Select ${project.name}`
        );

        const browser =
            document.createElement("div");

        browser.className = "seo-card-browser";

        for (let i = 0; i < 3; i++) {

            const dot =
                document.createElement("span");

            dot.className = "seo-browser-dot";

            browser.appendChild(dot);

        }

        const address =
            document.createElement("span");

        address.className =
            "seo-browser-address";

        address.textContent =

            "ALOE / PROJECT " +

            String(index + 1).padStart(2, "0");

        browser.appendChild(address);

        const content =
            document.createElement("div");

        content.className = "seo-card-content";

        const heading =
            document.createElement("h3");

        heading.textContent = project.name;

        const subtitle =
            document.createElement("p");

        subtitle.textContent =
            "SEO TRANSFORMATION / DEMO";

        const comparison =
            document.createElement("div");

        comparison.className =
            "seo-card-comparison";

        comparison.append(

            createMiniPanel(
                "BEFORE",
                project.before.score,
                false
            ),

            createMiniPanel(
                "AFTER",
                project.after.score,
                true
            )

        );

        content.append(
            heading,
            subtitle,
            comparison
        );

        const footer =
            document.createElement("div");

        footer.className = "seo-card-footer";

        footer.textContent =
            "VIEW PERFORMANCE REPORT";

        card.append(
            browser,
            content,
            footer
        );

        card.addEventListener(
            "click",
            () => selectProject(index)
        );

        stage.appendChild(card);

        cards.push(card);

    });


    /* 3D CAROUSEL POSITIONING */

    function positionCards() {

        const stageWidth = stage.clientWidth;

        const mobile = window.innerWidth <= 600;

        const spacing = stageWidth *

            (mobile ? 0.65 : 0.29);

        cards.forEach((card, index) => {

            let distance =
                index - selectedIndex;

            const half =
                seoProjects.length / 2;

            if (distance > half) {

                distance -= seoProjects.length;

            }

            if (distance < -half) {

                distance += seoProjects.length;

            }

            const absolute =
                Math.abs(distance);

            const active =
                distance === 0;

            const hidden =
                absolute > 1;

            const translateX =
                distance * spacing;

            const translateZ =
                -absolute * 150;

            const rotateY =
                distance * -28;

            const scale =
                active ? 1 : 0.76;

            const parallaxX =
                active ? pointerX * 12 : 0;

            const parallaxY =
                active ? pointerY * 8 : 0;

            card.style.transform =

                `translate(-50%, -50%) ` +

                `translate3d(` +

                `${translateX + parallaxX}px, ` +

                `${absolute * 18 + parallaxY}px, ` +

                `${translateZ}px) ` +

                `rotateY(${rotateY}deg) ` +

                `scale(${scale})`;

            card.style.opacity =

                hidden ? "0" :

                active ? "1" : "0.55";

            card.style.zIndex =
                String(10 - absolute);

            card.style.pointerEvents =

                hidden ? "none" : "auto";

            card.classList.toggle(
                "active",
                active
            );

            card.tabIndex = active ? 0 : -1;

            card.setAttribute(
                "aria-pressed",
                String(active)
            );

            card.setAttribute(
                "aria-hidden",
                String(hidden)
            );

        });

    }


    /* UPDATE PROJECT INFORMATION */

    function updateProjectDetails() {

        const project =
            seoProjects[selectedIndex];

        const number =
            String(selectedIndex + 1)
                .padStart(2, "0");

        seoSetText(

            "seoGalleryCounter",

            number + " / " +

            String(seoProjects.length)
                .padStart(2, "0")

        );

        seoSetText(
            "seoProjectNumber",
            "PROJECT / " + number
        );

        seoSetText(
            "seoProjectName",
            project.name
        );

        seoSetText(
            "seoProjectDescription",
            project.description
        );

        seoSetText(
            "seoProjectClient",
            project.client
        );

        seoSetText(
            "seoProjectPrice",
            project.price
        );

        seoSetText(
            "seoProjectDuration",
            project.duration
        );

        seoSetText(
            "seoProjectStatus",
            project.status
        );

        const technologyContainer =
            seoGet("seoProjectTechnologies");

        if (technologyContainer) {

            technologyContainer.replaceChildren();

            project.technologies.forEach(
                technology => {

                    const tag =
                        document.createElement("span");

                    tag.textContent = technology;

                    technologyContainer.appendChild(
                        tag
                    );

                }
            );

        }


        /* OPTIONAL PROJECT LINK */

        const visitLink =
            seoGet("seoProjectVisit");

        if (visitLink) {

            visitLink.hidden = true;

            visitLink.removeAttribute("href");

            if (project.url) {

                try {

                    const url =
                        new URL(project.url);

                    if (
                        url.protocol === "https:" ||
                        url.protocol === "http:"
                    ) {

                        visitLink.href = url.href;

                        visitLink.hidden = false;

                    }

                } catch (error) {

                    console.warn(
                        "Invalid SEO project URL."
                    );

                }

            }

        }

        updateComparison();

    }


    /* SELECT PROJECT */

    function selectProject(index) {

        selectedIndex = seoWrap(
            index,
            seoProjects.length
        );

        lastSwitch = performance.now();

        positionCards();

        updateProjectDetails();

    }


    /* BEFORE AND AFTER COMPARISON */

    let scoreAnimation = 0;

    function animateScore(target) {

        const scoreCircle =
            seoGet("seoScoreCircle");

        const scoreValue =
            seoGet("seoScoreValue");

        if (!scoreCircle || !scoreValue) {
            return;
        }

        cancelAnimationFrame(scoreAnimation);

        const initial =
            Number(scoreValue.textContent) || 0;

        if (seoMotionPreference.matches) {

            scoreValue.textContent = target;

            scoreCircle.style.setProperty(
                "--score",
                target
            );

            return;

        }

        const startTime = performance.now();

        const duration = 800;

        function animate(now) {

            const progress = seoClamp(

                (now - startTime) / duration,

                0,

                1

            );

            const eased =
                1 - Math.pow(1 - progress, 3);

            const current = Math.round(

                initial +

                (target - initial) * eased

            );

            scoreValue.textContent = current;

            scoreCircle.style.setProperty(
                "--score",
                current
            );

            if (progress < 1) {

                scoreAnimation =
                    requestAnimationFrame(animate);

            }

        }

        scoreAnimation =
            requestAnimationFrame(animate);

    }


    function updateMetric(
        barId,
        valueId,
        value
    ) {

        const bar = seoGet(barId);

        if (bar) {

            bar.style.width =

                seoClamp(value, 0, 100) + "%";

        }

        seoSetText(
            valueId,
            value + "/100"
        );

    }


    function updateComparison() {

        const project =
            seoProjects[selectedIndex];

        const data =
            project[comparisonMode];

        const isAfter =
            comparisonMode === "after";

        beforeButton?.classList.toggle(
            "active",
            !isAfter
        );

        afterButton?.classList.toggle(
            "active",
            isAfter
        );

        beforeButton?.setAttribute(
            "aria-pressed",
            String(!isAfter)
        );

        afterButton?.setAttribute(
            "aria-pressed",
            String(isAfter)
        );

        seoSetText(

            "seoScoreDescription",

            isAfter

                ? "After optimization — demo"

                : "Before optimization — demo"

        );

        animateScore(data.score);

        updateMetric(

            "seoPerformanceBar",

            "seoPerformanceValue",

            data.performance

        );

        updateMetric(

            "seoTechnicalBar",

            "seoTechnicalValue",

            data.technical

        );

        updateMetric(

            "seoContentBar",

            "seoContentValue",

            data.content

        );

        updateMetric(

            "seoMobileBar",

            "seoMobileValue",

            data.mobile

        );

        drawTrafficChart();

    }


    /* ======================================
       TRAFFIC PERFORMANCE CHART
    ====================================== */

    function drawTrafficChart() {

        const canvas =
            seoGet("seoTrafficChart");

        if (!canvas) return;

        const context =
            canvas.getContext("2d");

        if (!context) return;

        const size =
            seoCanvasSize(canvas, context);

        const width = size.width;

        const height = size.height;

        if (!width || !height) return;

        const project =
            seoProjects[selectedIndex];

        const values =
            project[comparisonMode].traffic;

        const padding = {

            top: 20,

            right: 15,

            bottom: 30,

            left: 38

        };

        const chartWidth =

            width - padding.left - padding.right;

        const chartHeight =

            height - padding.top - padding.bottom;

        if (chartWidth <= 0 || chartHeight <= 0) {
            return;
        }

        const maximum = Math.max(

            ...project.before.traffic,

            ...project.after.traffic

        );

        const step = Math.max(

            10,

            Math.ceil(maximum / 40) * 10

        );

        const maxValue = step * 4;

        context.clearRect(
            0, 0, width, height
        );


        /* GRID AND AXIS VALUES */

        context.font = "10px Arial";

        context.textAlign = "right";

        context.textBaseline = "middle";

        for (let i = 0; i <= 4; i++) {

            const y =

                padding.top +

                chartHeight * i / 4;

            context.beginPath();

            context.moveTo(
                padding.left,
                y
            );

            context.lineTo(
                width - padding.right,
                y
            );

            context.strokeStyle =
                "rgba(131,234,163,0.12)";

            context.lineWidth = 1;

            context.stroke();

            const value =
                maxValue - step * i;

            context.fillStyle = "#a9c3b2";

            context.fillText(
                value,
                padding.left - 7,
                y
            );

        }


        /* CREATE CHART POINTS */

        const points = values.map(
            (value, index) => ({

                x:

                    padding.left +

                    chartWidth *

                    index / (values.length - 1),

                y:

                    padding.top +

                    chartHeight *

                    (1 - value / maxValue)

            })
        );


        /* AREA GRADIENT */

        const gradient =
            context.createLinearGradient(

                0,

                padding.top,

                0,

                height - padding.bottom

            );

        gradient.addColorStop(
            0,
            "rgba(131,234,163,0.28)"
        );

        gradient.addColorStop(
            1,
            "rgba(131,234,163,0)"
        );

        context.beginPath();

        context.moveTo(

            points[0].x,

            height - padding.bottom

        );

        points.forEach(point => {

            context.lineTo(
                point.x,
                point.y
            );

        });

        context.lineTo(

            points[points.length - 1].x,

            height - padding.bottom

        );

        context.closePath();

        context.fillStyle = gradient;

        context.fill();


        /* TRAFFIC LINE */

        context.beginPath();

        points.forEach((point, index) => {

            if (index === 0) {

                context.moveTo(
                    point.x,
                    point.y
                );

            } else {

                context.lineTo(
                    point.x,
                    point.y
                );

            }

        });

        context.strokeStyle =

            comparisonMode === "after"

                ? "#83eaa3"

                : "#a9c3b2";

        context.lineWidth = 2;

        context.lineJoin = "round";

        context.stroke();


        /* DATA POINTS AND LABELS */

        points.forEach((point, index) => {

            context.beginPath();

            context.arc(
                point.x,
                point.y,
                3.5,
                0,
                Math.PI * 2
            );

            context.fillStyle = "#a4f5ba";

            context.fill();

            context.font = "9px Arial";

            context.textAlign = "center";

            context.fillStyle = "#a9c3b2";

            context.fillText(

                "P" + (index + 1),

                point.x,

                height - 12

            );

        });

    }


    /* COMPARISON BUTTONS */

    beforeButton?.addEventListener(
        "click",
        () => {

            comparisonMode = "before";

            autoPlay = false;

            updatePlayButton();

            updateComparison();

        }
    );

    afterButton?.addEventListener(
        "click",
        () => {

            comparisonMode = "after";

            autoPlay = false;

            updatePlayButton();

            updateComparison();

        }
    );


    /* CAROUSEL PLAY BUTTON */

    function updatePlayButton() {

        if (!playButton) return;

        playButton.textContent =

            autoPlay ? "Ⅱ" : "▶";

        playButton.setAttribute(

            "aria-label",

            autoPlay

                ? "Pause automatic carousel"

                : "Resume automatic carousel"

        );

    }


    previousButton?.addEventListener(
        "click",
        () => {

            selectProject(selectedIndex - 1);

        }
    );

    nextButton?.addEventListener(
        "click",
        () => {

            selectProject(selectedIndex + 1);

        }
    );

    playButton?.addEventListener(
        "click",
        () => {

            autoPlay = !autoPlay;

            lastSwitch = performance.now();

            updatePlayButton();

        }
    );


    /* KEYBOARD NAVIGATION */

    gallery.addEventListener(
        "keydown",
        event => {

            if (event.key === "ArrowLeft") {

                event.preventDefault();

                selectProject(
                    selectedIndex - 1
                );

            }

            if (event.key === "ArrowRight") {

                event.preventDefault();

                selectProject(
                    selectedIndex + 1
                );

            }

        }
    );


    /* MOUSE INTERACTION */

    gallery.addEventListener(
        "pointerenter",
        () => {

            hovering = true;

        }
    );

    gallery.addEventListener(
        "pointerleave",
        () => {

            hovering = false;

            pointerX = 0;
            pointerY = 0;

            lastSwitch = performance.now();

            positionCards();

        }
    );

    gallery.addEventListener(
        "pointermove",
        event => {

            if (
                seoMotionPreference.matches ||
                event.pointerType === "touch"
            ) {
                return;
            }

            const rect =
                gallery.getBoundingClientRect();

            pointerX =

                (event.clientX - rect.left) /
                rect.width - 0.5;

            pointerY =

                (event.clientY - rect.top) /
                rect.height - 0.5;

            positionCards();

        }
    );


    /* TOUCH SWIPE */

    gallery.addEventListener(

        "touchstart",

        event => {

            touchStartX =
                event.changedTouches[0].clientX;

        },

        { passive: true }

    );

    gallery.addEventListener(

        "touchend",

        event => {

            if (touchStartX === null) return;

            const difference =

                event.changedTouches[0].clientX -

                touchStartX;

            if (difference > 60) {

                selectProject(
                    selectedIndex - 1
                );

            } else if (difference < -60) {

                selectProject(
                    selectedIndex + 1
                );

            }

            touchStartX = null;

        },

        { passive: true }

    );


    /* INTERSECTION OBSERVER */

    if ("IntersectionObserver" in window) {

        const observer =
            new IntersectionObserver(
                entries => {

                    visible =
                        entries[0].isIntersecting;

                    lastSwitch =
                        performance.now();

                }
            );

        observer.observe(gallery);

    }


    /* RESPONSIVE CAROUSEL */

    function resizeGallery() {

        positionCards();

        drawTrafficChart();

    }

    window.addEventListener(
        "resize",
        resizeGallery
    );

    const trafficCanvas =
        seoGet("seoTrafficChart");

    if (
        trafficCanvas &&
        "ResizeObserver" in window
    ) {

        const observer =
            new ResizeObserver(
                drawTrafficChart
            );

        observer.observe(trafficCanvas);

    }


    /* REDUCED MOTION */

    seoMotionPreference.addEventListener(
        "change",
        event => {

            if (event.matches) {

                autoPlay = false;

                pointerX = 0;

                pointerY = 0;

                updatePlayButton();

                positionCards();

            }

        }
    );


    /* AUTOMATIC CAROUSEL */

    function autoRotate(now) {

        requestAnimationFrame(autoRotate);

        const focused = gallery.contains(
            document.activeElement
        );

        if (

            !autoPlay ||

            hovering ||

            focused ||

            !visible ||

            document.hidden

        ) {

            lastSwitch = now;

            return;

        }

        if (now - lastSwitch >= switchDelay) {

            selectProject(
                selectedIndex + 1
            );

        }

    }

    selectProject(0);

    updatePlayButton();

    requestAnimationFrame(autoRotate);

}


/* ==========================================
   ANIMATED COMPANY STATISTICS
========================================== */

function initializeSeoStatistics() {

    Object.entries(seoStatistics).forEach(
        ([id, value]) => {

            const element = seoGet(id);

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

                if (seoMotionPreference.matches) {

                    element.textContent = value;

                    return;

                }

                const start = performance.now();

                const duration = 1600;

                function frame(now) {

                    const progress = seoClamp(

                        (now - start) / duration,

                        0,

                        1

                    );

                    const eased =

                        1 -

                        Math.pow(1 - progress, 3);

                    element.textContent =

                        Math.round(value * eased);

                    if (progress < 1) {

                        requestAnimationFrame(
                            frame
                        );

                    }

                }

                requestAnimationFrame(frame);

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

                animateCounter();

            }

        }
    );

}


/* ==========================================
   SCROLL REVEAL ANIMATIONS
========================================== */

function initializeSeoScrollAnimations() {

    if (

        seoMotionPreference.matches ||

        !("IntersectionObserver" in window) ||

        !Element.prototype.animate

    ) {
        return;
    }

    const elements =
        document.querySelectorAll(

            ".seo-service-card, " +

            ".seo-pricing-card, " +

            ".seo-technology-card, " +

            ".seo-process-card, " +

            ".seo-section-heading, " +

            ".seo-stat-card"

        );

    const observer =
        new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) {
                        return;
                    }

                    entry.target.animate(

                        [

                            {
                                opacity: 0,
                                translate: "0 25px"
                            },

                            {
                                opacity: 1,
                                translate: "0 0"
                            }

                        ],

                        {
                            duration: 650,
                            easing: "ease-out",
                            fill: "none"
                        }

                    );

                    observer.unobserve(
                        entry.target
                    );

                });

            },

            { threshold: 0.12 }

        );

    elements.forEach(element => {

        observer.observe(element);

    });

}


/* ==========================================
   3D PRICING CARD INTERACTION
========================================== */

function initializeSeoPricingCards() {

    const cards =
        document.querySelectorAll(
            ".seo-pricing-card"
        );

    cards.forEach(card => {

        card.addEventListener(
            "pointermove",
            event => {

                if (

                    seoMotionPreference.matches ||

                    event.pointerType === "touch"

                ) {
                    return;
                }

                const rect =
                    card.getBoundingClientRect();

                const x =

                    (event.clientX - rect.left) /

                    rect.width - 0.5;

                const y =

                    (event.clientY - rect.top) /

                    rect.height - 0.5;

                card.style.transform =

                    "perspective(1000px) " +

                    `rotateX(${-y * 6}deg) ` +

                    `rotateY(${x * 6}deg) ` +

                    "translateY(-4px)";

            }
        );

        card.addEventListener(
            "pointerleave",
            () => {

                card.style.transform = "";

            }
        );

    });

}


/* ==========================================
   RESPONSIVE NAVIGATION
========================================== */

function initializeSeoNavigation() {

    const toggle =
        seoGet("seoMenuToggle");

    const navigation =
        seoGet("seoNavLinks");

    if (!toggle || !navigation) return;

    function closeMenu() {

        navigation.classList.remove("open");

        toggle.setAttribute(
            "aria-expanded",
            "false"
        );

        toggle.textContent = "☰";

    }

    toggle.addEventListener(
        "click",
        () => {

            const open =
                navigation.classList.toggle("open");

            toggle.setAttribute(
                "aria-expanded",
                String(open)
            );

            toggle.textContent =
                open ? "✕" : "☰";

        }
    );

    const links =
        navigation.querySelectorAll("a");

    links.forEach(link => {

        link.addEventListener(
            "click",
            closeMenu
        );

    });

    document.addEventListener(
        "keydown",
        event => {

            if (event.key === "Escape") {

                closeMenu();

            }

        }
    );

    window.addEventListener(
        "resize",
        () => {

            if (window.innerWidth > 950) {

                closeMenu();

            }

        }
    );


    /* ACTIVE SECTION INDICATOR */

    const sections = Array.from(links)

        .map(link => {

            const id =
                link.getAttribute("href")
                    .replace("#", "");

            return seoGet(id);

        })

        .filter(Boolean);

    let ticking = false;

    function updateActiveSection() {

        let current = sections[0]?.id;

        sections.forEach(section => {

            const rect =
                section.getBoundingClientRect();

            if (rect.top <= 160) {

                current = section.id;

            }

        });

        links.forEach(link => {

            const active =

                link.getAttribute("href") ===

                "#" + current;

            link.classList.toggle(
                "active",
                active
            );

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

        ticking = false;

    }

    window.addEventListener(

        "scroll",

        () => {

            if (!ticking) {

                requestAnimationFrame(
                    updateActiveSection
                );

                ticking = true;

            }

        },

        { passive: true }

    );

    updateActiveSection();

}


/* ==========================================
   FAQ ACCORDION
========================================== */

function initializeSeoFAQ() {

    const items =
        document.querySelectorAll(
            ".seo-faq-item"
        );

    items.forEach(item => {

        item.addEventListener(
            "toggle",
            () => {

                if (!item.open) return;

                items.forEach(other => {

                    if (
                        other !== item &&
                        other.open
                    ) {

                        other.open = false;

                    }

                });

            }
        );

    });

}


/* ==========================================
   FOOTER YEAR
========================================== */

function initializeSeoFooter() {

    seoSetText(

        "seoCurrentYear",

        new Date().getFullYear()

    );

}


/* ==========================================
   MAIN INITIALIZATION
========================================== */

function initializeSeoWebsite() {

    const modules = [

        {
            name: "Navigation",
            run: initializeSeoNavigation
        },

        {
            name: "Hero Particles",

            run: () => initializeSeoParticles(
                "seoHeroCanvas",
                240,
                90
            )
        },

        {
            name: "Search Engine Radar",
            run: initializeSeoRadar
        },

        {
            name: "Gallery Particles",

            run: () => initializeSeoParticles(
                "seoGalleryCanvas",
                180,
                70
            )
        },

        {
            name: "Transformation Gallery",
            run: initializeSeoGallery
        },

        {
            name: "Company Statistics",
            run: initializeSeoStatistics
        },

        {
            name: "Scroll Animations",
            run: initializeSeoScrollAnimations
        },

        {
            name: "Pricing Interaction",
            run: initializeSeoPricingCards
        },

        {
            name: "FAQ",
            run: initializeSeoFAQ
        },

        {
            name: "Footer",
            run: initializeSeoFooter
        }

    ];

    modules.forEach(module => {

        try {

            module.run();

        } catch (error) {

            console.error(

                `ALOE SEO ${module.name} Error:`,

                error

            );

        }

    });

    console.log(
        "ALOE SEO OPTIMIZATION SYSTEM ONLINE"
    );

    console.log(
        "SEARCH ENGINE RADAR INITIALIZED"
    );

    console.log(
        "SEO TRANSFORMATION GALLERY INITIALIZED"
    );

}


/* ==========================================
   START WEBSITE
========================================== */

if (document.readyState === "loading") {

    document.addEventListener(

        "DOMContentLoaded",

        initializeSeoWebsite,

        { once: true }

    );

} else {

    initializeSeoWebsite();

}
