const scenarios = [
    {
        id: 1,
        narration: "L'Empire vous rappelle que vos machines sous Windows 10 arrivent en fin de support. Une nouvelle flotte d'ordinateurs est proposée, mais le coût des licences est exorbitant. Que faites-vous ? Le destin de votre village numérique réside dans cette première décision cruciale.",
        options: [
            {
                text: "Option A : On lance un atelier 'Reconditionnement' et on installe Linux sur toutes les machines fonctionnelles.",
                impact: { inclusif: 10, responsable: 10, durable: 10 }
            },
            {
                text: "Option B : On achète les nouvelles licences. Le budget du Village en prend un coup !",
                impact: { inclusif: -5, responsable: -10, durable: -10 }
            }
        ]
    },
    {
        id: 2,
        narration: "Une partie de vos élèves n'a pas accès à un ordinateur fiable à la maison. L'Inclusion Numérique est menacée. Comment agissez-vous pour garantir l'égalité des chances ?",
        options: [
            {
                text: "Option A : L'équipe élève-technicien livre des machines reconditionnées sous Linux aux familles en difficulté.",
                impact: { inclusif: 15, responsable: 5, durable: 10 }
            },
            {
                text: "Option B : On crée un planning pour les salles informatiques du CDI (solution limitée).",
                impact: { inclusif: 5, responsable: 0, durable: 0 }
            }
        ]
    },
    {
        id: 3,
        narration: "Le système de messagerie interne et de stockage de données est géré par un géant du web qui utilise les données à des fins commerciales. Que décidez-vous pour la Responsabilité et la souveraineté de vos données ?",
        options: [
            {
                text: "Option A : On migre vers des solutions libres et souveraines. Reprenez le contrôle de vos données !",
                impact: { inclusif: 5, responsable: 20, durable: 5 }
            },
            {
                text: "Option B : C'est pratique et tout le monde l'utilise. On laisse l'Empire gérer nos données.",
                impact: { inclusif: 0, responsable: -15, durable: 0 }
            }
        ]
    },
    {
        id: 4,
        narration: "La rentrée approche. Vous avez besoin de créer 150 comptes pour les nouveaux élèves. Le système propriétaire habituel est lent et demande des validations externes, centralisées par l'Empire. Que faites-vous ?",
        options: [
            {
                text: "Option A : Vous utilisez un annuaire et un outil de création de compte local et autonome (ex: LDAP/FreeIPA) qui vous donne le contrôle total.",
                impact: { inclusif: 5, responsable: 15, durable: 10 }
            },
            {
                text: "Option B : Vous passez la journée à cliquer et attendre la validation externe, renforçant la dépendance au service centralisé.",
                impact: { inclusif: -5, responsable: -10, durable: 0 }
            }
        ]
    },
    {
        id: 5,
        narration: "Vos collègues, habitués à l'environnement propriétaire, sont réticents à utiliser la nouvelle suite bureautique libre. L'inclusion de l'équipe est en jeu. Comment les convaincre ?",
        options: [
            {
                text: "Option A : Vous organisez des ateliers de co-construction et d'entraide, en valorisant l'autonomie et les retours d'expérience positifs.",
                impact: { inclusif: 15, responsable: 5, durable: 10 }
            },
            {
                text: "Option B : Vous autorisez l'utilisation des deux suites logicielles, créant une complexité inutile et des problèmes de compatibilité.",
                impact: { inclusif: 0, responsable: -5, durable: 0 }
            }
        ]
    },
    {
        id: 6,
        narration: "Pour les réunions à distance avec les parents ou d'autres établissements, une plateforme de visioconférence doit être choisie. Un Big Tech offre la gratuité... en échange des données.",
        options: [
            {
                text: "Option A : Vous optez pour une solution libre et hébergée localement ou par un service public (ex: Jitsi/BigBlueButton) pour protéger les données personnelles.",
                impact: { inclusif: 5, responsable: 15, durable: 10 }
            },
            {
                text: "Option B : Vous utilisez le service gratuit du Big Tech, car 'tout le monde le connaît'.",
                impact: { inclusif: -5, responsable: -10, durable: 0 }
            }
        ]
    },
    {
        id: 7,
        narration: "La salle informatique est pleine d'écrans et de périphériques qui fonctionnent, mais qui sont jugés 'trop vieux'. Une offre de renouvellement total est sur la table. Quelle approche Durable adoptez-vous ?",
        options: [
            {
                text: "Option A : Vous mettez en place un inventaire précis, un programme de maintenance interne et une démarche de don/réemploi avant d'envisager le rachat.",
                impact: { inclusif: 5, responsable: 10, durable: 15 }
            },
            {
                text: "Option B : Vous signez l'offre de renouvellement. Les anciens équipements finissent à la poubelle, sans audit préalable.",
                impact: { inclusif: 0, responsable: -5, durable: -15 }
            }
        ]
    },
    {
        id: 8,
        narration: "L'établissement reçoit une subvention pour organiser une semaine thématique. Le thème 'sobriété numérique' est suggéré. Comment l'intégrer aux usages quotidiens de l'école ?",
        options: [
            {
                text: "Option A : Mise en place d'un affichage de sensibilisation sur la consommation des équipements et création d'un groupe de travail pour optimiser les flux de données.",
                impact: { inclusif: 5, responsable: 10, durable: 15 }
            },
            {
                text: "Option B : Achat de quelques tablettes 'écolos' et organisation d'une conférence sans impact sur les pratiques réelles.",
                impact: { inclusif: 0, responsable: 5, durable: 0 }
            }
        ]
    },
    {
        id: 99,
        narration: "Félicitations, vous avez fait face à tous les défis majeurs ! Le Village NIRD a atteint sa pleine autonomie. Il est temps de vérifier votre score final de Résistance...",
        options: [
            {
                text: "Voir le Bilan Final de l'Établissement",
                impact: { inclusif: 0, responsable: 0, durable: 0 }
            }
        ]
    }
];

let currentScenarioIndex = 0;
let scores = {
    inclusif: 0,
    responsable: 0,
    durable: 0
};
let playerName = "Joueur"; 

const avatars = [
    { name: "Femme", image: "fille.png" },      
    { name: "Homme", image: "homme.png" },      
];
let currentAvatarIndex = 0; 

const narrationEl = document.getElementById('narration');
const optionsContainerEl = document.getElementById('options-container');
const resultAreaEl = document.getElementById('result-area');
const speakerNameEl = document.getElementById('speaker-name');
const splashScreen = document.getElementById('splash-screen');
const gameContent = document.getElementById('game-content');
const chosenAvatar = document.getElementById('chosen-avatar');
const avatarNameDisplay = document.getElementById('avatar-name');
const prevAvatarButton = document.getElementById('prev-avatar');
const nextAvatarButton = document.getElementById('next-avatar');
const pseudoInput = document.getElementById('pseudo-input');
const startGameButton = document.getElementById('start-game');

const playerControlMascotte = document.getElementById('player-control-mascotte');
const progressMenuEl = document.getElementById('progress-menu');
const controlAndMenuContainer = document.getElementById('control-and-menu-container'); 
const progressStatusInfoEl = document.getElementById('progress-status-info');
const totalScoreDisplayEl = document.getElementById('total-score-display');
const toggleMenuButton = document.getElementById('toggle-menu-button'); 

function updateJauges() {
    // S'assure que le score est entre 0 et 100
    for (const key in scores) {
        // Je laisse les scores se dépasser 100 pour que le score final soit cohérent,
        // mais je limite l'affichage des jauges à 100%
        const displayScore = Math.min(100, Math.max(0, scores[key]));

        const jaugeFill = document.querySelector(`#jauge-${key} .jauge-remplissage`);
        if (jaugeFill) {
            jaugeFill.style.width = displayScore + '%';
        }
    }
    updateControlPanel();
}

function updateControlPanel() {
    if (!progressStatusInfoEl) return;

    const MAX_SCENARIOS_DEFI = scenarios.length - 1; 
    const currentScenarioNumber = Math.min(currentScenarioIndex + 1, MAX_SCENARIOS_DEFI); 
    
    // Calcul du score total
    const MAX_POINTS_PER_SCENARIO = 30;
    const maxScoreTheorique = MAX_SCENARIOS_DEFI * MAX_POINTS_PER_SCENARIO; 
    
    const totalScore = scores.inclusif + scores.responsable + scores.durable;
    
    // Le pourcentage est basé sur le score total atteint par rapport au max
    const percentage = maxScoreTheorique > 0 ? Math.round((totalScore / maxScoreTheorique) * 100) : 0;
    
    // 1. Affichage du Scénario
    if (currentScenarioIndex < MAX_SCENARIOS_DEFI) {
          progressStatusInfoEl.innerHTML = `SCÉNARIO ACTUEL : ${currentScenarioNumber} / ${MAX_SCENARIOS_DEFI}`;
    } else {
          progressStatusInfoEl.innerHTML = `BILAN FINAL EN COURS`;
    }
    
    // 2. Affichage du Score Total
    if (totalScoreDisplayEl) {
        totalScoreDisplayEl.textContent = `Score Total : ${percentage}%`;
    }
}

function toggleProgressMenu() {
    // Met à jour les données juste avant d'ouvrir/fermer
    updateJauges(); 
    progressMenuEl.classList.toggle('open');
}


function displayScenario() {
    if (currentScenarioIndex >= scenarios.length) {
        displayResults();
        return;
    }

    const scenario = scenarios[currentScenarioIndex];

    speakerNameEl.textContent = "Léo"; 
    
    let currentNarration = scenario.narration;
    if (currentScenarioIndex === 0) {
        currentNarration = `Bienvenue, ${playerName}. ${currentNarration}`;
    }

    narrationEl.textContent = currentNarration;
    optionsContainerEl.innerHTML = '';

    scenario.options.forEach((option) => {
        const button = document.createElement('button');
        button.textContent = option.text;
        button.onclick = () => handleChoice(option.impact);
        optionsContainerEl.appendChild(button);
    });

    updateJauges(); 
}

function handleChoice(impact) {
    scores.inclusif += impact.inclusif || 0;
    scores.responsable += impact.responsable || 0;
    scores.durable += impact.durable || 0;

    currentScenarioIndex++;
    displayScenario();
}

function displayResults() {

    document.getElementById('dialogue-fixed-area').style.display = 'none'; 
    optionsContainerEl.style.display = 'none'; 

    if (controlAndMenuContainer) {
        controlAndMenuContainer.style.display = 'none'; 
    }
    progressMenuEl.style.display = 'none'; 
    resultAreaEl.style.display = 'block';
    
    updateJauges(); 

    // 3. Calculer le score final
    const totalScore = scores.inclusif + scores.responsable + scores.durable;
    const MAX_POINTS_PER_SCENARIO = 30;
    const MAX_SCENARIOS_DEFI = scenarios.length - 1; 
    const maxScoreTheorique = MAX_SCENARIOS_DEFI * MAX_POINTS_PER_SCENARIO; 
    const percentage = maxScoreTheorique > 0 ? Math.round((totalScore / maxScoreTheorique) * 100) : 0;

    // 4. Afficher le bilan
    const resultTextEl = document.getElementById('result-text');
    resultTextEl.innerHTML = `Votre village a atteint un score de Résistance de ${percentage}% !`;

    if (percentage > 85) {
        resultTextEl.innerHTML += `<p style="color: #00BFFF; font-weight: bold; text-shadow: 0 0 5px #00BFFF;">Félicitations, ${playerName} ! Vous êtes un villageois Numérique résistant et exemplaire. L'autonomie est acquise. Partagez votre modèle !</p>`;
    } else if (percentage > 50) {
        resultTextEl.innerHTML += `<p style="color: #4682B4; font-weight: bold;">Bonne progression, ${playerName} ! Vous avez franchi la moitié du chemin. Continuez à adopter le logiciel libre pour devenir totalement autonome.</p>`;
    } else {
        resultTextEl.innerHTML += `<p style="color: #FF0040; font-weight: bold; text-shadow: 0 0 5px #FF0040;">Attention, ${playerName} ! La dépendance est encore forte. Il est urgent d'agir. Consultez le site <a href="https://nird.forge.apps.education.fr/" target="_blank" style="color: #FF0040; text-decoration: underline;">NIRD</a> pour commencer le reconditionnement et la migration Linux.</p>`;
    }
}

function updateAvatarDisplay() {
    currentAvatarIndex = (currentAvatarIndex % avatars.length);

    const avatar = avatars[currentAvatarIndex];
    chosenAvatar.src = avatar.image;
    chosenAvatar.alt = "Avatar : " + avatar.name;
    avatarNameDisplay.textContent = avatar.name;
}
function goToPreviousAvatar() {
    currentAvatarIndex = (currentAvatarIndex - 1 + avatars.length) % avatars.length; 
    updateAvatarDisplay();
}
function goToNextAvatar() {
    currentAvatarIndex = (currentAvatarIndex + 1) % avatars.length; 
    updateAvatarDisplay();
}
function startGame() {
    let inputPseudo = pseudoInput.value.trim();

    if (inputPseudo === "") {
        playerName = "Héro(ïne)";
    } else {
        playerName = inputPseudo.substring(0, 12);
    }

    // 2. Mettre à jour l'AVATAR DU JOUEUR (mascotte de contrôle en haut à gauche)
    const selectedAvatar = avatars[currentAvatarIndex];
    playerControlMascotte.src = selectedAvatar.image;
    playerControlMascotte.alt = "Contrôleur de Progression: " + selectedAvatar.name;

    splashScreen.style.display = 'none';
    gameContent.style.display = 'block';
    
    displayScenario();
}
document.addEventListener('DOMContentLoaded', () => {
    
    // Initialisation
    if (gameContent) gameContent.style.display = 'none';
    if (splashScreen) splashScreen.style.display = 'block';

    updateAvatarDisplay(); 

    // Événements du Splash Screen
    if (prevAvatarButton) prevAvatarButton.addEventListener('click', goToPreviousAvatar);
    if (nextAvatarButton) nextAvatarButton.addEventListener('click', goToNextAvatar);
    if (startGameButton) startGameButton.addEventListener('click', startGame);

    if (pseudoInput) {
        pseudoInput.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                startGame();
            }
        });
    }
    
    // Événement du Menu de Progression (Le bouton flèche ouvre/ferme le menu)
    if (toggleMenuButton) toggleMenuButton.addEventListener('click', toggleProgressMenu);
});