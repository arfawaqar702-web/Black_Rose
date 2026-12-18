
// ======================================
// SORRY WORDS ON THE ROSE
// ======================================

const sorryLayer = document.getElementById("sorryLayer");

// Positions are percentages inside the rose image.

const positions = [
    [22, 18], [48, 12], [72, 20],
    [15, 32], [38, 28], [65, 32],
    [82, 38], [25, 44], [50, 42],
    [72, 48], [12, 55], [35, 58],
    [60, 60], [82, 62], [22, 72],
    [48, 75], [70, 77], [36, 85],
    [55, 22], [88, 50], [10, 42],
    [45, 50], [65, 16], [30, 65],
    [78, 28], [50, 88], [18, 82],
    [62, 40], [38, 18], [75, 65]
];

// Create every Sorry word.

positions.forEach((position, index) => {

    const word = document.createElement("span");

    word.className = "sorry-word";

    word.textContent = "SORRY";

    word.style.left = position[0] + "%";
    word.style.top = position[1] + "%";

    word.style.transform = "translate(-50%, -50%)";

    // Words start appearing after the rose starts blooming.

    word.style.animationDelay =
        (4.5 + index * 0.18) + "s";

    sorryLayer.appendChild(word);

});


// ======================================
// BACKGROUND STARS
// ======================================

const stars = document.getElementById("stars");

for (let i = 0; i < 45; i++) {

    const star = document.createElement("span");

    star.className = "star";
    star.textContent = "✦";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.fontSize =
        (5 + Math.random() * 9) + "px";

    star.style.animationDelay =
        Math.random() * 3 + "s";

    stars.appendChild(star);

}


// ======================================
// CONSOLE MESSAGE
// ======================================

console.log("A black rose for Abdullah 🖤");
console.log("Every petal carries a SORRY.");
