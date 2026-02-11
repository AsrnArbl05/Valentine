
(async function checkForUpdates() {
    const currentVersion = "1.0";
    const versionUrl = "https://raw.githubusercontent.com/ivysone/Will-you-be-my-Valentine-/main/version.json"; 

    try {
        const response = await fetch(versionUrl);
        if (!response.ok) {
            console.warn("Versionsinformationen konnten nicht abgerufen werden.");
            return;
        }
        const data = await response.json();
        const latestVersion = data.version;
        const updateMessage = data.updateMessage;

        if (currentVersion !== latestVersion) {
            alert(updateMessage);
        } else {
            console.log("Du verwendest die neueste Version.");
        }
    } catch (error) {
        console.error("Fehler beim Prüfen auf Updates:", error);
    }
})();

const messages = [
    "Bist du dir sicher? 🥺",
    "Wirklich ganz sicher?? 💔",
    "Bist du dir absolut sicher? 😢",
    "Schatz, bitte... 🥹",
    "Denk nochmal drüber nach! 💭",
    "Wenn du nein sagst, werde ich sehr traurig sein... 😔",
    "Ich werde sehr sehr traurig sein... 💔",
    "Ich werde sehr sehr sehr traurig sein... 😭",
    "Ok gut, ich höre auf zu fragen... 🙁",
    "Nur Spaß! Sag bitte ja! ❤️✨"
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleYesClick() {
    window.location.href = "./yes_page.html";
}
