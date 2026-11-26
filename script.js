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
