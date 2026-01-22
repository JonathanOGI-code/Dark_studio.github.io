/**
 * DARK STUDIO // SECURITY_CORE_V1.1.5_FINAL
 * --------------------------------------------------
 * Architecture: Monochromatic Terminal SPA
 * Context: Cybersecurity Division
 * --------------------------------------------------
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. REFERENCIAS GLOBALES DEL DOM ---
    const body = document.body;
    const homeView = document.getElementById('home-view');
    const blogView = document.getElementById('blog-view');
    const preloader = document.getElementById('preloader');
    const prompt = document.getElementById('interaction-prompt');
    const rainCanvas = document.getElementById('rainCanvas');
    const matrixCanvas = document.getElementById('matrix-background');
    const themeToggleBtn = document.getElementById('theme-toggle');
    
    body.style.overflow = 'hidden';

    // --- 2. ENGINE: LLUVIA MATRIX ADAPTABLE ---
    const mCtx = matrixCanvas.getContext('2d');
    let matrixInterval;
    const mFontSize = 14;
    const mChars = "0101010101XYZ$#@&%*<>[]{}"; 
    let mDrops = [];

    function initMatrixRight() {
        matrixCanvas.width = window.innerWidth;
        matrixCanvas.height = window.innerHeight;
        const columns = Math.floor(matrixCanvas.width / mFontSize);
        mDrops = [];
        for (let i = 0; i < columns; i++) {
            mDrops[i] = Math.random() * -100;
        }
    }

    function renderMatrix() {
        const isLightMode = body.classList.contains('light-mode');

        if (isLightMode) {
            mCtx.fillStyle = "rgba(255, 255, 255, 0.1)";
        } else {
            mCtx.fillStyle = "rgba(0, 0, 0, 0.05)";
        }
        
        mCtx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);

        if (isLightMode) {
            mCtx.fillStyle = "#000000";
        } else {
            mCtx.fillStyle = "#FFFFFF";
        }
        
        mCtx.font = `bold ${mFontSize}px 'JetBrains Mono', monospace`;

        for (let i = 0; i < mDrops.length; i++) {
            const x = i * mFontSize;
            const isRightSide = x > (matrixCanvas.width * 0.6); 

            if (isRightSide) {
                const text = mChars[Math.floor(Math.random() * mChars.length)];
                const y = mDrops[i] * mFontSize;
                
                mCtx.fillText(text, x, y);

                if (y > matrixCanvas.height && Math.random() > 0.975) {
                    mDrops[i] = 0;
                }
            }
            mDrops[i]++;
        }
    }

    initMatrixRight();
    
    window.addEventListener('resize', () => {
        initMatrixRight();
        initBootRain();
        
        if (camera && renderer) {
            const container = document.getElementById('earth-container');
            if (container && container.clientWidth > 0) {
                camera.aspect = container.clientWidth / container.clientHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(container.clientWidth, container.clientHeight);
            }
        }
    });

    matrixInterval = setInterval(renderMatrix, 35);


    // --- 3. MOTOR DE CARGA (PRELOADER RAIN) ---
    const bCtx = rainCanvas.getContext('2d');
    let bootDrops = [];
    
    function initBootRain() {
        rainCanvas.width = window.innerWidth;
        rainCanvas.height = window.innerHeight;
        const cols = Math.floor(rainCanvas.width / 10);
        bootDrops = Array(cols).fill(1);
    }

    function renderBootRain() {
        bCtx.fillStyle = "rgba(0, 0, 0, 0.1)";
        bCtx.fillRect(0, 0, rainCanvas.width, rainCanvas.height);
        bCtx.fillStyle = "#ffffff";
        
        for(let i=0; i<bootDrops.length; i++) {
            const txt = Math.floor(Math.random()*2);
            bCtx.fillText(txt, i*10, bootDrops[i]*10);
            
            if(bootDrops[i]*10 > rainCanvas.height && Math.random() > 0.98) {
                bootDrops[i] = 0;
            }
            bootDrops[i]++;
        }
    }
    
    initBootRain();
    const bootRainTimer = setInterval(renderBootRain, 50);


    // --- 4. ASCII BOOT "DARK" (CORREGIDO PARA EVITAR ERRORES VISUALES) ---
    // Usamos caracteres estándar para que no salgan cuadros blancos
    const asciiText = `
  ██████╗  █████╗ ██████╗ ██╗  ██╗    ███████╗██╗   ██╗███████╗
    ██╔══██╗██╔══██╗██╔══██╗██║ ██╔╝    ██╔════╝╚██╗ ██╔╝██╔════╝
    ██║  ██║███████║██████╔╝█████╔╝     ███████╗ ╚████╔╝ ███████╗
    ██║  ██║██╔══██║██╔══██╗██╔═██╗     ╚════██║  ╚██╔╝  ╚════██║
    ██████╔╝██║  ██║██║  ██║██║  ██╗    ███████║   ██║   ███████║
    ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝    ╚══════╝   ╚═╝   ╚══════╝
    `;
    const asciiContainer = document.getElementById('ascii-container');
    let charIndex = 0;

    function typeBootAscii() {
        if (charIndex < asciiText.length) {
            asciiContainer.textContent += asciiText.charAt(charIndex++);
            setTimeout(typeBootAscii, 2); 
        } else {
            prompt.classList.remove('hidden');
            setupInteraction();
        }
    }
    typeBootAscii();

    function setupInteraction() {
        const unlockSystem = () => {
            preloader.style.transition = 'opacity 1.2s cubic-bezier(0.4, 0, 0.2, 1)';
            preloader.style.opacity = '0';
            
            setTimeout(() => {
                preloader.style.display = 'none';
                body.style.overflow = 'auto'; 
                clearInterval(bootRainTimer); 
                
                runHeroTyping();
                initScrollReveal();
                initThreeJSEarth(); 
            }, 1200);
        };
        
        preloader.addEventListener('click', unlockSystem, { once: true });
        window.addEventListener('keydown', (e) => { 
            if (e.key === 'Enter') unlockSystem(); 
        }, { once: true });
    }

    // --- 5. ANIMACIÓN DE REVELACIÓN ---
    function initScrollReveal() {
        const revealElements = document.querySelectorAll('.reveal');
        
        const observerOptions = {
            root: null,
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px"
        };
        
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                } else {
                    entry.target.classList.remove('active');
                }
            });
        }, observerOptions);
        
        revealElements.forEach(el => revealObserver.observe(el));
    }


    // --- 6. ANIMACIÓN DE TÍTULO ---
    function runHeroTyping() {
        const hero = document.querySelector('.typing-effect');
        if (!hero) return;
        
        const text = hero.textContent;
        hero.textContent = "";
        let n = 0;
        
        const typing = setInterval(() => {
            if (n < text.length) {
                hero.textContent += text.charAt(n++);
            } else {
                clearInterval(typing);
            }
        }, 65);
    }

    // --- 7. SISTEMA DE NAVEGACIÓN INDEPENDIENTE ---
    const independentPages = {
        ransomware: {
            path: "/root/incidents/malware/ransomware_rev_eng.log",
            meta: "DATE: 2026.02.01 // CASE: 0xDEAD // LEAD: SEC_OFFICER",
            title: "Ingeniería Inversa de Ransomware",
            content: `<p>> Análisis de las rutinas de cifrado Chacha20.</p><p>> Extracción de claves privadas de la memoria RAM usando Volatility.</p><p>> La evolución de los ataques de 'doble extorsión'.</p>`
        },
        passkeys: {
            path: "/root/research/auth/biometric_passkeys.doc",
            meta: "DATE: 2026.01.28 // RESEARCH: 0xBEEF // AUTHOR: CISO",
            title: "Passkeys vs Phishing",
            content: `<p>> Implementación de WebAuthn en entornos empresariales.</p><p>> Reducción del 99% en vectores de ataque de ingeniería social.</p>`
        }
    };

    window.openFullBlog = function(id) {
        const page = independentPages[id];
        if (!page) return;
        
        window.history.pushState({view: 'blog', id: id}, page.title, `#${id}`);
        
        document.getElementById('blog-path-display').innerText = page.path;
        document.getElementById('blog-meta-detailed').innerText = page.meta;
        document.getElementById('blog-title-detailed').innerText = page.title;
        document.getElementById('blog-content-detailed').innerHTML = page.content;
        
        homeView.classList.add('hidden');
        blogView.classList.remove('hidden');
        window.scrollTo(0, 0);
    };

    window.navigateHome = function() {
        window.history.pushState({view: 'home'}, 'Home', '/');
        blogView.classList.add('hidden');
        homeView.classList.remove('hidden');
    };

    // --- 8. CARRUSEL ---
    const container = document.getElementById('projects-container');
    const items = document.querySelectorAll('.project-item');
    const bNext = document.getElementById('nextProject');
    const bPrev = document.getElementById('prevProject');
    let idx = 0;

    function updateCarouselState() {
        container.style.transform = `translateX(-${idx * 100}%)`;
        bPrev.disabled = (idx === 0);
        bNext.disabled = (idx === items.length - 1);
        container.style.opacity = '0.7';
        setTimeout(() => { container.style.opacity = '1'; }, 200);
    }

    bNext.addEventListener('click', () => { 
        if (idx < items.length - 1) { 
            idx++; 
            updateCarouselState(); 
        } 
    });
    
    bPrev.addEventListener('click', () => { 
        if (idx > 0) { 
            idx--; 
            updateCarouselState(); 
        } 
    });
    
    updateCarouselState();

    // --- 9. MODALES DE SKILLS ---
    const trayectorias = {
        pentesting: { title: "OPS::OFFENSIVE_SECURITY", desc: "Simulación de ataques persistentes (APT) y explotación de vulnerabilidades web." },
        crypto: { title: "DATA::ENCRYPTION_LAYER", desc: "Implementación de algoritmos de cifrado de grado militar y blockchain privado." },
        forensics: { title: "RESPONSE::DIGITAL_FORENSICS", desc: "Recuperación de datos post-incidente y trazabilidad de intrusiones." },
        audit: { title: "COMPLIANCE::GOVERNANCE", desc: "Alineación con estándares internacionales ISO 27001 y protección de datos." }
    };

    window.openSkillModal = (key) => {
        const item = trayectorias[key];
        document.getElementById('modal-title').innerText = item.title;
        document.getElementById('modal-content').innerHTML = `<p>> ${item.desc}</p><p class="mt-4 opacity-50 italic">Estado: Clasificado.</p>`;
        
        document.getElementById('skill-modal').classList.remove('hidden');
        body.style.overflow = 'hidden';
    };

    window.closeSkillModal = () => {
        document.getElementById('skill-modal').classList.add('hidden');
        body.style.overflow = 'auto';
    };

    // --- 10. ENVÍO DE FORMULARIO ---
    const f = document.getElementById('contact-form');
    if (f) {
        f.addEventListener('submit', async (e) => {
            e.preventDefault();
            const s = document.getElementById('contact-status');
            const m = document.getElementById('status-message');
            
            m.innerText = "ENCRYPTING_MESSAGE_PGP...";
            s.classList.remove('hidden');
            
            try {
                const response = await fetch(f.action, {
                    method: 'POST',
                    body: new FormData(f),
                    headers: { 'Accept': 'application/json' }
                });
                
                if (response.ok) {
                    m.innerText = "> ENVÍO_SEGURO_EXITOSO";
                    f.reset();
                } else { 
                    throw new Error(); 
                }
            } catch {
                m.innerText = "> ERROR::CONEXIÓN_INTERCEPTADA";
            }
        });
    }
    window.resetForm = () => document.getElementById('contact-status').classList.add('hidden');

    // --- 11. TIERRA 3D ---
    let scene, camera, renderer, earthMesh, pointsMesh;

    function initThreeJSEarth() {
        const container = document.getElementById('earth-container');
        if (!container || container.clientWidth === 0) return; 

        scene = new THREE.Scene();
        const w = container.clientWidth;
        const h = container.clientHeight;
        
        camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 1000);
        camera.position.z = 2.2;

        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(w, h);
        renderer.setPixelRatio(window.devicePixelRatio);
        container.appendChild(renderer.domElement);

        const geometry = new THREE.SphereGeometry(1, 32, 32);

        const wireframeGeo = new THREE.WireframeGeometry(geometry);
        const wireframeMat = new THREE.LineBasicMaterial({ 
            color: 0xffffff, 
            transparent: true, 
            opacity: 0.15 
        });
        
        earthMesh = new THREE.LineSegments(wireframeGeo, wireframeMat);
        earthMesh.scale.set(0.65, 0.65, 0.65);
        scene.add(earthMesh);

        const pointsMat = new THREE.PointsMaterial({
            color: 0xffffff,
            size: 0.02,
            transparent: true,
            opacity: 0.8
        });
        
        pointsMesh = new THREE.Points(geometry, pointsMat);
        pointsMesh.scale.set(0.65, 0.65, 0.65);
        scene.add(pointsMesh);

        animateEarth();
    }

    function animateEarth() {
        requestAnimationFrame(animateEarth);
        
        if (earthMesh) earthMesh.rotation.y += 0.001;
        if (pointsMesh) pointsMesh.rotation.y += 0.001;
        
        renderer.render(scene, camera);
    }

    // --- 12. TOGGLE DE TEMA ---
    themeToggleBtn.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        const isLight = body.classList.contains('light-mode');
        
        if (earthMesh && pointsMesh) {
            const newColor = isLight ? 0x000000 : 0xffffff;
            earthMesh.material.color.setHex(newColor);
            pointsMesh.material.color.setHex(newColor);
        }
    });

    console.log("%c[SYSTEM] Dark Studio Final Online.", "color: #0f0; background: #000; padding: 4px;");
});