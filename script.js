function initializeWebsite() {

    const modules = [
        initializeOpeningAnimation,
        initializeGalaxy,
        initializeNavigation,
        initializeBookingSystem,
        initializeBlackHole
    ];

    modules.forEach(function (initialize) {

        try {

            initialize();

        } catch (error) {

            console.error(
                initialize.name + " failed:",
                error
            );

            if (
                initialize === initializeOpeningAnimation
            ) {

                revealWebsite();

            }

        }

    });

}

function revealWebsite() {

    const intro = document.getElementById("intro");
    const website = document.getElementById("website");

    if (intro) intro.remove();

    if (website) website.inert = false;

    document.body.classList.remove("intro-active");
    document.body.classList.add("website-reveal");

}


/* =========================================
   OPENING ANIMATION
========================================= */

function initializeOpeningAnimation() {

    const intro = document.getElementById("intro");
    const logo = document.getElementById("animatedLogo");
    const brandTarget = document.getElementById("brandTarget");
    const website = document.getElementById("website");
    const aloeText = document.getElementById("aloe-text");
    const digitalText = document.getElementById("digital-text");

    if (
        !intro ||
        !logo ||
        !brandTarget ||
        !website ||
        !aloeText ||
        !digitalText
    ) {

        revealWebsite();
        return;

    }

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const SVG_NS = "http://www.w3.org/2000/svg";

    let finished = false;
    let docking = false;
    let fallbackTimer;

    const timers = [];

    function schedule(callback, delay) {

        const timer = setTimeout(function () {

            if (!finished) callback();

        }, delay);

        timers.push(timer);

    }


    /* SVG TYPING ANIMATION */

    function typeText(element, text, speed, callback) {

        let index = 0;

        element.textContent = "";

        const content = document.createElementNS(
            SVG_NS,
            "tspan"
        );

        const cursor = document.createElementNS(
            SVG_NS,
            "tspan"
        );

        cursor.textContent = "|";

        cursor.setAttribute("class", "typing-cursor");
        cursor.setAttribute("letter-spacing", "0");

        element.appendChild(content);
        element.appendChild(cursor);

        function typeCharacter() {

            if (finished) return;

            if (index < text.length) {

                content.textContent += text.charAt(index);

                index++;

                schedule(typeCharacter, speed);

            } else {

                cursor.remove();

                if (callback) callback();

            }

        }

        typeCharacter();

    }


    /* NAVBAR LOGO POSITION */

    function updateDockPosition() {

        const target =
            brandTarget.getBoundingClientRect();

        logo.style.left = target.left + "px";
        logo.style.top = target.top + "px";
        logo.style.width = target.width + "px";
        logo.style.height = target.height + "px";

        logo.style.transform = "translate(0, 0)";

    }


    /* LOGO DOCKING */

    function dockLogo() {

        if (finished || docking) return;

        docking = true;

        const current = logo.getBoundingClientRect();

        logo.style.left = current.left + "px";
        logo.style.top = current.top + "px";
        logo.style.width = current.width + "px";
        logo.style.height = current.height + "px";

        logo.style.transform = "translate(0, 0)";

        void logo.offsetWidth;

        logo.classList.add("docking");
        logo.classList.add("digital-mode");

        intro.classList.add("transitioning");

        updateDockPosition();

        schedule(function () {

            document.body.classList.add(
                "website-reveal"
            );

        }, 350);

        window.addEventListener(
            "resize",
            updateDockPosition
        );

        schedule(finishOpening, 1850);

    }


    /* FINISH OPENING */

    function finishOpening() {

        if (finished) return;

        finished = true;

        timers.forEach(clearTimeout);

        clearTimeout(fallbackTimer);

        window.removeEventListener(
            "resize",
            updateDockPosition
        );

        aloeText.textContent = "ALOE";

        digitalText.textContent = "DIGITAL SOLUTION";

        logo.classList.add("digital-mode");

        brandTarget.appendChild(logo);

        logo.classList.remove("docking");
        logo.classList.add("docked");

        logo.removeAttribute("style");

        intro.classList.add("finished");

        revealWebsite();

        console.log(
            "ALOE: Opening animation completed."
        );

    }


    /* START OPENING */

    if (reducedMotion.matches) {

        finishOpening();
        return;

    }

    document.body.classList.add("intro-active");

    website.inert = true;

    aloeText.textContent = "";
    digitalText.textContent = "";

    fallbackTimer = setTimeout(
        finishOpening,
        12000
    );

    schedule(function () {

        typeText(
            aloeText,
            "ALOE",
            250,
            function () {

                schedule(function () {

                    typeText(
                        digitalText,
                        "DIGITAL SOLUTION",
                        100,
                        function () {

                            schedule(
                                dockLogo,
                                1000
                            );

                        }
                    );

                }, 300);

            }
        );

    }, 3600);

}


/* =========================================
   GALACTIC UNIVERSE HOMEPAGE
========================================= */

function initializeGalaxy() {

    const canvas =
        document.getElementById("galaxyCanvas");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width = 0;
    let height = 0;

    let time = 0;
    let lastTime = null;

    let mouseX = 0;
    let mouseY = 0;

    let targetX = 0;
    let targetY = 0;

    let animationFrame = null;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const isMobile = window.innerWidth <= 600;

    const PARTICLE_COUNT = isMobile ? 1800 : 3500;
    const STAR_COUNT = isMobile ? 120 : 220;

    const GALAXY_ARMS = 5;
    const GALAXY_SPEED = 0.15;

    let seed = 1234;

    function random() {

        seed = (seed * 16807) % 2147483647;

        return seed / 2147483647;

    }


    /* BACKGROUND STARS */

    const stars = [];

    for (let i = 0; i < STAR_COUNT; i++) {

        stars.push({

            angle: random() * Math.PI * 2,

            radius: random(),

            brightness: random(),

            speed: 0.015 + random() * 0.035,

            size: 0.4 + random() * 0.8

        });

    }


    /* GALAXY PARTICLES */

    const particles = [];

    for (let i = 0; i < PARTICLE_COUNT; i++) {

        const radius = Math.pow(random(), 0.75);

        const arm = i % GALAXY_ARMS;

        const angle =
            arm * Math.PI * 2 / GALAXY_ARMS
            + radius * 5.5
            + (random() - 0.5)
            * (0.3 + 0.65 * radius);

        const brightness = random();

        const opacity =
            (0.18 + brightness * 0.58)
            * (1 - radius * 0.35);

        const red = Math.floor(
            55 + 100 * brightness
        );

        const green = Math.floor(
            150 + 100 * brightness
        );

        const blue = Math.floor(
            85 + 95 * brightness
        );

        particles.push({

            radius: radius,

            angle: angle,

            depth:
                (random() - 0.5)
                * 0.14
                * (1 - radius * 0.6),

            size: 0.35 + random() * 1.25,

            color:
                `rgba(${red},${green},${blue},${opacity})`

        });

    }


    /* RESPONSIVE CANVAS */

    function resizeCanvas() {

        const rect = canvas.getBoundingClientRect();

        width = rect.width;
        height = rect.height;

        const dpr = Math.min(
            window.devicePixelRatio || 1,
            2
        );

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);

        ctx.setTransform(
            dpr, 0, 0, dpr, 0, 0
        );

        if (reducedMotion.matches) {

            drawGalaxy();

        }

    }

    resizeCanvas();

    if ("ResizeObserver" in window) {

        const observer = new ResizeObserver(
            resizeCanvas
        );

        observer.observe(canvas);

    } else {

        window.addEventListener(
            "resize",
            resizeCanvas
        );

    }


    /* MOUSE INTERACTION */

    canvas.addEventListener(
        "pointermove",
        function (event) {

            if (reducedMotion.matches) return;

            const rect =
                canvas.getBoundingClientRect();

            if (!rect.width || !rect.height) return;

            targetX =
                (event.clientX - rect.left)
                / rect.width - 0.5;

            targetY =
                (event.clientY - rect.top)
                / rect.height - 0.5;

        }
    );

    canvas.addEventListener(
        "pointerleave",
        function () {

            targetX = 0;
            targetY = 0;

        }
    );


    /* DRAW GALAXY */

    function drawGalaxy() {

        if (!width || !height) return;

        ctx.clearRect(0, 0, width, height);

        const mobile = width <= 600;

        const centerX = mobile
            ? width * 0.5
            : width * 0.75;

        const centerY = mobile
            ? height * 0.74
            : height * 0.49;

        const galaxyRadius = Math.min(
            width * (mobile ? 0.47 : 0.34),
            height * 0.52
        );


        /* BACKGROUND GLOW */

        const backgroundGlow =
            ctx.createRadialGradient(
                centerX,
                centerY,
                0,
                centerX,
                centerY,
                galaxyRadius * 1.5
            );

        backgroundGlow.addColorStop(
            0,
            "rgba(27,96,56,0.25)"
        );

        backgroundGlow.addColorStop(
            0.45,
            "rgba(16,61,34,0.15)"
        );

        backgroundGlow.addColorStop(
            1,
            "rgba(3,12,8,0)"
        );

        ctx.fillStyle = backgroundGlow;

        ctx.fillRect(0, 0, width, height);


        /* MOVING STARS */

        for (const star of stars) {

            const radius =
                (star.radius + time * star.speed) % 1;

            const x =
                centerX +
                Math.cos(star.angle) * radius * width;

            const y =
                centerY +
                Math.sin(star.angle) * radius * height;

            const opacity =
                0.15 + star.brightness * 0.5;

            ctx.strokeStyle =
                `rgba(190,255,215,${opacity})`;

            ctx.lineWidth = star.size;

            const trailLength = 2 + radius * 8;

            ctx.beginPath();

            ctx.moveTo(x, y);

            ctx.lineTo(
                x - Math.cos(star.angle) * trailLength,
                y - Math.sin(star.angle) * trailLength
            );

            ctx.stroke();

        }


        /* GALAXY PERSPECTIVE */

        const inclination = 0.48 + mouseY * 0.3;

        const rotation = -0.36 + mouseX * 0.3;

        const cosRotation = Math.cos(rotation);

        const sinRotation = Math.sin(rotation);

        ctx.globalCompositeOperation = "lighter";


        /* GLOWING PARTICLES */

        for (const particle of particles) {

            const angle =
                particle.angle
                + time * GALAXY_SPEED
                / (0.7 + particle.radius);

            const x =
                Math.cos(angle)
                * particle.radius
                * galaxyRadius;

            const y =
                Math.sin(angle)
                * particle.radius
                * galaxyRadius
                * inclination
                + particle.depth * galaxyRadius;

            const finalX =
                centerX
                + x * cosRotation
                - y * sinRotation;

            const finalY =
                centerY
                + x * sinRotation
                + y * cosRotation;

            ctx.fillStyle = particle.color;

            ctx.beginPath();

            ctx.arc(
                finalX,
                finalY,
                particle.size,
                0,
                Math.PI * 2
            );

            ctx.fill();

        }


        /* GALAXY ENERGY CORE */

        const coreRadius = galaxyRadius * 0.22;

        const coreGlow = ctx.createRadialGradient(
            centerX,
            centerY,
            0,
            centerX,
            centerY,
            coreRadius
        );

        coreGlow.addColorStop(0, "#eaffee");

        coreGlow.addColorStop(0.15, "#b8ffcc");

        coreGlow.addColorStop(
            0.4,
            "rgba(86,217,139,0.6)"
        );

        coreGlow.addColorStop(
            1,
            "rgba(58,230,122,0)"
        );

        ctx.fillStyle = coreGlow;

        ctx.fillRect(
            centerX - coreRadius,
            centerY - coreRadius,
            coreRadius * 2,
            coreRadius * 2
        );

        ctx.globalCompositeOperation = "source-over";


        /* ORBITAL RINGS */

        for (let ring = 0; ring < 2; ring++) {

            const radiusX =
                galaxyRadius * (0.92 + ring * 0.15);

            const radiusY =
                galaxyRadius * (0.44 + ring * 0.07);

            ctx.strokeStyle =
                "rgba(145,255,182,0.17)";

            ctx.lineWidth = 0.7;

            ctx.beginPath();

            ctx.ellipse(
                centerX,
                centerY,
                radiusX,
                radiusY,
                rotation,
                0,
                Math.PI * 2
            );

            ctx.stroke();

            for (let i = 0; i < 4; i++) {

                const angle =
                    time * (0.3 + ring * 0.15)
                    + i * Math.PI / 2;

                const x = Math.cos(angle) * radiusX;

                const y = Math.sin(angle) * radiusY;

                ctx.fillStyle = "#b5ffd0";

                ctx.beginPath();

                ctx.arc(
                    centerX
                        + x * cosRotation
                        - y * sinRotation,

                    centerY
                        + x * sinRotation
                        + y * cosRotation,

                    1.5,
                    0,
                    Math.PI * 2
                );

                ctx.fill();

            }

        }

    }


    /* GALAXY ANIMATION LOOP */

    function animate(currentTime) {

        animationFrame = null;

        if (document.hidden) {

            lastTime = null;
            return;

        }

        const deltaTime = lastTime === null
            ? 0
            : Math.min(
                (currentTime - lastTime) / 1000,
                0.05
            );

        lastTime = currentTime;

        if (!reducedMotion.matches) {

            time += deltaTime;

            mouseX += (targetX - mouseX) * 0.04;

            mouseY += (targetY - mouseY) * 0.04;

        }

        drawGalaxy();

        if (!reducedMotion.matches) {

            animationFrame =
                requestAnimationFrame(animate);

        }

    }


    /* PERFORMANCE CONTROL */

    document.addEventListener(
        "visibilitychange",
        function () {

            if (document.hidden) {

                if (animationFrame !== null) {

                    cancelAnimationFrame(animationFrame);

                    animationFrame = null;

                }

                lastTime = null;

            } else if (
                animationFrame === null &&
                !reducedMotion.matches
            ) {

                animationFrame =
                    requestAnimationFrame(animate);

            }

        }
    );


    /* REDUCED MOTION */

    reducedMotion.addEventListener(
        "change",
        function () {

            if (reducedMotion.matches) {

                if (animationFrame !== null) {

                    cancelAnimationFrame(animationFrame);

                    animationFrame = null;

                }

                mouseX = 0;
                mouseY = 0;
                lastTime = null;

                drawGalaxy();

            } else if (
                animationFrame === null &&
                !document.hidden
            ) {

                animationFrame =
                    requestAnimationFrame(animate);

            }

        }
    );


    /* START GALAXY */

    if (reducedMotion.matches) {

        drawGalaxy();

    } else {

        animationFrame =
            requestAnimationFrame(animate);

    }

}


/* =========================================
   MOBILE NAVIGATION
========================================= */

function initializeNavigation() {

    const menuToggle =
        document.getElementById("menuToggle");

    const navLinks =
        document.getElementById("navLinks");

    if (!menuToggle || !navLinks) return;

    function closeMenu() {

        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation"
        );

    }

    menuToggle.addEventListener(
        "click",
        function () {

            const isOpen =
                navLinks.classList.toggle("active");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen
                    ? "Close navigation"
                    : "Open navigation"
            );

        }
    );

    navLinks.querySelectorAll("a").forEach(
        function (link) {

            link.addEventListener(
                "click",
                closeMenu
            );

        }
    );

    document.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Escape") {

                closeMenu();

            }

        }
    );

    window.addEventListener(
        "resize",
        function () {

            if (window.innerWidth > 1100) {

                closeMenu();

            }

        }
    );

}


/* =========================================
   BOOK A CALL SYSTEM
========================================= */

function openBookingForm() {

    const modal =
        document.getElementById("bookingModal");

    const navLinks =
        document.getElementById("navLinks");

    const menuToggle =
        document.getElementById("menuToggle");

    if (!modal) {

        console.error("Booking form HTML is missing.");

        return;

    }

    if (navLinks) {

        navLinks.classList.remove("active");

    }

    if (menuToggle) {

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation"
        );

    }

    if (!modal.open) {

        modal.showModal();

    }

    document.body.classList.add("booking-active");

}

function closeBookingForm() {

    const modal =
        document.getElementById("bookingModal");

    if (modal && modal.open) {

        modal.close();

    }

    document.body.classList.remove("booking-active");

}


function initializeBookingSystem() {

    const openBooking =
        document.getElementById("openBooking");

    const closeBooking =
        document.getElementById("closeBooking");

    const bookingModal =
        document.getElementById("bookingModal");

    const bookingForm =
        document.getElementById("bookingForm");

    const bookingSubmit =
        document.getElementById("bookingSubmit");

    const bookingStatus =
        document.getElementById("bookingStatus");

    if (
        !bookingModal ||
        !bookingForm ||
        !bookingSubmit ||
        !bookingStatus
    ) return;

    if (bookingModal.dataset.initialized === "true") {
        return;
    }

    bookingModal.dataset.initialized = "true";


    /* OPEN BOOKING */

    if (openBooking) {

        openBooking.addEventListener(
            "click",
            openBookingForm
        );

    }

    document.querySelectorAll(
        "[data-open-booking]"
    ).forEach(function (button) {

        button.addEventListener(
            "click",
            openBookingForm
        );

    });


    /* CLOSE BOOKING */

    if (closeBooking) {

        closeBooking.addEventListener(
            "click",
            closeBookingForm
        );

    }

    bookingModal.addEventListener(
        "close",
        function () {

            document.body.classList.remove(
                "booking-active"
            );

        }
    );

    bookingModal.addEventListener(
        "click",
        function (event) {

            if (event.target === bookingModal) {

                closeBookingForm();

            }

        }
    );


    /* BACKEND CONFIGURATION */

    const API_URL = "";

    /*
       Add your secure backend URL later.
       Never place secret API keys here.
    */


    /* BOOKING FORM SUBMISSION */

    bookingForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();

            bookingStatus.className = "";
            bookingStatus.textContent = "";

            const clientDetails = {

                name: document
                    .getElementById("clientName")
                    .value.trim(),

                company: document
                    .getElementById("companyName")
                    .value.trim(),

                email: document
                    .getElementById("clientEmail")
                    .value.trim(),

                phone: document
                    .getElementById("clientPhone")
                    .value.replace(/[\s-]/g, ""),

                service: document
                    .getElementById("clientService")
                    .value,

                message: document
                    .getElementById("clientMessage")
                    .value.trim(),

                callbackTime: document
                    .getElementById("callbackTime")
                    ?.value || "anytime",

                consent: document
                    .getElementById("clientConsent")
                    .checked

            };


            /* VALIDATE REQUIRED DETAILS */

            if (
                !clientDetails.name ||
                !clientDetails.company ||
                !clientDetails.email ||
                !clientDetails.service
            ) {

                bookingStatus.className = "error";

                bookingStatus.textContent =
                    "Please complete all required fields.";

                return;

            }


            /* VALIDATE PHONE */

            if (
                !/^(\+91)?[6-9]\d{9}$/.test(
                    clientDetails.phone
                )
            ) {

                bookingStatus.className = "error";

                bookingStatus.textContent =
                    "Please enter a valid Indian mobile number.";

                return;

            }

            if (!clientDetails.phone.startsWith("+91")) {

                clientDetails.phone =
                    "+91" + clientDetails.phone;

            }


            /* CONSENT */

            if (!clientDetails.consent) {

                bookingStatus.className = "error";

                bookingStatus.textContent =
                    "Please provide consent for the callback.";

                return;

            }


            /* BACKEND NOT CONNECTED */

            if (!API_URL) {

                bookingStatus.className = "error";

                bookingStatus.textContent =
                    "The callback service is not connected yet. No details were sent.";

                return;

            }


            /* SUBMIT REQUEST */

            bookingSubmit.disabled = true;

            bookingSubmit.textContent =
                "Submitting your request...";

            try {

                const response = await fetch(API_URL, {

                    method: "POST",

                    headers: {

                        "Content-Type": "application/json"

                    },

                    body: JSON.stringify(clientDetails)

                });

                const result = await response.json();

                if (!response.ok || result.success !== true) {

                    throw new Error("Request failed");

                }

                bookingStatus.className = "success";

                bookingStatus.textContent =
                    "Thank you! Your callback request has been received.";

                bookingForm.reset();

            } catch (error) {

                bookingStatus.className = "error";

                bookingStatus.textContent =
                    "Unable to submit your request. Please try again later.";

            } finally {

                bookingSubmit.disabled = false;

                bookingSubmit.textContent =
                    "☎ Request a Callback";

            }

        }
    );

}


/* =========================================
   3D HYBRID BLACK HOLE ENGINE
========================================= */

function initializeBlackHole() {

    const container =
        document.getElementById("blackholeCanvas");

    const universe =
        document.getElementById("bhUniverse");

    const nodes =
        document.querySelectorAll(".bh-node");

    const information =
        document.getElementById("bhInformation");

    if (!container || !universe || !information) {

        return;

    }

    if (container.dataset.initialized === "true") {

        return;

    }

    container.dataset.initialized = "true";


    /* =====================================
       ALL EIGHT SERVICE PAGE LINKS
    ===================================== */

    const servicePages = [

        "services/website-development.html",

        "services/software-development.html",

        "services/ui-ux.html",

        "services/mobile-app.html",

        "services/3d-websites.html",

        "services/ecommerce.html",

        "services/seo.html",

        "services/maintenance.html"

    ];


    /* =====================================
       SERVICE DATABASE
    ===================================== */

    const services = [

        {
            icon: "</>",

            title: "Website Development",

            description:
                "Modern, responsive and high-performance websites designed to establish your digital identity and grow your business.",

            features: [
                "Responsive Design",
                "Custom Websites",
                "Landing Pages",
                "Web Applications"
            ]
        },

        {
            icon: "⌘",

            title: "Software Development",

            description:
                "Customized software solutions designed to simplify operations, automate workflows and solve business challenges.",

            features: [
                "Custom Software",
                "Automation",
                "Backend Systems",
                "API Integration"
            ]
        },

        {
            icon: "◇",

            title: "UI/UX Design",

            description:
                "Creative and intuitive digital experiences that combine visual excellence with user-friendly functionality.",

            features: [
                "Interface Design",
                "User Experience",
                "Prototyping",
                "Design Systems"
            ]
        },

        {
            icon: "▯",

            title: "Mobile App Development",

            description:
                "Responsive and user-friendly mobile applications designed for modern digital businesses.",

            features: [
                "Android Apps",
                "Cross Platform",
                "Mobile UI",
                "App Integration"
            ]
        },

        {
            icon: "⬡",

            title: "3D Websites",

            description:
                "Immersive three-dimensional websites that transform ordinary browsing into extraordinary interactive experiences.",

            features: [
                "Three.js",
                "WebGL",
                "3D Animation",
                "Interactive Experiences"
            ]
        },

        {
            icon: "▤",

            title: "E-Commerce",

            description:
                "Digital storefronts designed to help businesses showcase products and build seamless online shopping experiences.",

            features: [
                "Online Stores",
                "Product Catalogues",
                "Shopping Cart",
                "Payment Integration"
            ]
        },

        {
            icon: "↗",

            title: "SEO Optimization",

            description:
                "Improve search engine visibility through technical optimization, structured content and website performance improvements.",

            features: [
                "Technical SEO",
                "Google Indexing",
                "On-page SEO",
                "Performance"
            ]
        },

        {
            icon: "⚙",

            title: "Website Maintenance",

            description:
                "Keep your website secure, updated and reliable through continuous technical support and performance monitoring.",

            features: [
                "Website Updates",
                "Bug Fixes",
                "Security",
                "Technical Support"
            ]
        }

    ];


    /* =====================================
       SERVICE SELECTION
    ===================================== */

    let selectedService = 0;

    let targetZoom = 1;
    let currentZoom = 1;

    let navigating = false;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    function setText(id, value) {

        const element = document.getElementById(id);

        if (element) {

            element.textContent = value;

        }

    }


    function selectService(index, animate = true) {

        selectedService =
            (index + services.length) % services.length;

        const service = services[selectedService];

        const number = String(
            selectedService + 1
        ).padStart(2, "0");

        setText(
            "bhInfoIcon",
            service.icon
        );

        setText(
            "bhServiceNumber",
            "DIMENSION " + number + " / 08"
        );

        setText(
            "bhServiceTitle",
            service.title
        );

        setText(
            "bhServiceDescription",
            service.description
        );

        setText(
            "bhCounter",
            number + " / 08"
        );


        /* SERVICE FEATURES */

        const features =
            document.getElementById("bhServiceFeatures");

        if (features) {

            features.replaceChildren();

            service.features.forEach(function (feature) {

                const element =
                    document.createElement("span");

                element.className = "bh-feature";

                element.textContent = feature;

                features.appendChild(element);

            });

        }


        /* ACTIVE SERVICE */

        nodes.forEach(function (node, i) {

            const active = i === selectedService;

            node.classList.toggle("active", active);

            node.setAttribute(
                "aria-pressed",
                String(active)
            );

        });


        /* SERVICE DETAIL BUTTON */

        const exploreButton =
            information.querySelector(".bh-explore-btn");

        if (exploreButton) {

            exploreButton.href =
                servicePages[selectedService];

            exploreButton.textContent =
                "Explore Service ↗";

        }


        /* SERVICE CHANGE ANIMATION */

        if (animate && !reducedMotion.matches) {

            information.classList.remove("bh-change");

            void information.offsetWidth;

            information.classList.add("bh-change");

            targetZoom = 1.15;

        }

    }


    /* =====================================
       OPEN INDIVIDUAL SERVICE PAGE
    ===================================== */

    function openServicePage(index) {

        if (navigating) return;

        const page = servicePages[index];

        if (!page) return;

        navigating = true;

        selectService(index);

        if (reducedMotion.matches) {

            window.location.href = page;

            return;

        }


        /* CINEMATIC ZOOM */

        targetZoom = 2.4;

        universe.style.transition =
            "filter 0.65s ease, opacity 0.65s ease";

        universe.style.filter =
            "brightness(1.8)";

        universe.style.opacity = "0.35";

        setTimeout(function () {

            window.location.href = page;

        }, 650);

    }


    /* SERVICE BUTTON CLICK */

    nodes.forEach(function (node) {

        node.addEventListener(
            "click",
            function () {

                const index =
                    Number(node.dataset.service);

                openServicePage(index);

            }
        );

    });


    /* PREVIOUS AND NEXT BUTTONS */

    const previousButton =
        document.getElementById("bhPrevious");

    const nextButton =
        document.getElementById("bhNext");

    if (previousButton) {

        previousButton.addEventListener(
            "click",
            function () {

                selectService(selectedService - 1);

            }
        );

    }

    if (nextButton) {

        nextButton.addEventListener(
            "click",
            function () {

                selectService(selectedService + 1);

            }
        );

    }

    selectService(0, false);


    /* RESET TRANSITION WHEN GOING BACK */

    window.addEventListener(
        "pageshow",
        function () {

            navigating = false;

            targetZoom = 1;
            currentZoom = 1;

            universe.style.opacity = "";
            universe.style.filter = "";
            universe.style.transition = "";

        }
    );


    /* =====================================
       POSITION SERVICE NODES
    ===================================== */

    function positionNodes(time = 0) {

        if (window.innerWidth <= 700) {

            return;

        }

        const width = universe.clientWidth;

        const height = universe.clientHeight;

        const centerX = width / 2;

        const centerY = height / 2;

        const radiusX = width * 0.36;

        const radiusY = height * 0.36;

        nodes.forEach(function (node, index) {

            const angle =
                index * Math.PI * 2 / 8
                - Math.PI / 2
                + Math.sin(time * 0.2) * 0.045;

            let x =
                centerX + Math.cos(angle) * radiusX;

            let y =
                centerY + Math.sin(angle) * radiusY;

            const halfWidth =
                node.offsetWidth / 2;

            x = Math.max(
                halfWidth + 12,
                Math.min(
                    width - halfWidth - 12,
                    x
                )
            );

            node.style.left = x + "px";

            node.style.top = y + "px";

        });

    }

    positionNodes();


    /* =====================================
       WEBGL FALLBACK
    ===================================== */

    function activateFallback() {

        universe.classList.add("bh-fallback");

        positionNodes();

        window.addEventListener(
            "resize",
            function () {

                positionNodes();

            }
        );

    }

    if (typeof THREE === "undefined") {

        console.warn(
            "Three.js could not be loaded."
        );

        activateFallback();

        return;

    }


    /* =====================================
       CREATE THREE.JS SCENE
    ===================================== */

    const scene = new THREE.Scene();

    scene.background =
        new THREE.Color("#020805");

    const camera = new THREE.PerspectiveCamera(
        48,
        1,
        0.1,
        500
    );

    camera.position.set(0, 5, 22);

    camera.lookAt(0, 0, 0);

    let renderer;

    try {

        renderer = new THREE.WebGLRenderer({

            antialias: true,

            alpha: false,

            powerPreference: "high-performance"

        });

    } catch (error) {

        console.warn(
            "WebGL unavailable.",
            error
        );

        activateFallback();

        return;

    }

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, 2)
    );

    renderer.setClearColor("#020805");

    container.appendChild(renderer.domElement);


    /* =====================================
       BLACK HOLE GROUP
    ===================================== */

    const blackHole = new THREE.Group();

    blackHole.rotation.z = -0.15;

    scene.add(blackHole);


    /* =====================================
       BLACK HOLE EVENT HORIZON
    ===================================== */

    const coreGeometry =
        new THREE.SphereGeometry(2.1, 64, 64);

    const coreMaterial =
        new THREE.MeshBasicMaterial({

            color: 0x000000

        });

    const core = new THREE.Mesh(
        coreGeometry,
        coreMaterial
    );

    blackHole.add(core);


    /* =====================================
       EVENT HORIZON GLOW SHADER
    ===================================== */

    const glowMaterial =
        new THREE.ShaderMaterial({

            uniforms: {

                glowColor: {

                    value: new THREE.Color("#83eaa3")

                }

            },

            vertexShader: `

                varying vec3 vNormal;
                varying vec3 vView;

                void main() {

                    vec4 viewPosition =
                        modelViewMatrix *
                        vec4(position, 1.0);

                    vNormal = normalize(
                        normalMatrix * normal
                    );

                    vView = normalize(
                        -viewPosition.xyz
                    );

                    gl_Position =
                        projectionMatrix *
                        viewPosition;

                }

            `,

            fragmentShader: `

                uniform vec3 glowColor;

                varying vec3 vNormal;
                varying vec3 vView;

                void main() {

                    float rim = pow(

                        1.0 - abs(dot(

                            normalize(vNormal),

                            normalize(vView)

                        )),

                        3.0

                    );

                    gl_FragColor = vec4(
                        glowColor,
                        rim * 0.85
                    );

                }

            `,

            transparent: true,

            depthWrite: false,

            blending: THREE.AdditiveBlending,

            side: THREE.FrontSide

        });

    const eventHorizon = new THREE.Mesh(

        new THREE.SphereGeometry(2.22, 64, 64),

        glowMaterial

    );

    blackHole.add(eventHorizon);


    /* =====================================
       PARTICLE GLOW TEXTURE
    ===================================== */

    const textureCanvas =
        document.createElement("canvas");

    textureCanvas.width = 64;
    textureCanvas.height = 64;

    const textureContext =
        textureCanvas.getContext("2d");

    const gradient =
        textureContext.createRadialGradient(
            32, 32, 0,
            32, 32, 32
        );

    gradient.addColorStop(
        0,
        "rgba(255,255,255,1)"
    );

    gradient.addColorStop(
        0.2,
        "rgba(255,255,255,0.9)"
    );

    gradient.addColorStop(
        0.5,
        "rgba(255,255,255,0.2)"
    );

    gradient.addColorStop(
        1,
        "rgba(255,255,255,0)"
    );

    textureContext.fillStyle = gradient;

    textureContext.fillRect(0, 0, 64, 64);

    const glowTexture =
        new THREE.CanvasTexture(textureCanvas);


    /* =====================================
       ACCRETION DISK
    ===================================== */

    const mobile = window.innerWidth <= 700;

    const particleCount = mobile ? 4500 : 14000;

    const positions =
        new Float32Array(particleCount * 3);

    const colors =
        new Float32Array(particleCount * 3);

    const particleData = [];

    const innerColor =
        new THREE.Color("#d5ffe2");

    const middleColor =
        new THREE.Color("#69e89c");

    const outerColor =
        new THREE.Color("#123c26");

    for (let i = 0; i < particleCount; i++) {

        const distance =
            2.35 + Math.pow(Math.random(), 1.6) * 5.8;

        const angle =
            Math.random() * Math.PI * 2;

        const thickness =
            (Math.random() - 0.5)
            * (0.08 + distance * 0.055);

        particleData.push({

            distance: distance,

            angle: angle,

            height: thickness,

            speed: 0.8 / Math.pow(distance, 1.2)

        });

        positions[i * 3] =
            Math.cos(angle) * distance;

        positions[i * 3 + 1] =
            thickness;

        positions[i * 3 + 2] =
            Math.sin(angle) * distance;

        const mix =
            (distance - 2.35) / 5.8;

        let color;

        if (mix < 0.35) {

            color = innerColor.clone().lerp(
                middleColor,
                mix / 0.35
            );

        } else {

            color = middleColor.clone().lerp(
                outerColor,
                (mix - 0.35) / 0.65
            );

        }

        color.multiplyScalar(
            0.45 + Math.random() * 0.8
        );

        colors[i * 3] = color.r;

        colors[i * 3 + 1] = color.g;

        colors[i * 3 + 2] = color.b;

    }

    const diskGeometry =
        new THREE.BufferGeometry();

    diskGeometry.setAttribute(

        "position",

        new THREE.BufferAttribute(
            positions,
            3
        ).setUsage(THREE.DynamicDrawUsage)

    );

    diskGeometry.setAttribute(

        "color",

        new THREE.BufferAttribute(colors, 3)

    );

    const diskMaterial =
        new THREE.PointsMaterial({

            size: mobile ? 0.085 : 0.075,

            map: glowTexture,

            vertexColors: true,

            transparent: true,

            opacity: 0.85,

            blending: THREE.AdditiveBlending,

            depthWrite: false,

            sizeAttenuation: true

        });

    const accretionDisk = new THREE.Points(
        diskGeometry,
        diskMaterial
    );

    blackHole.add(accretionDisk);


    /* =====================================
       PLASMA ENERGY RINGS
    ===================================== */

    const plasmaRings = [];

    for (let i = 0; i < 5; i++) {

        const radius = 2.35 + i * 0.32;

        const geometry =
            new THREE.TorusGeometry(

                radius,

                0.015 + i * 0.003,

                8,

                160

            );

        const material =
            new THREE.MeshBasicMaterial({

                color: i % 2 === 0
                    ? "#a4f5ba"
                    : "#69e89c",

                transparent: true,

                opacity: 0.35 - i * 0.045,

                blending: THREE.AdditiveBlending,

                depthWrite: false

            });

        const ring = new THREE.Mesh(
            geometry,
            material
        );

        ring.rotation.x = Math.PI / 2;

        blackHole.add(ring);

        plasmaRings.push(ring);

    }


    /* =====================================
       HOLOGRAPHIC ORBITAL RINGS
    ===================================== */

    const orbitalRings = [];

    for (let i = 0; i < 3; i++) {

        const orbit = new THREE.Mesh(

            new THREE.TorusGeometry(

                6.4 + i * 0.8,

                0.009,

                6,

                180

            ),

            new THREE.MeshBasicMaterial({

                color: "#69e89c",

                transparent: true,

                opacity: 0.18,

                depthWrite: false

            })

        );

        orbit.rotation.x =
            Math.PI / 2 + i * 0.25;

        orbit.rotation.y = i * 0.35;

        blackHole.add(orbit);

        orbitalRings.push(orbit);

    }


    /* =====================================
       QUANTUM ENERGY ARCS
    ===================================== */

    const energyArcs = [];

    for (let i = 0; i < 8; i++) {

        const arc = new THREE.Mesh(

            new THREE.TorusGeometry(

                3.4 + i * 0.24,

                0.025,

                8,

                70,

                Math.PI * 0.45

            ),

            new THREE.MeshBasicMaterial({

                color: "#a4f5ba",

                transparent: true,

                opacity: 0.55,

                blending: THREE.AdditiveBlending,

                depthWrite: false

            })

        );

        arc.rotation.x = Math.PI / 2;

        arc.rotation.z = i * Math.PI / 4;

        blackHole.add(arc);

        energyArcs.push(arc);

    }


    /* =====================================
       EIGHT SERVICE SATELLITES
    ===================================== */

    const satellites = [];

    for (let i = 0; i < 8; i++) {

        const satellite = new THREE.Group();

        const crystal = new THREE.Mesh(

            new THREE.IcosahedronGeometry(
                0.27,
                0
            ),

            new THREE.MeshBasicMaterial({

                color: "#83eaa3",

                wireframe: true,

                transparent: true,

                opacity: 0.9

            })

        );

        satellite.add(crystal);

        const satelliteCore = new THREE.Mesh(

            new THREE.IcosahedronGeometry(
                0.11,
                0
            ),

            new THREE.MeshBasicMaterial({

                color: "#a4f5ba"

            })

        );

        satellite.add(satelliteCore);

        const ring = new THREE.Mesh(

            new THREE.TorusGeometry(
                0.42,
                0.012,
                6,
                48
            ),

            new THREE.MeshBasicMaterial({

                color: "#69e89c",

                transparent: true,

                opacity: 0.7

            })

        );

        ring.rotation.x = Math.PI / 2;

        satellite.add(ring);

        scene.add(satellite);

        satellites.push(satellite);

    }


    /* =====================================
       DEEP SPACE STARS
    ===================================== */

    const starCount = mobile ? 600 : 1800;

    const starPositions =
        new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {

        starPositions[i * 3] =
            (Math.random() - 0.5) * 120;

        starPositions[i * 3 + 1] =
            (Math.random() - 0.5) * 90;

        starPositions[i * 3 + 2] =
            (Math.random() - 0.5) * 100;

    }

    const starGeometry =
        new THREE.BufferGeometry();

    starGeometry.setAttribute(

        "position",

        new THREE.BufferAttribute(
            starPositions,
            3
        )

    );

    const starMaterial =
        new THREE.PointsMaterial({

            color: "#baffd0",

            size: 0.11,

            map: glowTexture,

            transparent: true,

            opacity: 0.6,

            depthWrite: false

        });

    const stars = new THREE.Points(
        starGeometry,
        starMaterial
    );

    scene.add(stars);


    /* =====================================
       MOUSE CAMERA CONTROL
    ===================================== */

    let mouseX = 0;
    let mouseY = 0;

    universe.addEventListener(
        "pointermove",
        function (event) {

            const rect =
                universe.getBoundingClientRect();

            if (!rect.width || !rect.height) return;

            mouseX =
                ((event.clientX - rect.left)
                / rect.width - 0.5) * 2;

            mouseY =
                ((event.clientY - rect.top)
                / rect.height - 0.5) * 2;

        }
    );

    universe.addEventListener(
        "pointerleave",
        function () {

            mouseX = 0;

            mouseY = 0;

        }
    );


    /* =====================================
       RESPONSIVE RENDERER
    ===================================== */

    function resizeBlackHole() {

        const width = container.clientWidth;

        const height = container.clientHeight;

        if (!width || !height) {

            return;

        }

        renderer.setSize(
            width,
            height,
            false
        );

        camera.aspect = width / height;

        camera.updateProjectionMatrix();

        positionNodes();

    }

    if ("ResizeObserver" in window) {

        const resizeObserver =
            new ResizeObserver(resizeBlackHole);

        resizeObserver.observe(container);

    } else {

        window.addEventListener(
            "resize",
            resizeBlackHole
        );

    }

    resizeBlackHole();


    /* =====================================
       PERFORMANCE CONTROL
    ===================================== */

    let sectionVisible = true;

    if ("IntersectionObserver" in window) {

        const visibilityObserver =
            new IntersectionObserver(

                function (entries) {

                    sectionVisible =
                        entries[0].isIntersecting;

                },

                {

                    rootMargin: "150px"

                }

            );

        visibilityObserver.observe(universe);

    }


    /* =====================================
       MAIN 3D ANIMATION LOOP
    ===================================== */

    let time = 0;

    let previousTime = performance.now();

    function animateBlackHole(now) {

        requestAnimationFrame(animateBlackHole);

        const delta = Math.min(

            (now - previousTime) / 1000,

            0.05

        );

        previousTime = now;

        if (!sectionVisible || document.hidden) {

            return;

        }

        const motion = !reducedMotion.matches;

        if (motion) {

            time += delta;


            /* ROTATING ACCRETION DISK */

            for (let i = 0; i < particleCount; i++) {

                const particle = particleData[i];

                const angle =
                    particle.angle
                    + time * particle.speed;

                const wave =
                    Math.sin(angle * 3 + time) * 0.035;

                positions[i * 3] =
                    Math.cos(angle) * particle.distance;

                positions[i * 3 + 1] =
                    particle.height + wave;

                positions[i * 3 + 2] =
                    Math.sin(angle) * particle.distance;

            }

            diskGeometry.attributes.position
                .needsUpdate = true;


            /* PLASMA RINGS */

            plasmaRings.forEach(function (ring, i) {

                ring.material.opacity =
                    0.2
                    + Math.sin(time * 2 + i) * 0.08;

            });


            /* ORBITAL RINGS */

            orbitalRings.forEach(function (ring, i) {

                ring.rotation.z =
                    time * (0.06 + i * 0.02);

            });


            /* QUANTUM ENERGY ARCS */

            energyArcs.forEach(function (arc, i) {

                arc.rotation.z =
                    i * Math.PI / 4
                    + time * (0.25 + i * 0.02);

            });


            /* CAMERA ZOOM */

            currentZoom +=
                (targetZoom - currentZoom) * 0.045;

            if (!navigating) {

                targetZoom +=
                    (1 - targetZoom) * 0.015;

            }


            /* BACKGROUND ROTATION */

            stars.rotation.y = time * 0.008;

        }


        /* SERVICE SATELLITE MOVEMENT */

        satellites.forEach(function (satellite, i) {

            const angle =
                i * Math.PI * 2 / 8
                + time * 0.07;

            const radius = 7.2;

            satellite.position.set(

                Math.cos(angle) * radius,

                Math.sin(angle * 2 + time) * 0.45,

                Math.sin(angle) * radius

            );

            satellite.rotation.x = time * 0.4;

            satellite.rotation.y = time * 0.6;

            const size =
                i === selectedService ? 1.6 : 1;

            satellite.scale.setScalar(size);

        });


        /* MOUSE PARALLAX */

        const targetX = motion
            ? mouseX * 1.8
            : 0;

        const targetY = motion
            ? mouseY * 0.9
            : 0;

        camera.position.x +=
            (targetX - camera.position.x) * 0.04;

        camera.position.y +=
            (5 + targetY - camera.position.y) * 0.04;

        const baseDistance =
            window.innerWidth <= 700 ? 29 : 22;

        camera.position.z =
            baseDistance / (motion ? currentZoom : 1);

        camera.lookAt(0, 0, 0);


        /* UPDATE SERVICE NODES */

        positionNodes(time);


        /* RENDER 3D SCENE */

        renderer.render(scene, camera);

    }

    requestAnimationFrame(animateBlackHole);

}


/* =========================================
   START COMPLETE ALOE WEBSITE
========================================= */

if (document.readyState === "loading") {

    document.addEventListener(

        "DOMContentLoaded",

        initializeWebsite

    );

} else {

    initializeWebsite();

}