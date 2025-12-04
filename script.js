const catStack = document.getElementById("cat-stack");
const summary = document.getElementById("summary");
const likedCount = document.getElementById("liked-count");
const likedCatsContainer = document.getElementById("liked-cats");

const btnLike = document.getElementById("like");
const btnNope = document.getElementById("nope");

let cats = [];
let likedCats = [];
let currentIndex = 0;
let totalCats = 20;
let loadedImages = 0;

// ==============================
// PRELOAD FAST CAT IMAGES
// ==============================
function preloadCats() {
    for (let i = 0; i < totalCats; i++) {
        const url = `https://cataas.com/cat?width=400&height=500&random=${i}`;
        const img = new Image();
        img.src = url;

        img.onload = () => addCat(i, url);
        img.onerror = () => addCat(i, "https://placekitten.com/400/500");
    }
}

function addCat(i, url) {
    cats[i] = url;
    loadedImages++;
    if (loadedImages === totalCats) showNextCat();
}

preloadCats();

// ==============================
// SHOW NEXT CAT
// ==============================
function showNextCat() {
    if (currentIndex >= cats.length) {
        showSummary();
        return;
    }

    const card = document.createElement("div");
    card.classList.add("cat-card");
    card.style.backgroundImage = `url(${cats[currentIndex]})`;

    catStack.innerHTML = "";
    catStack.appendChild(card);

    enableSwipe(card);
}

// ==============================
// SUMMARY
// ==============================
function showSummary() {
    catStack.innerHTML = "";
    summary.classList.remove("hidden");
    likedCount.textContent = likedCats.length;

    likedCatsContainer.innerHTML = "";
    likedCats.forEach(url => {
        const img = document.createElement("img");
        img.src = url;
        likedCatsContainer.appendChild(img);
    });
}

// ==============================
// SUPER-SMOOTH SWIPE SYSTEM
// ==============================
function enableSwipe(card) {
    let startX = 0;
    let currentX = 0;
    let dragging = false;
    const threshold = 80;

    function pointerDown(e) {
        dragging = true;
        startX = getX(e);
        card.style.transition = "none";
    }

    function pointerMove(e) {
        if (!dragging) return;

        currentX = getX(e);
        const dx = currentX - startX;

        card.style.transform = `translate3d(${dx}px, 0, 0) rotate(${dx * 0.05}deg)`;
    }

    function pointerUp() {
        if (!dragging) return;
        dragging = false;

        const dx = currentX - startX;

        if (dx > threshold) {
            likeCard(card);
        } else if (dx < -threshold) {
            nopeCard(card);
        } else {
            // Snap back
            card.style.transition = "0.25s ease";
            card.style.transform = "translate3d(0,0,0) rotate(0)";
        }
    }

    // POINTER EVENTS (desktop + mobile)
    card.addEventListener("mousedown", pointerDown);
    card.addEventListener("touchstart", pointerDown);

    card.addEventListener("mousemove", pointerMove);
    card.addEventListener("touchmove", pointerMove);

    card.addEventListener("mouseup", pointerUp);
    card.addEventListener("mouseleave", pointerUp);
    card.addEventListener("touchend", pointerUp);
    card.addEventListener("touchcancel", pointerUp);
}

function getX(e) {
    return e.touches ? e.touches[0].clientX : e.clientX;
}

// ==============================
// BUTTONS
// ==============================
btnLike.addEventListener("click", () => {
    likeCard(document.querySelector(".cat-card"));
});

btnNope.addEventListener("click", () => {
    nopeCard(document.querySelector(".cat-card"));
});

// ==============================
// ANIMATION
// ==============================
function likeCard(card) {
    likedCats.push(cats[currentIndex]);
    animate(card, 350, 25);
}

function nopeCard(card) {
    animate(card, -350, -25);
}

function animate(card, x, angle) {
    card.style.transition = "0.25s ease";
    card.style.transform = `translate3d(${x}px, 0, 0) rotate(${angle}deg)`;

    setTimeout(() => {
        currentIndex++;
        showNextCat();
    }, 250);
}
