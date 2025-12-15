// ChargeIQ - Interactive System Script
// Kinetic Intelligence Platform

class ChargeIQApp {
    constructor() {
        this.isRadarActive = false;
        this.isAudioEnabled = false;
        this.map = null;
        this.markers = [];
        this.bootComplete = false;
        this.audioContext = null;
        this.soundEnabled = true;
        
        this.init();
    }
    
    init() {
        this.bootSequence();
        this.setupEventListeners();
        this.initializeEffects();
        this.startCounters();
        this.setupFAQ();
        this.setupAudio();
        this.setupCustomCursor();
    }
    
    // Boot sequence animation
    bootSequence() {
        const bootLog = document.getElementById('bootLog');
        const bootFill = document.getElementById('bootFill');
        const bootLayer = document.getElementById('bootLayer');
        
        const bootMessages = [
            'SYSTEM_INIT...',
            'LOADING_MODULES...',
            'INITIALIZING_GRID...',
            'CONNECTING_AHMEDABAD_NODE...',
            'KINETIC_INTELLIGENCE_READY'
        ];
        
        let messageIndex = 0;
        let progress = 0;
        
        const showNextMessage = () => {
            if (messageIndex < bootMessages.length) {
                bootLog.textContent = bootMessages[messageIndex];
                messageIndex++;
                
                // Update progress bar
                progress += 20;
                bootFill.style.width = progress + '%';
                
                setTimeout(showNextMessage, 800);
            } else {
                // Boot complete
                setTimeout(() => {
                    bootLayer.classList.add('hidden');
                    this.bootComplete = true;
                    this.initializeMap();
                }, 1000);
            }
        };
        
        showNextMessage();
    }
    
    // Radar overlay toggle
    toggleRadar(show) {
        const radar = document.getElementById('radarModal');
        const scanStatus = document.getElementById('scanStatus');
        
        if (show) {
            radar.classList.add('active');
            this.isRadarActive = true;
            this.runRadarScan();
        } else {
            radar.classList.remove('active');
            this.isRadarActive = false;
        }
    }
    
    // Radar scanning simulation
    runRadarScan() {
        const scanStatus = document.getElementById('scanStatus');
        const stationList = document.getElementById('stationList');
        const nodesCount = document.getElementById('nodesCount');
        
        const scanSteps = [
            'INITIALIZING DEEP SCAN...',
            'SCANNING SECTOR AHMEDABAD_CENTRAL...',
            'ANALYZING GRID LOAD...',
            'DETECTING STATION NODES...',
            'CALCULATING OPTIMAL ROUTES...',
            'SCAN COMPLETE'
        ];
        
        let stepIndex = 0;
        
        const updateScan = () => {
            if (stepIndex < scanSteps.length) {
                scanStatus.textContent = scanSteps[stepIndex];
                stepIndex++;
                
                if (stepIndex === scanSteps.length) {
                    this.displayStations();
                    nodesCount.textContent = '12 ACTIVE';
                }
                
                setTimeout(updateScan, 1500);
            }
        };
        
        updateScan();
    }
    
    // Display charging stations
    displayStations() {
        const stationList = document.getElementById('stationList');
        
        const stations = [
            { name: 'Ahmedabad Central Supercharger', distance: '0.8 km', status: 'active' },
            { name: 'Gandhinagar Express Hub', distance: '2.3 km', status: 'busy' },
            { name: 'SG Highway Fast Charge', distance: '4.1 km', status: 'active' },
            { name: 'Airport Terminal Station', distance: '6.7 km', status: 'active' },
            { name: 'Kankaria Lake Power Hub', distance: '8.2 km', status: 'busy' },
            { name: 'Vastrapur Grid Point', distance: '11.5 km', status: 'active' }
        ];
        
        stationList.innerHTML = stations.map(station => `
            <div class="station-item" onclick="App.selectStation('${station.name}')">
                <span class="station-icon ${station.status === 'busy' ? 'busy' : ''}"></span>
                <span class="station-name">${station.name}</span>
                <span class="station-dist">${station.distance}</span>
            </div>
        `).join('');
    }
    
    // Select charging station
    selectStation(stationName) {
        alert(`CONNECTING TO: ${stationName}\nINITIATING CHARGING PROTOCOL...`);
        this.toggleRadar(false);
    }
    
    // Smooth scroll to section
    scrollTo(target) {
        const element = document.querySelector(target);
        if (element) {
            element.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
    
    // Initialize Leaflet map in radar
    initializeMap() {
        if (typeof L === 'undefined') {
            console.warn('Leaflet not loaded');
            return;
        }
        
        const minimap = document.getElementById('minimap');
        if (!minimap) return;
        
        // Create map centered on Ahmedabad
        this.map = L.map('minimap', {
            zoomControl: false,
            attributionControl: false
        }).setView([23.0225, 72.5714], 11);
        
        // Add custom tile layer with dark theme
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            subdomains: 'abcd',
            maxZoom: 19
        }).addTo(this.map);
        
        // Add mock charging station markers
        const stations = [
            [23.0225, 72.5714],
            [23.045, 72.587],
            [23.008, 72.549],
            [23.032, 72.612],
            [23.051, 72.545]
        ];
        
        stations.forEach((coord, index) => {
            const marker = L.marker(coord, {
                icon: L.divIcon({
                    className: 'gta-blip',
                    html: '<div class="blip-icon blip-charging"></div>',
                    iconSize: [14, 14],
                    iconAnchor: [7, 7]
                })
            }).addTo(this.map);
            
            this.markers.push(marker);
        });
    }
    
    // Audio system setup
    setupAudio() {
        const audioBtn = document.getElementById('audioBtn');
        
        audioBtn.addEventListener('click', () => {
            this.toggleAudio();
        });
        
        // Add hover sound effects
        document.querySelectorAll('.hover-sound').forEach(element => {
            element.addEventListener('mouseenter', () => {
                if (this.isAudioEnabled) {
                    this.playHoverSound();
                }
            });
        });
    }
    
    toggleAudio() {
        this.isAudioEnabled = !this.isAudioEnabled;
        const audioBtn = document.getElementById('audioBtn');
        
        if (this.isAudioEnabled) {
            audioBtn.textContent = 'AUDIO [ON]';
            audioBtn.classList.add('active');
            this.initAudioContext();
        } else {
            audioBtn.textContent = 'AUDIO [OFF]';
            audioBtn.classList.remove('active');
        }
    }
    
    initAudioContext() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.warn('Web Audio API not supported');
        }
    }
    
    playHoverSound() {
        if (!this.audioContext || !this.isAudioEnabled) return;
        
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.1);
    }
    
    // Custom cursor effect
    setupCustomCursor() {
        const cursor = document.querySelector('.cursor');
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
        
        const animateCursor = () => {
            cursorX += (mouseX - cursorX) * 0.1;
            cursorY += (mouseY - cursorY) * 0.1;
            
            cursor.style.left = cursorX + 'px';
            cursor.style.top = cursorY + 'px';
            
            requestAnimationFrame(animateCursor);
        };
        
        animateCursor();
        
        // Add hover effects
        document.querySelectorAll('a, button, .hover-sound').forEach(element => {
            element.addEventListener('mouseenter', () => {
                cursor.classList.add('active');
            });
            
            element.addEventListener('mouseleave', () => {
                cursor.classList.remove('active');
            });
        });
    }
    
    // Setup event listeners
    setupEventListeners() {
        // FAQ accordion
        document.querySelectorAll('.faq-trigger').forEach(trigger => {
            trigger.addEventListener('click', () => {
                const content = trigger.nextElementSibling;
                const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
                
                trigger.setAttribute('aria-expanded', !isExpanded);
                content.style.height = isExpanded ? '0px' : content.scrollHeight + 'px';
            });
        });
        
        // Form submission
        const contactForm = document.querySelector('#contact form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFormSubmission(e.target);
            });
        }
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isRadarActive) {
                this.toggleRadar(false);
            }
        });
    }
    
    // Handle form submission
    handleFormSubmission(form) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        alert(`TRANSMISSION SENT\nOperator: ${data.operator || 'UNKNOWN'}\nFrequency: ${data.email || 'UNKNOWN'}`);
        
        form.reset();
    }
    
    // Initialize visual effects
    initializeEffects() {
        // GSAP ScrollTrigger setup
        if (typeof gsap !== 'undefined' && gsap.ScrollTrigger) {
            gsap.registerPlugin(gsap.ScrollTrigger);
            
            // Fade in sections on scroll
            gsap.utils.toArray('section').forEach(section => {
                gsap.fromTo(section, 
                    { opacity: 0, y: 50 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        scrollTrigger: {
                            trigger: section,
                            start: 'top 80%',
                            end: 'bottom 20%',
                            toggleActions: 'play none none reverse'
                        }
                    }
                );
            });
        }
        
        // Card tilt effect
        document.querySelectorAll('.tilt-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
            });
        });
    }
    
    // Start counter animations
    startCounters() {
        const counter = document.getElementById('live-counter');
        if (!counter) return;
        
        let current = 0;
        const target = 4021;
        const increment = target / 100;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };
        
        // Start counter when page loads
        setTimeout(updateCounter, 2000);
    }
    
    // FAQ setup
    setupFAQ() {
        // Already handled in setupEventListeners
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.App = new ChargeIQApp();
});

// Canvas warp effect (background animation)
function initWarpCanvas() {
    const canvas = document.getElementById('warp-canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const stars = [];
    const starCount = 200;
    
    // Create stars
    for (let i = 0; i < starCount; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            z: Math.random() * 1000,
            pz: 0
        });
    }
    
    function animate() {
        ctx.fillStyle = 'rgba(5, 5, 5, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        stars.forEach(star => {
            star.z -= 2;
            if (star.z <= 0) {
                star.z = 1000;
                star.x = Math.random() * canvas.width;
                star.y = Math.random() * canvas.height;
            }
            
            const x = (star.x - canvas.width / 2) * (900 / star.z) + canvas.width / 2;
            const y = (star.y - canvas.height / 2) * (900 / star.z) + canvas.height / 2;
            
            if (x >= 0 && x < canvas.width && y >= 0 && y < canvas.height) {
                const size = (1 - star.z / 1000) * 2;
                ctx.fillStyle = `rgba(0, 240, 255, ${1 - star.z / 1000})`;
                ctx.fillRect(x, y, size, size);
            }
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // Resize canvas on window resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Initialize warp canvas when page loads
document.addEventListener('DOMContentLoaded', initWarpCanvas);

// Export for global access
window.ChargeIQApp = ChargeIQApp;
