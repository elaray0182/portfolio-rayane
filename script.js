const themaKnop = document.getElementById('thema-knop');

if (localStorage.getItem('portfolio-thema') === 'licht') {
    document.body.classList.remove('dark-mode');
}

themaKnop.setAttribute('aria-pressed', document.body.classList.contains('dark-mode'));
themaKnop.hidden = false;

themaKnop.addEventListener('click', function () {
    const donker = document.body.classList.toggle('dark-mode');
    const thema = donker ? 'donker' : 'licht';

    localStorage.setItem('portfolio-thema', thema);
    themaKnop.setAttribute('aria-pressed', donker);
    console.log('Thema gekozen: ' + thema);
});

const cookieMelding = document.getElementById('cookie-melding');

if (cookieMelding && !document.cookie.includes('portfolio_cookie=')) {
    const accepterenKnop = document.getElementById('cookie-accepteren');
    const sluitenKnop = document.getElementById('cookie-sluiten');

    function sluitCookieMelding(keuze) {
        document.cookie = 'portfolio_cookie=' + keuze + '; max-age=31536000; path=/; SameSite=Lax';
        cookieMelding.hidden = true;
    }

    cookieMelding.hidden = false;

    accepterenKnop.addEventListener('click', function () {
        sluitCookieMelding('ja');
        console.log('Cookies geaccepteerd');
    });

    sluitenKnop.addEventListener('click', function () {
        sluitCookieMelding('nee');
        console.log('Cookiemelding gesloten');
    });
}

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

// Countdown: hoe lang nog tot mijn verjaardag?
let verjaardag = new Date("2027-02-21");
let countdownTijd = document.getElementById("countdown-tijd");

function updateCountdown() {
    let verschil = verjaardag - new Date();

    if (verschil <= 0) {
        countdownTijd.textContent = "Gefeliciteerd!";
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
