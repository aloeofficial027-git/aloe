
"use strict";

/* =========================================
   ALOE DIGITAL SOLUTION
   MOBILE APP DEVELOPMENT SYSTEM
========================================= */

(function () {

    const motionPreference = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* =====================================
       COMMON UTILITIES
    ===================================== */

    function getElement(id) {

        return document.getElementById(id);

    }


    function setText(id, value) {

        const element = getElement(id);

        if (element) {

            element.textContent = value;

        }

    }


    function clamp(value, min, max) {

        return Math.min(
            Math.max(value, min),
            max
        );

    }


    function wrapIndex(index, length) {

        return ((index % length) + length) % length;

    }


    function formatNumber(value, digits = 2) {

        return String(value).padStart(digits, "0");

    }


    function createTags(container, tags) {

        if (!container) {

            return;

        }

        container.replaceChildren();

        tags.forEach(function (tag) {

            const span = document.createElement("span");

            span.textContent = tag;

            container.appendChild(span);

        });

    }


    /* =====================================
       APPLICATION COMPONENT DATABASE
    ===================================== */

    const appComponents = [

        {

            title: "Mobile UI/UX Design",

            description:

                "Intuitive mobile interfaces, responsive layouts, " +

                "application screens and interactive user experiences.",

            status: "COMPONENT / 01 - USER INTERFACE"

        },

        {

            title: "Application Logic",

            description:

                "The core functionality that manages application " +

                "features, business rules and user interactions.",

            status: "COMPONENT / 02 - APP LOGIC"

        },

        {

            title: "API Communication",

            description:

                "Connect the mobile application with backend " +

                "servers and supported external services.",

            status: "COMPONENT / 03 - API LAYER"

        },

        {

            title: "Database Management",

            description:

                "Store and organize application data, " +

                "customer information and operational records.",

            status: "COMPONENT / 04 - DATABASE"

        },

        {

            title: "Cloud Connectivity",

            description:

                "Connect application services with suitable " +

                "online infrastructure and synchronization systems.",

            status: "COMPONENT / 05 - CLOUD"

        },

        {

            title: "Application Security",

            description:

                "Authentication, access controls and appropriate " +

                "data protection features based on project requirements.",

            status: "COMPONENT / 06 - SECURITY"

        }

    ];


    /* =====================================
       MOBILE APPLICATION PROJECT DATABASE

       Replace sample information with
       verified completed project details.
    ===================================== */

    const mobileProjects = [

        {

            name: "Food Ordering App",

            shortName: "Foodie",

            icon: "🍔",

            accent: "#a96b2d",

            description:

                "A mobile application concept for food stalls " +

                "and restaurants featuring digital menus, " +

                "shopping carts, order placement and order tracking.",

            client: "Not added",

            price: "Not added",

            duration: "Not added",

            status: "Sample concept",

            technologies: [

                "Flutter",

                "REST API",

                "MySQL"

            ],

            image: "",

            url: ""

        },

        {

            name: "E-Commerce Shopping App",

            shortName: "Shop Now",

            icon: "🛍",

            accent: "#356e91",

            description:

                "An online shopping application concept " +

                "with product catalogues, shopping carts, " +

                "customer accounts and checkout integration.",

            client: "Not added",

            price: "Not added",

            duration: "Not added",

            status: "Sample concept",

            technologies: [

                "React Native",

                "Node.js",

                "MySQL"

            ],

            image: "",

            url: ""

        },

        {

            name: "Appointment Booking App",

            shortName: "Book Easy",

            icon: "▦",

            accent: "#7955a0",

            description:

                "A service booking application concept " +

                "with appointment scheduling, available " +

                "time slots and booking management.",

            client: "Not added",

            price: "Not added",

            duration: "Not added",

            status: "Sample concept",

            technologies: [

                "Flutter",

                "REST API",

                "Database"

            ],

            image: "",

            url: ""

        },

        {

            name: "Delivery Tracking App",

            shortName: "Track It",

            icon: "⌖",

            accent: "#267b55",

            description:

                "A delivery application concept with order " +

                "status, authorized location tracking, " +

                "delivery updates and customer notifications.",

            client: "Not added",

            price: "Not added",

            duration: "Not added",

            status: "Sample concept",

            technologies: [

                "Flutter",

                "Maps API",

                "Node.js"

            ],

            image: "",

            url: ""

        },

        {

            name: "Educational App",

            shortName: "Learn More",

            icon: "📚",

            accent: "#4e619e",

            description:

                "An educational mobile application concept " +

                "with learning materials, quizzes, " +

                "assignments and student progress dashboards.",

            client: "Not added",

            price: "Not added",

            duration: "Not added",

            status: "Sample concept",

            technologies: [

                "React Native",

                "REST API",

                "MySQL"

            ],

            image: "",

            url: ""

        },

        {

            name: "Business Management App",

            shortName: "Business",

            icon: "▤",

            accent: "#327d70",

            description:

                "A mobile business management concept " +

                "for operational workflows, inventory, " +

                "employee management and business reporting.",

            client: "Not added",

            price: "Not added",

            duration: "Not added",

            status: "Sample concept",

            technologies: [

                "Flutter",

                "Node.js",

                "MySQL"

            ],

            image: "",

            url: ""

        }

    ];


    /* =====================================
       COMPANY STATISTICS

       null = Not yet provided.

       Replace null with actual verified
       company statistics when available.
    ===================================== */

    const companyStatistics = {

        maCompletedCount: null,

        maClientCount: null,

        maActiveCount: null,

        maExperienceCount: null

    };


    /* =====================================
       DIGITAL APP TRANSFORMATION
    ===================================== */

    function initializeTransformation() {

        const universe = getElement(
            "maTransformUniverse"
        );

        const scene = getElement(
            "maTransformScene"
        );

        const transformButton = getElement(
            "maTransformButton"
        );

        const assembleButton = getElement(
            "maAssembleButton"
        );

        const autoButton = getElement(
            "maAutoButton"
        );


        if (!universe || !scene) {

            return;

        }


        if (universe.dataset.initialized === "true") {

            return;

        }

        universe.dataset.initialized = "true";


        const components = Array.from(

            universe.querySelectorAll(".ma-component")

        );


        let transformed = false;

        let automatic = !motionPreference.matches;

        let visible = true;

        let interacting = false;

        let autoTimer = null;

        let activeComponent = -1;


        /* UPDATE BUTTON STATES */

        function updateControls() {

            if (transformButton) {

                transformButton.classList.toggle(

                    "ma-control-active",

                    transformed

                );

                transformButton.setAttribute(

                    "aria-pressed",

                    String(transformed)

                );

            }


            if (assembleButton) {

                assembleButton.classList.toggle(

                    "ma-control-active",

                    !transformed

                );

                assembleButton.setAttribute(

                    "aria-pressed",

                    String(!transformed)

                );

            }


            if (autoButton) {

                autoButton.textContent = automatic

                    ? "Auto: ON"

                    : "Auto: OFF";


                autoButton.setAttribute(

                    "aria-pressed",

                    String(automatic)

                );

            }

        }


        /* RESET COMPONENT SELECTION */

        function resetComponents() {

            activeComponent = -1;

            components.forEach(function (component) {

                component.classList.remove(

                    "ma-component-active"

                );

                component.setAttribute(

                    "aria-pressed",

                    "false"

                );

            });

        }


        /* SELECT COMPONENT */

        function selectComponent(index) {

            if (!transformed) {

                return;

            }


            const data = appComponents[index];

            if (!data) {

                return;

            }


            activeComponent = index;


            components.forEach(function (component) {

                const componentIndex = Number(

                    component.dataset.component

                );

                const selected = componentIndex === index;


                component.classList.toggle(

                    "ma-component-active",

                    selected

                );

                component.setAttribute(

                    "aria-pressed",

                    String(selected)

                );

            });


            setText(

                "maTransformStatus",

                data.status

            );

            setText(

                "maComponentTitle",

                data.title

            );

            setText(

                "maComponentDescription",

                data.description

            );

        }


        /* TRANSFORM SMARTPHONE */

        function setTransformation(state) {

            transformed = Boolean(state);


            universe.classList.toggle(

                "ma-transformed",

                transformed

            );


            resetComponents();


            components.forEach(function (component) {

                component.tabIndex = transformed ? 0 : -1;

                component.setAttribute(

                    "aria-hidden",

                    String(!transformed)

                );

            });


            if (transformed) {

                setText(

                    "maTransformStatus",

                    "DIGITAL COMPONENTS ACTIVATED"

                );

                setText(

                    "maComponentTitle",

                    "Explore Application Components"

                );

                setText(

                    "maComponentDescription",

                    "Select a floating component to discover " +

                    "the technology behind intelligent mobile applications."

                );

            } else {

                setText(

                    "maTransformStatus",

                    "APPLICATION ASSEMBLED"

                );

                setText(

                    "maComponentTitle",

                    "Intelligent Mobile Architecture"

                );

                setText(

                    "maComponentDescription",

                    "Transform the smartphone to explore " +

                    "its individual application components."

                );

            }


            updateControls();

        }


        /* AUTOMATIC TRANSFORMATION TIMER */

        function clearAutoTimer() {

            if (autoTimer !== null) {

                window.clearTimeout(autoTimer);

                autoTimer = null;

            }

        }


        function scheduleTransformation(delay) {

            clearAutoTimer();


            if (

                !automatic ||

                !visible ||

                document.hidden ||

                interacting

            ) {

                return;

            }


            autoTimer = window.setTimeout(

                function () {

                    if (

                        !automatic ||

                        !visible ||

                        document.hidden ||

                        interacting

                    ) {

                        return;

                    }


                    setTransformation(!transformed);


                    scheduleTransformation(

                        transformed ? 6500 : 3500

                    );

                },

                delay

            );

        }


        function disableAutomatic() {

            automatic = false;

            clearAutoTimer();

            updateControls();

        }


        /* TRANSFORM BUTTON */

        if (transformButton) {

            transformButton.addEventListener(

                "click",

                function () {

                    disableAutomatic();

                    setTransformation(true);

                }

            );

        }


        /* REASSEMBLE BUTTON */

        if (assembleButton) {

            assembleButton.addEventListener(

                "click",

                function () {

                    disableAutomatic();

                    setTransformation(false);

                }

            );

        }


        /* AUTOMATIC MODE BUTTON */

        if (autoButton) {

            autoButton.addEventListener(

                "click",

                function () {

                    automatic = !automatic;

                    updateControls();


                    if (automatic) {

                        scheduleTransformation(1800);

                    } else {

                        clearAutoTimer();

                    }

                }

            );

        }


        /* COMPONENT CLICK EVENTS */

        components.forEach(function (component) {

            component.addEventListener(

                "click",

                function () {

                    disableAutomatic();

                    selectComponent(

                        Number(component.dataset.component)

                    );

                }

            );

        });


        /* POINTER PARALLAX */

        universe.addEventListener(

            "pointermove",

            function (event) {

                if (

                    motionPreference.matches ||

                    event.pointerType === "touch"

                ) {

                    return;

                }


                const bounds = universe.getBoundingClientRect();


                const x = (

                    (event.clientX - bounds.left) /

                    bounds.width

                ) * 2 - 1;


                const y = (

                    (event.clientY - bounds.top) /

                    bounds.height

                ) * 2 - 1;


                scene.style.transform =

                    "rotateX(" + (-y * 4) + "deg) " +

                    "rotateY(" + (x * 6) + "deg)";

            }

        );


        universe.addEventListener(

            "pointerenter",

            function (event) {

                if (event.pointerType === "touch") {

                    return;

                }

                interacting = true;

                clearAutoTimer();

            }

        );


        universe.addEventListener(

            "pointerleave",

            function () {

                scene.style.transform = "";

                interacting = false;

                if (automatic) {

                    scheduleTransformation(3000);

                }

            }

        );


        /* KEYBOARD INTERACTION */

        universe.addEventListener(

            "focusin",

            function () {

                interacting = true;

                clearAutoTimer();

            }

        );


        universe.addEventListener(

            "focusout",

            function (event) {

                if (!universe.contains(event.relatedTarget)) {

                    interacting = universe.matches(":hover");

                    if (automatic) {

                        scheduleTransformation(3000);

                    }

                }

            }

        );


        /* PAUSE WHEN OUTSIDE VIEWPORT */

        if ("IntersectionObserver" in window) {

            const observer = new IntersectionObserver(

                function (entries) {

                    visible = entries[0].isIntersecting;


                    if (visible && automatic) {

                        scheduleTransformation(2000);

                    } else {

                        clearAutoTimer();

                    }

                },

                {

                    threshold: 0.15

                }

            );

            observer.observe(universe);

        }


        /* PAUSE WHEN TAB IS HIDDEN */

        document.addEventListener(

            "visibilitychange",

            function () {

                if (document.hidden) {

                    clearAutoTimer();

                } else if (automatic) {

                    scheduleTransformation(2500);

                }

            }

        );


        /* REDUCED MOTION PREFERENCE */

        motionPreference.addEventListener(

            "change",

            function (event) {

                if (event.matches) {

                    disableAutomatic();

                    scene.style.transform = "";

                }

            }

        );


        /* INITIAL STATE */

        setTransformation(false);

        scheduleTransformation(2200);

    }


    /* =====================================
       CREATE INDIVIDUAL PROJECT PHONE
    ===================================== */

    function createProjectPhone(project, index) {

        const phone = document.createElement("button");

        phone.type = "button";

        phone.className = "ma-gallery-phone";

        phone.dataset.project = String(index);

        phone.setAttribute(

            "aria-label",

            "Explore " + project.name

        );

        phone.setAttribute(

            "aria-pressed",

            "false"

        );


        phone.style.setProperty(

            "--ma-app-accent",

            project.accent

        );


        const screen = document.createElement("div");

        screen.className = "ma-gallery-phone-screen";


        const notch = document.createElement("div");

        notch.className = "ma-gallery-phone-notch";


        const brand = document.createElement("div");

        brand.className = "ma-mock-brand";

        brand.textContent = "ALOE APPS";


        const title = document.createElement("div");

        title.className = "ma-mock-title";

        title.textContent = project.shortName;


        const icon = document.createElement("div");

        icon.className = "ma-mock-icon";

        icon.textContent = project.icon;


        const lines = document.createElement("div");

        lines.className = "ma-mock-lines";


        for (let i = 0; i < 3; i++) {

            lines.appendChild(

                document.createElement("span")

            );

        }


        const mockButton = document.createElement("div");

        mockButton.className = "ma-mock-button";

        mockButton.textContent = "Explore Application";


        const footer = document.createElement("div");

        footer.className = "ma-mock-footer";


        ["⌂", "◎", "☷"].forEach(function (symbol) {

            const span = document.createElement("span");

            span.textContent = symbol;

            footer.appendChild(span);

        });


        screen.append(

            notch,

            brand,

            title,

            icon,

            lines,

            mockButton,

            footer

        );


        /* OPTIONAL ACTUAL PROJECT SCREENSHOT */

        if (project.image) {

            const image = document.createElement("img");

            image.className = "ma-project-image";

            image.alt = project.name + " screenshot";


            image.addEventListener(

                "load",

                function () {

                    screen.replaceChildren(image);

                    screen.style.padding = "0";

                }

            );


            image.src = project.image;

        }


        phone.appendChild(screen);

        return phone;

    }


    /* =====================================
       3D PHONE CAROUSEL ENGINE
    ===================================== */

    function initializePhoneCarousel() {

        const universe = getElement(

            "maGalleryUniverse"

        );

        const carousel = getElement(

            "maPhoneCarousel"

        );

        const previousButton = getElement(

            "maGalleryPrev"

        );

        const nextButton = getElement(

            "maGalleryNext"

        );

        const playButton = getElement(

            "maGalleryPlay"

        );


        if (!universe || !carousel) {

            return;

        }


        if (universe.dataset.initialized === "true") {

            return;

        }

        universe.dataset.initialized = "true";


        const totalProjects = mobileProjects.length;


        if (totalProjects === 0) {

            return;

        }


        const angleStep = 360 / totalProjects;


        let selectedIndex = 0;

        let currentRotation = 0;

        let targetRotation = 0;

        let playing = !motionPreference.matches;

        let hovering = false;

        let focused = false;

        let visible = true;

        let mouseX = 0;

        let mouseY = 0;

        let smoothX = 0;

        let smoothY = 0;

        let elapsedTime = 0;

        let lastFrame = 0;

        let lastSwitch = performance.now();

        let frameId = null;


        const rotationDelay = 4500;


        /* CREATE ALL PROJECT PHONES */

        carousel.replaceChildren();


        const phones = mobileProjects.map(

            function (project, index) {

                const phone = createProjectPhone(

                    project,

                    index

                );


                phone.addEventListener(

                    "click",

                    function () {

                        selectProject(index);

                    }

                );


                carousel.appendChild(phone);

                return phone;

            }

        );


        /* POSITION PHONES IN 3D SPACE */

        function positionPhones() {

            const width = universe.clientWidth;


            let radius;


            if (width < 400) {

                radius = 110;

            } else if (width < 600) {

                radius = 145;

            } else if (width < 900) {

                radius = 210;

            } else {

                radius = Math.min(

                    320,

                    width * 0.29

                );

            }


            phones.forEach(

                function (phone, index) {

                    const angle = index * angleStep;


                    phone.style.transform =

                        "rotateY(" + angle + "deg) " +

                        "translateZ(" + radius + "px)";

                }

            );

        }


        /* UPDATE PROJECT INFORMATION */

        function updateProjectDetails() {

            const project = mobileProjects[selectedIndex];


            if (!project) {

                return;

            }


            setText(

                "maGalleryCounter",

                formatNumber(selectedIndex + 1) +

                " / " +

                formatNumber(totalProjects)

            );


            setText(

                "maProjectNumber",

                "PROJECT / " +

                formatNumber(selectedIndex + 1, 3)

            );


            setText(

                "maProjectName",

                project.name

            );


            setText(

                "maProjectDescription",

                project.description

            );


            setText(

                "maProjectClient",

                project.client

            );


            setText(

                "maProjectPrice",

                project.price

            );


            setText(

                "maProjectDuration",

                project.duration

            );


            setText(

                "maProjectStatus",

                project.status

            );


            createTags(

                getElement("maProjectTechnologies"),

                project.technologies

            );


            /* PROJECT VISIT LINK */

            const visitLink = getElement(

                "maProjectVisit"

            );


            if (visitLink) {

                visitLink.hidden = true;

                visitLink.removeAttribute("href");


                if (project.url) {

                    try {

                        const url = new URL(project.url);


                        if (

                            url.protocol === "https:" ||

                            url.protocol === "http:"

                        ) {

                            visitLink.href = url.href;

                            visitLink.hidden = false;

                        }

                    } catch (error) {

                        console.warn(

                            "Invalid project URL:",

                            project.name

                        );

                    }

                }

            }


            /* ACTIVE PHONE STATE */

            phones.forEach(function (phone, index) {

                const active = index === selectedIndex;


                phone.classList.toggle(

                    "ma-phone-active",

                    active

                );


                phone.setAttribute(

                    "aria-pressed",

                    String(active)

                );


                phone.tabIndex = active ? 0 : -1;

            });

        }


        /* SELECT PROJECT */

        function selectProject(index) {

            const nextIndex = wrapIndex(

                index,

                totalProjects

            );


            let difference = nextIndex - selectedIndex;


            if (difference > totalProjects / 2) {

                difference -= totalProjects;

            }


            if (difference < -totalProjects / 2) {

                difference += totalProjects;

            }


            targetRotation -= difference * angleStep;

            selectedIndex = nextIndex;

            lastSwitch = performance.now();


            if (motionPreference.matches) {

                currentRotation = targetRotation;

                renderCarousel();

            }


            updateProjectDetails();

        }


        /* PLAY AND PAUSE STATE */

        function updatePlayButton() {

            if (!playButton) {

                return;

            }


            playButton.textContent = playing

                ? "Ⅱ"

                : "▶";


            playButton.setAttribute(

                "aria-label",

                playing

                    ? "Pause carousel"

                    : "Play carousel"

            );

        }


        /* RENDER 3D CAROUSEL */

        function renderCarousel() {

            const floatingOffset = motionPreference.matches

                ? 0

                : Math.sin(elapsedTime * 1.4) * 8;


            carousel.style.transform =

                "translateY(" + floatingOffset + "px) " +

                "rotateX(" + smoothY + "deg) " +

                "rotateY(" +

                (currentRotation + smoothX) +

                "deg)";

        }


        /* PREVIOUS BUTTON */

        if (previousButton) {

            previousButton.addEventListener(

                "click",

                function () {

                    selectProject(selectedIndex - 1);

                }

            );

        }


        /* NEXT BUTTON */

        if (nextButton) {

            nextButton.addEventListener(

                "click",

                function () {

                    selectProject(selectedIndex + 1);

                }

            );

        }


        /* PLAY / PAUSE BUTTON */

        if (playButton) {

            playButton.addEventListener(

                "click",

                function () {

                    playing = !playing;

                    lastSwitch = performance.now();

                    updatePlayButton();

                }

            );

        }


        /* KEYBOARD NAVIGATION */

        universe.addEventListener(

            "keydown",

            function (event) {

                if (event.key === "ArrowLeft") {

                    event.preventDefault();

                    selectProject(selectedIndex - 1);

                }


                if (event.key === "ArrowRight") {

                    event.preventDefault();

                    selectProject(selectedIndex + 1);

                }

            }

        );


        /* POINTER PARALLAX */

        universe.addEventListener(

            "pointermove",

            function (event) {

                if (

                    motionPreference.matches ||

                    event.pointerType === "touch"

                ) {

                    return;

                }


                const bounds = universe.getBoundingClientRect();


                mouseX = (

                    (event.clientX - bounds.left) /

                    bounds.width - 0.5

                ) * 12;


                mouseY = (

                    (event.clientY - bounds.top) /

                    bounds.height - 0.5

                ) * -8;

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


        universe.addEventListener(

            "focusin",

            function () {

                focused = true;

            }

        );


        universe.addEventListener(

            "focusout",

            function (event) {

                if (!universe.contains(event.relatedTarget)) {

                    focused = false;

                    lastSwitch = performance.now();

                }

            }

        );


        /* RESIZE HANDLING */

        if ("ResizeObserver" in window) {

            const resizeObserver = new ResizeObserver(

                positionPhones

            );

            resizeObserver.observe(universe);

        } else {

            window.addEventListener(

                "resize",

                positionPhones

            );

        }


        /* VIEWPORT VISIBILITY */

        if ("IntersectionObserver" in window) {

            const observer = new IntersectionObserver(

                function (entries) {

                    visible = entries[0].isIntersecting;

                    lastSwitch = performance.now();

                },

                {

                    threshold: 0.1

                }

            );

            observer.observe(universe);

        }


        /* REDUCED MOTION */

        motionPreference.addEventListener(

            "change",

            function (event) {

                if (event.matches) {

                    playing = false;

                    currentRotation = targetRotation;

                    mouseX = 0;

                    mouseY = 0;

                    smoothX = 0;

                    smoothY = 0;

                    renderCarousel();

                }

                updatePlayButton();

            }

        );


        /* RESET TIMING WHEN TAB CHANGES */

        document.addEventListener(

            "visibilitychange",

            function () {

                lastFrame = 0;

                lastSwitch = performance.now();

            }

        );


        /* MAIN ANIMATION LOOP */

        function animate(timestamp) {

            frameId = requestAnimationFrame(animate);


            if (!lastFrame) {

                lastFrame = timestamp;

            }


            const delta = Math.min(

                (timestamp - lastFrame) / 1000,

                0.05

            );


            lastFrame = timestamp;


            if (!visible || document.hidden) {

                return;

            }


            if (

                playing &&

                !hovering &&

                !focused &&

                timestamp - lastSwitch >= rotationDelay

            ) {

                selectProject(selectedIndex + 1);

            }


            if (motionPreference.matches) {

                return;

            }


            elapsedTime += delta;


            const smoothing = 1 - Math.exp(

                -5 * delta

            );


            currentRotation += (

                targetRotation - currentRotation

            ) * smoothing;


            smoothX += (

                mouseX - smoothX

            ) * smoothing;


            smoothY += (

                mouseY - smoothY

            ) * smoothing;


            renderCarousel();

        }


        /* INITIALIZE CAROUSEL */

        positionPhones();

        updateProjectDetails();

        updatePlayButton();

        renderCarousel();


        if (frameId === null) {

            frameId = requestAnimationFrame(animate);

        }

    }


    /* =====================================
       DIGITAL PARTICLE BACKGROUND
       REUSABLE CANVAS ENGINE
    ===================================== */

    function initializeParticles(canvasId, settings) {

        const canvas = getElement(canvasId);


        if (!canvas) {

            return;

        }


        const context = canvas.getContext("2d");


        if (!context) {

            return;

        }


        const parent = canvas.parentElement;


        if (!parent) {

            return;

        }


        let width = 0;

        let height = 0;

        let dpr = 1;

        let particles = [];

        let visible = true;

        let previousTime = 0;

        let elapsedTime = 0;

        let animationId = null;


        const options = {

            desktopCount: 200,

            mobileCount: 80,

            speed: 0.012,

            ...settings

        };


        /* CREATE PARTICLE */

        function createParticle() {

            return {

                x: Math.random(),

                y: Math.random(),

                size: 0.4 + Math.random() * 1.7,

                brightness: 0.2 + Math.random() * 0.7,

                phase: Math.random() * Math.PI * 2,

                speedX:

                    (Math.random() - 0.5) *

                    options.speed,

                speedY:

                    (Math.random() - 0.5) *

                    options.speed

            };

        }


        /* GENERATE PARTICLES */

        function generateParticles() {

            const count = width < 600

                ? options.mobileCount

                : options.desktopCount;


            particles = Array.from(

                { length: count },

                createParticle

            );

        }


        /* RESIZE CANVAS */

        function resize() {

            const bounds = parent.getBoundingClientRect();


            width = Math.max(

                1,

                bounds.width

            );


            height = Math.max(

                1,

                bounds.height

            );


            dpr = Math.min(

                window.devicePixelRatio || 1,

                2

            );


            canvas.width = Math.round(width * dpr);

            canvas.height = Math.round(height * dpr);


            canvas.style.width = width + "px";

            canvas.style.height = height + "px";


            context.setTransform(

                dpr, 0,

                0, dpr,

                0, 0

            );


            generateParticles();

            draw(0);

        }


        /* DRAW PARTICLES */

        function draw(delta) {

            context.clearRect(

                0,

                0,

                width,

                height

            );


            particles.forEach(function (particle) {

                if (!motionPreference.matches) {

                    particle.x += particle.speedX * delta;

                    particle.y += particle.speedY * delta;


                    if (particle.x > 1.05) {

                        particle.x = -0.05;

                    }


                    if (particle.x < -0.05) {

                        particle.x = 1.05;

                    }


                    if (particle.y > 1.05) {

                        particle.y = -0.05;

                    }


                    if (particle.y < -0.05) {

                        particle.y = 1.05;

                    }

                }


                const twinkle = motionPreference.matches

                    ? 1

                    : 0.65 +

                      Math.sin(

                          elapsedTime * 1.8 +

                          particle.phase

                      ) * 0.35;


                const opacity = clamp(

                    particle.brightness * twinkle,

                    0.05,

                    1

                );


                const x = particle.x * width;

                const y = particle.y * height;


                context.beginPath();


                context.fillStyle =

                    "rgba(131,234,163," +

                    opacity +

                    ")";


                context.arc(

                    x,

                    y,

                    particle.size,

                    0,

                    Math.PI * 2

                );


                context.fill();


                if (particle.size > 1.6) {

                    const glow = context.createRadialGradient(

                        x,

                        y,

                        0,

                        x,

                        y,

                        particle.size * 4

                    );


                    glow.addColorStop(

                        0,

                        "rgba(131,234,163,0.18)"

                    );


                    glow.addColorStop(

                        1,

                        "rgba(131,234,163,0)"

                    );


                    context.fillStyle = glow;


                    context.fillRect(

                        x - particle.size * 4,

                        y - particle.size * 4,

                        particle.size * 8,

                        particle.size * 8

                    );

                }

            });

        }


        /* ANIMATION LOOP */

        function animate(timestamp) {

            animationId = null;


            if (!previousTime) {

                previousTime = timestamp;

            }


            const delta = Math.min(

                (timestamp - previousTime) / 1000,

                0.05

            );


            previousTime = timestamp;


            if (

                !visible ||

                document.hidden ||

                motionPreference.matches

            ) {

                return;

            }


            elapsedTime += delta;

            draw(delta);

            animationId = requestAnimationFrame(animate);

        }


        function startAnimation() {

            if (

                animationId === null &&

                visible &&

                !document.hidden &&

                !motionPreference.matches

            ) {

                previousTime = 0;

                animationId = requestAnimationFrame(animate);

            }

        }


        function stopAnimation() {

            if (animationId !== null) {

                cancelAnimationFrame(animationId);

                animationId = null;

            }

        }


        /* RESIZE OBSERVER */

        if ("ResizeObserver" in window) {

            const resizeObserver = new ResizeObserver(

                resize

            );

            resizeObserver.observe(parent);

        } else {

            window.addEventListener("resize", resize);

        }


        /* VISIBILITY OBSERVER */

        if ("IntersectionObserver" in window) {

            const observer = new IntersectionObserver(

                function (entries) {

                    visible = entries[0].isIntersecting;


                    if (visible) {

                        startAnimation();

                    } else {

                        stopAnimation();

                    }

                },

                {

                    rootMargin: "100px"

                }

            );

            observer.observe(parent);

        }


        document.addEventListener(

            "visibilitychange",

            function () {

                if (document.hidden) {

                    stopAnimation();

                } else {

                    startAnimation();

                }

            }

        );


        motionPreference.addEventListener(

            "change",

            function (event) {

                if (event.matches) {

                    stopAnimation();

                    draw(0);

                } else {

                    startAnimation();

                }

            }

        );


        resize();

        startAnimation();

    }


    /* =====================================
       HERO PARTICLES
    ===================================== */

    function initializeHeroParticles() {

        initializeParticles(

            "maHeroCanvas",

            {

                desktopCount: 280,

                mobileCount: 110,

                speed: 0.018

            }

        );

    }


    /* =====================================
       SHOWROOM PARTICLES
    ===================================== */

    function initializeGalleryParticles() {

        initializeParticles(

            "maGalleryCanvas",

            {

                desktopCount: 180,

                mobileCount: 80,

                speed: 0.012

            }

        );

    }


    /* =====================================
       ANIMATED COMPANY STATISTICS
    ===================================== */

    function initializeStatistics() {

        const section = document.querySelector(

            ".ma-statistics"

        );


        if (!section) {

            return;

        }


        let animated = false;


        function animateCounter(element, target) {

            if (

                typeof target !== "number" ||

                !Number.isFinite(target) ||

                target < 0

            ) {

                element.textContent = "—";

                return;

            }


            if (motionPreference.matches) {

                element.textContent = String(target);

                return;

            }


            const duration = 1800;

            const startTime = performance.now();


            function update(timestamp) {

                const progress = Math.min(

                    (timestamp - startTime) / duration,

                    1

                );


                const eased = 1 - Math.pow(

                    1 - progress,

                    3

                );


                element.textContent = String(

                    Math.floor(target * eased)

                );


                if (progress < 1) {

                    requestAnimationFrame(update);

                } else {

                    element.textContent = String(target);

                }

            }


            requestAnimationFrame(update);

        }


        function startCounters() {

            if (animated) {

                return;

            }

            animated = true;


            Object.entries(companyStatistics).forEach(

                function ([id, target]) {

                    const element = getElement(id);


                    if (element) {

                        animateCounter(element, target);

                    }

                }

            );

        }


        if ("IntersectionObserver" in window) {

            const observer = new IntersectionObserver(

                function (entries) {

                    if (entries[0].isIntersecting) {

                        startCounters();

                        observer.disconnect();

                    }

                },

                {

                    threshold: 0.25

                }

            );


            observer.observe(section);

        } else {

            startCounters();

        }

    }


    /* =====================================
       SCROLL REVEAL ANIMATIONS
    ===================================== */

    function initializeScrollAnimations() {

        if (

            motionPreference.matches ||

            !("IntersectionObserver" in window)

        ) {

            return;

        }


        const elements = document.querySelectorAll(

            ".ma-feature-card, " +

            ".ma-solution-card, " +

            ".ma-pricing-card, " +

            ".ma-technology-card, " +

            ".ma-process-card, " +

            ".ma-faq-item, " +

            ".ma-project-stat"

        );


        const observer = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (!entry.isIntersecting) {

                        return;

                    }


                    const element = entry.target;


                    element.classList.remove(

                        "ma-reveal-pending"

                    );


                    element.classList.add(

                        "ma-reveal-visible"

                    );


                    observer.unobserve(element);

                });

            },

            {

                threshold: 0.08,

                rootMargin: "0px 0px 20px 0px"

            }

        );


        elements.forEach(function (element) {

            element.classList.add(

                "ma-reveal-pending"

            );

            observer.observe(element);

        });


        /* ACCESSIBILITY FALLBACK */

        motionPreference.addEventListener(

            "change",

            function (event) {

                if (!event.matches) {

                    return;

                }


                elements.forEach(function (element) {

                    element.classList.remove(

                        "ma-reveal-pending"

                    );

                });


                observer.disconnect();

            }

        );

    }


    /* =====================================
       PRICING CARD 3D INTERACTION
    ===================================== */

    function initializePricingCards() {

        const cards = document.querySelectorAll(

            ".ma-pricing-card"

        );


        cards.forEach(function (card) {

            card.addEventListener(

                "pointermove",

                function (event) {

                    if (

                        motionPreference.matches ||

                        event.pointerType === "touch" ||

                        window.innerWidth < 900

                    ) {

                        return;

                    }


                    const bounds = card.getBoundingClientRect();


                    const x = (

                        (event.clientX - bounds.left) /

                        bounds.width

                    ) - 0.5;


                    const y = (

                        (event.clientY - bounds.top) /

                        bounds.height

                    ) - 0.5;


                    card.style.transform =

                        "perspective(1000px) " +

                        "rotateX(" + (-y * 5) + "deg) " +

                        "rotateY(" + (x * 5) + "deg) " +

                        "translateY(-4px)";

                }

            );


            card.addEventListener(

                "pointerleave",

                function () {

                    card.style.transform = "";

                }

            );

        });

    }


    /* =====================================
       RESPONSIVE NAVIGATION
    ===================================== */

    function initializeNavigation() {

        const menuButton = getElement(

            "maMenuToggle"

        );

        const navigation = getElement(

            "maNavLinks"

        );


        if (!menuButton || !navigation) {

            return;

        }


        function setMenu(open) {

            navigation.classList.toggle(

                "ma-menu-open",

                open

            );


            menuButton.classList.toggle(

                "ma-menu-active",

                open

            );


            menuButton.setAttribute(

                "aria-expanded",

                String(open)

            );


            menuButton.setAttribute(

                "aria-label",

                open

                    ? "Close navigation"

                    : "Open navigation"

            );

        }


        menuButton.addEventListener(

            "click",

            function () {

                const isOpen = navigation.classList.contains(

                    "ma-menu-open"

                );


                setMenu(!isOpen);

            }

        );


        const links = Array.from(

            navigation.querySelectorAll("a")

        );


        links.forEach(function (link) {

            link.addEventListener(

                "click",

                function () {

                    setMenu(false);

                }

            );

        });


        document.addEventListener(

            "keydown",

            function (event) {

                if (event.key === "Escape") {

                    setMenu(false);

                }

            }

        );


        document.addEventListener(

            "click",

            function (event) {

                if (

                    !navigation.contains(event.target) &&

                    !menuButton.contains(event.target)

                ) {

                    setMenu(false);

                }

            }

        );


        window.addEventListener(

            "resize",

            function () {

                if (window.innerWidth > 1050) {

                    setMenu(false);

                }

            }

        );


        /* ACTIVE SECTION NAVIGATION */

        const sections = links.map(

            function (link) {

                const href = link.getAttribute("href");


                if (!href || !href.startsWith("#")) {

                    return null;

                }


                return getElement(href.substring(1));

            }

        ).filter(Boolean);


        let scrollScheduled = false;


        function updateActiveSection() {

            scrollScheduled = false;


            let activeId = "";


            const offset = window.scrollY + 150;


            sections.forEach(function (section) {

                const sectionTop =

                    section.getBoundingClientRect().top +

                    window.scrollY;


                if (offset >= sectionTop) {

                    activeId = section.id;

                }

            });


            links.forEach(function (link) {

                const active =

                    link.getAttribute("href") ===

                    "#" + activeId;


                link.classList.toggle(

                    "ma-nav-active",

                    active

                );


                if (active) {

                    link.setAttribute(

                        "aria-current",

                        "location"

                    );

                } else {

                    link.removeAttribute("aria-current");

                }

            });

        }


        window.addEventListener(

            "scroll",

            function () {

                if (!scrollScheduled) {

                    scrollScheduled = true;

                    requestAnimationFrame(

                        updateActiveSection

                    );

                }

            },

            {

                passive: true

            }

        );


        updateActiveSection();

    }


    /* =====================================
       FAQ ACCORDION
    ===================================== */

    function initializeFAQ() {

        const items = Array.from(

            document.querySelectorAll(".ma-faq-item")

        );


        items.forEach(function (item) {

            item.addEventListener(

                "toggle",

                function () {

                    if (!item.open) {

                        return;

                    }


                    items.forEach(function (otherItem) {

                        if (

                            otherItem !== item &&

                            otherItem.open

                        ) {

                            otherItem.open = false;

                        }

                    });

                }

            );

        });

    }


    /* =====================================
       MAIN MOBILE APPLICATION INITIALIZER
    ===================================== */

    function initializeMobileAppPage() {

        if (

            !document.body.classList.contains(

                "mobile-app-page"

            )

        ) {

            return;

        }


        const modules = [

            {

                name: "Digital App Transformation",

                initialize: initializeTransformation

            },

            {

                name: "Hero Particle Engine",

                initialize: initializeHeroParticles

            },

            {

                name: "3D Phone Carousel",

                initialize: initializePhoneCarousel

            },

            {

                name: "Showroom Particle Engine",

                initialize: initializeGalleryParticles

            },

            {

                name: "Company Statistics",

                initialize: initializeStatistics

            },

            {

                name: "Scroll Animations",

                initialize: initializeScrollAnimations

            },

            {

                name: "Pricing Card Interaction",

                initialize: initializePricingCards

            },

            {

                name: "Responsive Navigation",

                initialize: initializeNavigation

            },

            {

                name: "FAQ Accordion",

                initialize: initializeFAQ

            }

        ];


        modules.forEach(function (module) {

            try {

                module.initialize();


                console.log(

                    "[ALOE MOBILE] " +

                    module.name +

                    " initialized."

                );

            } catch (error) {

                console.error(

                    "[ALOE MOBILE] " +

                    module.name +

                    " initialization failed:",

                    error

                );

            }

        });


        console.log(

            "====================================="

        );

        console.log(

            "ALOE DIGITAL SOLUTION"

        );

        console.log(

            "MOBILE APP DEVELOPMENT SYSTEM ONLINE"

        );

        console.log(

            "DIMENSION 04 ACTIVATED"

        );

        console.log(

            "====================================="

        );

    }


    /* =====================================
       START APPLICATION
    ===================================== */

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initializeMobileAppPage,

            { once: true }

        );

    } else {

        initializeMobileAppPage();

    }

})();
