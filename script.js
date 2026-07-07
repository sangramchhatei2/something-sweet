// ==============================
// Typing Animation
// ==============================

const lines = [
    "Initializing Birthday Protocol...",
    "Loading Database of cute people...",
    "Finding Birthday Girl...",
    "Scanning... ██████████ 100%",
    "",
    "Target Found ✅",
    "",
    "Name : Shweta Suman Tiwari",
    "Status :Cuteness Overloaded 🐱"
];

const typingText = document.getElementById("typingText");
const continueBtn = document.getElementById("continueBtn");

let currentLine = 0;

function typeLines() {

    if (currentLine < lines.length) {

        typingText.innerHTML += lines[currentLine] + "\n";

        currentLine++;

        setTimeout(typeLines, 700);

    } else {

        continueBtn.style.display = "inline-block";

    }

}

typeLines();


// ==============================
// Screen Change
// ==============================

const screen1 = document.getElementById("screen1");
const screen2 = document.getElementById("screen2");
const screen3 = document.getElementById("screen3");
const screen4 = document.getElementById("screen4");
const screen5 = document.getElementById("screen5");
const screen6 = document.getElementById("screen6");

continueBtn.addEventListener("click", () => {

    screen1.classList.remove("active");

    screen2.classList.add("active");

});


// ==============================
// Identity Buttons
// ==============================

const shwetaBtn = document.getElementById("shwetaBtn");
const potatoBtn = document.getElementById("potatoBtn");

let potatoClicked = false;

// ==============================
// Potato Button (Desktop + Mobile)
// ==============================

potatoBtn.addEventListener("click", () => {

    potatoBtn.innerText = "No, you're not 😂";

    potatoClicked = true;

    movePotato();

});


// Desktop (Mouse Hover)

potatoBtn.addEventListener("mouseenter", () => {

    if (potatoClicked) {

        movePotato();

    }

});


// Mobile (Finger Touch)

potatoBtn.addEventListener("touchstart", (e) => {

    if (potatoClicked) {

        e.preventDefault();

        movePotato();

    }

});

function movePotato() {

    const area = document.querySelector(".button-area");

    const maxX = area.clientWidth - potatoBtn.offsetWidth;

    const maxY = area.clientHeight - potatoBtn.offsetHeight;

    const randomX = Math.random() * maxX;

    const randomY = Math.random() * maxY;

    potatoBtn.style.left = randomX + "px";
    potatoBtn.style.top = randomY + "px";

    potatoBtn.style.transform = "none";

}


// ==============================
// I'm Shweta
// ==============================

shwetaBtn.addEventListener("click", () => {

    screen2.classList.remove("active");

    screen3.classList.add("active");

});
// ==============================
// Gift Box
// ==============================

const giftBox = document.getElementById("giftBox");
const giftContent = document.getElementById("giftContent");
const nextGift = document.getElementById("nextGift");

giftBox.addEventListener("click", () => {

    giftBox.style.display = "none";
    giftContent.style.display = "block";

});

nextGift.addEventListener("click", () => {

    screen3.classList.remove("active");
    screen4.classList.add("active");

});
// ==============================
// Cake Ceremony
// ==============================

const candles = document.querySelectorAll(".candle");

const cakeMessage = document.getElementById("cakeMessage");

const cakeContinue = document.getElementById("cakeContinue");

let blownCandles = 0;

candles.forEach(candle => {

    candle.addEventListener("click", () => {

        if(candle.innerText === "🕯️"){

            candle.innerText = "💨";

            blownCandles++;

        }

        if(blownCandles === 3){

            cakeMessage.innerText = "🎉 Yay! Happy Birthday! 🥳";

            cakeContinue.style.display = "inline-block";

        }

    });

});

cakeContinue.addEventListener("click", () => {

    screen4.classList.remove("active");

    screen5.classList.add("active");

});
// ==============================
// Screen 5 - Birthday Letter
// ==============================

const openLetter = document.getElementById("openLetter");
const envelope = document.getElementById("envelope");

const letterBox = document.getElementById("letterBox");
const letterText = document.getElementById("letterText");

const letterContinue = document.getElementById("letterContinue");

const letterLines = [

"Dear Shweta, ❤️",
"",
"Happy Birthday!",
"",
"I know I couldn't be there",
"in person to celebrate...🤧",
"",
"So I made this little",
"corner of the internet just for you. 😊",
"",
"I hope it made you smile.",
"",
"Sorry I couldn't give you something",
"but I promise I'll give all my love and loyality to you. 😊",
"",
"And don't worry...",
"",
"The best surprise",
"is I'll always pray for your success and happiness. ☺️",
"I love you so much, and I hope you have the best birthday ever! 😊",

];

let currentLetterLine = 0;

function typeLetter(){

    if(currentLetterLine < letterLines.length){

        letterText.innerHTML += letterLines[currentLetterLine] + "<br>";

        currentLetterLine++;

        setTimeout(typeLetter, 400);

    }

    else{

        letterContinue.style.display = "inline-block";

    }

}

openLetter.addEventListener("click", ()=>{

    envelope.style.display="none";

    openLetter.style.display="none";

    letterBox.style.display="block";

    typeLetter();

});

letterContinue.addEventListener("click", ()=>{

    screen5.classList.remove("active");

    screen6.classList.add("active");

});
// ==============================
// Memory Wall
// ==============================

const memoryPhotos = document.querySelectorAll(".memoryPhoto");

const imageViewer = document.getElementById("imageViewer");

const viewerImage = document.getElementById("viewerImage");

memoryPhotos.forEach(photo => {

    photo.addEventListener("click", () => {

        viewerImage.src = photo.src;

        imageViewer.style.display = "flex";

    });

});

imageViewer.addEventListener("click", () => {

    imageViewer.style.display = "none";

});