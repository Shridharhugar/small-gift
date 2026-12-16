
(() => {
    'use strict';

    const music = document.getElementById('bgMusic');
    const story = document.getElementById('story');
    const chapters = [...document.querySelectorAll('.chapter')];
    const dust = document.getElementById('stardust');
    const fade = document.getElementById('sceneFade');

    const reduced = matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;


/* =====================================
   AUTOMATIC BACKGROUND MUSIC
===================================== */

music.volume = 0.45;
music.loop = true;
music.muted = false;

function startMusic() {

    if (!music.paused) return;

    music.play().catch(error => {
        console.debug("Music playback:", error.message);
    });

}

// Attempt playback immediately
startMusic();

// Attempt again when the website loads
window.addEventListener('load', startMusic);

// Silently start music if autoplay is blocked
document.addEventListener('click', startMusic);
document.addEventListener('touchend', startMusic);
document.addEventListener('keydown', startMusic);


    /* =====================================
       FLOATING ASCII HEARTS AND STARS
    ===================================== */

    if (!reduced) {

        for (let i = 0; i < 24; i++) {

            const particle = document.createElement('span');

            particle.textContent =
                i % 4 === 0 ? '♡' :
                i % 3 === 0 ? '✦' : '·';

            particle.style.setProperty(
                '--x',
                `${i % 2
                    ? 82 + Math.random() * 16
                    : 2 + Math.random() * 16}%`
            );

            particle.style.setProperty(
                '--delay',
                `${-Math.random() * 18}s`
            );

            particle.style.setProperty(
                '--duration',
                `${12 + Math.random() * 10}s`
            );

            particle.style.setProperty(
                '--size',
                `${10 + Math.random() * 12}px`
            );

            dust.appendChild(particle);
        }
    }

    /* =====================================
       ROMANTIC TYPING ANIMATION
    ===================================== */

    let timer = null;
    let finishTyping = () => {};

    function typeMessage(p) {

        clearInterval(timer);
        finishTyping();

        if (!p || reduced) return;

        const full =
            p.dataset.full || p.textContent.trim();

        p.dataset.full = full;

        const measure = document.createElement('span');

        measure.className = 'type-measure';
        measure.textContent = full;

        const visual = document.createElement('span');

        visual.setAttribute('aria-hidden', 'true');

        p.classList.add('type-message');

        p.replaceChildren(measure, visual);

        const letters = Array.from(full);

        let i = 0;

        finishTyping = () => {
            visual.textContent = full;
        };

        timer = setInterval(() => {

            i += 3;

            visual.textContent =
                letters.slice(0, i).join('');

            if (i >= letters.length) {
                clearInterval(timer);
            }

        }, 25);
    }

    /* =====================================
       CINEMATIC PAGE TRANSITIONS
    ===================================== */

    let last = -1;

    function updateScene() {

        const index = story.hidden
    ? chapters.length
    : chapters.findIndex(c => !c.hidden);

        if (index < 0 || index === last) return;

        if (last !== -1 && !reduced) {

            fade.classList.remove('run');

            void fade.offsetWidth;

            fade.classList.add('run');
        }

        last = index;

        const message = index < chapters.length
    ? chapters[index].querySelector('p')
    : null;

        typeMessage(message);
    }

    /* Watch the original story navigation */

    new MutationObserver(updateScene).observe(story, {
        attributes: true,
        attributeFilter: ['hidden'],
        subtree: true
    });

    updateScene();

})();

/* =====================================
   FINAL PORTRAIT - ASCII ROSE PETALS
===================================== */

(() => {

    'use strict';

    const petals = document.getElementById(
        'finalPetals'
    );

    const story = document.getElementById(
        'story'
    );

    if (!petals || !story) return;

    const reduced = matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reduced) return;

    const symbols = [
        '♡', '♥', '✦', '❀', '*', '+', '~', '.'
    ];

    const colors = [
        '#ff8ba7',
        '#e86b90',
        '#ffc0d0',
        '#e7bd93',
        '#ffe1d9'
    ];

    const amount =
        window.innerWidth < 600 ? 18 : 32;

    for (let i = 0; i < amount; i++) {

        const petal = document.createElement('span');

        petal.textContent =
            symbols[i % symbols.length];

        // Keep petals toward the screen edges
        // so they do not cover her face.

        const left = i % 2 === 0
            ? Math.random() * 23
            : 77 + Math.random() * 23;

        petal.style.setProperty(
            '--left', `${left}%`
        );

        petal.style.setProperty(
            '--size', `${9 + Math.random() * 12}px`
        );

        petal.style.setProperty(
            '--duration', `${8 + Math.random() * 9}s`
        );

        petal.style.setProperty(
            '--delay', `${-Math.random() * 12}s`
        );

        petal.style.setProperty(
            '--drift', `${Math.random() * 70 - 35}px`
        );

        petal.style.setProperty(
            '--color', colors[i % colors.length]
        );

        petals.appendChild(petal);
    }

    function updatePetals() {

        // Only display petals on the final portrait.

        petals.hidden = !story.hidden;

    }

    new MutationObserver(updatePetals).observe(
        story,
        {
            attributes: true,
            attributeFilter: ['hidden']
        }
    );

    updatePetals();

})();
