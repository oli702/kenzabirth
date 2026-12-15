/* =====================================================
   1. TES RÉGLAGES : c'est la partie à modifier
   ===================================================== */

// La liste des étapes de la visite.
// Pour ajouter une photo : copie une ligne, change le fichier et la légende.
// type : "photo" ou "video"
const ETAPES = [
  { type: "photo", fichier: "photos/photo1.jpg", legende: "Ton sourire et ta gentillesse illuminent les journées de ceux qui t’entourent.", secret: "LOG #01 — Ton sourire a un talent rare : rendre les journées plus lumineuses." },
  { type: "photo", fichier: "photos/photo2.jpg", legende: "Tu as cette belle énergie qui rend chaque moment plus joyeux.", secret: "EASTER EGG — Élégance, énergie et gentillesse : cette combinaison n’existe qu’en un seul exemplaire." },
  { type: "photo", fichier: "photos/photo3.jpg", legende: "Authentique, attentionnée et unique : tu es une personne qu’on n’oublie pas.", secret: "COMMIT #03 — Une amie comme toi, c’est une fonctionnalité essentielle. À ne surtout jamais supprimer." },
  { type: "video", fichier: "photos/video.mp4",  legende: "Un petit souvenir pour une journée qui t’appartient." }
];

const FILM = [
  {
    type: "photo",
    image: "photos/film-01.png",
    titre: "Le premier souvenir",
    legende: "On dirait que même dans tes pensées, les études te rattrapaient !"
  },
  {
    type: "jeu",
    titre: "Le grand mystère des études",
    question: "Qui t’a donc envoyé continuer les études, même ?",
    choix: ["Les études 😩", "Les vacances 😎", "Un peu des deux 😅"]
  },
  {
    type: "photo",
    image: "photos/film-02.png",
    titre: "Un instant en classe",
    legende: "Petit retour sur les années d’école. Reconnais-tu ce moment ?"
  },
  {
    type: "jeu",
    titre: "Défi d’observation",
    question: "Quelle couleur ressort le plus sur cette photo ?",
    choix: ["Bleu 💙", "Orange 🧡", "Violet 💜"],
    bonneReponse: 0
  },
  {
    type: "photo",
    image: "photos/film-03.png",
    titre: "La star du jour",
    legende: "Avec ces oreilles de chien, le filtre a trouvé sa muse. 🐶"
  },
  {
    type: "jeu",
    titre: "Choisis le titre du chapitre",
    question: "Quel titre donnerais-tu à cette photo ?",
    choix: ["La star du jour ✨", "Mission toutou 🐶", "Kenza, toujours unique 💜"]
  },
  {
    type: "photo",
    image: "photos/film-04.png",
    titre: "Un souvenir en noir et blanc",
    legende: "Le décor change, mais l’allure reste. Fin du petit film… la surprise continue !"
  }
];

/* =====================================================
   2. LE CODE : tu n'as pas besoin d'y toucher au début
   ===================================================== */

// On récupère les éléments de la page grâce à leur id
const ecrans = {
  identification: document.getElementById("ecran-identification"),
  filmIntro: document.getElementById("ecran-film-intro"),
  film: document.getElementById("ecran-film"),
  jeu: document.getElementById("ecran-jeu"),
  confirmation: document.getElementById("ecran-confirmation"),
  description: document.getElementById("ecran-description"),
  choix: document.getElementById("ecran-choix"),
  cadeau: document.getElementById("ecran-cadeau"),
  visite: document.getElementById("ecran-visite"),
  fin:    document.getElementById("ecran-fin")
};
const scene   = document.getElementById("scene");
const legende = document.getElementById("legende");
const boutonRetour  = document.getElementById("retour");
const boutonSuivant = document.getElementById("suivant");
const compteurEtape = document.getElementById("compteur-etape");
const barreProgression = document.getElementById("barre-progression");

// Cette variable retient où on en est (0 = première étape)
let etape = 0;
let etapeFilm = 0;
const souvenirsDecouverts = new Set();
let choixFinal = "";
let descriptionFinale = "";

// Affiche un seul écran et cache les autres
function montrerEcran(nom) {
  for (const cle in ecrans) {
    ecrans[cle].classList.toggle("visible", cle === nom);
  }
}

function afficherEtapeFilm(index) {
  etapeFilm = index;
  const chapitre = FILM[index];
  const contenu = document.getElementById("contenu-film");
  const continuer = document.getElementById("film-continuer");
  const statut = document.getElementById("statut-film");
  const titre = document.getElementById("titre-etape-film");

  contenu.replaceChildren();
  statut.textContent = "";
  continuer.disabled = chapitre.type === "jeu";
  continuer.innerHTML = index === FILM.length - 1
    ? "Continuer vers le mini-code <span>→</span>"
    : "Continuer <span>→</span>";

  titre.textContent = chapitre.titre;
  document.getElementById("compteur-film").textContent =
    String(index + 1).padStart(2, "0") + " / " + String(FILM.length).padStart(2, "0");
  document.getElementById("progression-film").style.width =
    ((index + 1) / FILM.length * 100) + "%";
  document.getElementById("film-precedent").hidden = index === 0;

  if (chapitre.type === "photo") {
    const image = document.createElement("img");
    image.className = "film-photo";
    image.src = chapitre.image;
    image.alt = chapitre.titre + " de Kenza";
    const legende = document.createElement("p");
    legende.className = "film-caption";
    legende.textContent = chapitre.legende;
    contenu.append(image, legende);
    return;
  }

  const jeu = document.createElement("div");
  jeu.className = "film-mini-game";
  const etiquette = document.createElement("p");
  etiquette.className = "film-game-label";
  etiquette.textContent = "MINI-JEU • " + String((index + 1) / 2).padStart(2, "0");
  const question = document.createElement("h3");
  question.textContent = chapitre.question;
  const choix = document.createElement("div");
  choix.className = "film-game-choices";

  chapitre.choix.forEach((libelle, choixIndex) => {
    const bouton = document.createElement("button");
    bouton.className = "film-choice";
    bouton.type = "button";
    bouton.textContent = libelle;
    bouton.addEventListener("click", () => {
      choix.querySelectorAll("button").forEach(option => {
        option.disabled = true;
        option.classList.toggle("is-selected", option === bouton);
      });
      continuer.disabled = false;
      statut.textContent = chapitre.bonneReponse === undefined
        ? "Réponse validée ! Le film continue…"
        : choixIndex === chapitre.bonneReponse
          ? "Bien vu ! Tu as l’œil. Le film continue…"
          : "Pas loin ! La bonne réponse était le bleu. Le film continue…";
    });
    choix.appendChild(bouton);
  });

  jeu.append(etiquette, question, choix);
  contenu.appendChild(jeu);
}

function terminerFilm() {
  montrerEcran("jeu");
  jouerSequence();
}

// Affiche l'étape numéro n (photo ou vidéo + légende)
function afficherEtape(n) {
  etape = n;
  const e = ETAPES[n];

  // On vide la scène, puis on crée le bon élément
  scene.innerHTML = "";
  const cadre = document.createElement("div");
  cadre.className = "cadre";

  let media;
  if (e.type === "photo") {
    media = document.createElement("img");
    media.src = e.fichier;
    media.alt = e.legende;
    cadre.appendChild(media);

    if (e.secret) {
      const boutonSecret = document.createElement("button");
      boutonSecret.className = "secret-trigger";
      boutonSecret.type = "button";
      boutonSecret.textContent = "⌕ Scanner ce souvenir";
      boutonSecret.setAttribute("aria-expanded", "false");

      const messageSecret = document.createElement("p");
      messageSecret.className = "secret-note";
      messageSecret.hidden = true;
      messageSecret.textContent = e.secret;

      boutonSecret.addEventListener("click", () => {
        messageSecret.hidden = !messageSecret.hidden;
        boutonSecret.setAttribute("aria-expanded", String(!messageSecret.hidden));
        boutonSecret.textContent = messageSecret.hidden ? "⌕ Scanner ce souvenir" : "Masquer le message";
        if (!messageSecret.hidden) souvenirsDecouverts.add(e.fichier);
      });

      cadre.append(boutonSecret, messageSecret);
    }
  } else {
    media = document.createElement("video");
    media.src = e.fichier;
    media.controls = true;    // boutons lecture/son
    media.muted = true;       // les navigateurs exigent le mode muet pour démarrer seul
    media.loop = true;
    media.autoplay = true;
    media.playsInline = true; // évite le plein écran forcé sur iPhone
  }

  if (e.type === "video") cadre.appendChild(media);
  scene.appendChild(cadre);
  legende.textContent = e.legende;
  compteurEtape.textContent = String(n + 1).padStart(2, "0") + " / " + String(ETAPES.length).padStart(2, "0");
  barreProgression.style.width = ((n + 1) / ETAPES.length * 100) + "%";

  // Cache "Retour" sur la première étape, adapte le texte du dernier bouton
  boutonRetour.hidden = (n === 0);
  boutonSuivant.innerHTML = (n === ETAPES.length - 1) ? "Terminer <span>✓</span>" : "Suivant <span>→</span>";
}

// ----- Ce qui se passe quand on clique -----

const formulaireIdentification = document.getElementById("form-identification");
const champPrenom = document.getElementById("prenom");
const champNom = document.getElementById("nom");
const champAge = document.getElementById("age");
const boutonsMemoire = Array.from(document.querySelectorAll(".memory-key"));
const boutonRejouerCode = document.getElementById("rejouer-code");
const boutonEntrerEspace = document.getElementById("entrer-espace");
const statutJeu = document.getElementById("statut-jeu");
const compteurJeu = document.getElementById("compteur-jeu");
const cartePersonnalisee = document.getElementById("carte-personnalisee");
const sequenceMemoire = Array.from({ length: 3 }, () => Math.floor(Math.random() * boutonsMemoire.length));
let indexSequence = 0;
let peutRepondre = false;
let ageSaisi = "";

[champPrenom, champNom].forEach(champ => {
  champ.addEventListener("input", () => champ.setCustomValidity(""));
});

formulaireIdentification.addEventListener("submit", event => {
  event.preventDefault();

  const prenom = champPrenom.value.trim();
  const nom = champNom.value.trim();
  const prenomAutorise = prenom.toLocaleLowerCase("fr-FR") === "kenza";
  const nomAutorise = nom.toLocaleLowerCase("fr-FR") === "bangaly";
  champPrenom.setCustomValidity(!prenom ? "Entre ton prénom." : prenomAutorise ? "" : "Ce profil n’est pas autorisé.");
  champNom.setCustomValidity(!nom ? "Entre ton nom." : nomAutorise ? "" : "Ce profil n’est pas autorisé.");
  if (!formulaireIdentification.reportValidity()) return;

  ageSaisi = champAge.value;
  montrerEcran("filmIntro");
});

document.getElementById("lancer-film").addEventListener("click", () => {
  afficherEtapeFilm(0);
  montrerEcran("film");
});
document.getElementById("passer-film-intro").addEventListener("click", terminerFilm);
document.getElementById("film-continuer").addEventListener("click", () => {
  if (etapeFilm < FILM.length - 1) {
    afficherEtapeFilm(etapeFilm + 1);
  } else {
    terminerFilm();
  }
});
document.getElementById("film-precedent").addEventListener("click", () => {
  if (etapeFilm > 0) afficherEtapeFilm(etapeFilm - 1);
});
document.getElementById("film-passer").addEventListener("click", terminerFilm);

function jouerSequence() {
  peutRepondre = false;
  indexSequence = 0;
  compteurJeu.textContent = "0 / " + sequenceMemoire.length;
  statutJeu.textContent = "Observe bien la séquence…";
  boutonRejouerCode.disabled = true;
  boutonsMemoire.forEach(bouton => {
    bouton.disabled = true;
    bouton.classList.remove("is-lit");
  });

  sequenceMemoire.forEach((symbole, index) => {
    window.setTimeout(() => {
      const bouton = boutonsMemoire[symbole];
      bouton.classList.add("is-lit");
      window.setTimeout(() => bouton.classList.remove("is-lit"), 420);
    }, 500 + index * 720);
  });

  window.setTimeout(() => {
    peutRepondre = true;
    boutonsMemoire.forEach(bouton => { bouton.disabled = false; });
    boutonRejouerCode.disabled = false;
    statutJeu.textContent = "À toi ! Reproduis la séquence.";
  }, 500 + sequenceMemoire.length * 720);
}

boutonRejouerCode.addEventListener("click", jouerSequence);

boutonsMemoire.forEach(bouton => {
  bouton.addEventListener("click", () => {
    if (!peutRepondre) return;

    bouton.classList.add("is-lit");
    window.setTimeout(() => bouton.classList.remove("is-lit"), 220);
    if (Number(bouton.dataset.key) !== sequenceMemoire[indexSequence]) {
      peutRepondre = false;
      boutonsMemoire.forEach(touche => { touche.disabled = true; });
      boutonRejouerCode.disabled = true;
      compteurJeu.textContent = "0 / " + sequenceMemoire.length;
      statutJeu.textContent = "Petit bug ! On réessaie…";
      window.setTimeout(jouerSequence, 850);
      return;
    }

    indexSequence += 1;
    compteurJeu.textContent = indexSequence + " / " + sequenceMemoire.length;
    if (indexSequence === sequenceMemoire.length) {
      peutRepondre = false;
      boutonsMemoire.forEach(touche => { touche.disabled = true; });
      boutonRejouerCode.disabled = true;
      boutonEntrerEspace.hidden = false;
      statutJeu.textContent = "Code validé ! Bien joué.";
      return;
    }
    statutJeu.textContent = "Bien joué… encore " + (sequenceMemoire.length - indexSequence) + " symbole(s).";
  });
});

function ouvrirAccueil() {
  const nomComplet = "Kenza Bangaly";
  const titreAccueil = document.getElementById("titre-cadeau");
  const nomAccueil = document.createElement("span");
  nomAccueil.textContent = nomComplet;
  titreAccueil.replaceChildren(
    document.createTextNode("Joyeux anniversaire,"),
    document.createElement("br"),
    nomAccueil
  );

  const titreFin = document.getElementById("titre-fin");
  const nomFinal = document.createElement("span");
  nomFinal.textContent = nomComplet;
  titreFin.replaceChildren(
    document.createTextNode("Joyeux anniversaire, "),
    nomFinal,
    document.createTextNode(" !")
  );
  document.getElementById("badge-anniversaire").textContent = "LEVEL " + ageSaisi + " UNLOCKED";
  document.querySelector(".app").classList.remove("awaiting-profile");
  document.getElementById("nom-projet").textContent = "birthday.exe";
  document.querySelector(".branch").textContent = "✳ special-release";
  document.title = "birthday.exe — Joyeux anniversaire, Kenza";
  montrerEcran("cadeau");
}

function actualiserCommit() {
  const resumeDescription = descriptionFinale.replace(/\s+/g, " ").trim();
  const sujet = choixFinal
    ? "priorité à " + choixFinal.toLocaleLowerCase("fr-FR")
    : resumeDescription
      ? "portrait : " + resumeDescription.slice(0, 72) + (resumeDescription.length > 72 ? "…" : "")
      : "amitié compilée avec soin";

  document.getElementById("commit-summary").textContent = sujet;
  document.getElementById("commit-age").textContent = ageSaisi + " ans";
  document.getElementById("commit-response").textContent = choixFinal || "portrait personnel";
  document.getElementById("commit-secrets").textContent = souvenirsDecouverts.size + " / " + ETAPES.filter(e => e.secret).length;
  document.getElementById("verdict-personnel").textContent = choixFinal === "L’amour"
    ? "Tu as choisi l’amour — et ça te ressemble : ta vraie force, c’est le cœur que tu mets dans tout ce que tu fais."
    : choixFinal === "L’argent"
      ? "Tu as choisi l’argent… mais ta vraie richesse, c’est d’être une personne aussi exceptionnelle."
      : "Tes mots sont maintenant gravés dans cette édition unique, créée rien que pour toi.";
  cartePersonnalisee.classList.remove("is-flipped");
  cartePersonnalisee.setAttribute("aria-pressed", "false");
}

cartePersonnalisee.addEventListener("click", () => {
  const retournee = cartePersonnalisee.classList.toggle("is-flipped");
  cartePersonnalisee.setAttribute("aria-pressed", String(retournee));
});

boutonEntrerEspace.addEventListener("click", () => montrerEcran("confirmation"));
document.getElementById("confirmer-oui").addEventListener("click", () => montrerEcran("choix"));
document.getElementById("confirmer-non").addEventListener("click", () => {
  montrerEcran("description");
  document.getElementById("description-personnelle").focus();
});

document.getElementById("choix-argent").addEventListener("click", () => choisirReponse("L’argent"));
document.getElementById("choix-amour").addEventListener("click", () => choisirReponse("L’amour"));

function choisirReponse(reponse) {
  choixFinal = reponse;
  document.getElementById("choix-argent").disabled = true;
  document.getElementById("choix-amour").disabled = true;
  document.getElementById("retour-choix").textContent = reponse + " : réponse enregistrée. On continue…";
  window.setTimeout(ouvrirAccueil, 900);
}

const formulaireDescription = document.getElementById("form-description");
const champDescription = document.getElementById("description-personnelle");
champDescription.addEventListener("input", () => {
  champDescription.setCustomValidity("");
  document.getElementById("compteur-description").textContent = champDescription.value.length + " / 500";
});

formulaireDescription.addEventListener("submit", event => {
  event.preventDefault();
  const description = champDescription.value.trim();
  champDescription.setCustomValidity(description ? "" : "Écris quelques mots avant de continuer.");
  if (!formulaireDescription.reportValidity()) return;

  descriptionFinale = description;
  const conclusion = document.getElementById("conclusion-personnelle");
  conclusion.textContent = descriptionFinale;
  conclusion.hidden = false;
  ouvrirAccueil();
});

document.getElementById("bouton-cadeau").addEventListener("click", () => {
  lancerConfettis();
  afficherEtape(0);
  montrerEcran("visite");
});

document.addEventListener("keydown", event => {
  if (event.key === "Enter" && ecrans.cadeau.classList.contains("visible") && event.target.tagName !== "BUTTON") {
    document.getElementById("bouton-cadeau").click();
  }
});

boutonSuivant.addEventListener("click", () => {
  if (etape < ETAPES.length - 1) {
    afficherEtape(etape + 1);
  } else {
    actualiserCommit();
    montrerEcran("fin");
    lancerConfettis();
  }
});

boutonRetour.addEventListener("click", () => {
  if (etape > 0) afficherEtape(etape - 1);
});

document.getElementById("revoir").addEventListener("click", () => {
  afficherEtape(0);
  montrerEcran("visite");
});

document.getElementById("encore").addEventListener("click", lancerConfettis);

/* =====================================================
   3. LES CONFETTIS (tu pourras les étudier plus tard)
   ===================================================== */

const toile = document.getElementById("confettis");
const pinceau = toile.getContext("2d");
const couleurs = ["#f27eaa", "#d0aeff", "#83e3b2", "#8cc9ff", "#f4ce79"];
let confettis = [];
let enCours = false;

function ajusterToile() {
  toile.width = window.innerWidth;
  toile.height = window.innerHeight;
}
ajusterToile();
window.addEventListener("resize", ajusterToile);

// Crée 140 confettis qui partent du centre dans toutes les directions
function lancerConfettis() {
  for (let i = 0; i < 140; i++) {
    const angle = Math.random() * Math.PI * 2;
    const vitesse = 6 + Math.random() * 10;
    confettis.push({
      x: toile.width / 2, y: toile.height * 0.45,
      vx: Math.cos(angle) * vitesse,
      vy: Math.sin(angle) * vitesse - 6,
      largeur: 6 + Math.random() * 7, hauteur: 4 + Math.random() * 6,
      rotation: Math.random() * 6, vitesseRotation: (Math.random() - 0.5) * 0.4,
      couleur: couleurs[i % couleurs.length],
      vie: 150 + Math.random() * 60
    });
  }
  if (!enCours) { enCours = true; animer(); }
}

// Boucle d'animation : déplace et dessine les confettis à chaque image
function animer() {
  pinceau.clearRect(0, 0, toile.width, toile.height);
  confettis = confettis.filter(c => c.vie > 0 && c.y < toile.height + 20);
  for (const c of confettis) {
    c.vy += 0.28;      // la gravité
    c.vx *= 0.99;      // un peu de frottement de l'air
    c.x += c.vx; c.y += c.vy;
    c.rotation += c.vitesseRotation;
    c.vie--;
    pinceau.save();
    pinceau.translate(c.x, c.y);
    pinceau.rotate(c.rotation);
    pinceau.fillStyle = c.couleur;
    pinceau.fillRect(-c.largeur / 2, -c.hauteur / 2, c.largeur, c.hauteur);
    pinceau.restore();
  }
  if (confettis.length) requestAnimationFrame(animer);
  else enCours = false;
}
