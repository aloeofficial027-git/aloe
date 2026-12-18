
"use strict";

/* ============================================
   ALOE DIGITAL SOLUTION
   DIMENSION 06 - E-COMMERCE DEVELOPMENT
============================================ */

const ecMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


/* ============================================
   VIRTUAL SHOPPING MALL DATABASE
============================================ */

const ecMallStores = [

    {
        name: "Fashion Store",
        brand: "FASHION",
        icon: "👟",
        description:
            "Modern digital fashion shopping experiences."
    },

    {
        name: "Electronics Store",
        brand: "TECH STORE",
        icon: "🎧",
        description:
            "Intelligent shopping platforms for electronic products."
    },

    {
        name: "Grocery Store",
        brand: "FRESH MARKET",
        icon: "🥑",
        description:
            "Digital grocery stores with ordering and delivery systems."
    },

    {
        name: "Jewellery Store",
        brand: "LUXE",
        icon: "💍",
        description:
            "Premium jewellery catalogues and elegant product displays."
    },

    {
        name: "Furniture Store",
        brand: "MODERN HOME",
        icon: "🪑",
        description:
            "Immersive furniture shopping and product experiences."
    },

    {
        name: "Food Ordering Store",
        brand: "FOOD HUB",
        icon: "🍔",
        description:
            "Digital menus and ordering systems for food businesses."
    }

];


/* ============================================
   COMPLETED PROJECTS DATABASE

   Replace sample concepts with verified
   completed projects when available.
============================================ */

const ecProjects = [

    {

        name: "Fashion E-Commerce Website",

        brand: "ALOE FASHION",

        headline: "Discover Your Style",

        icon: "👟",

        description:
            "A responsive fashion store concept featuring product categories, size selection, shopping carts and modern shopping interfaces.",

        client: "Not added",

        price: "Not added",

        duration: "Not added",

        status: "Sample concept",

        technologies: [

            "React",
            "Node.js",
            "MySQL",
            "CSS3"

        ],

        image: "",

        url: ""

    },

    {

        name: "Electronics Online Store",

        brand: "ALOE TECH",

        headline: "Upgrade Your World",

        icon: "🎧",

        description:
            "An electronics shopping platform concept with product comparisons, specifications, category filters and checkout workflows.",

        client: "Not added",

        price: "Not added",

        duration: "Not added",

        status: "Sample concept",

        technologies: [

            "JavaScript",
            "React",
            "REST API",
            "MySQL"

        ],

        image: "",

        url: ""

    },

    {

        name: "Grocery Shopping Website",

        brand: "FRESH MARKET",

        headline: "Fresh Every Day",

        icon: "🥑",

        description:
            "A digital grocery shopping concept with product listings, delivery scheduling, inventory management and customer accounts.",

        client: "Not added",

        price: "Not added",

        duration: "Not added",

        status: "Sample concept",

        technologies: [

            "React",
            "Node.js",
            "MySQL",
            "REST API"

        ],

        image: "",

        url: ""

    },

    {

        name: "Jewellery E-Commerce Website",

        brand: "ALOE LUXE",

        headline: "Timeless Elegance",

        icon: "💍",

        description:
            "A premium jewellery shopping concept featuring elegant product catalogues, interactive product displays and responsive layouts.",

        client: "Not added",

        price: "Not added",

        duration: "Not added",

        status: "Sample concept",

        technologies: [

            "HTML5",
            "CSS3",
            "JavaScript",
            "Three.js"

        ],

        image: "",

        url: ""

    },

    {

        name: "Furniture Online Store",

        brand: "MODERN HOME",

        headline: "Design Your Space",

        icon: "🪑",

        description:
            "An immersive furniture shopping concept with modern product catalogues, category navigation and interactive product previews.",

        client: "Not added",

        price: "Not added",

        duration: "Not added",

        status: "Sample concept",

        technologies: [

            "Three.js",
            "React",
            "WebGL",
            "Node.js"

        ],

        image: "",

        url: ""

    },

    {

        name: "Food Ordering Website",

        brand: "ALOE FOOD HUB",

        headline: "Order Your Favourite",

        icon: "🍔",

        description:
            "A digital food ordering concept for restaurants and food stalls, featuring digital menus, shopping carts and order management.",

        client: "Not added",

        price: "Not added",

        duration: "Not added",

        status: "Sample concept",

        technologies: [

            "React",
            "Node.js",
            "MySQL",
            "REST API"

        ],

        image: "",

        url: ""

    }

];


/* ============================================
   COMPANY STATISTICS

   Replace null with actual verified values.
============================================ */

const ecStatistics = {

    completedProjects: null,

    happyClients: null,

    activeProjects: null,

    yearsOfExperience: null

};


/* ============================================
   HELPER FUNCTIONS
============================================ */

function ecSetText(id, value) {

    const element = document.getElementById(id);

    if (element) {

        element.textContent = value;

    }

}


function ecWrapIndex(index, length) {

    return ((index % length) + length) % length;

}


function ecCreateElement(tag, className, text) {

    const element = document.createElement(tag);

    if (className) {

        element.className = className;

    }

    if (text !== undefined) {

        element.textContent = text;

    }

    return element;

}


function ecObserveVisibility(element, callback) {

    if (!("IntersectionObserver" in window)) {

        callback(true);

        return;

    }

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                callback(entry.isIntersecting);

            });

        },

        {

            threshold: 0.01

        }

    );

    observer.observe(element);

}


function ecUpdatePlayButton(button, playing, name) {

    if (!button) return;

    button.textContent = playing ? "Ⅱ" : "▶";

    button.setAttribute(

        "aria-label",

        `${playing ? "Pause" : "Resume"} ${name}`

    );

}


/* ============================================
   THREE.JS HERO ENVIRONMENT
============================================ */

function initializeEcThreeEnvironment() {

    const canvas = document.getElementById("ecHeroCanvas");

    const hero = document.querySelector(".ec-hero");

    if (!canvas || !hero) return;

    if (typeof THREE === "undefined") {

        initializeEcParticles(canvas, hero, 130);

        return;

    }

    let renderer;

    try {

        renderer = new THREE.WebGLRenderer({

            canvas: canvas,

            alpha: true,

            antialias: false,

            powerPreference: "low-power"

        });

    } catch (error) {

        console.warn(

            "WebGL unavailable. Using Canvas fallback.",

            error

        );

        initializeEcParticles(canvas, hero, 130);

        return;

    }

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(

        55,

        1,

        0.1,

        200

    );

    camera.position.set(0, 3, 18);

    camera.lookAt(0, 0, 0);

    renderer.setPixelRatio(

        Math.min(window.devicePixelRatio || 1, 1.75)

    );

    renderer.setClearColor(0x030c08, 0);

    const world = new THREE.Group();

    scene.add(world);


    /* PARTICLE UNIVERSE */

    const particleCount = window.innerWidth < 700

        ? 450

        : 1400;

    const positions = new Float32Array(

        particleCount * 3

    );

    const colors = new Float32Array(

        particleCount * 3

    );

    const color = new THREE.Color();

    for (let i = 0; i < particleCount; i++) {

        const radius = 4 + Math.random() * 22;

        const angle = Math.random() * Math.PI * 2;

        const height = (Math.random() - 0.5) * 15;

        positions[i * 3] = Math.cos(angle) * radius;

        positions[i * 3 + 1] = height;

        positions[i * 3 + 2] = Math.sin(angle) * radius;

        color.setHSL(

            0.36 + Math.random() * 0.07,

            0.65,

            0.4 + Math.random() * 0.35

        );

        colors[i * 3] = color.r;

        colors[i * 3 + 1] = color.g;

        colors[i * 3 + 2] = color.b;

    }

    const particleGeometry = new THREE.BufferGeometry();

    particleGeometry.setAttribute(

        "position",

        new THREE.BufferAttribute(positions, 3)

    );

    particleGeometry.setAttribute(

        "color",

        new THREE.BufferAttribute(colors, 3)

    );

    const particleMaterial = new THREE.PointsMaterial({

        size: 0.045,

        vertexColors: true,

        transparent: true,

        opacity: 0.8,

        blending: THREE.AdditiveBlending,

        depthWrite: false

    });

    const particles = new THREE.Points(

        particleGeometry,

        particleMaterial

    );

    world.add(particles);


    /* DIGITAL ENERGY RINGS */

    const rings = new THREE.Group();

    const ringMaterial = new THREE.MeshBasicMaterial({

        color: 0x83eaa3,

        transparent: true,

        opacity: 0.13,

        wireframe: true

    });

    for (let i = 0; i < 4; i++) {

        const geometry = new THREE.TorusGeometry(

            4 + i * 1.6,

            0.015,

            5,

            100

        );

        const ring = new THREE.Mesh(

            geometry,

            ringMaterial

        );

        ring.rotation.x = Math.PI / 2 + i * 0.14;

        ring.rotation.y = i * 0.2;

        rings.add(ring);

    }

    rings.position.x = 5;

    rings.position.y = -1;

    world.add(rings);


    /* FLOATING DIGITAL BUILDINGS */

    const buildings = new THREE.Group();

    const buildingGeometry = new THREE.BoxGeometry(

        0.7,

        1,

        0.7

    );

    const buildingMaterial = new THREE.MeshBasicMaterial({

        color: 0x83eaa3,

        wireframe: true,

        transparent: true,

        opacity: 0.14

    });

    for (let i = 0; i < 14; i++) {

        const angle = i / 14 * Math.PI * 2;

        const building = new THREE.Mesh(

            buildingGeometry,

            buildingMaterial

        );

        building.position.set(

            Math.cos(angle) * 6,

            -3,

            Math.sin(angle) * 6

        );

        building.scale.y = 1 + Math.random() * 2.5;

        building.rotation.y = -angle;

        buildings.add(building);

    }

    buildings.position.x = 4;

    world.add(buildings);


    /* POINTER PARALLAX */

    let pointerX = 0;

    let pointerY = 0;

    let visible = true;

    let contextLost = false;

    hero.addEventListener("pointermove", event => {

        if (ecMotion.matches) return;

        const rect = hero.getBoundingClientRect();

        pointerX =

            (event.clientX - rect.left) / rect.width - 0.5;

        pointerY =

            (event.clientY - rect.top) / rect.height - 0.5;

    });

    hero.addEventListener("pointerleave", () => {

        pointerX = 0;

        pointerY = 0;

    });


    /* RESPONSIVE RENDERER */

    function resize() {

        const width = hero.clientWidth;

        const height = hero.clientHeight;

        if (!width || !height || contextLost) return;

        camera.aspect = width / height;

        camera.updateProjectionMatrix();

        renderer.setSize(width, height, false);

        renderer.render(scene, camera);

    }

    if ("ResizeObserver" in window) {

        const observer = new ResizeObserver(resize);

        observer.observe(hero);

    } else {

        window.addEventListener("resize", resize);

    }

    ecObserveVisibility(hero, value => {

        visible = value;

    });

    canvas.addEventListener("webglcontextlost", event => {

        event.preventDefault();

        contextLost = true;

    });

    canvas.addEventListener("webglcontextrestored", () => {

        contextLost = false;

        resize();

    });

    resize();


    /* ANIMATION LOOP */

    let previousTime = performance.now();

    function animate(time) {

        requestAnimationFrame(animate);

        const delta = Math.min(

            (time - previousTime) / 1000,

            0.05

        );

        previousTime = time;

        if (

            !visible ||

            document.hidden ||

            contextLost ||

            ecMotion.matches

        ) {

            return;

        }

        particles.rotation.y += delta * 0.035;

        rings.rotation.y += delta * 0.08;

        buildings.rotation.y += delta * 0.025;

        world.rotation.y +=

            (pointerX * 0.15 - world.rotation.y) * 0.035;

        world.rotation.x +=

            (pointerY * 0.08 - world.rotation.x) * 0.035;

        renderer.render(scene, camera);

    }

    requestAnimationFrame(animate);

}


/* ============================================
   CANVAS PARTICLE SYSTEM

   Used for the project showroom and as a
   fallback when Three.js is unavailable.
============================================ */

function initializeEcParticles(

    canvas,

    container,

    particleCount = 150

) {

    if (!canvas || !container) return;

    const context = canvas.getContext("2d");

    if (!context) return;

    let width = 0;

    let height = 0;

    let dpr = 1;

    let visible = true;

    const count = window.innerWidth < 600

        ? Math.floor(particleCount / 2)

        : particleCount;

    const particles = Array.from(

        { length: count },

        () => ({

            x: Math.random(),

            y: Math.random(),

            radius: 0.4 + Math.random() * 1.5,

            speed: 0.003 + Math.random() * 0.012,

            phase: Math.random() * Math.PI * 2

        })

    );


    function resize() {

        width = container.clientWidth;

        height = container.clientHeight;

        dpr = Math.min(

            window.devicePixelRatio || 1,

            2

        );

        canvas.width = Math.round(width * dpr);

        canvas.height = Math.round(height * dpr);

        context.setTransform(

            dpr, 0, 0, dpr, 0, 0

        );

        draw(0, 0);

    }


    function draw(delta, time) {

        context.clearRect(0, 0, width, height);

        particles.forEach(particle => {

            if (!ecMotion.matches) {

                particle.y -= particle.speed * delta;

                if (particle.y < 0) {

                    particle.y = 1;

                }

            }

            const opacity = ecMotion.matches

                ? 0.5

                : 0.25 + (

                    Math.sin(time * 0.001 + particle.phase) + 1

                ) * 0.25;

            context.beginPath();

            context.arc(

                particle.x * width,

                particle.y * height,

                particle.radius,

                0,

                Math.PI * 2

            );

            context.fillStyle =

                `rgba(164, 245, 186, ${opacity})`;

            context.fill();

        });

    }

    if ("ResizeObserver" in window) {

        const observer = new ResizeObserver(resize);

        observer.observe(container);

    } else {

        window.addEventListener("resize", resize);

    }

    ecObserveVisibility(container, value => {

        visible = value;

    });

    resize();

    let previousTime = performance.now();

    function animate(time) {

        requestAnimationFrame(animate);

        const delta = Math.min(

            (time - previousTime) / 1000,

            0.05

        );

        previousTime = time;

        if (

            !visible ||

            document.hidden ||

            ecMotion.matches

        ) {

            return;

        }

        draw(delta, time);

    }

    requestAnimationFrame(animate);

}


/* ============================================
   VIRTUAL SHOPPING MALL
============================================ */

function initializeEcVirtualMall() {

    const mall = document.getElementById("ecMall");

    const rotator = document.getElementById("ecMallRotator");

    const previous = document.getElementById("ecMallPrev");

    const next = document.getElementById("ecMallNext");

    const play = document.getElementById("ecMallPlay");

    if (!mall || !rotator) return;

    const stores = [];

    const total = ecMallStores.length;

    const step = 360 / total;

    let selected = 0;

    let rotation = 0;

    let targetRotation = 0;

    let playing = !ecMotion.matches;

    let hovering = false;

    let visible = true;

    let pointerOffset = 0;

    let lastSwitch = performance.now();


    /* GENERATE 3D SHOPPING STORES */

    ecMallStores.forEach((store, index) => {

        const button = ecCreateElement(

            "button",

            "ec-mall-store"

        );

        button.type = "button";

        button.setAttribute(

            "aria-label",

            `Explore ${store.name}`

        );

        button.setAttribute("aria-pressed", "false");

        const body = ecCreateElement(

            "div",

            "ec-mall-store-body"

        );

        body.style.animationDelay = `${index * -0.6}s`;

        body.append(

            ecCreateElement("div", "ec-store-awning"),

            ecCreateElement(

                "span",

                "ec-mall-store-brand",

                store.brand

            ),

            ecCreateElement(

                "span",

                "ec-mall-store-icon",

                store.icon

            ),

            ecCreateElement(

                "span",

                "ec-mall-store-name",

                store.name

            ),

            ecCreateElement(

                "div",

                "ec-mall-store-door"

            )

        );

        button.append(body);

        button.addEventListener("click", () => {

            selectStore(index);

        });

        rotator.append(button);

        stores.push(button);

    });


    /* POSITION THE STORES IN 3D SPACE */

    function positionStores() {

        const radius = Math.max(

            90,

            Math.min(mall.clientWidth * 0.31, 190)

        );

        stores.forEach((store, index) => {

            store.style.transform =

                `rotateY(${index * step}deg)

                 translateZ(${radius}px)`;

        });

    }


    /* UPDATE SELECTED STORE */

    function selectStore(index) {

        const newIndex = ecWrapIndex(index, total);

        const desiredRotation = -newIndex * step;

        let difference =

            (desiredRotation - targetRotation) % 360;

        if (difference > 180) difference -= 360;

        if (difference < -180) difference += 360;

        targetRotation += difference;

        selected = newIndex;

        const store = ecMallStores[selected];

        ecSetText("ecMallTitle", store.name);

        ecSetText("ecMallDescription", store.description);

        stores.forEach((element, i) => {

            const active = i === selected;

            element.classList.toggle("ec-active", active);

            element.setAttribute(

                "aria-pressed",

                String(active)

            );

            element.tabIndex = active ? 0 : -1;

        });

        lastSwitch = performance.now();

        if (ecMotion.matches) {

            rotation = targetRotation;

            rotator.style.transform =

                `rotateY(${rotation}deg)`;

        }

    }


    function updatePlayback() {

        ecUpdatePlayButton(

            play,

            playing,

            "mall rotation"

        );

        mall.classList.toggle("ec-paused", !playing);

    }


    /* CONTROLS */

    previous?.addEventListener("click", () => {

        selectStore(selected - 1);

    });

    next?.addEventListener("click", () => {

        selectStore(selected + 1);

    });

    play?.addEventListener("click", () => {

        playing = !playing;

        lastSwitch = performance.now();

        updatePlayback();

    });


    /* POINTER INTERACTION */

    mall.addEventListener("pointerenter", () => {

        hovering = true;

    });

    mall.addEventListener("pointerleave", () => {

        hovering = false;

        pointerOffset = 0;

        lastSwitch = performance.now();

    });

    mall.addEventListener("pointermove", event => {

        if (ecMotion.matches) return;

        const rect = mall.getBoundingClientRect();

        pointerOffset = (

            (event.clientX - rect.left) / rect.width - 0.5

        ) * 12;

    });


    /* KEYBOARD CONTROLS */

    mall.addEventListener("keydown", event => {

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            selectStore(selected - 1);

        }

        if (event.key === "ArrowRight") {

            event.preventDefault();

            selectStore(selected + 1);

        }

    });


    /* RESPONSIVE LAYOUT */

    if ("ResizeObserver" in window) {

        const observer = new ResizeObserver(positionStores);

        observer.observe(mall);

    } else {

        window.addEventListener("resize", positionStores);

    }

    ecObserveVisibility(mall, value => {

        visible = value;

        lastSwitch = performance.now();

    });


    /* REDUCED MOTION */

    ecMotion.addEventListener("change", event => {

        playing = !event.matches;

        updatePlayback();

        if (event.matches) {

            rotation = targetRotation;

            rotator.style.transform =

                `rotateY(${rotation}deg)`;

        }

    });


    /* STARTUP */

    positionStores();

    selectStore(0);

    updatePlayback();

    let previousTime = performance.now();


    /* ROTATION ANIMATION */

    function animate(time) {

        requestAnimationFrame(animate);

        const delta = Math.min(

            (time - previousTime) / 1000,

            0.05

        );

        previousTime = time;

        if (!visible || document.hidden) return;

        if (

            playing &&

            !hovering &&

            !mall.contains(document.activeElement) &&

            time - lastSwitch > 3500

        ) {

            selectStore(selected + 1);

        }

        if (ecMotion.matches) return;

        const smoothing = 1 - Math.exp(-4 * delta);

        rotation +=

            (targetRotation - rotation) * smoothing;

        rotator.style.transform =

            `rotateY(${rotation + pointerOffset}deg)`;

    }

    requestAnimationFrame(animate);

}


/* ============================================
   CREATE PROJECT STOREFRONT
============================================ */

function createEcProjectStore(project, index) {

    const button = ecCreateElement(

        "button",

        "ec-project-store"

    );

    button.type = "button";

    button.setAttribute(

        "aria-label",

        `View ${project.name}`

    );

    button.setAttribute("aria-pressed", "false");

    const floating = ecCreateElement(

        "div",

        "ec-store-float"

    );

    floating.style.animationDelay = `${index * -0.7}s`;

    const building = ecCreateElement(

        "div",

        "ec-store-building"

    );

    const sign = ecCreateElement(

        "div",

        "ec-store-sign",

        project.brand

    );

    const awning = ecCreateElement(

        "div",

        "ec-store-awning"

    );

    const display = ecCreateElement(

        "div",

        "ec-store-window"

    );


    /* DEFAULT WEBSITE MOCKUP */

    const miniNav = ecCreateElement(

        "div",

        "ec-store-mini-nav"

    );

    miniNav.append(

        ecCreateElement("span", "", "ALOE"),

        ecCreateElement("span", "", "HOME  SHOP  CART")

    );

    const icon = ecCreateElement(

        "div",

        "ec-store-product-icon",

        project.icon

    );

    const title = ecCreateElement(

        "div",

        "ec-store-product-title",

        project.headline

    );

    const miniProducts = ecCreateElement(

        "div",

        "ec-mini-products"

    );

    for (let i = 0; i < 3; i++) {

        miniProducts.append(

            document.createElement("span")

        );

    }

    const shopButton = ecCreateElement(

        "span",

        "ec-mini-shop-button",

        "SHOP NOW"

    );

    display.append(

        miniNav,

        icon,

        title,

        miniProducts,

        shopButton

    );


    /* LOAD ACTUAL PROJECT IMAGE IF PROVIDED */

    if (project.image) {

        const image = new Image();

        image.alt = `${project.name} website preview`;

        image.addEventListener("load", () => {

            display.replaceChildren(image);

        });

        image.src = project.image;

    }

    const bottom = ecCreateElement(

        "div",

        "ec-store-bottom",

        "EXPLORE PROJECT ↗"

    );

    building.append(

        sign,

        awning,

        display,

        bottom

    );

    floating.append(building);

    button.append(floating);

    return button;

}


/* ============================================
   3D DIGITAL STOREFRONTS CAROUSEL
============================================ */

function initializeEcProjectCarousel() {

    const showroom = document.getElementById("ecShowroom");

    const stage = document.getElementById("ecStoreStage");

    const previous = document.getElementById("ecProjectPrev");

    const next = document.getElementById("ecProjectNext");

    const play = document.getElementById("ecProjectPlay");

    const visit = document.getElementById("ecProjectVisit");

    const tags = document.getElementById(

        "ecProjectTechnologies"

    );

    if (!showroom || !stage || !ecProjects.length) return;

    const cards = [];

    const total = ecProjects.length;

    let selected = 0;

    let playing = !ecMotion.matches;

    let hovering = false;

    let visible = true;

    let lastSwitch = performance.now();


    /* GENERATE ALL PROJECT STOREFRONTS */

    ecProjects.forEach((project, index) => {

        const card = createEcProjectStore(project, index);

        card.addEventListener("click", () => {

            selectProject(index);

        });

        stage.append(card);

        cards.push(card);

    });


    /* 3D CAROUSEL POSITIONING */

    function positionCards() {

        const width = stage.clientWidth;

        const gap = Math.min(width * 0.28, 320);

        cards.forEach((card, index) => {

            let distance = ecWrapIndex(

                index - selected,

                total

            );

            if (distance > total / 2) {

                distance -= total;

            }

            const active = distance === 0;

            const absoluteDistance = Math.abs(distance);

            const x = distance * gap;

            const y = absoluteDistance * 12;

            const z = active

                ? 75

                : -absoluteDistance * 130;

            const rotation = -distance * 24;

            const scale = active

                ? 1

                : Math.max(0.55, 0.85 - absoluteDistance * 0.08);

            const show = absoluteDistance <= (

                width < 650 ? 1 : 2

            );

            card.style.transform =

                `translate(-50%, -50%)

                 translate3d(${x}px, ${y}px, ${z}px)

                 rotateY(${rotation}deg)

                 scale(${scale})`;

            card.style.opacity = show

                ? active ? "1" : "0.65"

                : "0";

            card.style.zIndex = String(

                20 - absoluteDistance

            );

            card.style.pointerEvents = show

                ? "auto"

                : "none";

            card.tabIndex = active ? 0 : -1;

            card.classList.toggle("ec-active", active);

            card.setAttribute(

                "aria-pressed",

                String(active)

            );

            card.setAttribute(

                "aria-hidden",

                String(!show)

            );

        });

    }


    /* PROJECT DETAILS */

    function updateDetails() {

        const project = ecProjects[selected];

        ecSetText(

            "ecProjectCounter",

            `${String(selected + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`

        );

        ecSetText(

            "ecProjectNumber",

            `PROJECT / ${String(selected + 1).padStart(3, "0")}`

        );

        ecSetText("ecProjectName", project.name);

        ecSetText(

            "ecProjectDescription",

            project.description

        );

        ecSetText("ecProjectClient", project.client);

        ecSetText("ecProjectPrice", project.price);

        ecSetText("ecProjectDuration", project.duration);

        ecSetText("ecProjectStatus", project.status);


        /* TECHNOLOGY TAGS */

        if (tags) {

            tags.replaceChildren();

            project.technologies.forEach(technology => {

                tags.append(

                    ecCreateElement(

                        "span",

                        "",

                        technology

                    )

                );

            });

        }


        /* PROJECT WEBSITE LINK */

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

                    console.warn("Invalid project URL.");

                }

            }

        }

    }


    function selectProject(index) {

        selected = ecWrapIndex(index, total);

        positionCards();

        updateDetails();

        lastSwitch = performance.now();

    }


    function updatePlayback() {

        ecUpdatePlayButton(

            play,

            playing,

            "project carousel"

        );

        showroom.classList.toggle("ec-paused", !playing);

    }


    /* CAROUSEL CONTROLS */

    previous?.addEventListener("click", () => {

        selectProject(selected - 1);

    });

    next?.addEventListener("click", () => {

        selectProject(selected + 1);

    });

    play?.addEventListener("click", () => {

        playing = !playing;

        lastSwitch = performance.now();

        updatePlayback();

    });


    /* PAUSE ON HOVER */

    showroom.addEventListener("pointerenter", () => {

        hovering = true;

    });

    showroom.addEventListener("pointerleave", () => {

        hovering = false;

        lastSwitch = performance.now();

    });


    /* KEYBOARD NAVIGATION */

    showroom.addEventListener("keydown", event => {

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            selectProject(selected - 1);

        }

        if (event.key === "ArrowRight") {

            event.preventDefault();

            selectProject(selected + 1);

        }

    });


    /* RESPONSIVE CAROUSEL */

    if ("ResizeObserver" in window) {

        const observer = new ResizeObserver(positionCards);

        observer.observe(stage);

    } else {

        window.addEventListener("resize", positionCards);

    }

    ecObserveVisibility(showroom, value => {

        visible = value;

        lastSwitch = performance.now();

    });


    /* REDUCED MOTION */

    ecMotion.addEventListener("change", event => {

        playing = !event.matches;

        updatePlayback();

    });


    /* AUTOMATIC PROJECT ROTATION */

    function animate(time) {

        requestAnimationFrame(animate);

        if (

            !playing ||

            !visible ||

            hovering ||

            document.hidden ||

            showroom.contains(document.activeElement)

        ) {

            return;

        }

        if (time - lastSwitch > 4500) {

            selectProject(selected + 1);

        }

    }

    selectProject(0);

    updatePlayback();

    requestAnimationFrame(animate);

}


/* ============================================
   STATISTICS COUNTER ANIMATION
============================================ */

function initializeEcStatistics() {

    const section = document.querySelector(".ec-statistics");

    if (!section) return;

    const statistics = [

        {

            id: "ecCompletedCount",

            value: ecStatistics.completedProjects

        },

        {

            id: "ecClientCount",

            value: ecStatistics.happyClients

        },

        {

            id: "ecActiveCount",

            value: ecStatistics.activeProjects

        },

        {

            id: "ecExperienceCount",

            value: ecStatistics.yearsOfExperience

        }

    ];

    let started = false;


    function animateCounters() {

        if (started) return;

        started = true;

        statistics.forEach(statistic => {

            const element = document.getElementById(

                statistic.id

            );

            if (!element) return;

            if (

                statistic.value === null ||

                !Number.isFinite(statistic.value) ||

                statistic.value < 0

            ) {

                element.textContent = "—";

                return;

            }

            if (ecMotion.matches) {

                element.textContent = statistic.value;

                return;

            }

            const duration = 1600;

            const startTime = performance.now();

            function animate(time) {

                const progress = Math.min(

                    (time - startTime) / duration,

                    1

                );

                const eased =

                    1 - Math.pow(1 - progress, 3);

                element.textContent = Math.round(

                    statistic.value * eased

                );

                if (progress < 1) {

                    requestAnimationFrame(animate);

                }

            }

            requestAnimationFrame(animate);

        });

    }

    ecObserveVisibility(section, visible => {

        if (visible) animateCounters();

    });

}


/* ============================================
   SCROLL REVEAL ANIMATIONS
============================================ */

function initializeEcScrollAnimations() {

    if (

        ecMotion.matches ||

        !("IntersectionObserver" in window)

    ) {

        return;

    }

    const elements = document.querySelectorAll(

        ".ec-service-card, " +

        ".ec-pricing-card, " +

        ".ec-technology-card, " +

        ".ec-process-card, " +

        ".ec-project-description, " +

        ".ec-project-statistics"

    );

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const element = entry.target;

                if (typeof element.animate === "function") {

                    element.animate(

                        [

                            {

                                opacity: 0,

                                transform: "translateY(30px)"

                            },

                            {

                                opacity: 1,

                                transform: "translateY(0)"

                            }

                        ],

                        {

                            duration: 650,

                            easing: "cubic-bezier(0.2, 0.7, 0.2, 1)"

                        }

                    );

                }

                observer.unobserve(element);

            });

        },

        {

            threshold: 0.12

        }

    );

    elements.forEach(element => {

        observer.observe(element);

    });

}


/* ============================================
   PRICING CARD INTERACTION
============================================ */

function initializeEcPricingInteraction() {

    if (ecMotion.matches) return;

    const cards = document.querySelectorAll(

        ".ec-pricing-card"

    );

    cards.forEach(card => {

        card.addEventListener("pointermove", event => {

            if (

                ecMotion.matches ||

                event.pointerType === "touch"

            ) {

                return;

            }

            const rect = card.getBoundingClientRect();

            const x =

                (event.clientX - rect.left) / rect.width - 0.5;

            const y =

                (event.clientY - rect.top) / rect.height - 0.5;

            card.style.transform =

                `perspective(1200px)

                 rotateX(${-y * 5}deg)

                 rotateY(${x * 5}deg)`;

        });

        card.addEventListener("pointerleave", () => {

            card.style.transform = "";

        });

    });

}


/* ============================================
   MOBILE NAVIGATION
============================================ */

function initializeEcNavigation() {

    const toggle = document.getElementById("ecMenuToggle");

    const navigation = document.getElementById("ecNavLinks");

    if (!toggle || !navigation) return;

    const links = navigation.querySelectorAll("a");


    function closeMenu() {

        navigation.classList.remove("ec-open");

        toggle.setAttribute("aria-expanded", "false");

        toggle.textContent = "☰";

    }

    toggle.addEventListener("click", () => {

        const open = navigation.classList.toggle("ec-open");

        toggle.setAttribute(

            "aria-expanded",

            String(open)

        );

        toggle.textContent = open ? "✕" : "☰";

    });

    links.forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeMenu();

        }

    });

    window.addEventListener("resize", () => {

        if (window.innerWidth > 950) {

            closeMenu();

        }

    });


    /* ACTIVE NAVIGATION LINK */

    const sections = Array.from(links)

        .map(link => {

            const href = link.getAttribute("href");

            if (!href || !href.startsWith("#")) {

                return null;

            }

            return {

                link: link,

                section: document.getElementById(

                    href.slice(1)

                )

            };

        })

        .filter(item => item && item.section);

    let ticking = false;

    function updateActiveLink() {

        const offset = window.scrollY + 160;

        let active = sections[0];

        sections.forEach(item => {

            const top =

                item.section.getBoundingClientRect().top +

                window.scrollY;

            if (top <= offset) {

                active = item;

            }

        });

        links.forEach(link => {

            link.classList.toggle(

                "ec-active",

                Boolean(active && link === active.link)

            );

        });

        ticking = false;

    }

    window.addEventListener(

        "scroll",

        () => {

            if (ticking) return;

            ticking = true;

            requestAnimationFrame(updateActiveLink);

        },

        { passive: true }

    );

    updateActiveLink();

}


/* ============================================
   FAQ ACCORDION
============================================ */

function initializeEcFAQ() {

    const items = document.querySelectorAll(

        ".ec-faq-item"

    );

    items.forEach(item => {

        item.addEventListener("toggle", () => {

            if (!item.open) return;

            items.forEach(other => {

                if (other !== item) {

                    other.open = false;

                }

            });

        });

    });

}


/* ============================================
   AUTOMATIC FOOTER YEAR
============================================ */

function initializeEcFooter() {

    ecSetText(

        "ecYear",

        new Date().getFullYear()

    );

}


/* ============================================
   PROJECT SHOWROOM PARTICLES
============================================ */

function initializeEcProjectParticles() {

    const canvas = document.getElementById(

        "ecProjectCanvas"

    );

    const showroom = document.getElementById(

        "ecShowroom"

    );

    initializeEcParticles(

        canvas,

        showroom,

        180

    );

}


/* ============================================
   INITIALIZE COMPLETE E-COMMERCE PAGE
============================================ */

function initializeEcommercePage() {

    const modules = [

        initializeEcThreeEnvironment,

        initializeEcVirtualMall,

        initializeEcProjectCarousel,

        initializeEcProjectParticles,

        initializeEcStatistics,

        initializeEcScrollAnimations,

        initializeEcPricingInteraction,

        initializeEcNavigation,

        initializeEcFAQ,

        initializeEcFooter

    ];

    modules.forEach(module => {

        try {

            module();

        } catch (error) {

            console.error(

                `ALOE E-Commerce: ${module.name} failed.`,

                error

            );

        }

    });

    console.log(

        "ALOE VIRTUAL SHOPPING MALL ONLINE"

    );

    console.log(

        "ALOE DIGITAL STOREFRONTS ONLINE"

    );

    console.log(

        "ALOE E-COMMERCE SYSTEM INITIALIZED"

    );

}


/* ============================================
   DOM READY
============================================ */

if (document.readyState === "loading") {

    document.addEventListener(

        "DOMContentLoaded",

        initializeEcommercePage,

        { once: true }

    );

} else {

    initializeEcommercePage();

}
