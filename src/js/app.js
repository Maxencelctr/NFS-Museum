const tableaux = {
  0: {
    titre: "Le Plat de pommes",
    auteur: "Paul Cézanne",
    annee: "1877",
    technique: "Huile sur toile",
    dimensions: "45,8 cm × 54.7 cm",
    description: "Dans Le Plat de pommes, Paul Cézanne représente une nature morte en apparence simple, mais construite avec une grande rigueur. Les pommes sont disposées sur une assiette, accompagnées d’une nappe et d’autres éléments, mais les perspectives sont volontairement déformées : la table semble instable, les angles ne coïncident pas parfaitement. Cézanne ne cherche pas à reproduire fidèlement la réalité, mais à structurer l’espace par la couleur et les formes. Les touches sont visibles, les volumes sont suggérés par des variations de teintes plutôt que par un modelé classique. L’ensemble donne une impression d’équilibre fragile, tout en posant les bases d’une nouvelle manière de représenter le réel qui influencera le cubisme."
  },
  1: {
    titre: "Quand te maries-tu?",
    auteur: "Paul Gauguin",
    annee: "1899",
    technique: "Huile sur toile",
    dimensions: "101 cm × 77 cm",
    description: "Dans Quand te maries-tu ?, Paul Gauguin représente deux femmes tahitiennes dans un décor tropical simplifié. L’une, assise au premier plan, regarde directement le spectateur avec une expression calme mais énigmatique, tandis que l’autre, en arrière-plan, adopte une posture plus symbolique. Les couleurs sont vives et non réalistes (roses, jaunes, verts), utilisées pour créer une harmonie visuelle plutôt qu’une reproduction fidèle. Gauguin privilégie des aplats de couleur et des contours marqués, influencés par l’art cloisonné. La scène évoque à la fois la vie quotidienne et une dimension symbolique liée aux traditions et à la spiritualité polynésiennes, tout en reflétant le regard occidental de l’artiste sur Tahiti."
  },
  2: {
    titre: "Portrait de Suzanne Valabon",
    auteur: "Henri de Toulouse-Lautrec",
    annee: "1885",
    technique: "Huile sur toile",
    dimensions: "55 cm × 46 cm",
    description: "Dans ce portrait, Henri de Toulouse-Lautrec représente Suzanne Valadon avec une approche directe et sans idéalisation. Le visage est traité avec des traits visibles et une certaine dureté, mettant en avant la personnalité forte du modèle. La posture est simple, presque figée, ce qui renforce l’attention sur l’expression et le regard. La palette reste sobre, avec des tons plutôt sombres et terreux, caractéristiques des débuts de Lautrec. L’ensemble donne une impression d’intimité et de réalisme brut, loin des portraits académiques idéalisés."
  },
  3: {
    titre: "Taureau",
    auteur: "Le Corbusier",
    annee: "1952",
    technique: "Lithographie",
    dimensions: "65 cm × 50 cm",
    description: "Œuvre graphique représentant un taureau de manière stylisée et expressive. Le Corbusier simplifie les formes pour aller à l’essentiel, avec des lignes épaisses et un contraste marqué. Le taureau devient presque un symbole : puissance, brutalité mais aussi énergie primitive. On retrouve une influence du cubisme et de l’art primitif, avec une volonté de traduire une idée plus qu’une représentation réaliste."
  },
  4: {
    titre: "Saint-Georges-Majeur au crépuscule",
    auteur: "Claude Monet",
    annee: "1908",
    technique: "Huile sur toile",
    dimensions: "65 × 92 cm",
    description: "Cette œuvre fait partie de la série que Claude Monet consacre à San Giorgio Maggiore lors de son séjour à Venise. Le peintre capture l’île et son église au moment du crépuscule, où la lumière devient diffuse et colorée. Les formes sont volontairement floues, presque dissoutes dans les reflets de l’eau, pour privilégier les effets de lumière et d’atmosphère. Les tons chauds du ciel contrastent avec les bleus et violets de la lagune, donnant une impression de calme et de contemplation. Monet ne cherche pas la précision architecturale mais plutôt à traduire une sensation visuelle fugace."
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