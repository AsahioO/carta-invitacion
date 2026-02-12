const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const questionScreen = document.getElementById('question-screen');
const successScreen = document.getElementById('success-screen');
const buttonsContainer = document.querySelector('.buttons-container');

// Frases que cambiarán en el botón NO
const noTexts = [
    "¿Segura?",
    "¡Piénsalo bien!",
    "¡No me hagas esto!",
    "¿Me vas a romper el corazón?",
    "¡Ándale di que sí!",
    "¡Por favorcito!",
    "No te dejaré dar click aquí jeje"
];
let textIndex = 0;
let yesScale = 1; // Escala inicial del botón SÍ
let noScale = 1; // Escala inicial del botón NO
let noClicks = 0;
const maxNoClicks = 4;

function getMaxYesScale() {
    return window.matchMedia('(max-width: 520px)').matches ? 4.5 : 3.5;
}

// Función para encoger el botón NO y crecer el botón SÍ
function moverBotonNo(incrementClick) {
    if (incrementClick) {
        noClicks += 1;
    }

    // Si ya se presionó 4 veces, no hacer nada más
    if (noClicks > maxNoClicks) {
        return;
    }

    // Cambiar el texto del botón NO cíclicamente
    noBtn.innerText = noTexts[textIndex];
    textIndex = (textIndex + 1) % noTexts.length;

    // HACER CRECER EL BOTÓN SÍ
    const maxYesScale = getMaxYesScale();
    yesScale = Math.min(yesScale + 0.35, maxYesScale);
    yesBtn.style.transform = `scale(${yesScale})`;

    // HACER MAS CHICO EL BOTÓN NO Y OCULTARLO A LOS 4 CLICS
    const remaining = Math.max(0, maxNoClicks - noClicks);
    noScale = Math.max(0.2, remaining / maxNoClicks);
    noBtn.style.transform = `scale(${noScale})`;
    noBtn.style.opacity = `${Math.max(0, remaining / maxNoClicks)}`;

    if (noClicks >= maxNoClicks) {
        noBtn.style.display = 'none';
    }
}

// Eventos para Celular (cuando intentan tocar la pantalla)
// Usamos 'click' pero prevenimos la acción real para que solo se mueva
noBtn.addEventListener('click', (e) => {
    e.preventDefault(); // Evita que realmente se haga click
    moverBotonNo(true);
});

// Qué pasa cuando al fin le dan al SÍ
yesBtn.addEventListener('click', () => {
    questionScreen.classList.add('hidden'); // Oculta la pregunta
    successScreen.classList.remove('hidden'); // Muestra la celebración
    
    // Opcional: Lanzar confeti (si quisieras añadir una librería externa)
    // Pero con el GIF de celebración basta.
});