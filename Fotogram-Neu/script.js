//Arrays mit Bildern und Beschreibung
let myImgs = [
    'copenhagen.jpg',
    'copenhagen-meerjungfrau.jpg',
    'oresund-brücke.jpg',
    'malmö-hafen.jpg',
    'turning-torso-malmö.jpg',
    'helsingborg-meer.jpg',
    'helsingborg-rathaus.jpg',
    'Kirche-göteborg.jpg',
    'tram-göteborg.jpg',
    'see-schweden.jpg',
    'natur-schweden.jpg',
    'angeln-in-schweden.jpeg',
    'sitzplatz-ferienunterkunft.jpeg',
    'wasserfall-schweden.jpg',
];

let myDescr = [
    'Der Hafen in Copenhagen',
    'Meerjungfrau Statue in Copenhagen',
    'Die Öresundbrücke',
    'Der Hafen in Malmö',
    'Die Turning Torso in Malmö',
    'Am Meer in Helsingborg',
    'Das schöne Rathaus in Helsingborg',
    'Christliche Kirche in Göteborg',
    'Die Tram in der Innenstadt in Göteborg',
    'Dämmerung an einem See in Schweden',
    'Natur Fluss in den Wäldern Schwedens',
    'Angelausflug an einem Seen in Schweden',
    'Gemütlicher Sitzplatz in der Ferienunterkunft',
    'Panorama eines Wasserfalls in Mittel-Schweden',
]


console.table (myImgs);

//DOM Elemente

let dialogIndex = 0;
let container = document.getElementById("imgContent");
let lightbox = document.getElementById("lightbox");
let dialogImge = document.getElementById("dialogImage");
let imgCaption = document.getElementById("imgCaption");
let currentIndex = 0; //aktuelles Bild im Dialog wird sich gemerkt. 


function init () {
    generateImgs();
}

//Bilder werden beim Laden der Seite ins HTML geladen
//WCAG bedienung mit Tab, Enter und Maus
function generateImgs() {
    for (let i = 0; i < myImgs.length; i++) {
        container.innerHTML +=
        `
        <img tabindex="0" src="./img/${myImgs[i]}"
        alt="${dialogIndex}" 
        onclick="openDialog(${i})" 
        onkeydown="openDialogEnter(event, ${i})"
        >
        `;
    }
}

function setFocusOnTop(){
    const elemRef = document.getElementById("focusShift");
    elemRef.focus();
}

//Dialog öffnen
function openDialog(i) {
    currentIndex = i;
    updateDialog();
    lightbox.showModal();
    lightbox.addEventListener("keydown", keydown);
    document.body.style.overflow = "hidden"; 
}

//Bild und Beschreibung werden aus den Arrays genommen
function getImageData(i) {
    return {
        src: myImgs[i],
        descr: myDescr[i]
    };
}

//Das Bild wird aktualisiert und eine Beschriftung hinzugefügt
function updateDialog() {
    const data = getImageData(currentIndex);
    dialogImge.src = "./img/" + data.src;
    imgCaption.textContent = data.descr;
}

//Dialog schließen 
function closeDialog() {
    lightbox.close();
    lightbox.removeEventListener("keydown", keydown);
    imgCaption.textContent = "";
    document.body.style.overflow = "";
}

//Event-Bubbling
function bodyClick(event){
    event.stopPropagation();
}

//Bilder Navigation
function nextImage() {
    currentIndex = (currentIndex + 1) % myImgs.length;
    updateDialog();
}

function prevImage() {
    currentIndex = (currentIndex - 1 + myImgs.length) % myImgs.length;
    updateDialog();
}

//Dialog mit ENTER öffnen
function openDialogEnter(e, i) {
    if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        e.stopPropagation();    
        openDialog(i);
    }
}

//Dialog mit Pfeiltasten Navigieren
function keydown(e) {
    if (e.key === "ArrowRight") {
        nextImage ();
    }

    if (e.key === "ArrowLeft") {
       prevImage ();
    }
}