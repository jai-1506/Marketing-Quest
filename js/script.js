// ================================
// Marketing Quest Game System
// ================================

// Player Object
let player = {
    name: "",
    xp: 0,
    lives: 3,
    level: 1,
    progress: 0,
    badge: "Beginner",
    completedLevels: []
};

// ================================
// Save Player
// ================================
function savePlayer() {
    localStorage.setItem("marketingQuest", JSON.stringify(player));
}

// ================================
// Load Player
// ================================
function loadPlayer() {

    const data = localStorage.getItem("marketingQuest");

    if (data) {
        player = JSON.parse(data);

        if (!player.completedLevels) {
            player.completedLevels = [];
        }
    }
}

// ================================
// Start Game
// ================================
async function startGame() {

    const input = document.getElementById("playerInput");

    if (!input) return;

    const name = input.value.trim();

    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    player = {
        name: name,
        xp: 0,
        lives: 3,
        level: 1,
        progress: 0,
        badge: "Beginner",
        completedLevels: []
    };

    savePlayer();

    try {

        const response = await fetch("http://localhost:5000/player", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(player)

        });

        const data = await response.json();

        console.log(data);

    } catch (err) {

        console.log("Backend not available.");

    }

    window.location.href = "dashboard.html";

}

// ================================
// Complete Level
// ================================
async function completeLevel(levelNumber) {

    loadPlayer();

    if (player.completedLevels.includes(levelNumber)) {
        return;
    }

    player.completedLevels.push(levelNumber);

    player.xp += 20;
    player.progress += 20;

    if (player.progress > 100) {
        player.progress = 100;
    }

    if (player.level < levelNumber + 1) {
        player.level = levelNumber + 1;
    }

    if (player.progress >= 100) {
        player.badge = "Marketing Master";
    }
    else if (player.progress >= 60) {
        player.badge = "Expert";
    }
    else if (player.progress >= 40) {
        player.badge = "Strategist";
    }
    else if (player.progress >= 20) {
        player.badge = "Explorer";
    }
    else {
        player.badge = "Beginner";
    }

    savePlayer();

    try {

        // Find Player
        const getResponse = await fetch(
            `http://localhost:5000/player/${player.name}`
        );

        if (getResponse.ok) {

            const dbPlayer = await getResponse.json();

            await fetch(
                `http://localhost:5000/player/${dbPlayer._id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(player)
                }
            );

        }

    } catch (err) {

        console.log("MongoDB update skipped.");

    }

}

// ================================
// Dashboard
// ================================
function updateDashboard() {

    loadPlayer();

    if (document.getElementById("playerName")) {
        document.getElementById("playerName").innerHTML =
            "Welcome, " + player.name + " 👋";
    }

    if (document.getElementById("xp")) {
        document.getElementById("xp").innerHTML = player.xp;
    }

    if (document.getElementById("level")) {
        document.getElementById("level").innerHTML = player.level;
    }

    if (document.getElementById("lives")) {
        document.getElementById("lives").innerHTML = player.lives;
    }

    if (document.getElementById("badge")) {
        document.getElementById("badge").innerHTML = player.badge;
    }

    if (document.getElementById("progressFill")) {

        document.getElementById("progressFill").style.width =
            player.progress + "%";

        document.getElementById("progressFill").innerHTML =
            player.progress + "%";

    }

}

// ================================
// Reset Game
// ================================
function resetGame() {

    if (confirm("Do you really want to reset your game?")) {

        localStorage.removeItem("marketingQuest");

        window.location.href = "index.html";

    }

}

// ================================
// Contact Form
// ================================
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        try {

            const response = await fetch(
                "http://localhost:5000/contact",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        name,
                        email,
                        message
                    })
                }
            );

            const data = await response.json();

            alert(data.message);

            contactForm.reset();

        } catch (err) {

            alert("Unable to connect to backend.");

        }

    });

}