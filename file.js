// HAMBURGER MENU
document.querySelector('.hamburger').addEventListener('click', () => {
    document.querySelector('.nav-menu').classList.toggle('active');
});

// OEFENING TOGGLE
function toggleOefening(button) {
    const oefeningen = button.nextElementSibling;
    oefeningen.classList.toggle('hidden');
    button.textContent = oefeningen.classList.contains('hidden') 
        ? 'Oefeningen Tonen' 
        : 'Oefeningen Verbergen';
}

// MODULE SYSTEM
function showModule(moduleType) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.onclick = () => hideModuleOverlay();
    document.body.appendChild(overlay);

    const module = document.getElementById(`module-${moduleType}`);
    if (module) {
        module.classList.remove('hidden');
    }
}

function hideModule(moduleType) {
    document.getElementById(`module-${moduleType}`).classList.add('hidden');
    document.querySelector('.modal-overlay')?.remove();
}

function hideModuleOverlay() {
    document.querySelectorAll('.module').forEach(m => m.classList.add('hidden'));
    document.querySelector('.modal-overlay')?.remove();
}

// CALCULATORS
function berekenBreakEven() {
    const vk = parseFloat(document.getElementById('vk').value);
    const vark = parseFloat(document.getElementById('vark').value);
    const prijs = parseFloat(document.getElementById('prijs').value);

    const breakeven = vk / (prijs - vark);
    const resultaat = document.getElementById('resultaat-breakeven');

    resultaat.innerHTML = `
        <h5>Uitkomst:</h5>
        <p><strong>Break-even punt: ${breakeven.toFixed(0)} eenheden</strong></p>
        <p>Inkomsten: €${(breakeven * prijs).toFixed(2)}</p>
        <p>Kosten: €${(vk + (breakeven * vark)).toFixed(2)}</p>
        <p><strong>Winst: €0</strong></p>
    `;
    resultaat.classList.remove('hidden');
}

function berekenGroei() {
    const bnp1 = parseFloat(document.getElementById('bnp1').value);
    const prijs1 = parseFloat(document.getElementById('prijs1').value);
    const bnp2 = parseFloat(document.getElementById('bnp2').value);
    const prijs2 = parseFloat(document.getElementById('prijs2').value);

    const nominaleGroei = ((bnp2 - bnp1) / bnp1) * 100;
    const reeleBnp1 = (bnp1 / prijs1) * 100;
    const reeleBnp2 = (bnp2 / prijs2) * 100;
    const reeleGroei = ((reeleBnp2 - reeleBnp1) / reeleBnp1) * 100;
    const inflatie = ((prijs2 - prijs1) / prijs1) * 100;

    const resultaat = document.getElementById('resultaat-groei');
    resultaat.innerHTML = `
        <h5>Groeiberekeningen:</h5>
        <p><strong>Nominale Groei: ${nominaleGroei.toFixed(2)}%</strong></p>
        <p>Dit is de groei in geld (zonder prijsverandering in account)</p>
        <p style="margin-top: 1rem;"><strong>Inflatie: ${inflatie.toFixed(2)}%</strong></p>
        <p><strong>Reële Groei: ${reeleGroei.toFixed(2)}%</strong></p>
        <p>Dit is de "echte" groei (gecorrigeerd voor inflatie)</p>
        <p style="color: var(--secondary); margin-top: 1rem; font-weight: bold;">
            ⚡ Reële groei is relevant voor welvaart!
        </p>
    `;
    resultaat.classList.remove('hidden');
}

// SMOOTH SCROLLING
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// DARK MODE TOGGLE (optioneel)
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkmode', document.body.classList.contains('dark-mode'));
}

// FORM VALIDATION
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Bedankt voor je bericht! We nemen snel contact op.');
        form.reset();
    });
});

// PROGRESS TRACKER (optioneel)
function trackProgress(week) {
    const progress = parseInt(localStorage.getItem('progress') || 0);
    localStorage.setItem('progress', progress + 1);
    alert(`Progress opgeslagen! ${progress + 1}/6 weken compleet`);
}
