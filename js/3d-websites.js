
"use strict";

/* =========================================
   ALOE DIGITAL SOLUTION
   3D WEBSITE DEVELOPMENT SYSTEM
========================================= */

const motionPreference = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


/* =========================================
   PROJECT DATABASE
========================================= */

const aloe3DProjects = [

    {

        name: "Immersive 3D Website",

        headline: "BEYOND REALITY",

        description:
            "An immersive website concept featuring cinematic environments, interactive 3D objects, animated particles and scroll-driven storytelling.",

        client: "Not added",

        price: "Not added",

        duration: "Not added",

        status: "Sample concept",

        technologies: [
            "Three.js",
            "WebGL",
            "JavaScript",
            "CSS3"
        ],

        color: "#83eaa3",

        image: "",

        url: ""

    },

    {

        name: "3D Product Showroom",

        headline: "EXPLORE IN 360°",

        description:
            "A virtual showroom concept designed to present products through interactive models, 360-degree exploration and immersive digital displays.",

        client: "Not added",

        price: "Not added",

        duration: "Not added",

        status: "Sample concept",

        technologies: [
            "Three.js",
            "GLTF",
            "Blender",
            "WebGL"
        ],

        color: "#77caff",

        image: "",

        url: ""

    },

    {

        name: "Virtual Business Tour",

        headline: "STEP INSIDE",

        description:
            "A browser-based virtual tour concept allowing visitors to explore digital business environments, exhibition spaces and interactive locations.",

        client: "Not added",

        price: "Not added",

        duration: "Not added",

        status: "Sample concept",

        technologies: [
            "WebGL",
            "JavaScript",
            "3D Models",
            "HTML5"
        ],

        color: "#c0a0ff",

        image: "",

        url: ""

    },

    {

        name: "3D E-Commerce Experience",

        headline: "SHOP THE FUTURE",

        description:
            "An immersive online shopping concept featuring interactive product presentations, animated storefronts and engaging digital shopping interfaces.",

        client: "Not added",

        price: "Not added",

        duration: "Not added",

        status: "Sample concept",

        technologies: [
            "Three.js",
            "React",
            "JavaScript",
            "CSS3"
        ],

        color: "#e8d48a",

        image: "",

        url: ""

    }

];


/* =========================================
   HELPER FUNCTIONS
========================================= */

function setText(id, value) {

    const element = document.getElementById(id);

    if (element) {

        element.textContent = value;

    }

}

function clamp(value, min, max) {

    return Math.min(Math.max(value, min), max);

}

function formatNumber(number) {

    return String(number).padStart(2, "0");

}

function validProjectURL(value) {

    try {

        const url = new URL(value);

        return (
            url.protocol === "https:" ||
            url.protocol === "http:"
        );

    } catch {

        return false;

    }

}


/* =========================================
   INITIALIZE WEBSITE
========================================= */

function initialize3DWebsite() {

    const modules = [

        initializeNavigation,

        initializeHeroParticles,

        initializeQuantumReactor,

        initializeDimensionalPortals,

        initializePortalParticles,

        initializeStatistics,

        initializeScrollAnimations,

        initializeFAQ,

        initializeFooter

    ];

    modules.forEach((initialize) => {

        try {

            initialize();

        } catch (error) {

            console.error(

                "ALOE module error:",

                initialize.name,

                error

            );

        }

    });

    console.log(
        "ALOE QUANTUM WEB SYSTEM ONLINE"
    );

}


/* =========================================
   NAVIGATION
========================================= */

function initializeNavigation() {

    const menuToggle =
        document.getElementById("menuToggle");

    const navLinks =
        document.getElementById("navLinks");

    if (!menuToggle || !navLinks) return;

    function closeMenu() {

        navLinks.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation"
        );

    }

    menuToggle.addEventListener("click", () => {

        const isOpen =
            navLinks.classList.toggle("open");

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

    });

    navLinks.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", closeMenu);

    });

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            closeMenu();

        }

    });

    window.addEventListener("resize", () => {

        if (window.innerWidth > 950) {

            closeMenu();

        }

    });

    const links = Array.from(
        navLinks.querySelectorAll('a[href^="#"]')
    );

    const sections = links.map((link) => {

        return document.querySelector(
            link.getAttribute("href")
        );

    }).filter(Boolean);

    let scheduled = false;

    function updateActiveLink() {

        scheduled = false;

        let activeSection = sections[0];

        sections.forEach((section) => {

            if (
                section.getBoundingClientRect().top
                <= 150
            ) {

                activeSection = section;

            }

        });

        links.forEach((link) => {

            link.classList.toggle(

                "active",

                activeSection &&
                link.getAttribute("href") ===
                "#" + activeSection.id

            );

        });

    }

    window.addEventListener("scroll", () => {

        if (!scheduled) {

            scheduled = true;

            requestAnimationFrame(updateActiveLink);

        }

    }, { passive: true });

    updateActiveLink();

}


/* =========================================
   REUSABLE CANVAS PARTICLE SYSTEM
========================================= */

function createParticleBackground(
    canvas,
    container,
    options = {}
) {

    if (!canvas || !container) return;

    const context = canvas.getContext("2d");

    if (!context) return;

    let width = 1;
    let height = 1;

    let visible = true;

    let previousTime = 0;

    let animationTime = 0;

    const count = window.innerWidth < 700

        ? (options.mobileCount || 70)

        : (options.desktopCount || 180);

    const particles = Array.from(

        { length: count },

        () => ({

            x: Math.random(),

            y: Math.random(),

            size: 0.3 + Math.random() * 1.7,

            speed: 0.005 + Math.random() * 0.025,

            phase: Math.random() * Math.PI * 2,

            opacity: 0.15 + Math.random() * 0.5

        })

    );

    function resize() {

        const bounds =
            container.getBoundingClientRect();

        width = Math.max(1, bounds.width);

        height = Math.max(1, bounds.height);

        const pixelRatio = Math.min(
            window.devicePixelRatio || 1,
            2
        );

        canvas.width =
            Math.round(width * pixelRatio);

        canvas.height =
            Math.round(height * pixelRatio);

        context.setTransform(
            pixelRatio, 0,
            0, pixelRatio,
            0, 0
        );

        draw(0);

    }

    function draw(delta) {

        context.clearRect(0, 0, width, height);

        animationTime += delta;

        particles.forEach((particle) => {

            particle.y -= particle.speed * delta;

            if (particle.y < -0.02) {

                particle.y = 1.02;

            }

            const glow =

                0.65 +

                Math.sin(
                    animationTime * 1.5 +
                    particle.phase
                ) * 0.35;

            context.beginPath();

            context.fillStyle =
                `rgba(131,234,163,${particle.opacity * glow})`;

            context.arc(

                particle.x * width,

                particle.y * height,

                particle.size,

                0,

                Math.PI * 2

            );

            context.fill();

        });

    }

    function animate(now) {

        requestAnimationFrame(animate);

        const delta = previousTime

            ? Math.min(
                (now - previousTime) / 1000,
                0.05
            )

            : 0;

        previousTime = now;

        if (
            !visible ||
            document.hidden ||
            motionPreference.matches
        ) {

            return;

        }

        draw(delta);

    }

    if ("ResizeObserver" in window) {

        const observer = new ResizeObserver(resize);

        observer.observe(container);

    } else {

        window.addEventListener("resize", resize);

    }

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            (entries) => {

                visible = entries[0].isIntersecting;

            },

            { rootMargin: "100px" }

        );

        observer.observe(container);

    }

    resize();

    requestAnimationFrame(animate);

}


/* =========================================
   HERO PARTICLES
========================================= */

function initializeHeroParticles() {

    createParticleBackground(

        document.getElementById("heroBackground"),

        document.getElementById("overview"),

        {

            desktopCount: 220,

            mobileCount: 90

        }

    );

}


/* =========================================
   QUANTUM WEB REACTOR
========================================= */

function initializeQuantumReactor() {

    const stage =
        document.getElementById("reactorStage");

    const container =
        document.getElementById("reactorContainer");

    const fallback =
        document.getElementById("reactorFallback");

    const energySlider =
        document.getElementById("energySlider");

    const activateButton =
        document.getElementById("activateReactor");

    const pauseButton =
        document.getElementById("pauseReactor");

    const resetButton =
        document.getElementById("resetReactor");

    if (
        !stage ||
        !container ||
        !energySlider ||
        !activateButton ||
        !pauseButton ||
        !resetButton
    ) {

        return;

    }

    let energy = 0.65;

    let paused = motionPreference.matches;

    let boost = 0;

    let elapsed = 0;

    let visible = true;

    let mouseX = 0;
    let mouseY = 0;

    let sceneReset = () => {};

    let renderStatic = () => {};

    function updateEnergy() {

        energy = Number(energySlider.value) / 100;

        setText(

            "energyValue",

            Math.round(energy * 100) + "%"

        );

        setText(

            "coreStatus",

            energy > 0.85

                ? "HIGH ENERGY"

                : energy < 0.4

                    ? "LOW ENERGY"

                    : "STABLE"

        );

        if (fallback) {

            const core =
                fallback.querySelector(".fallback-core");

            if (core) {

                core.style.filter =
                    `brightness(${0.6 + energy})`;

            }

        }

        renderStatic();

    }

    function updatePauseButton() {

        pauseButton.textContent =

            paused ? "Resume" : "Pause";

        pauseButton.setAttribute(

            "aria-pressed",

            String(paused)

        );

        if (fallback) {

            fallback.classList.toggle(
                "paused",
                paused
            );

        }

    }

    energySlider.addEventListener(
        "input",
        updateEnergy
    );

    activateButton.addEventListener("click", () => {

        energySlider.value = "100";

        boost = motionPreference.matches ? 0 : 2;

        paused = motionPreference.matches;

        updateEnergy();

        updatePauseButton();

    });

    pauseButton.addEventListener("click", () => {

        paused = !paused;

        updatePauseButton();

    });

    resetButton.addEventListener("click", () => {

        energySlider.value = "65";

        boost = 0;

        elapsed = 0;

        mouseX = 0;
        mouseY = 0;

        sceneReset();

        updateEnergy();

    });

    motionPreference.addEventListener("change", () => {

        paused = motionPreference.matches;

        updatePauseButton();

        renderStatic();

    });

    updatePauseButton();

    updateEnergy();


    /* THREE.JS AVAILABILITY */

    if (typeof THREE === "undefined") {

        console.warn(

            "Three.js unavailable. CSS reactor enabled."

        );

        return;

    }

    let renderer;

    try {

        renderer = new THREE.WebGLRenderer({

            antialias: true,

            alpha: true,

            powerPreference: "high-performance"

        });

    } catch (error) {

        console.warn(

            "WebGL unavailable. CSS reactor enabled.",

            error

        );

        return;

    }


    /* CREATE SCENE */

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(

        45,

        1,

        0.1,

        150

    );

    camera.position.set(0, 2.8, 15);

    camera.lookAt(0, 0, 0);

    renderer.setPixelRatio(

        Math.min(
            window.devicePixelRatio || 1,
            2
        )

    );

    renderer.setClearColor(0x000000, 0);

    renderer.outputColorSpace =
        THREE.SRGBColorSpace;

    renderer.domElement.setAttribute(
        "aria-hidden",
        "true"
    );

    stage.appendChild(renderer.domElement);


    /* MAIN REACTOR GROUP */

    const reactor = new THREE.Group();

    scene.add(reactor);


    /* LIGHTING */

    const ambientLight =
        new THREE.AmbientLight(0xbaffd0, 1.2);

    scene.add(ambientLight);

    const coreLight =
        new THREE.PointLight(0x83eaa3, 5, 30);

    coreLight.position.set(0, 0, 0);

    scene.add(coreLight);

    const keyLight =
        new THREE.DirectionalLight(0xeaffee, 3);

    keyLight.position.set(4, 6, 8);

    scene.add(keyLight);


    /* QUANTUM CORE */

    const coreGeometry =
        new THREE.IcosahedronGeometry(1.15, 4);

    const coreMaterial =
        new THREE.MeshStandardMaterial({

            color: 0x83eaa3,

            emissive: 0x2acb64,

            emissiveIntensity: 0.8,

            roughness: 0.25,

            metalness: 0.25

        });

    const core =
        new THREE.Mesh(coreGeometry, coreMaterial);

    reactor.add(core);


    /* CORE WIREFRAME */

    const wireGeometry =
        new THREE.IcosahedronGeometry(1.23, 2);

    const wireMaterial =
        new THREE.MeshBasicMaterial({

            color: 0xd4ffe1,

            wireframe: true,

            transparent: true,

            opacity: 0.35

        });

    const wireCore =
        new THREE.Mesh(wireGeometry, wireMaterial);

    reactor.add(wireCore);


    /* CUSTOM GLOW SHADER */

    const glowMaterial =
        new THREE.ShaderMaterial({

            uniforms: {

                glowColor: {

                    value: new THREE.Color(0x83eaa3)

                },

                intensity: {

                    value: 0.65

                }

            },

            vertexShader: `

                varying vec3 vNormal;
                varying vec3 vViewDirection;

                void main() {

                    vec4 viewPosition =
                        modelViewMatrix *
                        vec4(position, 1.0);

                    vNormal = normalize(
                        normalMatrix * normal
                    );

                    vViewDirection = normalize(
                        -viewPosition.xyz
                    );

                    gl_Position =
                        projectionMatrix *
                        viewPosition;

                }

            `,

            fragmentShader: `

                uniform vec3 glowColor;
                uniform float intensity;

                varying vec3 vNormal;
                varying vec3 vViewDirection;

                void main() {

                    float rim = pow(

                        1.0 - abs(dot(

                            normalize(vNormal),

                            normalize(vViewDirection)

                        )),

                        2.5

                    );

                    gl_FragColor = vec4(

                        glowColor,

                        rim * intensity

                    );

                }

            `,

            transparent: true,

            depthWrite: false,

            blending: THREE.AdditiveBlending,

            side: THREE.FrontSide

        });

    const glow = new THREE.Mesh(

        new THREE.SphereGeometry(1.55, 48, 48),

        glowMaterial

    );

    reactor.add(glow);


    /* ORBITAL RINGS */

    const orbitalRings = [];

    const ringCount = 6;

    for (let index = 0; index < ringCount; index++) {

        const radius = 2.1 + index * 0.37;

        const geometry = new THREE.TorusGeometry(

            radius,

            0.025 + index * 0.003,

            10,

            160

        );

        const material = new THREE.MeshBasicMaterial({

            color: index % 2 === 0

                ? 0x83eaa3

                : 0xc8ffda,

            transparent: true,

            opacity: 0.65,

            blending: THREE.AdditiveBlending,

            depthWrite: false

        });

        const ring = new THREE.Mesh(

            geometry,

            material

        );

        const group = new THREE.Group();

        group.rotation.set(

            Math.PI / 4 + index * 0.25,

            index * 0.48,

            index * 0.3

        );

        group.add(ring);

        reactor.add(group);

        orbitalRings.push({

            group,

            ring,

            radius,

            speed: 0.12 + index * 0.045

        });

    }


    /* PLASMA ARCS */

    const plasmaArcs = [];

    for (let index = 0; index < 8; index++) {

        const geometry = new THREE.TorusGeometry(

            3.3 + index * 0.12,

            0.045,

            8,

            65,

            Math.PI * 0.42

        );

        const material = new THREE.MeshBasicMaterial({

            color: 0xa4f5ba,

            transparent: true,

            opacity: 0.7,

            blending: THREE.AdditiveBlending,

            depthWrite: false

        });

        const arc = new THREE.Mesh(

            geometry,

            material

        );

        arc.rotation.x = Math.PI / 2.5;

        arc.rotation.z = index * Math.PI / 4;

        reactor.add(arc);

        plasmaArcs.push(arc);

    }


    /* ORBITAL ENERGY NODES */

    const energyNodes = [];

    const nodeGeometry =
        new THREE.SphereGeometry(0.075, 12, 12);

    const nodeMaterial =
        new THREE.MeshBasicMaterial({

            color: 0xeaffee

        });

    orbitalRings.forEach((orbit, orbitIndex) => {

        for (let index = 0; index < 3; index++) {

            const node = new THREE.Mesh(

                nodeGeometry,

                nodeMaterial

            );

            orbit.group.add(node);

            energyNodes.push({

                mesh: node,

                radius: orbit.radius,

                speed: 0.7 + orbitIndex * 0.15,

                phase: index * Math.PI * 2 / 3

            });

        }

    });


    /* PARTICLE TEXTURE */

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

    gradient.addColorStop(0, "#ffffff");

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

    const particleTexture =
        new THREE.CanvasTexture(textureCanvas);


    /* QUANTUM ENERGY PARTICLES */

    const particleCount = window.innerWidth < 700

        ? 1800

        : 6500;

    const positions =
        new Float32Array(particleCount * 3);

    const colors =
        new Float32Array(particleCount * 3);

    const particleData = [];

    const innerColor =
        new THREE.Color(0xd4ffe1);

    const outerColor =
        new THREE.Color(0x269c55);

    for (
        let index = 0;
        index < particleCount;
        index++
    ) {

        const radius =

            1.5 + Math.pow(Math.random(), 0.7) * 3;

        const angle =

            Math.random() * Math.PI * 2;

        const height =

            (Math.random() - 0.5) *
            (0.5 + radius * 0.18);

        const speed =

            0.4 / Math.pow(radius, 0.8);

        particleData.push({

            radius,

            angle,

            height,

            speed,

            phase: Math.random() * Math.PI * 2

        });

        const color = innerColor.clone().lerp(

            outerColor,

            (radius - 1.5) / 3

        );

        color.multiplyScalar(

            0.45 + Math.random() * 0.65

        );

        colors[index * 3] = color.r;

        colors[index * 3 + 1] = color.g;

        colors[index * 3 + 2] = color.b;

    }

    const particleGeometry =
        new THREE.BufferGeometry();

    particleGeometry.setAttribute(

        "position",

        new THREE.BufferAttribute(

            positions,

            3

        ).setUsage(THREE.DynamicDrawUsage)

    );

    particleGeometry.setAttribute(

        "color",

        new THREE.BufferAttribute(colors, 3)

    );

    const particleMaterial =
        new THREE.PointsMaterial({

            size: window.innerWidth < 700

                ? 0.1

                : 0.075,

            map: particleTexture,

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

    particles.frustumCulled = false;

    particles.rotation.x = Math.PI / 8;

    reactor.add(particles);


    /* DISTANT STAR FIELD */

    const starCount = window.innerWidth < 700

        ? 250

        : 700;

    const starPositions =
        new Float32Array(starCount * 3);

    for (let index = 0; index < starCount; index++) {

        starPositions[index * 3] =
            (Math.random() - 0.5) * 45;

        starPositions[index * 3 + 1] =
            (Math.random() - 0.5) * 35;

        starPositions[index * 3 + 2] =
            (Math.random() - 0.5) * 40;

    }

    const starGeometry =
        new THREE.BufferGeometry();

    starGeometry.setAttribute(

        "position",

        new THREE.BufferAttribute(starPositions, 3)

    );

    const starMaterial =
        new THREE.PointsMaterial({

            color: 0x83eaa3,

            size: 0.065,

            transparent: true,

            opacity: 0.5,

            map: particleTexture,

            depthWrite: false,

            blending: THREE.AdditiveBlending

        });

    const stars = new THREE.Points(

        starGeometry,

        starMaterial

    );

    scene.add(stars);


    /* POINTER INTERACTION */

    stage.addEventListener("pointermove", (event) => {

        if (motionPreference.matches) return;

        const bounds =
            stage.getBoundingClientRect();

        mouseX =

            ((event.clientX - bounds.left) /
                bounds.width) * 2 - 1;

        mouseY =

            ((event.clientY - bounds.top) /
                bounds.height) * 2 - 1;

    });

    stage.addEventListener("pointerleave", () => {

        mouseX = 0;

        mouseY = 0;

    });


    /* RESIZE SYSTEM */

    function resizeRenderer() {

        const width = Math.max(
            1,
            stage.clientWidth
        );

        const height = Math.max(
            1,
            stage.clientHeight
        );

        camera.aspect = width / height;

        camera.updateProjectionMatrix();

        renderer.setSize(width, height, false);

        camera.position.z = Math.max(

            15,

            14 / Math.max(camera.aspect, 0.6)

        );

        camera.lookAt(0, 0, 0);

        updateScene(0);

    }

    if ("ResizeObserver" in window) {

        const observer =
            new ResizeObserver(resizeRenderer);

        observer.observe(stage);

    } else {

        window.addEventListener(

            "resize",

            resizeRenderer

        );

    }


    /* VISIBILITY OPTIMIZATION */

    if ("IntersectionObserver" in window) {

        const observer =
            new IntersectionObserver(

                (entries) => {

                    visible =
                        entries[0].isIntersecting;

                },

                {

                    rootMargin: "100px"

                }

            );

        observer.observe(container);

    }


    /* RESET SCENE */

    sceneReset = () => {

        reactor.rotation.set(0, 0, 0);

        core.rotation.set(0, 0, 0);

        wireCore.rotation.set(0, 0, 0);

        camera.position.x = 0;

        camera.position.y = 2.8;

    };


    /* RENDERING ENGINE */

    function updateScene(delta) {

        if (!paused) {

            elapsed += delta;

            boost *= Math.exp(-delta * 0.9);

        }

        const speed = 0.5 + energy * 1.8;

        const time = elapsed * speed;

        const pulse =

            1 +

            Math.sin(elapsed * 3) * 0.035 +

            boost * 0.06;

        core.scale.setScalar(pulse);

        core.rotation.y = time * 0.2;

        core.rotation.x = time * 0.12;

        coreMaterial.emissiveIntensity =

            0.3 + energy * 1.6 + boost * 0.5;

        wireCore.rotation.y = -time * 0.16;

        wireCore.rotation.z = time * 0.1;

        wireCore.scale.setScalar(pulse);

        glow.scale.setScalar(

            1 + energy * 0.12 + boost * 0.06

        );

        glowMaterial.uniforms.intensity.value =

            0.25 + energy * 0.65;

        coreLight.intensity =

            2 + energy * 5;


        /* ANIMATE RINGS */

        orbitalRings.forEach((orbit, index) => {

            orbit.group.rotation.x =

                Math.PI / 4 +

                index * 0.25 +

                Math.sin(time * 0.2 + index) * 0.2;

            orbit.group.rotation.y =

                index * 0.48 +

                time * orbit.speed;

            orbit.group.rotation.z =

                index * 0.3 +

                time * 0.12;

            orbit.ring.material.opacity =

                0.2 +

                energy * 0.5 +

                Math.sin(time + index) * 0.08;

        });


        /* ANIMATE PLASMA ARCS */

        plasmaArcs.forEach((arc, index) => {

            arc.rotation.z =

                index * Math.PI / 4 +

                time * (0.25 + index * 0.015);

            arc.material.opacity =

                0.3 + energy * 0.5;

        });


        /* ANIMATE ENERGY NODES */

        energyNodes.forEach((node) => {

            const angle =

                time * node.speed +

                node.phase;

            node.mesh.position.set(

                Math.cos(angle) * node.radius,

                Math.sin(angle) * node.radius,

                0

            );

            node.mesh.scale.setScalar(

                0.8 + energy * 0.7

            );

        });


        /* ANIMATE PARTICLES */

        for (
            let index = 0;
            index < particleCount;
            index++
        ) {

            const particle = particleData[index];

            const angle =

                particle.angle +

                time * particle.speed;

            const radius =

                particle.radius +

                Math.sin(

                    time * 0.7 +

                    particle.phase

                ) * 0.08;

            positions[index * 3] =

                Math.cos(angle) * radius;

            positions[index * 3 + 1] =

                particle.height +

                Math.sin(

                    angle * 3 + time

                ) * 0.12;

            positions[index * 3 + 2] =

                Math.sin(angle) * radius;

        }

        particleGeometry.attributes.position.needsUpdate =
            true;

        particleMaterial.opacity =

            0.35 + energy * 0.55;

        particles.rotation.y = time * 0.08;

        stars.rotation.y = elapsed * 0.015;


        /* CAMERA PARALLAX */

        const smoothing = delta > 0

            ? 1 - Math.exp(-delta * 4)

            : 0;

        const targetX = mouseX * 1.5;

        const targetY = 2.8 - mouseY * 1.2;

        camera.position.x +=

            (targetX - camera.position.x) *
            smoothing;

        camera.position.y +=

            (targetY - camera.position.y) *
            smoothing;

        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);

    }

    renderStatic = () => updateScene(0);

    let previousTime = 0;

    let contextLost = false;

    renderer.domElement.addEventListener(

        "webglcontextlost",

        (event) => {

            event.preventDefault();

            contextLost = true;

            renderer.domElement.hidden = true;

            if (fallback) {

                fallback.hidden = false;

            }

        }

    );

    renderer.domElement.addEventListener(

        "webglcontextrestored",

        () => {

            contextLost = false;

            renderer.domElement.hidden = false;

            if (fallback) {

                fallback.hidden = true;

            }

            resizeRenderer();

        }

    );

    function animate(now) {

        requestAnimationFrame(animate);

        const delta = previousTime

            ? Math.min(

                (now - previousTime) / 1000,

                0.05

            )

            : 0;

        previousTime = now;

        if (

            paused ||

            !visible ||

            document.hidden ||

            contextLost

        ) {

            return;

        }

        updateScene(delta);

    }

    resizeRenderer();

    if (fallback) {

        fallback.hidden = true;

    }

    requestAnimationFrame(animate);

    console.log(
        "QUANTUM REACTOR ONLINE"
    );

}


/* =========================================
   DIMENSIONAL PORTALS CAROUSEL
========================================= */

function initializeDimensionalPortals() {

    const universe =
        document.getElementById("portalUniverse");

    const stage =
        document.getElementById("portalStage");

    const previousButton =
        document.getElementById("portalPrevious");

    const nextButton =
        document.getElementById("portalNext");

    const playButton =
        document.getElementById("portalPlay");

    if (
        !universe ||
        !stage ||
        !previousButton ||
        !nextButton ||
        !playButton ||
        !aloe3DProjects.length
    ) {

        return;

    }

    let selectedIndex = 0;

    let playing = !motionPreference.matches;

    let hovering = false;

    let visible = true;

    let lastSwitch = performance.now();

    const switchDelay = 4500;

    const cards = [];


    /* GENERATE PROJECT PORTALS */

    aloe3DProjects.forEach((project, index) => {

        const card = document.createElement("button");

        card.type = "button";

        card.className = "portal-card";

        card.style.setProperty(

            "--portal-color",

            project.color

        );

        card.setAttribute(

            "aria-label",

            "Explore " + project.name

        );

        const float = document.createElement("div");

        float.className = "portal-float";

        float.style.animationDelay =

            `${index * -0.7}s`;

        const gate = document.createElement("div");

        gate.className = "portal-gate";

        const screen = document.createElement("div");

        screen.className = "portal-screen";

        const browser = document.createElement("div");

        browser.className = "portal-browser";

        for (let dotIndex = 0; dotIndex < 3; dotIndex++) {

            const dot =
                document.createElement("span");

            dot.className = "browser-dot";

            browser.appendChild(dot);

        }

        const address =
            document.createElement("span");

        address.className = "browser-address";

        address.textContent =

            "ALOE / " + formatNumber(index + 1);

        browser.appendChild(address);

        const preview =
            document.createElement("div");

        preview.className = "portal-preview";

        const brand =
            document.createElement("small");

        brand.textContent = "ALOE DIGITAL";

        const headline =
            document.createElement("h3");

        headline.textContent = project.headline;

        const lineOne =
            document.createElement("div");

        lineOne.className = "preview-line";

        const lineTwo =
            document.createElement("div");

        lineTwo.className = "preview-line short";

        const previewButton =
            document.createElement("span");

        previewButton.className = "preview-button";

        previewButton.textContent = "EXPLORE";

        const orb =
            document.createElement("div");

        orb.className = "preview-orb";

        preview.append(

            brand,

            headline,

            lineOne,

            lineTwo,

            previewButton,

            orb

        );

        if (project.image) {

            const image = new Image();

            image.alt = project.name;

            image.onload = () => {

                preview.replaceChildren(image);

                preview.style.padding = "0";

            };

            image.src = project.image;

        }

        screen.append(browser, preview);

        gate.appendChild(screen);

        const name =
            document.createElement("span");

        name.className = "portal-name";

        name.textContent =

            "PORTAL " + formatNumber(index + 1);

        float.append(gate, name);

        card.appendChild(float);

        card.addEventListener("click", () => {

            selectProject(index);

        });

        stage.appendChild(card);

        cards.push(card);

    });


    /* POSITION PORTALS */

    function positionPortals() {

        const mobile = window.innerWidth <= 600;

        const spacing = mobile ? 37 : 30;

        cards.forEach((card, index) => {

            let distance =

                (index - selectedIndex +
                    cards.length) % cards.length;

            if (distance > cards.length / 2) {

                distance -= cards.length;

            }

            const active = distance === 0;

            const hidden = Math.abs(distance) > 1;

            const scale = active ? 1 : 0.75;

            const offset = distance * spacing;

            card.style.left =

                `${50 + offset}%`;

            card.style.transform =

                `translateX(-50%)
                 scale(${scale})
                 rotateY(${-distance * 25}deg)
                 translateZ(${active ? 25 : -80}px)`;

            card.style.opacity =

                hidden ? "0" : active ? "1" : "0.5";

            card.style.zIndex =

                active ? "5" : "2";

            card.style.pointerEvents =

                hidden ? "none" : "auto";

            card.tabIndex = hidden ? -1 : 0;

            card.classList.toggle("active", active);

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


    /* UPDATE PROJECT DETAILS */

    function updateDetails() {

        const project =
            aloe3DProjects[selectedIndex];

        setText(

            "portalCounter",

            formatNumber(selectedIndex + 1) +

            " / " +

            formatNumber(aloe3DProjects.length)

        );

        setText(

            "projectNumber",

            "DIMENSION / " +

            formatNumber(selectedIndex + 1)

        );

        setText("projectName", project.name);

        setText(

            "projectDescription",

            project.description

        );

        setText("projectClient", project.client);

        setText("projectPrice", project.price);

        setText("projectDuration", project.duration);

        setText("projectStatus", project.status);

        const technologies =
            document.getElementById(
                "projectTechnologies"
            );

        if (technologies) {

            technologies.replaceChildren();

            project.technologies.forEach((technology) => {

                const tag =
                    document.createElement("span");

                tag.textContent = technology;

                technologies.appendChild(tag);

            });

        }

        const visitButton =
            document.getElementById("projectVisit");

        if (visitButton) {

            if (validProjectURL(project.url)) {

                visitButton.href = project.url;

                visitButton.hidden = false;

            } else {

                visitButton.removeAttribute("href");

                visitButton.hidden = true;

            }

        }

    }


    /* SELECT PROJECT */

    function selectProject(index) {

        selectedIndex =

            (index + aloe3DProjects.length) %

            aloe3DProjects.length;

        lastSwitch = performance.now();

        positionPortals();

        updateDetails();

    }


    /* CAROUSEL CONTROLS */

    function updatePlayButton() {

        playButton.textContent =

            playing ? "Ⅱ" : "▶";

        playButton.setAttribute(

            "aria-label",

            playing

                ? "Pause automatic carousel"

                : "Play automatic carousel"

        );

        universe.classList.toggle(

            "paused",

            !playing

        );

    }

    previousButton.addEventListener("click", () => {

        selectProject(selectedIndex - 1);

    });

    nextButton.addEventListener("click", () => {

        selectProject(selectedIndex + 1);

    });

    playButton.addEventListener("click", () => {

        playing = !playing;

        lastSwitch = performance.now();

        updatePlayButton();

    });

    universe.addEventListener("keydown", (event) => {

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            selectProject(selectedIndex - 1);

        }

        if (event.key === "ArrowRight") {

            event.preventDefault();

            selectProject(selectedIndex + 1);

        }

    });

    stage.addEventListener("pointerenter", () => {

        hovering = true;

    });

    stage.addEventListener("pointerleave", () => {

        hovering = false;

        lastSwitch = performance.now();

    });


    /* MOBILE SWIPE */

    let touchStartX = 0;
    let touchStartY = 0;

    stage.addEventListener("touchstart", (event) => {

        touchStartX = event.changedTouches[0].clientX;

        touchStartY = event.changedTouches[0].clientY;

    }, { passive: true });

    stage.addEventListener("touchend", (event) => {

        const differenceX =

            event.changedTouches[0].clientX -

            touchStartX;

        const differenceY =

            event.changedTouches[0].clientY -

            touchStartY;

        if (

            Math.abs(differenceX) > 50 &&

            Math.abs(differenceX) >
            Math.abs(differenceY)

        ) {

            selectProject(

                selectedIndex +

                (differenceX < 0 ? 1 : -1)

            );

        }

    }, { passive: true });


    /* VISIBILITY OBSERVER */

    if ("IntersectionObserver" in window) {

        const observer =
            new IntersectionObserver((entries) => {

                visible = entries[0].isIntersecting;

                lastSwitch = performance.now();

            });

        observer.observe(universe);

    }

    window.addEventListener(
        "resize",
        positionPortals
    );

    motionPreference.addEventListener("change", () => {

        playing = !motionPreference.matches;

        updatePlayButton();

    });


    /* AUTOMATIC CAROUSEL */

    function animate(now) {

        requestAnimationFrame(animate);

        if (

            !playing ||

            hovering ||

            !visible ||

            document.hidden ||

            universe.contains(document.activeElement)

        ) {

            lastSwitch = now;

            return;

        }

        if (now - lastSwitch >= switchDelay) {

            selectProject(selectedIndex + 1);

            lastSwitch = now;

        }

    }

    selectProject(0);

    updatePlayButton();

    requestAnimationFrame(animate);

    console.log(
        "DIMENSIONAL PORTALS ONLINE"
    );

}


/* =========================================
   PORTAL PARTICLES
========================================= */

function initializePortalParticles() {

    createParticleBackground(

        document.getElementById("portalCanvas"),

        document.getElementById("portalUniverse"),

        {

            desktopCount: 200,

            mobileCount: 80

        }

    );

}


/* =========================================
   COMPANY STATISTICS
========================================= */

function initializeStatistics() {

    /*
        Replace null with verified company numbers.

        Example:
        completedCount: 10

        Do not enter unverified statistics.
    */

    const statistics = {

        completedCount: null,

        clientCount: null,

        activeCount: null,

        experienceCount: null

    };

    function animateCounter(element, target) {

        if (

            target === null ||

            !Number.isFinite(target) ||

            target < 0

        ) {

            element.textContent = "—";

            return;

        }

        if (motionPreference.matches) {

            element.textContent = target;

            return;

        }

        const duration = 1800;

        const startTime = performance.now();

        function update(now) {

            const progress = clamp(

                (now - startTime) / duration,

                0,

                1

            );

            const easing =

                1 - Math.pow(1 - progress, 3);

            element.textContent = Math.round(

                target * easing

            );

            if (progress < 1) {

                requestAnimationFrame(update);

            }

        }

        requestAnimationFrame(update);

    }

    Object.entries(statistics).forEach(

        ([id, value]) => {

            const element =
                document.getElementById(id);

            if (!element) return;

            if (value === null) {

                element.textContent = "—";

                return;

            }

            if ("IntersectionObserver" in window) {

                const observer =
                    new IntersectionObserver(

                        (entries) => {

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

                        { threshold: 0.3 }

                    );

                observer.observe(element);

            } else {

                animateCounter(element, value);

            }

        }

    );

}


/* =========================================
   SCROLL ANIMATIONS
========================================= */

function initializeScrollAnimations() {

    if (

        motionPreference.matches ||

        !("IntersectionObserver" in window) ||

        !Element.prototype.animate

    ) {

        return;

    }

    const elements = document.querySelectorAll(

        ".section-heading, " +

        ".feature-card, " +

        ".pricing-card, " +

        ".technology-card, " +

        ".process-card, " +

        ".project-description, " +

        ".project-stat, " +

        ".faq-item"

    );

    const observer = new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (!entry.isIntersecting) return;

                entry.target.animate(

                    [

                        {

                            opacity: 0,

                            transform: "translateY(25px)"

                        },

                        {

                            opacity: 1,

                            transform: "translateY(0)"

                        }

                    ],

                    {

                        duration: 650,

                        easing:
                            "cubic-bezier(.2,.7,.2,1)"

                    }

                );

                observer.unobserve(entry.target);

            });

        },

        {

            threshold: 0.12

        }

    );

    elements.forEach((element) => {

        observer.observe(element);

    });

}


/* =========================================
   FAQ ACCORDION
========================================= */

function initializeFAQ() {

    const items =
        document.querySelectorAll(".faq-item");

    items.forEach((item) => {

        item.addEventListener("toggle", () => {

            if (!item.open) return;

            items.forEach((otherItem) => {

                if (otherItem !== item) {

                    otherItem.open = false;

                }

            });

        });

    });

}


/* =========================================
   FOOTER
========================================= */

function initializeFooter() {

    setText(

        "currentYear",

        new Date().getFullYear()

    );

}


/* =========================================
   START WEBSITE
========================================= */

if (document.readyState === "loading") {

    document.addEventListener(

        "DOMContentLoaded",

        initialize3DWebsite,

        { once: true }

    );

} else {

    initialize3DWebsite();

}
