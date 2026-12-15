// Dark mode: aan en uit zetten met de knop
const themaKnop = document.getElementById('thema-knop');

themaKnop.addEventListener('click', function () {
    document.body.classList.toggle('dark-mode');
    console.log('Dark mode aan of uit gezet');
});

// Cookiemelding: laten zien als je nog niet hebt geaccepteerd
const cookieMelding = document.getElementById('cookie-melding');

if (cookieMelding) {
    const accepterenKnop = document.getElementById('cookie-accepteren');
    const sluitenKnop = document.getElementById('cookie-sluiten');

    if (document.cookie.includes('cookies=ja') == false) {
        cookieMelding.hidden = false;
    }

    accepterenKnop.addEventListener('click', function () {
        document.cookie = 'cookies=ja; max-age=31536000';
        cookieMelding.hidden = true;
        console.log('Cookies geaccepteerd');
    });

    sluitenKnop.addEventListener('click', function () {
        cookieMelding.hidden = true;
        console.log('Cookiemelding gesloten');
    });
}

// Console: laten zien als de muis over het plaatje gaat
const afbeelding = document.getElementById('portfolio-afbeelding');

if (afbeelding) {
    afbeelding.addEventListener('mouseenter', function () {
        console.log('Muis over de afbeelding');
    });
}

// Begroeting: verandert met het tijdstip
const begroeting = document.getElementById('begroeting');

if (begroeting) {
    let uur = new Date().getHours();
    let groet = 'Goedenacht';

    if (uur >= 6 && uur < 12) {
        groet = 'Goedemorgen';
    } else if (uur >= 12 && uur < 18) {
        groet = 'Goedemiddag';
    } else if (uur >= 18) {
        groet = 'Goedenavond';
    }

    begroeting.innerHTML = groet + ', ik ben <span>Rayane</span>';
}

// Hamburgermenu: menu open en dicht doen
const menuKnop = document.getElementById('menu-knop');
const menu = document.querySelector('nav');

menuKnop.addEventListener('click', function () {
    menu.classList.toggle('open');
    console.log('Op het menu geklikt');
});

// Countdown: hoe lang nog tot de inleverdatum?
let inleverdatum = new Date("2026-12-18T23:59");
let countdownTijd = document.getElementById("countdown-tijd");

function updateCountdown() {
    let verschil = inleverdatum - new Date();

    if (verschil <= 0) {
        countdownTijd.textContent = "Inleverdatum bereikt!";
        clearInterval(timer);
        return;
    }

    let dagen = Math.floor(verschil / 1000 / 60 / 60 / 24);
    let uren = Math.floor(verschil / 1000 / 60 / 60) % 24;
    let minuten = Math.floor(verschil / 1000 / 60) % 60;
    let seconden = Math.floor(verschil / 1000) % 60;

    countdownTijd.textContent = dagen + "d " + uren + "u " + minuten + "m " + seconden + "s";
}

let timer;

if (countdownTijd) {
    updateCountdown();
    timer = setInterval(updateCountdown, 1000);
}
