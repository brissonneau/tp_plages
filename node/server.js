import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));
// --- LOGGING (à mettre après cors/json, avant les routes) ---
app.use((req, res, next) => {
  const start = Date.now();

  // quand la réponse est envoyée, on trace
  res.on("finish", () => {
    const ms = Date.now() - start;
    console.log(
      `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${ms}ms)`
    );
  });

  next();
});
/**
 * "DB" en mémoire (seed depuis ta LISTE Kotlin)
 * Format conforme à ton PlageDto JSON
 */
const plages = [
  {
    id: "plage_002",
    nom: "Plage de Pampelonne",
    description: "Long ruban de sable mythique, eau claire, ambiance estivale (Ramatuelle).",
    type: "Sable",
    largeur: 40.0,
    longueur: 4500.0,
    latitude: 43.226149,
    longitude: 6.661677,
    lieu: "Ramatuelle (Var)",
    url: "https://example.com/plages/pampelonne",
    isFavorite: false,
    thumbImageUrl: [
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=400&q=80"
    ],
    featuredImageUrl:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "plage_003",
    nom: "Plage de l’Espiguette",
    description: "Immense plage sauvage, dunes et grands espaces (Grau-du-Roi).",
    type: "Sable",
    largeur: 80.0,
    longueur: 10000.0,
    latitude: 43.483989,
    longitude: 4.138436,
    lieu: "Le Grau-du-Roi (Gard)",
    url: "https://example.com/plages/espiguette",
    isFavorite: false,
    thumbImageUrl: [
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1471922694854-ff1b63b20054?auto=format&fit=crop&w=400&q=80"
    ],
    featuredImageUrl:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "plage_004",
    nom: "Plage du Sillon",
    description: "Grande plage urbaine, marées, digue emblématique (Saint-Malo).",
    type: "Sable",
    largeur: 60.0,
    longueur: 3000.0,
    latitude: 48.65663,
    longitude: -2.01333,
    lieu: "Saint-Malo (Ille-et-Vilaine)",
    url: "https://example.com/plages/sillon",
    isFavorite: false,
    thumbImageUrl: [
      "https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1471922694854-ff1b63b20054?auto=format&fit=crop&w=400&q=80"
    ],
    featuredImageUrl:
      "https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "plage_005",
    nom: "Plage de l’Almanarre",
    description: "Spot réputé (kite/wind), longue plage avec zones sable/galets (Hyères).",
    type: "Galets",
    largeur: 30.0,
    longueur: 5000.0,
    latitude: 43.062471,
    longitude: 6.131498,
    lieu: "Hyères (Var)",
    url: "https://example.com/plages/almanarre",
    isFavorite: false,
    thumbImageUrl: [
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1471922694854-ff1b63b20054?auto=format&fit=crop&w=400&q=80"
    ],
    featuredImageUrl:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "plage_006",
    nom: "Grande Plage de Biarritz",
    description: "Plage centrale, surf et baignade au pied de la ville (Biarritz).",
    type: "Sable",
    largeur: 50.0,
    longueur: 700.0,
    latitude: 43.484,
    longitude: -1.55868,
    lieu: "Biarritz (Pyrénées-Atlantiques)",
    url: "https://example.com/plages/biarritz-grande-plage",
    isFavorite: false,
    thumbImageUrl: [
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=400&q=80"
    ],
    featuredImageUrl:
      "https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "plage_007",
    nom: "Côte des Basques",
    description: "Spot iconique avec vue et ambiance surf, marée très marquée (Biarritz).",
    type: "Sable",
    largeur: 35.0,
    longueur: 1000.0,
    latitude: 43.4791,
    longitude: -1.55843,
    lieu: "Biarritz (Pyrénées-Atlantiques)",
    url: "https://example.com/plages/cote-des-basques",
    isFavorite: false,
    thumbImageUrl: [
      "https://images.unsplash.com/photo-1526481280695-3c687fd5432c?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=400&q=80"
    ],
    featuredImageUrl:
      "https://images.unsplash.com/photo-1526481280695-3c687fd5432c?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "plage_008",
    nom: "Plage de l’Herbe",
    description: "Petite plage côté bassin, eau calme et cabanes ostréicoles (Cap Ferret).",
    type: "Sable",
    largeur: 25.0,
    longueur: 350.0,
    latitude: 44.6935536,
    longitude: -1.2323217,
    lieu: "L’Herbe, Lège-Cap-Ferret (Gironde)",
    url: "https://example.com/plages/plage-de-l-herbe",
    isFavorite: false,
    thumbImageUrl: [
      "https://images.unsplash.com/photo-1471922694854-ff1b63b20054?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=400&q=80"
    ],
    featuredImageUrl:
      "https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "plage_009",
    nom: "Dune du Pilat (plage)",
    description: "Accès plage au pied de la dune, paysages impressionnants (La Teste-de-Buch).",
    type: "Sable",
    largeur: 60.0,
    longueur: 2000.0,
    latitude: 44.589652,
    longitude: -1.213334,
    lieu: "La Teste-de-Buch (Gironde)",
    url: "https://example.com/plages/dune-du-pilat",
    isFavorite: false,
    thumbImageUrl: [
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1471922694854-ff1b63b20054?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=400&q=80"
    ],
    featuredImageUrl:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "plage_010",
    nom: "Plage de La Baule",
    description: "Très grande plage de sable, idéale footing et baignade (Côte d’Amour).",
    type: "Sable",
    largeur: 70.0,
    longueur: 9000.0,
    latitude: 47.28191,
    longitude: -2.39399,
    lieu: "La Baule-Escoublac (Loire-Atlantique)",
    url: "https://example.com/plages/la-baule",
    isFavorite: false,
    thumbImageUrl: [
      "https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1471922694854-ff1b63b20054?auto=format&fit=crop&w=400&q=80"
    ],
    featuredImageUrl:
      "https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "plage_011",
    nom: "Plage d’Étretat",
    description: "Galets au pied des falaises, panorama unique (Normandie).",
    type: "Galets",
    largeur: 30.0,
    longueur: 800.0,
    latitude: 49.70669,
    longitude: 0.20523,
    lieu: "Étretat (Seine-Maritime)",
    url: "https://example.com/plages/etretat",
    isFavorite: false,
    thumbImageUrl: [
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1526481280695-3c687fd5432c?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?auto=format&fit=crop&w=400&q=80"
    ],
    featuredImageUrl:
      "https://images.unsplash.com/photo-1526481280695-3c687fd5432c?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "plage_012",
    nom: "Plage de Deauville",
    description: "Grande plage aménagée, cabines et ambiance chic (Côte Fleurie).",
    type: "Sable",
    largeur: 55.0,
    longueur: 1200.0,
    latitude: 49.353976,
    longitude: 0.075122,
    lieu: "Deauville (Calvados)",
    url: "https://example.com/plages/deauville",
    isFavorite: false,
    thumbImageUrl: [
      "https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1471922694854-ff1b63b20054?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=400&q=80"
    ],
    featuredImageUrl:
      "https://images.unsplash.com/photo-1471922694854-ff1b63b20054?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "plage_013",
    nom: "Plage de Saleccia",
    description: "Sable blanc et eau turquoise, accès plus sauvage (Agriates, Corse).",
    type: "Sable",
    largeur: 60.0,
    longueur: 1200.0,
    latitude: 42.729977,
    longitude: 9.207187,
    lieu: "Agriates (Haute-Corse)",
    url: "https://example.com/plages/saleccia",
    isFavorite: false,
    thumbImageUrl: [
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=400&q=80"
    ],
    featuredImageUrl:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "plage_014",
    nom: "Plage de Santa Giulia",
    description: "Lagon peu profond, sable fin, très prisée en été (Porto-Vecchio).",
    type: "Sable",
    largeur: 50.0,
    longueur: 1400.0,
    latitude: 41.5311217,
    longitude: 9.2737175,
    lieu: "Porto-Vecchio (Corse-du-Sud)",
    url: "https://example.com/plages/santa-giulia",
    isFavorite: false,
    thumbImageUrl: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1471922694854-ff1b63b20054?auto=format&fit=crop&w=400&q=80"
    ],
    featuredImageUrl:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "plage_015",
    nom: "Plage de Palombaggia",
    description: "Pins parasols, rochers et eau limpide, incontournable (Porto-Vecchio).",
    type: "Sable",
    largeur: 45.0,
    longueur: 1700.0,
    latitude: 41.5579257,
    longitude: 9.3253045,
    lieu: "Porto-Vecchio (Corse-du-Sud)",
    url: "https://example.com/plages/palombaggia",
    isFavorite: false,
    thumbImageUrl: [
      "https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80"
    ],
    featuredImageUrl:
      "https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "plage_016",
    nom: "Plage de l’Ostriconi",
    description: "Plage sauvage entourée de dunes, ambiance nature (Nord Corse).",
    type: "Sable",
    largeur: 55.0,
    longueur: 900.0,
    latitude: 42.661857,
    longitude: 9.0607371,
    lieu: "Palasca (Haute-Corse)",
    url: "https://example.com/plages/ostriconi",
    isFavorite: false,
    thumbImageUrl: [
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1471922694854-ff1b63b20054?auto=format&fit=crop&w=400&q=80"
    ],
    featuredImageUrl:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "plage_017",
    nom: "Plage Notre-Dame",
    description: "Eau limpide, pinède, spot très réputé (Porquerolles).",
    type: "Sable",
    largeur: 35.0,
    longueur: 500.0,
    latitude: 43.011312,
    longitude: 6.233007,
    lieu: "Île de Porquerolles (Var)",
    url: "https://example.com/plages/notre-dame-porquerolles",
    isFavorite: false,
    thumbImageUrl: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=400&q=80"
    ],
    featuredImageUrl:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "plage_018",
    nom: "Plages du Prado",
    description: "Grand ensemble de plages, parc du littoral, très accessible (Marseille).",
    type: "Galets",
    largeur: 40.0,
    longueur: 2500.0,
    latitude: 43.256358,
    longitude: 5.375351,
    lieu: "Marseille (Bouches-du-Rhône)",
    url: "https://example.com/plages/prado",
    isFavorite: false,
    thumbImageUrl: [
      "https://images.unsplash.com/photo-1526481280695-3c687fd5432c?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1471922694854-ff1b63b20054?auto=format&fit=crop&w=400&q=80"
    ],
    featuredImageUrl:
      "https://images.unsplash.com/photo-1526481280695-3c687fd5432c?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "plage_019",
    nom: "Plage de Porticcio",
    description: "Plage familiale face au golfe d’Ajaccio, sable et eau calme selon la météo.",
    type: "Sable",
    largeur: 45.0,
    longueur: 900.0,
    latitude: 41.8924072,
    longitude: 8.8043257,
    lieu: "Porticcio (Corse-du-Sud)",
    url: "https://example.com/plages/porticcio",
    isFavorite: false,
    thumbImageUrl: [
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1471922694854-ff1b63b20054?auto=format&fit=crop&w=400&q=80"
    ],
    featuredImageUrl:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "plage_020",
    nom: "Plage de la Tonnara",
    description: "Plage ventée, très connue pour les sports de glisse (Bonifacio).",
    type: "Sable",
    largeur: 35.0,
    longueur: 800.0,
    latitude: 41.4259761,
    longitude: 9.1044356,
    lieu: "Bonifacio (Corse-du-Sud)",
    url: "https://example.com/plages/tonnara",
    isFavorite: false,
    thumbImageUrl: [
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=400&q=80"
    ],
    featuredImageUrl:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "plage_021",
    nom: "Plage de Palavas-les-Flots",
    description: "Plage facile d’accès, longue promenade, ambiance station balnéaire.",
    type: "Sable",
    largeur: 45.0,
    longueur: 3000.0,
    latitude: 43.528906,
    longitude: 3.933493,
    lieu: "Palavas-les-Flots (Hérault)",
    url: "https://example.com/plages/palavas",
    isFavorite: false,
    thumbImageUrl: [
      "https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1471922694854-ff1b63b20054?auto=format&fit=crop&w=400&q=80"
    ],
    featuredImageUrl:
      "https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?auto=format&fit=crop&w=1200&q=80"
  }
];

// Index rapide par id
const byId = new Map(plages.map((p) => [p.id, p]));

/** Utilitaires */
function isValidPlage(obj) {
  if (!obj || typeof obj !== "object") return false;
  const required = [
    "id",
    "nom",
    "description",
    "type",
    "largeur",
    "longueur",
    "latitude",
    "longitude",
    "lieu",
    "url"
  ];
  return required.every((k) => obj[k] !== undefined && obj[k] !== null);
}

function normalizePlage(input) {
  // On force des defaults cohérents avec ton DTO
  return {
    id: String(input.id),
    nom: String(input.nom),
    description: String(input.description),
    type: String(input.type),
    largeur: Number(input.largeur),
    longueur: Number(input.longueur),
    latitude: Number(input.latitude),
    longitude: Number(input.longitude),
    lieu: String(input.lieu),
    url: String(input.url),
    isFavorite: Boolean(input.isFavorite ?? false),
    thumbImageUrl: Array.isArray(input.thumbImageUrl) ? input.thumbImageUrl.map(String) : [],
    featuredImageUrl: input.featuredImageUrl == null ? null : String(input.featuredImageUrl)
  };
}

/** Routes demandées par ton interface Retrofit */

// GET /plages
app.get("/plages", (req, res) => {
  res.json(Array.from(byId.values()));
});

// POST /plages  (add ou upsert)
app.post("/plages", (req, res) => {
  if (!isValidPlage(req.body)) {
    return res.status(400).json({
      error: "Bad Request",
      message:
        "Champs requis: id, nom, description, type, largeur, longueur, latitude, longitude, lieu, url (thumbImageUrl/featuredImageUrl/isFavorite optionnels)"
    });
  }

  const plage = normalizePlage(req.body);
  const exists = byId.has(plage.id);

  byId.set(plage.id, plage);

  // 201 si création, 200 si update
  return res.status(exists ? 200 : 201).json(plage);
});

// POST /plages/:id/toggle-favorite
app.post("/plages/:id/toggle-favorite", (req, res) => {
  const { id } = req.params;
  const plage = byId.get(id);
  if (!plage) {
    return res.status(404).json({ error: "Not Found", message: `Plage '${id}' introuvable` });
  }
  plage.isFavorite = !plage.isFavorite;
  byId.set(id, plage);
  return res.json(plage);
});

// Bonus: ping pour vérifier que ça tourne
app.get("/health", (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`✅ Plages API en écoute sur http://localhost:${PORT}`);
  console.log(`   GET  http://localhost:${PORT}/plages`);
  console.log(`   POST http://localhost:${PORT}/plages`);
  console.log(`   POST http://localhost:${PORT}/plages/{id}/toggle-favorite`);
});
