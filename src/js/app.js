const tableaux = {
  0: {
    titre: "Les Apôtres du Gala",
    auteur: "Collectif Anonyme (très probablement eux-mêmes)",
    annee: "Vers 2026",
    technique: "Huile sur toile",
    dimensions: "65 × 92 cm",
    description: "Les Apôtres du Gala représente un groupe inséparable, connu pour apparaître systématiquement à chaque événement… parfois même avant qu’il ne commence officiellement.À travers une composition dynamique et des couleurs éclatées, l’œuvre capture l’énergie brute de ces individus dont la mission semble claire : être présents, visibles, et surtout, impossibles à ignorer. Leurs expressions et postures traduisent une forme de spontanéité maîtrisée, oscillant entre élégance et chaos organisé.Les lunettes en forme de cœur, récurrentes dans la scène, symbolisent une vision commune : voir chaque événement comme une opportunité d’ajouter du peps, du bruit, et potentiellement quelques décisions discutables."
  },
  1: {
    titre: "Aimer ou ne pas Aimer",
    auteur: "Pablo du BDE",
    annee: "2019–2026",
    technique: "Huile sur toile",
    dimensions: "65 cm × 50 cm",
    description: "Aimer ou ne pas Aimer représente un individu complexe, capable d’organiser une soirée de A à Z… puis d’en profiter comme si ce n’était absolument pas lui le responsable.À première vue, tout semble structuré : posture calme, regard posé, environnement maîtrisé. Mais en s’attardant un peu, on comprend vite que chaque forme géométrique correspond à une décision prise “sur le moment”, souvent après un “t’inquiète ça passe”.Le personnage illustre parfaitement ce paradoxe moderne : gérer une organisation carrée tout en gardant une capacité impressionnante à se laisser porter par l’ambiance. Certains détails laissent penser qu’il sait exactement ce qu’il fait… d’autres suggèrent fortement l’inverse."
  },
  2: {
    titre: "Maximus Communicatus",
    auteur: "Bartolomeo del Branding",
    annee: "1598",
    technique: "Huile sur bois",
    dimensions: "55 cm × 46 cm",
    description: "Cette œuvre représente Maximus Communicatus, figure majeure de la communication événementielle à la fin du XVIe siècle. Vêtu d’un habit richement orné de symboles cardiaques et d’inscriptions répétitives, il incarne la maîtrise absolue de la diffusion visuelle et de l’impact émotionnel.Les motifs “GALA 2026” présents sur l’ensemble du costume ne sont pas décoratifs, mais stratégiques : ils témoignent d’une compréhension précoce du principe de répétition marketing, consistant à ancrer un message dans l’esprit du public par une exposition constante."
  },
  3: {
   titre: "Alana Lisa",
    auteur: " Léonard de Debug",
    annee: "1506",
    technique: "Huile sur toile",
    dimensions: "45,8 cm × 54.7 cm",
    description: "Alana Lisa est une réinterprétation contemporaine d’un portrait emblématique de la Renaissance, incarnant la maîtrise subtile de l’expression et de la communication silencieuse. Le regard calme et le léger sourire énigmatique de la figure ont longtemps intrigué les historiens, certains y voyant la première forme de “message implicite maîtrisé”.Spécialiste de la diffusion d’information avant l’heure, Alana serait reconnue comme l’une des premières figures à avoir su transmettre un message clair… sans jamais trop en dire. Une qualité aujourd’hui essentielle dans l’art complexe de la communication institutionnelle"
  },
  4: {
    titre: "Dacostos",
    auteur: "Anonyme de l’Académie Numérique",
    annee: "214 av. J.-C",
    technique: "Marbre calcaire patiné",
    dimensions: "101 cm × 77 cm",
    description: "Cette œuvre représente Dacostos, figure emblématique de la première ère du développement structuré. Sculpté dans un marbre clair aux veines irrégulières, le buste se distingue par son expression sereine et assurée, traduisant une maîtrise rare de son art.Selon les archives fictives de l’époque, Dacostos serait l’un des premiers à avoir conceptualisé une forme primitive de langage logique gravé directement dans la pierre. Les historiens évoquent des “scripts minéraux”, ancêtres supposés du PHP moderne, utilisés pour organiser des systèmes complexes bien avant l’invention des supports numériques."
  }
};

const panel = document.getElementById('info-panel');

function afficherPanel(index) {
  console.log('afficherPanel appelé avec index:', index);
  const data = tableaux[index];
  console.log('data:', data);
  document.getElementById('panel-titre').textContent = data.titre;
  document.getElementById('panel-auteur').textContent = data.auteur;
  document.getElementById('panel-annee').textContent = data.annee;
  document.getElementById('panel-technique').textContent = data.technique;
  document.getElementById('panel-dimensions').textContent = data.dimensions;
  document.getElementById('panel-description').textContent = data.description;
  panel.style.display = 'flex';
  console.log('panel display:', panel.style.display);
}

function cacherPanel() {
  panel.style.display = 'none';
}

function attacherEvenements() {
  document.querySelectorAll('[mindar-image-target]').forEach((target, index) => {
    target.addEventListener('targetFound', () => afficherPanel(index));
    target.addEventListener('targetLost', () => cacherPanel());
  });
}

const scene = document.querySelector('a-scene');
if (scene.hasLoaded) {
  attacherEvenements();
} else {
  scene.addEventListener('loaded', attacherEvenements);
}