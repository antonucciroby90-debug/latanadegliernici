// =========================================================
// PANNELLO DI CONTROLLO: Modifica qui testi, foto e offerte
// =========================================================

const NUMERO_WHATSAPP = "393332243179";

// 1. LE DUE CAMERE AI PIANI SUPERIORI
const datiCamere = [
    {
        nome: "Camera del Borgo (1° Piano)",
        livello: "Primo Piano • Bagno Privato",
        breve: "Camera matrimoniale intima al primo piano con dettagli in pietra viva e bagno riservato.",
        descrizione: "Raggiungibile tramite la scala interna indipendente dall'ingresso comune, questa camera unisce il fascino della pietra viva e dei toni caldi terracotta a un bagno privato completo di ogni comfort.",
        dotazioni: "✦ Letto matrimoniale • ✦ Bagno privato • ✦ Riscaldamento autonomo • ✦ Wi-Fi • ✦ TV",
        foto: [
            "1_A.jpg",
            "1_B.jpg",
            "1_C.jpg",
            "1_D.jpg",
            "1_E.jpg",
            "1_F.jpg"
        ]
    },
    {
        nome: "Camera della Torre (2° Piano)",
        livello: "Secondo Piano • Bagno in Camera",
        breve: "Camera luminosa e riservata all'ultimo livello della dimora con bagno in camera.",
        descrizione: "Situata al secondo piano della casa, regala silenzio assoluto e tutta l'atmosfera delle dimore storiche di Vico nel Lazio. Dotata di bagno in camera e vista sui tetti del centro storico.",
        dotazioni: "✦ Letto matrimoniale • ✦ Bagno in camera • ✦ Wi-Fi gratuito • ✦ Set cortesia • ✦ TV",
        foto: [
            "2_A.JPG",
            "2_B.JPG",
            "2_C.JPG",
            "2_D.JPG",
            "2_E.JPG"
        ]
    }
];

// 2. OFFERTE E PACCHETTI (Le offerte con scadenza passata spariscono da sole)
const datiOfferte = [
    {
        titolo: "Weekend nel Borgo Medievale",
        descrizione: "2 notti per 2 persone tra i vicoli storici di Vico nel Lazio, con colazione inclusa e uso della cucina comune.",
        prezzo: "130 € a coppia",
        scadenza: "2027-05-31" // Formato AAAA-MM-GG
    },
    {
        titolo: "Speciale Cammino di San Benedetto",
        descrizione: "Tariffa dedicata ai pellegrini e camminatori muniti di credenziale. Riposo rigenerante e colazione energetica.",
        prezzo: "Tariffa dedicata",
        scadenza: "2027-10-31"
    }
];

// =========================================================
// LOGICA DEL SITO (Non serve modificare nulla qui sotto)
// =========================================================

// Imposta data minima di oggi nei campi Check-in / Check-out
const oggiISO = new Date().toISOString().split('T')[0];
const inputCheckin = document.getElementById('checkin');
const inputCheckout = document.getElementById('checkout');
if (inputCheckin && inputCheckout) {
    inputCheckin.min = oggiISO;
    inputCheckout.min = oggiISO;
}

// Invia richiesta disponibilità su WhatsApp dalla barra superiore
function inviaRichiestaDisponibilita(event) {
    event.preventDefault();
    const ci = inputCheckin.value.split('-').reverse().join('/');
    const co = inputCheckout.value.split('-').reverse().join('/');
    const ospiti = document.getElementById('ospiti').value;
    const testo = encodeURIComponent(`Ciao! Vorrei verificare la disponibilità a La Tana degli Ernici dal ${ci} al ${co} per ${ospiti}.`);
    window.open(`https://wa.me/${NUMERO_WHATSAPP}?text=${testo}`, '_blank');
}

// Stampa le 2 camere
const boxCamere = document.getElementById('contenitore-camere');
datiCamere.forEach((cam, index) => {
    boxCamere.innerHTML += `
        <div class="card-camera">
            <img src="${cam.foto[0]}" alt="${cam.nome}">
            <div class="card-camera-body">
                <span class="badge">${cam.livello}</span>
                <h3>${cam.nome}</h3>
                <p style="color: var(--testo-chiaro);">${cam.breve}</p>
                <button class="btn btn-camera" onclick="apriCamera(${index})">Scopri la camera e le foto</button>
            </div>
        </div>
    `;
});

// Gestione Modale Camera
function apriCamera(i) {
    const cam = datiCamere[i];
    document.getElementById('m-livello').innerText = cam.livello;
    document.getElementById('m-titolo').innerText = cam.nome;
    document.getElementById('m-descrizione').innerText = cam.descrizione;
    document.getElementById('m-dotazioni').innerText = cam.dotazioni;
    document.getElementById('m-foto-grande').src = cam.foto[0];

    const minBox = document.getElementById('m-miniature');
    minBox.innerHTML = '';
    cam.foto.forEach((url, idx) => {
        minBox.innerHTML += `<img src="${url}" class="${idx === 0 ? 'selezionata' : ''}" onclick="cambiaFotoCamera(this, '${url}')">`;
    });

    const msg = encodeURIComponent(`Ciao! Vorrei informazioni sulla disponibilità per "${cam.nome}" a La Tana degli Ernici.`);
    document.getElementById('m-wa-link').href = `https://wa.me/${NUMERO_WHATSAPP}?text=${msg}`;
    document.getElementById('modal-camera').classList.add('attivo');
}

function cambiaFotoCamera(el, url) {
    document.getElementById('m-foto-grande').src = url;
    document.querySelectorAll('#m-miniature img').forEach(img => img.classList.remove('selezionata'));
    el.classList.add('selezionata');
}

function chiudiCamera() {
    document.getElementById('modal-camera').classList.remove('attivo');
}

// Stampa le Offerte valide
const boxOfferte = document.getElementById('contenitore-offerte');
datiOfferte.forEach(o => {
    if (o.scadenza >= oggiISO) {
        const dataIt = o.scadenza.split('-').reverse().join('/');
        const msg = encodeURIComponent(`Ciao! Vorrei informazioni sull'offerta "${o.titolo}" a La Tana degli Ernici.`);
        boxOfferte.innerHTML += `
            <div class="card-offerta">
                <div>
                    <span class="badge">Valida fino al ${dataIt}</span>
                    <h3 style="margin-bottom: 10px;">${o.titolo}</h3>
                    <p style="color: var(--testo-chiaro);">${o.descrizione}</p>
                </div>
                <div>
                    <div class="prezzo">${o.prezzo}</div>
                    <a href="https://wa.me/${NUMERO_WHATSAPP}?text=${msg}" class="btn btn-wa" style="width:100%; text-align:center;" target="_blank">Richiedi su WhatsApp</a>
                </div>
            </div>
        `;
    }
});
