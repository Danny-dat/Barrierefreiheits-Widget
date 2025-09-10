document.addEventListener("DOMContentLoaded", () => {
    // --- Widget-Elemente initialisieren ---
    const accessibilityWidget = document.querySelector('.accessibility-widget');
    if (!accessibilityWidget) {
        console.error("Barrierefreiheits-Widget nicht im HTML gefunden.");
        return;
    }
    const accessibilityToggle = accessibilityWidget.querySelector('.accessibility-toggle');
    const speakButton = accessibilityWidget.querySelector("#acc-speak");
    const voiceSelectorContainer = accessibilityWidget.querySelector(".voice-selector");
    const contrastButton = accessibilityWidget.querySelector("#acc-contrast");
    const increaseTextButton = accessibilityWidget.querySelector("#acc-increase-text");
    const decreaseTextButton = accessibilityWidget.querySelector("#acc-decrease-text");
    
    // --- Globale Elemente der Host-Seite ---
    const allSnapSections = document.querySelectorAll(".snap-section"); // Erwartet, dass die Ziel-Seite diese Klasse nutzt
    const body = document.body;
    const root = document.documentElement;

    // --- Zustandsvariablen ---
    let currentVisibleSection = allSnapSections.length > 0 ? allSnapSections[0] : body;
    let voices = [];
    let selectedVoiceName = '';
    let utteranceQueue = [];
    let currentlySpeakingElement = null;

    // --- Widget-Menü-Logik ---
    accessibilityToggle.addEventListener('click', (event) => {
        event.stopPropagation();
        accessibilityWidget.classList.toggle('open');
    });
    document.addEventListener('click', (event) => {
        if (!accessibilityWidget.contains(event.target)) {
            accessibilityWidget.classList.remove('open');
        }
    });

    // --- Sektionen-Erkennung ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                currentVisibleSection = entry.target;
            }
        });
    }, { threshold: 0.5 });
    if (allSnapSections.length > 0) {
        allSnapSections.forEach(section => observer.observe(section));
    }

    // --- Stimmenerkennung & -auswahl ---
    function getVoices() {
        voices = speechSynthesis.getVoices();
        updateVoiceSelector();
    }
    
    function updateVoiceSelector() {
        if (!voiceSelectorContainer) return;
        voiceSelectorContainer.innerHTML = '';
        const currentLang = document.documentElement.lang;
        let langVoices = voices.filter(voice => voice.lang.startsWith(currentLang));

        if (currentLang === 'de') {
            langVoices = langVoices.filter(voice => 
                !voice.name.toLowerCase().includes('hedda') && 
                !voice.name.toLowerCase().includes('katja')
            );
        }

        if (langVoices.length === 0) {
            voiceSelectorContainer.innerHTML = '<span style="font-size: 0.8rem; color: #ccc;">Keine Stimmen</span>';
            return;
        }

        selectedVoiceName = langVoices[0].name;

        langVoices.forEach((voice, index) => {
            const button = document.createElement('button');
            button.textContent = voice.name.replace(/Microsoft|Google|Desktop|Online|Service/g, '').replace(/\(.+\)/, '').trim();
            if (!button.textContent) button.textContent = `Stimme ${index + 1}`;
            button.dataset.voiceName = voice.name;

            if (index === 0) button.classList.add('active');

            button.addEventListener('click', (event) => {
                event.stopPropagation();
                selectedVoiceName = button.dataset.voiceName;
                voiceSelectorContainer.querySelectorAll('button').forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
            });

            voiceSelectorContainer.appendChild(button);
        });
    }

    getVoices();
    if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = getVoices;
    }

    // --- Vorlesefunktion (Queue-System) ---
    function speakNextInQueue() {
        if (currentlySpeakingElement) currentlySpeakingElement.classList.remove('speaking-highlight');
        if (utteranceQueue.length === 0) return;

        const {utterance, element} = utteranceQueue.shift();
        
        utterance.onstart = () => {
            currentlySpeakingElement = element;
            element.classList.add('speaking-highlight');
        };
        utterance.onend = speakNextInQueue;
        utterance.onerror = (e) => {
            if (e.error !== 'interrupted') {
                console.error("Fehler bei Sprachausgabe:", e);
            }
            if (currentlySpeakingElement) currentlySpeakingElement.classList.remove('speaking-highlight');
            utteranceQueue = []; 
        };
        
        speechSynthesis.speak(utterance);
    }

    if (speakButton && 'speechSynthesis' in window) {
        speakButton.addEventListener("click", (event) => {
            event.stopPropagation();
            if (speechSynthesis.speaking) {
                utteranceQueue = [];
                speechSynthesis.cancel(); 
                if (currentlySpeakingElement) currentlySpeakingElement.classList.remove('speaking-highlight');
                return;
            }

            const activeLang = document.documentElement.lang || "de";
            const contentElements = currentVisibleSection.querySelectorAll(`h1, h2, h3, p, li`);
            utteranceQueue = [];
            const selectedVoice = voices.find(voice => voice.name === selectedVoiceName);

            contentElements.forEach(el => {
                const text = el.innerText;
                if (text && text.trim() !== '') {
                     const utterance = new SpeechSynthesisUtterance(text);
                     if (selectedVoice) utterance.voice = selectedVoice;
                     utterance.lang = activeLang;
                     utteranceQueue.push({utterance, element: el});
                }
            });
            
            if (utteranceQueue.length > 0) speakNextInQueue();
        });
    }

    // --- Kontrast-Funktion ---
    if (contrastButton) {
        contrastButton.addEventListener("click", (e) => { 
            e.stopPropagation();
            body.classList.toggle("high-contrast");
        });
    }

    // --- Schriftgrößen-Funktion ---
    let textSizeLevel = 0;
    const textLevels = ['', 'text-large', 'text-xl'];
    const applyTextSize = () => {
        const classesToRemove = textLevels.filter(cls => cls);
        root.classList.remove(...classesToRemove);
        if (textLevels[textSizeLevel]) root.classList.add(textLevels[textSizeLevel]);
    };
    if (increaseTextButton) {
        increaseTextButton.addEventListener("click", (e) => {
            e.stopPropagation();
            if (textSizeLevel < textLevels.length - 1) { textSizeLevel++; applyTextSize(); }
        });
    }
    if (decreaseTextButton) {
        decreaseTextButton.addEventListener("click", (e) => {
            e.stopPropagation();
            if (textSizeLevel > 0) { textSizeLevel--; applyTextSize(); }
        });
    }
});
Barrierefreiheits-Widget entwickelt in Kollaboration mit Danny Focke.