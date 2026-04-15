const config = {
    intro: {
        video: 'machente_aereo.mp4',
        images: [
            'machente1.jpg', 'machente2.jpg', 'machente3.jpeg', 
            'machente4.jpeg', 'machente5.jpeg', 'machente6.jpeg'
        ],
        title: 'CP MACHENTE 2026'
    },
    sections: [
        {
            id: 1,
            title: '1 Presentación de las instituciones educativas',
            folder: '1 Instituciones educativas',
            video: '1 Instituciones educativas/dron_cole.mp4',
            collage: true,
            images: [
                '1 Instituciones educativas/ie_belaunde.jpeg',
                '1 Instituciones educativas/ie_inicial.jpg',
                '1 Instituciones educativas/ie_machente.jpeg',
                '1 Instituciones educativas/ie_nueva_fortaleza.jpeg'
            ]
        },
        {
            id: 2,
            title: '2 Instituciones policiales',
            folder: '2 Instituciones policiales',
            images: ['2 Instituciones policiales/antidrogas.jpg', '2 Instituciones policiales/policia.jpeg', '2 Instituciones policiales/fiscalia.jpeg']
        },
        {
            id: 3,
            title: '3 Instituciones públicas',
            folder: '3 Instituciones públicas',
            images: ['3 Instituciones públicas/municipalidad_cp_machente.jpg', '3 Instituciones públicas/sunat.jpeg', '3 Instituciones públicas/arffs.jpeg']
        },
        {
            id: 4,
            title: '4 Salud: Puestos de salud',
            folder: '4 Salud',
            images: ['4 Salud/CENTRO DE SALUD MACHENTE.jpeg', '4 Salud/CENTRO DE SALUD MACHENTE_1.jpeg']
        },
        {
            id: 5,
            title: '5 Instituciones religiosas en una sola presentación la iglesia',
            folder: '5 Instituciones religiosas',
            images: ['5 Instituciones religiosas/iglesia_1.jpeg', '5 Instituciones religiosas/iglesia_2.jpeg']
        },
        {
            id: 6,
            title: '6 Actividades económicas en la agricultura de café, palta, palillo',
            folder: '6 Actividades económicas',
            images: ['6 Actividades económicas/central de acopio.jpeg', '6 Actividades económicas/tratamiento de palillo 1.jpeg', '6 Actividades económicas/tratamiento de palillo 2.jpeg']
        },
        {
            id: 7,
            title: '7 Comercios las hospedajes restaurant, tiendas',
            folder: '7 Comercios',
            images: ['7 Comercios/hospedaje.jpeg', '7 Comercios/tienda.jpeg', '7 Comercios/tienda_1.jpeg', '7 Comercios/tienda_2.jpeg', '7 Comercios/tienda_3.jpeg', '7 Comercios/tienda_4.jpeg']
        },
        {
            id: 8,
            title: '8 Servicios ptap y ptar',
            folder: 'Servicios ptap y ptar',
            images: ['Servicios ptap y ptar/servicios ptap y ptar 1.jpeg', 'Servicios ptap y ptar/servicios ptap y ptar 2.jpeg']
        },
        {
            id: 9,
            title: '9 Servicio de energía y los establecimientos de grifos',
            folder: '9 Servicio de energía',
            images: ['9 Servicio de energía/grifo.jpeg', '9 Servicio de energía/servicio_energia_1.jpeg', '9 Servicio de energía/servicio_energia_2.jpeg']
        },
        {
            id: 10,
            title: '10 Espacios recreativos el estadio, la Loza deportiva y el grass sintetico',
            folder: '10 Espacios recreativos',
            images: ['10 Espacios recreativos/espacio recreativo.jpeg', '10 Espacios recreativos/grass sintetico.jpeg', '10 Espacios recreativos/loza deportiva.jpeg']
        }
    ]
};

const el = {
    playBtn: document.getElementById('btn-play'),
    overlay: document.getElementById('start-overlay'),
    video: document.getElementById('video-player'),
    layerBack: document.getElementById('layer-back'),
    layerFront: document.getElementById('layer-front'),
    title: document.getElementById('dynamic-title'),
    music: document.getElementById('bg-music'),
    progress: document.getElementById('progress-bar')
};

let timeline = [];
let currentIndex = -1;

function buildTimeline() {
    // Intro
    timeline.push({ type: 'video', src: config.intro.video, title: 'CP MACHENTE 2026', duration: 10000 });
    timeline.push({ type: 'title', title: 'NUESTRA TIERRA, NUESTRO ORGULLO', duration: 3000 });
    config.intro.images.forEach(img => {
        timeline.push({ type: 'image', src: img, duration: 5000 });
    });

    // Sections
    config.sections.forEach(sec => {
        // Section Title
        timeline.push({ type: 'title', title: sec.title, duration: 3000 });
        
        // Section Video
        if (sec.video) {
            timeline.push({ type: 'video', src: sec.video, duration: 15000 });
        }

        // Section Collage
        if (sec.collage) {
            timeline.push({ type: 'collage', images: sec.images, duration: 7000 });
        } else {
            // Section Images
            sec.images.forEach(img => {
                timeline.push({ type: 'image', src: img, duration: 5000 });
            });
        }
    });

    timeline.push({ type: 'title', title: 'MACHENTE 2026: PROGRESO Y UNIDAD', duration: 5000 });
    timeline.push({ type: 'title', title: 'GRACIAS POR SER PARTE DE ESTE SUEÑO', duration: 5000 });
}

function nextStep() {
    currentIndex++;
    if (currentIndex >= timeline.length) {
        showEnd();
        return;
    }

    const step = timeline[currentIndex];
    updateDisplay(step);
    
    if (step.type !== 'video') {
        setTimeout(nextStep, step.duration);
    }
}

function updateDisplay(step) {
    // Reset
    el.title.classList.remove('tracking-in-expand');
    el.layerFront.classList.remove('ken-burns');
    el.video.style.display = 'none';
    el.layerFront.style.display = 'block';
    el.layerFront.innerHTML = '';
    el.title.innerText = '';

    if (step.type === 'video') {
        el.video.src = step.src;
        el.video.style.display = 'block';
        el.layerFront.style.display = 'none';
        el.video.play();
        el.video.onended = nextStep;
    } else if (step.type === 'image') {
        el.layerFront.style.backgroundImage = `url('${step.src}')`;
        el.layerFront.classList.add('ken-burns');
    } else if (step.type === 'title') {
        el.layerFront.style.backgroundImage = 'none';
        el.layerFront.style.backgroundColor = '#000';
    } else if (step.type === 'collage') {
        el.layerFront.style.backgroundImage = 'none';
        const grid = document.createElement('div');
        grid.className = 'collage-grid';
        step.images.forEach(img => {
            const im = document.createElement('img');
            im.src = img;
            im.className = 'collage-item';
            grid.appendChild(im);
        });
        el.layerFront.appendChild(grid);
    }

    if (step.title) {
        el.title.innerText = step.title;
        el.title.classList.add('tracking-in-expand');
    }
}

function updateProgress() {
    const pct = ((currentIndex + 1) / timeline.length) * 100;
    el.progress.style.width = `${pct}%`;
}

function showEnd() {
    el.overlay.innerHTML = '<div class="overlay-content"><h1 class="glow-text">FIN</h1><p>Gracias por visitar Machente</p></div>';
    el.overlay.classList.add('active');
}

function fadeInAudio(audio) {
    audio.volume = 0;
    const playPromise = audio.play();
    
    if (playPromise !== undefined) {
        playPromise.then(() => {
            let vol = 0;
            const interval = setInterval(() => {
                if (vol < 0.8) {
                    vol += 0.1;
                    audio.volume = Math.min(vol, 0.8);
                } else {
                    clearInterval(interval);
                }
            }, 150);
        }).catch(error => {
            console.error("Autoplay preventer hit or sound failed:", error);
            // Fallback: try once again without fade
            audio.volume = 0.8;
            audio.play().catch(e => console.error("Final audio attempt failed", e));
        });
    }
}

el.playBtn.addEventListener('click', () => {
    el.overlay.classList.remove('active');
    fadeInAudio(el.music);
    buildTimeline();
    nextStep();
});
