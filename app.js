/* ==========================================================================
   JavaScript: Interactive Parallax Calculations & Web Audio Telemetry
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // --- Selectors ---
    const html = document.documentElement;
    const scrollProgressBar = document.getElementById('scroll-progress');
    const sections = document.querySelectorAll('.section');
    const layers = document.querySelectorAll('.layer');
    const navLinks = document.querySelectorAll('.nav-link');
    const audioBtn = document.getElementById('btn-audio');
    const volumeOffIcon = audioBtn.querySelector('.icon-volume-off');
    const volumeOnIcon = audioBtn.querySelector('.icon-volume-on');
    
    // Interactive Elements
    const shieldBtn = document.getElementById('btn-shield');
    const energyShield = document.getElementById('energy-shield');
    const dilationSlider = document.getElementById('dilation-slider');
    const dilationValue = document.getElementById('dilation-value');
    const bhAccretionDisk = document.querySelector('.accretion-disk');
    const restartBtn = document.getElementById('btn-restart');
    const interactiveCards = document.querySelectorAll('.interactive-card');

    // --- Web Audio API System (Synthesizer) ---
    let audioCtx = null;
    let mainDroneOsc = null;
    let secondaryDroneOsc = null;
    let droneFilter = null;
    let mainGainNode = null;
    let isAudioPlaying = false;

    // Initialize synthesizers
    function initSynth() {
        try {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            
            // 1. Ambient Spaceship Hum (Low sawtooth drone)
            mainDroneOsc = audioCtx.createOscillator();
            mainDroneOsc.type = 'sawtooth';
            mainDroneOsc.frequency.setValueAtTime(55, audioCtx.currentTime); // Low A1

            // 2. Secondary Harmonic (Subtle sine)
            secondaryDroneOsc = audioCtx.createOscillator();
            secondaryDroneOsc.type = 'sine';
            secondaryDroneOsc.frequency.setValueAtTime(110, audioCtx.currentTime); // A2

            // Lowpass filter to keep it rich and deep without harsh high-end
            droneFilter = audioCtx.createBiquadFilter();
            droneFilter.type = 'lowpass';
            droneFilter.frequency.setValueAtTime(120, audioCtx.currentTime);

            // Master Gain node
            mainGainNode = audioCtx.createGain();
            mainGainNode.gain.setValueAtTime(0, audioCtx.currentTime);
            // Smooth fade-in
            mainGainNode.gain.linearRampToValueAtTime(0.06, audioCtx.currentTime + 1.5);

            // Connect routing
            mainDroneOsc.connect(droneFilter);
            secondaryDroneOsc.connect(droneFilter);
            droneFilter.connect(mainGainNode);
            mainGainNode.connect(audioCtx.destination);

            // Start generators
            mainDroneOsc.start();
            secondaryDroneOsc.start();
            isAudioPlaying = true;
            
            // Play initial telemetry chirp
            playChirp(800, 1200, 0.4, 'sine');
        } catch (e) {
            console.warn("Audio Context creation failed: ", e);
        }
    }

    function stopSynth() {
        if (mainGainNode && audioCtx) {
            // Smooth fade-out before stopping
            mainGainNode.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.5);
            setTimeout(() => {
                if (mainDroneOsc) mainDroneOsc.stop();
                if (secondaryDroneOsc) secondaryDroneOsc.stop();
                if (audioCtx) audioCtx.close();
                audioCtx = null;
                isAudioPlaying = false;
            }, 500);
        }
    }

    // Synthesize telemetry chirps & laser charging sounds dynamically
    function playChirp(startFreq, endFreq, duration, type = 'sine', volume = 0.08) {
        if (!audioCtx || audioCtx.state === 'suspended') return;

        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(startFreq, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(endFreq, audioCtx.currentTime + duration);

        gainNode.gain.setValueAtTime(volume, audioCtx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    }

    // Audio toggle click handler
    audioBtn.addEventListener('click', () => {
        if (!isAudioPlaying) {
            initSynth();
            audioBtn.classList.add('active');
            volumeOffIcon.classList.add('hidden');
            volumeOnIcon.classList.remove('hidden');
        } else {
            stopSynth();
            audioBtn.classList.remove('active');
            volumeOffIcon.classList.remove('hidden');
            volumeOnIcon.classList.add('hidden');
        }
    });

    // --- Interactive Controls & Audio Sweeps ---

    // 1. Energy Shield Trigger
    let shieldActive = false;
    shieldBtn.addEventListener('click', () => {
        shieldActive = !shieldActive;
        if (shieldActive) {
            shieldBtn.innerText = "Deactivate Energy Shield";
            shieldBtn.classList.add('cyan-btn');
            energyShield.classList.add('active');
            html.style.setProperty('--energy-shield-opacity', '1');
            // Laser charge up chirp
            playChirp(150, 900, 0.6, 'sawtooth', 0.05);
        } else {
            shieldBtn.innerText = "Activate Energy Shield";
            shieldBtn.classList.remove('cyan-btn');
            energyShield.classList.remove('active');
            html.style.setProperty('--energy-shield-opacity', '0');
            // Charge down chirp
            playChirp(900, 100, 0.4, 'sawtooth', 0.05);
        }
    });

    // 2. Black Hole Dilation slider
    dilationSlider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        dilationValue.innerText = `${val.toFixed(1)}x`;
        bhAccretionDisk.style.setProperty('--dilation-speed', val);

        // Map pitch of drone slightly to match speed dilation factor
        if (droneFilter && audioCtx) {
            droneFilter.frequency.setValueAtTime(120 * val, audioCtx.currentTime);
        }
        
        // Soft synth pulse when adjusted
        if (Math.random() < 0.15) {
            playChirp(200 * val, 100 * val, 0.15, 'triangle', 0.04);
        }
    });

    // 3. Restart Navigation
    restartBtn.addEventListener('click', () => {
        playChirp(300, 1500, 0.8, 'sine', 0.1);
        document.getElementById('section-launchpad').scrollIntoView({ behavior: 'smooth' });
    });

    // --- High Performance Scroll & Parallax Logic ---
    let lastScrollY = window.pageYOffset;
    let viewportHeight = window.innerHeight;

    function onScrollUpdate() {
        const scrollY = window.pageYOffset;
        const totalHeight = document.documentElement.scrollHeight - viewportHeight;
        
        // Avoid division by zero
        const percent = totalHeight > 0 ? (scrollY / totalHeight) * 100 : 0;
        
        // 1. Update Global custom variables
        html.style.setProperty('--scroll-percent', `${percent}%`);
        html.style.setProperty('--scroll-y', `${scrollY}px`);

        // 2. Loop through sections to compute relative scroll position
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            // Is the section in proximity to the viewport?
            if (scrollY + viewportHeight >= sectionTop && scrollY <= sectionTop + sectionHeight) {
                const sectionScrolled = scrollY - sectionTop;
                section.style.setProperty('--section-scroll', `${sectionScrolled}px`);
                
                // Track normalize progress (0 at entry, 1 at exit)
                const progress = Math.max(0, Math.min(1, sectionScrolled / sectionHeight));
                section.style.setProperty('--section-progress', progress);
            }
        });

        // 3. Layered Parallax translations (Independent of exact CSS variables)
        layers.forEach(layer => {
            const speed = parseFloat(layer.getAttribute('data-speed')) || 0;
            if (speed === 0) return;

            const section = layer.closest('.section');
            if (section) {
                const sectionTop = section.offsetTop;
                // Only parallax if the section is entering or active
                if (scrollY + viewportHeight >= sectionTop) {
                    const sectionScrolled = scrollY - sectionTop;
                    const translateY = sectionScrolled * speed;
                    layer.style.transform = `translateY(${translateY}px)`;
                }
            } else {
                const translateY = scrollY * speed;
                layer.style.transform = `translateY(${translateY}px)`;
            }
        });

        // 4. Update Navigation Links Active Status
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollY >= sectionTop - viewportHeight / 3) {
                currentSectionId = section.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navLinks.forEach(link => {
                const secAttribute = `section-${link.getAttribute('data-sec')}`;
                if (secAttribute === currentSectionId) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });
        }

        lastScrollY = scrollY;
        requestAnimationFrame(onScrollUpdate);
    }

    // Initialize optimized animation loop
    requestAnimationFrame(onScrollUpdate);

    // --- Interactive 3D Card Tilt Effect ---
    interactiveCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            
            // Find mouse coordinates relative to the card center
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            // Calculate rotation factor (max 12 degrees)
            const rotateX = -(y / (rect.height / 2)) * 10;
            const rotateY = (x / (rect.width / 2)) * 10;

            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `rotateX(0deg) rotateY(0deg) translateZ(0)`;
        });
        
        card.addEventListener('mouseenter', () => {
            playChirp(400, 600, 0.08, 'triangle', 0.03);
        });
    });

    // Sub-telemetry beeps for navigation links
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            playChirp(700, 900, 0.05, 'sine', 0.02);
        });
        
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = `section-${link.getAttribute('data-sec')}`;
            const targetEl = document.getElementById(targetId);
            if (targetEl) {
                playChirp(500, 800, 0.2, 'sine', 0.06);
                targetEl.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Handle viewport resizing
    window.addEventListener('resize', () => {
        viewportHeight = window.innerHeight;
    });
});
