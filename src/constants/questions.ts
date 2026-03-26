/* eslint-disable max-len */
/**
 * Auto-generated from Word source (data_questions.md). 7 chapters, static data.
 */
export type QuizQuestion = {
  id: string;
  chapterName: string;
  questionText: string;
  options: [string, string, string];
  correctAnswer: "A" | "B" | "C";
  /** Rare: source marks two letters (e.g. B & C) */
  alsoCorrect?: "A" | "B" | "C";
  explanation: string;
};

export type Chapter = {
  chapterId: string;
  chapterName: string;
  questions: QuizQuestion[];
};

export const CHAPTERS: Chapter[] = [
  {
    "chapterId": "ch1",
    "chapterName": "Cadre institutionnel, juridique et missions",
    "questions": [
      {
        "id": "q-1",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "Quel est le numéro de la loi régissant la création des Sociétés Régionales Multiservices (SRM) au Maroc?",
        "options": [
          "Loi 17-95",
          "Loi 83-21",
          "Loi 65-00"
        ],
        "correctAnswer": "B",
        "explanation": "La Loi 83-21 est le texte législatif pilier adopté en 2023. Elle marque la fin de la gestion déléguée privée et des régies éparpillées pour instaurer une gestion régionale unifiée."
      },
      {
        "id": "q-2",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "Quel est l'objectif prioritaire de la création de la SRM Casablanca-Settat?",
        "options": [
          "Privatiser les infrastructures de distribution d'eau.",
          "Harmoniser la gestion de l'eau, de l'électricité et de l'assainissement à l'échelle de la région.",
          "Remplacer le rôle du Ministère de l'Énergie par une entité privée."
        ],
        "correctAnswer": "B",
        "explanation": "L'objectif est l'efficacité opérationnelle. En regroupant les services, la SRM peut mieux planifier les investissements et offrir une qualité de service identique en ville et en zone rurale."
      },
      {
        "id": "q-3",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "Quel est le statut juridique précis de la SRM-CS?",
        "options": [
          "Établissement Public à caractère Administratif (EPA).",
          "Société Anonyme (SA) à capitaux publics.",
          "Direction régionale du Ministère de l'Intérieur."
        ],
        "correctAnswer": "B",
        "explanation": "Le statut de SA permet à la SRM d'avoir une comptabilité et une gestion de type \"entreprise\", tout en restant sous le contrôle total de l'État et des collectivités."
      },
      {
        "id": "q-4",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "À quelle date la SRM Casablanca-Settat a-t-elle officiellement remplacé la Lydec?",
        "options": [
          "1er Janvier 2024",
          "1er Octobre 2024",
          "1er Mars 2025"
        ],
        "correctAnswer": "B",
        "explanation": "Le 1er octobre 2024 est la date pivot du transfert de gestion pour la ville de Casablanca, marquant le début opérationnel de la SRM-CS."
      },
      {
        "id": "q-5",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "Quel est le montant du capital social de départ de la SRM-CS?",
        "options": [
          "100 millions de DH",
          "200 millions de DH",
          "500 millions de DH"
        ],
        "correctAnswer": "B",
        "explanation": "Le capital initial de 200 MDH permet d'assurer l'autonomie financière de la société pour ses premières opérations de maintenance et de gestion."
      },
      {
        "id": "q-6",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "Qui détient la part majoritaire de 40% dans le capital de la SRM-CS?",
        "options": [
          "L'Office National de l'Électricité et de l'Eau Potable (ONEE).",
          "L'État (Ministère de l'Intérieur).",
          "Le Groupement de Collectivités Territoriales \"Casablanca-Settat Distribution\"."
        ],
        "correctAnswer": "C",
        "explanation": "Ce groupement représente les communes et les élus locaux. Comme ils sont propriétaires des réseaux, la loi leur accorde la majorité relative au capital."
      },
      {
        "id": "q-7",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "Quelle est la part de l'État (Ministère de l'Intérieur) dans le capital?",
        "options": [
          "10%",
          "25%",
          "50%"
        ],
        "correctAnswer": "B",
        "explanation": "L'État détient 25% pour garantir la souveraineté nationale sur ces services vitaux et coordonner les grands projets stratégiques."
      },
      {
        "id": "q-8",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "La SRM-CS peut-elle distribuer des dividendes à ses actionnaires?",
        "options": [
          "Oui, si les bénéfices dépassent 10% du chiffre d'affaires.",
          "Non, la loi impose que tous les excédents soient réinvestis dans le service public.",
          "Uniquement à l'actionnaire majoritaire (le Groupement)."
        ],
        "correctAnswer": "B",
        "explanation": "C'est une société à but \"non lucratif\" pour ses actionnaires. L'argent généré reste dans le circuit pour moderniser les stations de traitement et les réseaux électriques."
      },
      {
        "id": "q-9",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "Quelles sont les trois missions \"cœur de métier\" de la SRM?",
        "options": [
          "Eau potable, Électricité, Assainissement liquide.",
          "Eau potable, Transport urbain, Éclairage public.",
          "Gestion des déchets, Eau, Électricité."
        ],
        "correctAnswer": "A",
        "explanation": "Ce sont les trois services essentiels obligatoires prévus par le contrat de gestion entre la SRM et l'autorité délégante."
      },
      {
        "id": "q-10",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "La gestion de l'éclairage public est-elle:",
        "options": [
          "Une mission obligatoire sur l'ensemble de la région.",
          "Une mission facultative activée par une convention spécifique avec les communes.",
          "Une mission interdite aux SRM par la loi 83-21."
        ],
        "correctAnswer": "B",
        "explanation": "La SRM peut gérer l'éclairage, mais cela dépend d'un accord supplémentaire avec chaque ville ou commune."
      },
      {
        "id": "q-11",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "Quel est le rôle de la SRM dans le cycle de l'eau potable?",
        "options": [
          "Elle construit et gère les grands barrages du pays.",
          "Elle assure la distribution finale, la facturation et l'entretien du réseau jusqu'au client.",
          "Elle est uniquement responsable du dessalement d'eau de mer."
        ],
        "correctAnswer": "B",
        "explanation": "La SRM est l'interface avec le citoyen. Elle achète l'eau en gros et s'assure qu'elle arrive en qualité et quantité suffisante chez les particuliers."
      },
      {
        "id": "q-12",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "Que comprend précisément la mission d'Assainissement Liquide?",
        "options": [
          "La distribution d'eau purifiée aux industriels.",
          "La collecte des eaux usées, la gestion des eaux de pluie et le traitement en STEP (Station d'Épuration).",
          "Le nettoyage périodique des réservoirs d'eau potable."
        ],
        "correctAnswer": "B",
        "explanation": "L'assainissement est crucial pour protéger l'environnement et éviter les inondations lors des tempêtes à Casablanca."
      },
      {
        "id": "q-13",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "Combien de provinces et préfectures sont sous la responsabilité de la SRM-CS?",
        "options": [
          "5 provinces.",
          "9 provinces et préfectures.",
          "12 provinces."
        ],
        "correctAnswer": "B",
        "explanation": "Elle couvre toute la région administrative: Casablanca, Mohammedia, El Jadida, Settat, Berrechid, Benslimane, Sidi Bennour, Nouaceur et Médiouna."
      },
      {
        "id": "q-14",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "Avant la SRM, quelle entité gérait la distribution d'eau à Settat?",
        "options": [
          "La Lydec.",
          "La RADEEC.",
          "L'Amendis."
        ],
        "correctAnswer": "B",
        "explanation": "La RADEEC était la régie locale de Settat (Chaouia). Ses actifs et personnels ont été intégrés à la SRM."
      },
      {
        "id": "q-15",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "Quel organisme gérait El Jadida avant la fusion au sein de la SRM?",
        "options": [
          "La Lydec.",
          "La RADEEJ.",
          "La Redal."
        ],
        "correctAnswer": "B",
        "explanation": "RADEEJ (Régie d'El Jadida). Le \"J\" signifie El Jadida."
      },
      {
        "id": "q-16",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "Qu'advient-il des employés de la Lydec lors de la transition vers la SRM?",
        "options": [
          "Ils sont licenciés avec des indemnités de départ.",
          "Ils sont transférés à la SRM en conservant leur salaire, ancienneté et avantages sociaux.",
          "Ils doivent passer un nouveau concours pour être réembauchés."
        ],
        "correctAnswer": "B",
        "explanation": "La stabilité sociale est garantie par la loi 83-21 pour assurer la continuité du service public."
      },
      {
        "id": "q-17",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "En tant qu'Ingénieur recruté par la SRM, quel sera votre statut?",
        "options": [
          "Fonctionnaire de l'administration publique (Échelle 11).",
          "Salarié régi par le Code du Travail (Droit privé) au sein d'une entreprise publique.",
          "Agent contractuel de la fonction publique territoriale."
        ],
        "correctAnswer": "B",
        "explanation": "Puisque la SRM est une Société Anonyme (SA), les relations de travail sont basées sur le contrat de droit privé."
      },
      {
        "id": "q-18",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "Quel est le nom du Directeur Général actuel de la SRM Casablanca-Settat?",
        "options": [
          "Youssef Tazi.",
          "Mohamed Benchaaboun.",
          "Aziz Akhannouch."
        ],
        "correctAnswer": "A",
        "explanation": "Youssef Tazi est le premier DG nommé pour piloter cette grande transition régionale."
      },
      {
        "id": "q-19",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "Quelle est la durée du contrat de gestion entre la SRM et l'autorité délégante?",
        "options": [
          "15 ans.",
          "30 ans.",
          "99 ans."
        ],
        "correctAnswer": "B",
        "explanation": "Une période de 30 ans est nécessaire pour planifier et amortir les infrastructures lourdes (tuyauteries souterraines, postes électriques)."
      },
      {
        "id": "q-20",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "Quel est l'investissement global prévu sur 30 ans pour la région?",
        "options": [
          "10 Milliards de DH.",
          "60 Milliards de DH.",
          "150 Milliards de DH."
        ],
        "correctAnswer": "B",
        "explanation": "Ce montant colossal de 60 MMDH servira à moderniser le réseau et réduire les pertes d'énergie et d'eau."
      },
      {
        "id": "q-21",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "Quel est l'indicateur technique prioritaire pour la SRM concernant l'eau potable?",
        "options": [
          "Le nombre de nouveaux abonnés chaque mois.",
          "Le rendement du réseau (réduction des fuites).",
          "La construction de nouveaux réservoirs d'eau de pluie."
        ],
        "correctAnswer": "B",
        "explanation": "Avec le stress hydrique actuel au Maroc, la priorité absolue est de s'assurer que l'eau ne se perd pas dans le sol à cause de tuyaux percés."
      },
      {
        "id": "q-22",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "La SRM peut-elle financer ses projets via des emprunts bancaires?",
        "options": [
          "Oui, elle possède une autonomie financière totale en tant que SA.",
          "Non, seul le Ministère de l'Intérieur peut emprunter pour elle.",
          "Uniquement via des subventions internationales non remboursables."
        ],
        "correctAnswer": "A",
        "explanation": "C'est l'un des avantages de la SA: elle peut lever des fonds sur les marchés financiers pour accélérer ses travaux."
      },
      {
        "id": "q-23",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "Qui fixe les tarifs de l'eau et de l'électricité facturés par la SRM?",
        "options": [
          "La Direction Générale de la SRM selon ses coûts de fonctionnement.",
          "Le Gouvernement (via un arrêté interministériel) pour tout le pays.",
          "Le Groupement de Collectivités par vote majoritaire."
        ],
        "correctAnswer": "B",
        "explanation": "Les tarifs sont régulés par l'État pour protéger le pouvoir d'achat et assurer l'équité nationale."
      },
      {
        "id": "q-24",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "Quelle est la mission de la SRM pour lutter contre les inondations à Casablanca?",
        "options": [
          "Construire des barrages en amont de la ville.",
          "Entretenir le réseau de drainage et les bassins de rétention des eaux pluviales.",
          "Prévoir la météo et alerter les citoyens via SMS."
        ],
        "correctAnswer": "B",
        "explanation": "L'assainissement pluvial est une mission capitale de la SRM pour protéger les infrastructures urbaines."
      },
      {
        "id": "q-25",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "La SRM Casablanca-Settat est-elle une filiale directe de l'ONEE?",
        "options": [
          "Oui, c'est sa branche régionale.",
          "Non, c'est une entreprise indépendante (même si l'ONEE est actionnaire à 25%).",
          "Non, c'est une filiale de la Lydec rachetée par l'État."
        ],
        "correctAnswer": "B",
        "explanation": "L'ONEE est un partenaire et actionnaire, mais la SRM est autonome dans sa gestion."
      },
      {
        "id": "q-26",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "Quelle part du capital détient le Conseil de la Région Casablanca-Settat?",
        "options": [
          "10%.",
          "20%.",
          "40%."
        ],
        "correctAnswer": "A",
        "explanation": "La Région détient 10% pour aligner les projets de la SRM avec le Plan de Développement Régional (PDR)."
      },
      {
        "id": "q-27",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "La SRM gère-t-elle l'éclairage des autoroutes nationales?",
        "options": [
          "Oui, si elles traversent la région Casablanca-Settat.",
          "Non, cette mission relève de la société \"Autoroutes du Maroc\" (ADM).",
          "Uniquement si l'autoroute est située dans le périmètre urbain de Casablanca."
        ],
        "correctAnswer": "B",
        "explanation": "La SRM s'occupe de l'éclairage urbain des communes déléguantes, pas des infrastructures de transport nationales."
      },
      {
        "id": "q-28",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "La SRM-CS est-elle soumise au contrôle de la Cour des Comptes?",
        "options": [
          "Oui, car elle gère des deniers publics (capital public).",
          "Non, car elle a un statut de société anonyme privée.",
          "Uniquement en cas de plainte déposée par un citoyen."
        ],
        "correctAnswer": "A",
        "explanation": "Toute entreprise dont le capital est public est soumise à la vérification de la Cour des Comptes pour garantir la bonne gestion."
      },
      {
        "id": "q-29",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "Qu'est-ce que le projet \"REUT\" dans le plan stratégique de la SRM?",
        "options": [
          "Réseau d'Électricité Ultra-Tension.",
          "Réutilisation des Eaux Usées Traitées (pour l'arrosage des jardins publics).",
          "Règlement Européen de l'Utilisation de la Technologie."
        ],
        "correctAnswer": "B",
        "explanation": "Le REUT est une solution écologique pour économiser l'eau potable en utilisant l'eau des égouts filtrée pour les espaces verts."
      },
      {
        "id": "q-30",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "Qui préside le Conseil d'Administration de la SRM-CS?",
        "options": [
          "Le Maire de Casablanca.",
          "Le Wali de la Région Casablanca-Settat.",
          "Le Président de la Région."
        ],
        "correctAnswer": "B",
        "explanation": "Le Wali représente l'État au niveau régional et assure la cohérence de la gestion de la SRM."
      },
      {
        "id": "q-31",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "La SRM-CS est-elle la seule SRM actuellement opérationnelle au Maroc?",
        "options": [
          "Oui, c'est un projet pilote unique.",
          "Non, elle a été lancée en même temps que d'autres (Marrakech, Agadir, Tanger).",
          "Oui, car les autres régions ont refusé le modèle SA."
        ],
        "correctAnswer": "B",
        "explanation": "Le Maroc a lancé plusieurs SRM simultanément pour couvrir les plus grandes régions économiques du pays."
      },
      {
        "id": "q-32",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "La SRM peut-elle vendre de l'électricité aux zones industrielles de la région?",
        "options": [
          "Oui, elle gère tous les segments de clients (résidentiels et industriels).",
          "Non, l'industrie est réservée exclusivement à l'ONEE.",
          "Oui, mais seulement si l'industrie utilise des énergies renouvelables."
        ],
        "correctAnswer": "A",
        "explanation": "La SRM est le distributeur exclusif sur son périmètre pour tous les types de besoins."
      },
      {
        "id": "q-33",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "Quel est le rôle exact du \"Groupement de Collectivités\"?",
        "options": [
          "Il s'occupe de la facturation des clients.",
          "Il agit comme \"Autorité Délégante\" qui supervise et contrôle le travail de la SRM.",
          "Il est responsable du recrutement des ingénieurs."
        ],
        "correctAnswer": "B",
        "explanation": "Le Groupement surveille que la SRM respecte bien ses engagements de qualité et de prix envers les citoyens."
      },
      {
        "id": "q-34",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "La SRM peut-elle déployer des compteurs communicants (Smart Meters)?",
        "options": [
          "Oui, c'est un objectif clé de modernisation et de digitalisation.",
          "Non, la loi marocaine exige des compteurs analogiques à lecture manuelle.",
          "Uniquement pour les clients très haut de gamme."
        ],
        "correctAnswer": "A",
        "explanation": "Cela permet la télé-relève et aide les clients à suivre leur consommation en temps réel."
      },
      {
        "id": "q-35",
        "chapterName": "Cadre institutionnel, juridique et missions",
        "questionText": "Quelle est la priorité stratégique absolue pour 2026?",
        "options": [
          "Doubler le capital social de la société.",
          "Garantir l'approvisionnement en eau potable dans un contexte de sécheresse sévère.",
          "Remplacer tous les anciens câbles électriques par de la fibre optique."
        ],
        "correctAnswer": "B",
        "explanation": "La sécurité hydrique est l'urgence nationale numéro 1 au Maroc actuellement. Tout le reste en dépend."
      }
    ]
  },
  {
    "chapterId": "ch2",
    "chapterName": "Transformation digitale, architecture et génie logiciel",
    "questions": [
      {
        "id": "q-36",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Quelle approche d'architecture est la plus adaptée pour fusionner les systèmes d'information des anciennes régies (Lydec, RADEEC, RADEEJ) au sein de la SRM-CS?",
        "options": [
          "L'architecture monolithique centralisée.",
          "L'architecture orientée services (SOA) ou Microservices via des API.",
          "L'installation d'un logiciel unique sur tous les postes de travail."
        ],
        "correctAnswer": "B",
        "explanation": "La SRM doit faire communiquer des systèmes hétérogènes. Les Microservices permettent d'isoler chaque métier (Facturation, Maintenance, SIG) tout en assurant l'interopérabilité via des API."
      },
      {
        "id": "q-37",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Qu'est-ce que l'urbanisation d'un Système d'Information dans le contexte de la transition SRM?",
        "options": [
          "La construction de nouveaux locaux informatiques en centre-ville.",
          "Une démarche de cartographie et de structuration du SI en blocs fonctionnels pour éviter les redondances.",
          "Le déploiement de la fibre optique dans toutes les zones rurales de la région."
        ],
        "correctAnswer": "B",
        "explanation": "L'urbanisation permet de simplifier le SI complexe de la SRM en définissant des zones (comptabilité, technique, client) qui communiquent sans dépendances excessives."
      },
      {
        "id": "q-38",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Quel protocole d'échange de données est privilégié en 2026 pour les applications mobiles de la SRM-CS (Gestion client)?",
        "options": [
          "SOAP avec des fichiers XML.",
          "REST avec des objets JSON.",
          "FTP avec des fichiers CSV."
        ],
        "correctAnswer": "B",
        "explanation": "REST/JSON est la norme moderne. C'est plus léger que SOAP, plus rapide pour les connexions mobiles et parfaitement compatible avec des frameworks comme React ou Angular."
      },
      {
        "id": "q-39",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Dans une architecture Spring Boot utilisée par la SRM, quel est le rôle principal d'une API Gateway?",
        "options": [
          "Stocker les mots de passe des abonnés.",
          "Servir de point d'entrée unique pour router les requêtes vers les différents microservices (Eau, Électricité, etc.).",
          "Remplacer le routeur physique du centre de données."
        ],
        "correctAnswer": "B",
        "explanation": "L'API Gateway simplifie l'accès aux services pour les clients et sécurise les échanges en centralisant l'authentification."
      },
      {
        "id": "q-40",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Quel est l'avantage principal des \"Smart Meters\" (Compteurs intelligents) pour le département informatique de la SRM?",
        "options": [
          "Ils sont moins chers à l'achat que les anciens compteurs.",
          "Ils permettent la remontée de données en temps réel (Big Data) pour prédire la consommation et détecter les fuites.",
          "Ils ne nécessitent aucun logiciel de gestion."
        ],
        "correctAnswer": "B",
        "explanation": "La transformation digitale repose sur la donnée. Les Smart Meters transforment le réseau physique en un réseau de données exploitable par des algorithmes d'IA."
      },
      {
        "id": "q-41",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Quel framework Frontend est recommandé en 2026 pour développer le portail web haute performance de la SRM-CS?",
        "options": [
          "jQuery",
          "React.js (ou Angular)",
          "HTML5 simple sans JavaScript"
        ],
        "correctAnswer": "B",
        "explanation": "Ces frameworks permettent de créer des Single Page Applications (SPA) fluides, réactives et faciles à maintenir pour les millions d'utilisateurs de la région."
      },
      {
        "id": "q-42",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Qu'est-ce qu'un \"Cloud Souverain\" et pourquoi est-ce crucial pour la SRM?",
        "options": [
          "Un Cloud qui appartient à une entreprise étrangère.",
          "Un hébergement des données sur le territoire national marocain, garantissant la sécurité et la protection des données sensibles.",
          "Une technologie permettant de faire pleuvoir artificiellement en période de sécheresse."
        ],
        "correctAnswer": "B",
        "explanation": "La SRM gère des données critiques (infrastructures nationales, données citoyens). Le Cloud souverain assure que ces données restent sous juridiction marocaine."
      },
      {
        "id": "q-43",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "En Génie Logiciel, que signifie le principe \"CI/CD\" dans le déploiement des services de la SRM?",
        "options": [
          "Calcul Intégré / Contrôle de Distance.",
          "Intégration Continue et Déploiement Continu.",
          "Code Industriel / Conception Digitale."
        ],
        "correctAnswer": "B",
        "explanation": "Le CI/CD permet aux ingénieurs SRM de tester et de mettre en production des mises à jour automatiquement, réduisant ainsi les bugs et les interruptions de service."
      },
      {
        "id": "q-44",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Quel est le rôle d'un Système d'Information Géographique (SIG) pour un ingénieur à la SRM?",
        "options": [
          "Gérer la paie des employés selon leur adresse.",
          "Visualiser, analyser et gérer les réseaux d'eau et d'électricité sur une carte numérique précise.",
          "Remplacer Google Maps pour les déplacements privés des directeurs."
        ],
        "correctAnswer": "B",
        "explanation": "Le SIG est vital: il permet de localiser précisément une panne souterraine à Casablanca sans avoir à creuser partout au hasard."
      },
      {
        "id": "q-45",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Quelle technologie de base de données est la plus adaptée pour gérer les millions de transactions de paiement mensuelles de la SRM-CS?",
        "options": [
          "Une base de données Relationnelle (ex: PostgreSQL ou Oracle).",
          "Un simple fichier Excel partagé.",
          "Une base de données NoSQL de type clé-valeur uniquement."
        ],
        "correctAnswer": "A",
        "explanation": "Pour les paiements, la cohérence des données (ACID) est obligatoire. Les bases relationnelles garantissent qu'une transaction est soit terminée, soit annulée, sans erreur."
      },
      {
        "id": "q-46",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Qu'est-ce que la \"Conteneurisation\" (ex: Docker) apporte à l'infrastructure informatique de la SRM?",
        "options": [
          "Elle permet de transporter les serveurs dans des conteneurs maritimes.",
          "Elle isole les applications dans des environnements légers pour faciliter leur déploiement sur n'importe quel serveur.",
          "Elle remplace le besoin de sauvegarder les données."
        ],
        "correctAnswer": "B",
        "explanation": "La SRM peut déplacer ses applications du centre de test au centre de production instantanément, garantissant que le logiciel fonctionnera de la même manière partout."
      },
      {
        "id": "q-47",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Quel est l'impact de l'IA (Intelligence Artificielle) sur la gestion de l'eau par la SRM en 2026?",
        "options": [
          "L'IA remplace les ingénieurs pour la prise de décision finale.",
          "L'IA analyse les courbes de pression pour détecter automatiquement les fuites non visibles à l'œil nu.",
          "L'IA est uniquement utilisée pour répondre aux emails des clients."
        ],
        "correctAnswer": "B",
        "explanation": "Dans un contexte de stress hydrique, l'IA est un outil de maintenance prédictive essentiel pour sauver chaque goutte d'eau."
      },
      {
        "id": "q-48",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Dans le cadre de la loi 09-08 au Maroc, quel organisme surveille la protection des données traitées par la SRM?",
        "options": [
          "L'ANRT",
          "La CNDP (Commission Nationale de contrôle de la protection des Données à caractère Personnel).",
          "Le Ministère de l'Intérieur uniquement."
        ],
        "correctAnswer": "B",
        "explanation": "La SRM doit déclarer tous ses fichiers clients à la CNDP pour garantir qu'elle respecte la vie privée des citoyens."
      },
      {
        "id": "q-49",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Que signifie le terme \"DevOps\" pour une équipe technique SRM?",
        "options": [
          "Une équipe qui fait uniquement du développement.",
          "Une collaboration étroite entre les développeurs et les administrateurs systèmes pour améliorer la qualité et la vitesse de livraison.",
          "Un nouveau langage de programmation."
        ],
        "correctAnswer": "B",
        "explanation": "Le DevOps casse les silos entre les départements informatiques, ce qui est nécessaire pour gérer l'urgence des services publics."
      },
      {
        "id": "q-50",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Quelle est la différence entre une \"API Publique\" et une \"API Privée\" pour la SRM?",
        "options": [
          "L'API publique est payante, la privée est gratuite.",
          "L'API publique est ouverte aux partenaires (ex: banques pour le paiement), la privée est réservée aux outils internes.",
          "Il n'y a aucune différence technique."
        ],
        "correctAnswer": "B",
        "explanation": "La SRM expose des API aux banques pour permettre aux citoyens de payer via leur application bancaire préférée."
      },
      {
        "id": "q-51",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Quel est l'intérêt d'utiliser Kubernetes pour la SRM-CS?",
        "options": [
          "Créer des sites web plus esthétiques.",
          "Orchestrer et gérer automatiquement des milliers de conteneurs Docker pour assurer la haute disponibilité.",
          "Remplacer le système d'exploitation Windows."
        ],
        "correctAnswer": "B",
        "explanation": "Kubernetes permet au système de la SRM de s'auto-réparer: si un serveur tombe, un autre prend le relais automatiquement."
      },
      {
        "id": "q-52",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Qu'est-ce que le \"Responsive Design\" pour les outils digitaux de la SRM?",
        "options": [
          "La capacité du site à répondre rapidement aux questions.",
          "L'adaptation automatique de l'interface à la taille de l'écran (mobile, tablette, P",
          ". C) Un design avec des couleurs vertes pour l'écologie."
        ],
        "correctAnswer": "B",
        "explanation": "Les techniciens sur le terrain utilisent des tablettes, tandis que les clients utilisent des mobiles. L'interface doit être parfaite sur tous les supports."
      },
      {
        "id": "q-53",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "En cybersécurité, qu'est-ce qu'une attaque par \"DDoS\" contre les serveurs de la SRM?",
        "options": [
          "Un vol de base de données clients.",
          "Une saturation du réseau par des millions de requêtes factices pour rendre le service indisponible.",
          "Une infiltration physique dans les bureaux."
        ],
        "correctAnswer": "B",
        "explanation": "Une attaque DDoS pourrait empêcher les citoyens de signaler une panne ou de payer leur facture, d'où l'importance des pare-feu (WAF)."
      },
      {
        "id": "q-54",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Quel est le rôle d'un \"Data Warehouse\" (Entrepôt de données) pour la SRM-CS?",
        "options": [
          "Stocker les anciens compteurs usagés.",
          "Centraliser toutes les données historiques (eau, électricité, finances) pour faire des analyses stratégiques.",
          "Héberger le site web principal de l'entreprise."
        ],
        "correctAnswer": "B",
        "explanation": "Le Data Warehouse permet à la direction de la SRM de voir l'évolution de la consommation sur 10 ans pour prévoir les futurs investissements."
      },
      {
        "id": "q-55",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Pourquoi la SRM privilégie-t-elle les logiciels Open Source pour certaines briques de son SI?",
        "options": [
          "Parce qu'ils sont totalement gratuits sans aucun coût caché.",
          "Pour garder la maîtrise du code, éviter la dépendance technologique (Lock-in) et bénéficier d'une sécurité communautaire.",
          "Parce que les logiciels propriétaires sont interdits au Maroc."
        ],
        "correctAnswer": "B",
        "explanation": "L'Open Source permet à la SRM d'adapter les outils à ses besoins spécifiques sans dépendre d'un seul fournisseur étranger."
      },
      {
        "id": "q-56",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Qu'est-ce qu'un \"Bus de données\" (ESB - Enterprise Service Bus)?",
        "options": [
          "Un véhicule transportant le matériel informatique entre les agences.",
          "Une plateforme intermédiaire qui facilite la communication entre applications incompatibles.",
          "Une technologie de câble réseau très rapide."
        ],
        "correctAnswer": "B",
        "explanation": "L'ESB agit comme un traducteur universel entre les vieux logiciels des régies et les nouveaux portails web de la SRM."
      },
      {
        "id": "q-57",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Quelle est la mission principale du département \"Exploitation et Maintenance\" en informatique?",
        "options": [
          "Acheter des nouveaux logiciels chaque mois.",
          "Garantir le fonctionnement 24h/24 et 7j/7 des serveurs et des réseaux critiques.",
          "Former les clients à l'utilisation du site web."
        ],
        "correctAnswer": "B",
        "explanation": "Les services de la SRM sont vitaux. Une panne informatique peut bloquer la distribution d'eau ou d'électricité."
      },
      {
        "id": "q-58",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "En développement Java (Spring Boot), qu'est-ce que l'Injection de Dépendances?",
        "options": [
          "Un virus informatique qui s'injecte dans le code.",
          "Un patron de conception (design pattern) qui permet de rendre le code plus modulaire et facile à tester.",
          "Une méthode pour charger les batteries des ordinateurs."
        ],
        "correctAnswer": "B",
        "explanation": "C'est la base de Spring. Cela permet de changer de base de données ou de service de SMS sans modifier tout le code de l'application."
      },
      {
        "id": "q-59",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Quel est l'avantage de l'utilisation de la méthode Scrum pour les projets SRM?",
        "options": [
          "Elle garantit qu'il n'y aura aucun retard.",
          "Elle permet de livrer des fonctionnalités par itérations et de s'adapter aux besoins réels des utilisateurs finaux.",
          "Elle permet de supprimer les réunions de travail."
        ],
        "correctAnswer": "B",
        "explanation": "Les besoins d'une SRM évoluent vite. Scrum permet de livrer une première version de l'application rapidement et de l'améliorer ensuite."
      },
      {
        "id": "q-60",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Qu'est-ce que le \"Big Data\" apporte concrètement à la gestion de l'électricité?",
        "options": [
          "Des factures plus grandes pour les clients.",
          "L'analyse de milliards de points de données pour équilibrer la charge du réseau et éviter les coupures (Blackouts).",
          "Un stockage illimité des emails des employés."
        ],
        "correctAnswer": "B",
        "explanation": "Avec le Big Data, la SRM peut anticiper les pics de consommation (ex: pendant les vagues de chaleur) et ajuster la distribution."
      },
      {
        "id": "q-61",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Quel est le rôle d'un pare-feu (Firewall) applicatif - WAF?",
        "options": [
          "Empêcher les incendies dans le centre de données.",
          "Filtrer et bloquer les requêtes malveillantes ciblant spécifiquement les applications web de la SRM.",
          "Accélérer la vitesse de téléchargement des fichiers."
        ],
        "correctAnswer": "B",
        "explanation": "Le WAF protège contre les attaques courantes comme l'injection SQL qui viserait à voler les mots de passe des clients."
      },
      {
        "id": "q-62",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Que signifie l'acronyme \"SaaS\" (Software as a Service)?",
        "options": [
          "Un logiciel installé sur un disque dur local.",
          "Un modèle de distribution de logiciels via le Cloud, accessible par abonnement sur internet.",
          "Un système d'alarme pour les serveurs."
        ],
        "correctAnswer": "B",
        "explanation": "La SRM peut utiliser des outils SaaS pour sa gestion RH ou son CRM pour être opérationnelle plus rapidement sans gérer l'infrastructure."
      },
      {
        "id": "q-63",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "En base de données, qu'est-ce qu'un \"Index\" et pourquoi est-ce utile?",
        "options": [
          "Une liste de tous les employés de l'entreprise.",
          "Une structure qui permet d'accélérer considérablement la recherche d'informations (ex: retrouver un client par son numéro de contrat).",
          "Le doigt utilisé pour cliquer sur la souris."
        ],
        "correctAnswer": "B",
        "explanation": "Sans index, chercher un client parmi 1 million de lignes prendrait plusieurs secondes. Avec un index, c'est instantané."
      },
      {
        "id": "q-64",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Qu'est-ce que la \"Redondance\" dans un système informatique critique?",
        "options": [
          "Le fait de répéter la même information plusieurs fois par erreur.",
          "Le doublement des composants (serveurs, réseaux, stockage) pour éviter une panne totale en cas de défaillance d'un seul élément.",
          "Un licenciement de personnel informatique."
        ],
        "correctAnswer": "B",
        "explanation": "Si le serveur de Casablanca tombe, le serveur de secours de Settat prend le relais. C'est la base de la continuité de service."
      },
      {
        "id": "q-65",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Quelle technologie est utilisée pour sécuriser les paiements en ligne sur le portail SRM?",
        "options": [
          "Le protocole HTTP simple.",
          "Le protocole HTTPS avec certificat TLS/SSL et authentification 3D Secure.",
          "L'envoi du numéro de carte par email crypté."
        ],
        "correctAnswer": "B",
        "explanation": "HTTPS chiffre les données entre le citoyen et la SRM, empêchant les pirates de voler les informations bancaires."
      },
      {
        "id": "q-66",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Quel est le but de la \"Digitalisation du parcours client\" à la SRM-CS?",
        "options": [
          "Obliger les clients à n'utiliser que des ordinateurs.",
          "Permettre au client de réaliser toutes ses démarches (abonnement, résiliation, paiement) sans se déplacer en agence.",
          "Supprimer le papier pour économiser les arbres uniquement."
        ],
        "correctAnswer": "B",
        "explanation": "C'est un gain de temps pour le citoyen et une réduction des files d'attente physiques en agence."
      },
      {
        "id": "q-67",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Qu'est-ce qu'une \"API First Strategy\"?",
        "options": [
          "Construire l'interface visuelle avant de penser aux données.",
          "Concevoir d'abord les API de données pour que n'importe quelle application (Web, Mobile, Partenaire) puisse les consommer plus tard.",
          "Acheter les API les plus chères du marché en premier."
        ],
        "correctAnswer": "B",
        "explanation": "Cela garantit que le système technique de la SRM sera prêt pour le futur, peu importe les nouvelles applications qu'ils créeront."
      },
      {
        "id": "q-68",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Quel est le rôle d'un \"Load Balancer\" (Répartiteur de charge)?",
        "options": [
          "Peser les camions de maintenance de la SRM.",
          "Distribuer les requêtes des utilisateurs entre plusieurs serveurs pour éviter qu'un seul ne soit surchargé.",
          "Équilibrer la tension électrique dans les bureaux."
        ],
        "correctAnswer": "B",
        "explanation": "Lors de l'envoi des factures, des milliers de personnes se connectent en même temps. Le Load Balancer répartit le travail pour que le site reste rapide."
      },
      {
        "id": "q-69",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "En Java, quelle est la différence entre un \"JRE\" et un \"JDK\"?",
        "options": [
          "Le JRE sert à exécuter les programmes, le JDK sert à les développer et à les compiler.",
          "Le JDK est pour Windows, le JRE est pour Linux.",
          "Ce sont deux noms pour la même chose."
        ],
        "correctAnswer": "A",
        "explanation": "L'ingénieur SRM utilise le JDK pour écrire le code de la facturation, tandis que le serveur de production n'a besoin que du JRE."
      },
      {
        "id": "q-70",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Qu'est-ce que le \"Shadow IT\" et pourquoi est-ce un risque pour la SRM?",
        "options": [
          "L'utilisation de technologies de pointe par l'équipe informatique.",
          "L'utilisation de logiciels ou services Cloud par les employés sans l'accord du département informatique.",
          "Le piratage des systèmes pendant la nuit."
        ],
        "correctAnswer": "B",
        "explanation": "Si un employé utilise Dropbox pour stocker des plans de réseau confidentiels, cela crée une faille de sécurité majeure pour la SRM."
      },
      {
        "id": "q-71",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Quel est le rôle de la \"Business Intelligence\" (BI) pour un décideur à la SRM?",
        "options": [
          "Espionner les entreprises concurrentes.",
          "Transformer les données brutes en tableaux de bord visuels pour aider à la prise de décision stratégique.",
          "Rédiger des rapports automatiques sur l'intelligence des employés."
        ],
        "correctAnswer": "B",
        "explanation": "La BI permet au DG de voir en un coup d'œil quelles zones de Casablanca consomment le plus d'énergie ce mois-ci."
      },
      {
        "id": "q-72",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Qu'est-ce que l'architecture \"Serverless\"?",
        "options": [
          "Une informatique où il n'y a plus aucun serveur physique au monde.",
          "Un modèle où le développeur écrit du code sans se soucier de la gestion des serveurs, gérée par le fournisseur Cloud.",
          "Un serveur qui fonctionne sans électricité."
        ],
        "correctAnswer": "B",
        "explanation": "C'est utile pour des petites tâches automatiques (ex: envoyer un SMS de rappel) sans avoir à payer un serveur entier qui tourne 24h/24."
      },
      {
        "id": "q-73",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "En cybersécurité, qu'est-ce qu'un \"Pentest\" (Test d'intrusion)?",
        "options": [
          "Un test pour vérifier la qualité de l'encre des stylos.",
          "Une simulation d'attaque réelle autorisée pour trouver les failles de sécurité avant les pirates.",
          "Un examen de passage pour les nouveaux ingénieurs."
        ],
        "correctAnswer": "B",
        "explanation": "La SRM réalise des Pentests chaque année pour s'assurer que ses systèmes résistent aux tentatives de hack."
      },
      {
        "id": "q-74",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Qu'est-ce qu'une \"Base de données NoSQL\" (ex: MongoDB)?",
        "options": [
          "Une base de données qui interdit le langage SQL.",
          "Une base de données non relationnelle capable de gérer des données massives et non structurées (ex: logs de compteurs).",
          "Une base de données très lente."
        ],
        "correctAnswer": "B",
        "explanation": "NoSQL est idéal pour stocker les logs techniques des millions d'objets connectés (IoT) de la SRM."
      },
      {
        "id": "q-75",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Quel est l'intérêt de la \"Digital Twin\" (Jumeau Numérique) pour la SRM-CS?",
        "options": [
          "Avoir un deuxième site web identique au premier.",
          "Créer une réplique virtuelle exacte des réseaux physiques pour simuler des pannes ou des travaux avant de les faire en vrai.",
          "Engager des jumeaux pour travailler dans les agences."
        ],
        "correctAnswer": "B",
        "explanation": "C'est une technologie de pointe qui permet de tester l'impact d'une coupure d'eau dans un quartier virtuel avant de toucher aux vannes réelles."
      },
      {
        "id": "q-76",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "En développement web, que signifie le terme \"Backend\"?",
        "options": [
          "La partie visible du site web par l'utilisateur.",
          "La partie cachée (serveur, base de données, logique métier) qui traite les informations.",
          "L'arrière du boîtier de l'ordinateur."
        ],
        "correctAnswer": "B",
        "explanation": "C'est là que tu travailles avec Spring Boot pour calculer le montant de la facture à partir des données de consommation."
      },
      {
        "id": "q-77",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Qu'est-ce que le \"Gouvernance des données\" (Data Governance)?",
        "options": [
          "Le contrôle des données par le gouvernement uniquement.",
          "Un ensemble de règles et de processus pour garantir la qualité, la disponibilité et la sécurité des données de l'entreprise.",
          "Le stockage des données sur des disques durs sécurisés."
        ],
        "correctAnswer": "B",
        "explanation": "Cela garantit que le nom du client est écrit de la même façon dans tous les logiciels de la SRM."
      },
      {
        "id": "q-78",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Quel est l'avantage du protocole \"MQTT\" pour la SRM?",
        "options": [
          "C'est un protocole pour envoyer des emails très lourds.",
          "C'est un protocole ultra-léger idéal pour la communication entre les compteurs intelligents (IoT) et les serveurs.",
          "C'est un nouveau système d'exploitation."
        ],
        "correctAnswer": "B",
        "explanation": "MQTT consomme très peu d'énergie et de bande passante, parfait pour des millions de capteurs disséminés dans la région."
      },
      {
        "id": "q-79",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Qu'est-ce que la \"Dette Technique\" en génie logiciel?",
        "options": [
          "L'argent que la SRM doit à ses fournisseurs de serveurs.",
          "Le coût futur des corrections nécessaires à cause d'un code écrit trop vite ou de mauvaise qualité au début.",
          "Une taxe sur les équipements informatiques importés."
        ],
        "correctAnswer": "B",
        "explanation": "Si les ingénieurs SRM codent mal aujourd'hui pour aller vite, cela coûtera beaucoup plus cher à maintenir dans 5 ans."
      },
      {
        "id": "q-80",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Quelle est la fonction principale d'un \"Active Directory\" (AD)?",
        "options": [
          "Répertorier toutes les adresses postales des agences.",
          "Gérer les identités, les droits d'accès et les ordinateurs des employés de la SRM de manière centralisée.",
          "Diffuser des publicités sur les écrans de l'entreprise."
        ],
        "correctAnswer": "B",
        "explanation": "L'AD permet à un ingénieur SRM d'utiliser le même identifiant pour son email, son PC et ses logiciels métier."
      },
      {
        "id": "q-81",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "En React, qu'est-ce que le \"Virtual DOM\"?",
        "options": [
          "Une version payante du site web.",
          "Une copie légère du DOM réel qui permet de mettre à jour l'affichage de façon ultra-rapide sans recharger toute la page.",
          "Un casque de réalité virtuelle pour les développeurs."
        ],
        "correctAnswer": "B",
        "explanation": "C'est ce qui rend tes applications React si fluides pour l'utilisateur final."
      },
      {
        "id": "q-82",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Qu'est-ce qu'un \"Plan de Reprise d'Activité\" (PR",
        "options": [
          "?A) Un plan pour recruter des nouveaux employés.",
          "Une stratégie technique pour relancer les systèmes informatiques le plus vite possible après une catastrophe (incendie, séisme).",
          "Un planning pour la reprise du travail après les vacances."
        ],
        "correctAnswer": "B",
        "explanation": "Le PRA garantit que même si le centre de données de Casablanca brûle, le service pourra redémarrer ailleurs en quelques heures."
      },
      {
        "id": "q-83",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Quel est le rôle d'un \"Proxy\" dans un réseau d'entreprise?",
        "options": [
          "Remplacer l'administrateur système quand il est absent.",
          "Agir comme intermédiaire entre le réseau interne et internet pour sécuriser et filtrer les accès.",
          "Accélérer la vitesse de la souris."
        ],
        "correctAnswer": "B",
        "explanation": "Le Proxy protège les ordinateurs de la SRM en empêchant les employés d'accéder à des sites dangereux."
      },
      {
        "id": "q-84",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Que signifie l'approche \"Mobile First\"?",
        "options": [
          "Donner un téléphone portable à chaque employé en priorité.",
          "Concevoir un site ou une application en pensant d'abord à l'utilisation sur smartphone avant la version PC.",
          "Acheter uniquement des serveurs mobiles."
        ],
        "correctAnswer": "B",
        "explanation": "La majorité des Marocains accèdent aux services digitaux via leur mobile. Le site de la SRM doit donc être parfait sur téléphone avant tout."
      },
      {
        "id": "q-85",
        "chapterName": "Transformation digitale, architecture et génie logiciel",
        "questionText": "Pourquoi la SRM-CS doit-elle mettre en place un \"Open Data portal\"?",
        "options": [
          "Pour donner gratuitement de l'eau aux citoyens.",
          "Pour partager des données non confidentielles (ex: statistiques de consommation régionale) avec les chercheurs et les startups.",
          "Pour laisser n'importe qui modifier ses bases de données."
        ],
        "correctAnswer": "B",
        "explanation": "L'Open Data favorise l'innovation et la transparence, permettant à l'écosystème tech marocain de créer des solutions utiles à partir des données de la SRM."
      }
    ]
  },
  {
    "chapterId": "ch3",
    "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
    "questions": [
      {
        "id": "q-86",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Quelle est la loi marocaine principale régissant la Cybersécurité, particulièrement pour les infrastructures d'importance vitale comme la SRM?",
        "options": [
          "Loi 09-08",
          "Loi 05-20",
          "Loi 31-13"
        ],
        "correctAnswer": "B",
        "explanation": "La Loi 05-20 définit le cadre de protection des systèmes d'information des administrations de l'État et des infrastructures critiques (EIV). La SRM en fait partie."
      },
      {
        "id": "q-87",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Qu'est-ce qu'une \"Infrastructure d'Importance Vitale\" (IIV) dans le contexte de la SRM-CS?",
        "options": [
          "Un bâtiment administratif avec beaucoup d'employés.",
          "Un système dont l'arrêt pourrait avoir un impact grave sur la santé, la sécurité ou l'économie de la région (ex: distribution d'eau).",
          "Un serveur de stockage pour les archives papier."
        ],
        "correctAnswer": "B",
        "explanation": "La SRM gère des ressources vitales. Sa cybersécurité n'est pas une option, c'est une obligation légale de sécurité nationale."
      },
      {
        "id": "q-88",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Quel organisme marocain est chargé de coordonner la stratégie nationale de cybersécurité et de répondre aux incidents majeurs?",
        "options": [
          "L'ANRT",
          "La DGSSI (Direction Générale de la Sécurité des Systèmes d'Information).",
          "Le Ministère de la Justice."
        ],
        "correctAnswer": "B",
        "explanation": "La DGSSI (via le ma-CERT) est l'autorité qui surveille et aide les organismes publics et IIV à se protéger contre les cyberattaques."
      },
      {
        "id": "q-89",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Pour sécuriser les communications entre les compteurs d'eau connectés (IoT) et les serveurs SRM, quel protocole est privilégié pour sa légèreté et sa sécurité?",
        "options": [
          "HTTP/2",
          "MQTT (avec TLS)",
          "Telnet"
        ],
        "correctAnswer": "B",
        "explanation": "MQTT est conçu pour l'IoT. Associé à TLS (chiffrement), il permet d'envoyer des données de consommation de manière sécurisée même avec une faible bande passante."
      },
      {
        "id": "q-90",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Qu'est-ce que l'OWASP Top 10 et pourquoi est-ce important pour ton travail de développeur à la SRM?",
        "options": [
          "Un classement des 10 meilleurs serveurs au monde.",
          "Une liste des 10 vulnérabilités web les plus critiques (Injection SQL, XSS, etc.) à éviter lors du codage.",
          "Une méthode de gestion de projet agile."
        ],
        "correctAnswer": "B",
        "explanation": "En tant qu'ingénieur génie logiciel, tu dois garantir que le portail client de la SRM ne peut pas être piraté via des failles classiques listées par l'OWASP."
      },
      {
        "id": "q-91",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Dans une architecture Microservices (Spring Boot), quel mécanisme est le plus sûr pour gérer l'authentification des utilisateurs de manière décentralisée?",
        "options": [
          "Les Sessions PHP classiques.",
          "Les JWT (JSON Web Tokens) signés numériquement.",
          "Un simple fichier texte avec les noms d'utilisateurs."
        ],
        "correctAnswer": "B",
        "explanation": "Le JWT permet de passer l'identité de l'utilisateur entre différents microservices (Eau -> Électricité -> Facture) sans avoir à se reconnecter à chaque fois."
      },
      {
        "id": "q-92",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Qu'est-ce que la \"Segmentation Réseau\" au sein de la SRM-CS?",
        "options": [
          "Séparer physiquement les câbles réseau par couleur.",
          "Isoler les réseaux critiques (contrôle des vannes d'eau) du réseau administratif (bureautique/Wi-Fi public).",
          "Diviser le budget informatique entre les différentes provinces."
        ],
        "correctAnswer": "B",
        "explanation": "Cela empêche un virus entré par l'ordinateur d'un secrétaire de se propager jusqu'au système qui contrôle la distribution d'eau de la ville."
      },
      {
        "id": "q-93",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Quelle est la différence entre le chiffrement \"At-Rest\" et \"In-Transit\" pour les données des citoyens?",
        "options": [
          "At-Rest concerne les données sur disque, In-Transit concerne les données qui circulent sur le réseau.",
          "At-Rest est pour les emails, In-Transit est pour les bases de données.",
          "Il n'y a aucune différence technique."
        ],
        "correctAnswer": "A",
        "explanation": "La SRM doit chiffrer les données dans la base de données (At-Rest) ET lors de l'envoi au navigateur du client via HTTPS (In-Transit)."
      },
      {
        "id": "q-94",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Qu'est-ce qu'une attaque de type \"Ransomware\" et comment la SRM peut-elle s'en protéger efficacement?",
        "options": [
          "Un vol de mot de passe par email.",
          "Un logiciel malveillant qui chiffre les données et demande une rançon, dont on se protège via des sauvegardes déconnectées (Hors-ligne).",
          "Une panne de courant généralisée."
        ],
        "correctAnswer": "B",
        "explanation": "Les sauvegardes régulières et isolées du réseau principal sont la seule garantie de retrouver ses données sans payer en cas d'attaque par rançongiciel."
      },
      {
        "id": "q-95",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Quel est le rôle d'un SOC (Security Operations Center) pour la SRM-CS?",
        "options": [
          "Réparer les ordinateurs en panne.",
          "Une équipe et des outils dédiés à la surveillance 24h/24 des événements de sécurité pour détecter les intrusions.",
          "Organiser les événements sociaux de l'entreprise."
        ],
        "correctAnswer": "B",
        "explanation": "Le SOC analyse les logs (journaux) de tout le SI en temps réel pour stopper une cyberattaque avant qu'elle ne fasse des dégâts."
      },
      {
        "id": "q-96",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Que signifie le principe du \"Moindre Privilège\" (Least Privilege)?",
        "options": [
          "Donner les meilleurs ordinateurs aux directeurs.",
          "Donner à chaque utilisateur ou système uniquement les accès strictement nécessaires à son travail.",
          "Supprimer tous les accès administrateurs."
        ],
        "correctAnswer": "B",
        "explanation": "Un technicien de relevé de compteur ne doit pas avoir accès à la base de données des salaires. Cela limite l'impact si son compte est piraté."
      },
      {
        "id": "q-97",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Dans le cadre de l'IoT, qu'est-ce que le \"Edge Computing\"?",
        "options": [
          "Envoyer toutes les données directement dans le Cloud.",
          "Traiter les données au plus près de la source (ex: sur le compteur lui-même) avant de les envoyer au serveur central.",
          "Une nouvelle marque d'ordinateurs portables."
        ],
        "correctAnswer": "B",
        "explanation": "Cela permet de réduire la charge réseau et de réagir plus vite en cas d'anomalie détectée directement sur le terrain."
      },
      {
        "id": "q-98",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Qu'est-ce qu'une \"DMZ\" (Zone Démilitarisée) dans l'infrastructure réseau de la SRM?",
        "options": [
          "Une zone de guerre entre deux départements.",
          "Un sous-réseau isolé qui héberge les serveurs exposés à internet (Web, Mail) pour protéger le réseau interne.",
          "Un bureau où les téléphones sont interdits."
        ],
        "correctAnswer": "B",
        "explanation": "Si le serveur web de la DMZ est piraté, le pirate n'a toujours pas accès au réseau interne où se trouvent les bases de données critiques."
      },
      {
        "id": "q-99",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Quel est le but principal de l'authentification multi-facteurs (MF",
        "options": [
          "pour les ingénieurs SRM?A) Utiliser plusieurs mots de passe compliqués.",
          "Ajouter une couche de sécurité (ex: code SMS ou application) en plus du mot de passe pour valider l'identité.",
          "Permettre à plusieurs personnes d'utiliser le même compte."
        ],
        "correctAnswer": "B",
        "explanation": "Même si un pirate vole ton mot de passe d'ingénieur, il ne pourra pas se connecter sans le code généré sur ton téléphone."
      },
      {
        "id": "q-100",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Qu'est-ce qu'un \"Plan de Continuité d'Activité\" (PC",
        "options": [
          "?A) Un planning de vacances pour les employés.",
          "Un ensemble de mesures pour maintenir les services essentiels (eau/élec) même en cas de sinistre informatique majeur.",
          "Une méthode pour augmenter le chiffre d'affaires."
        ],
        "correctAnswer": "B",
        "explanation": "Le PCA définit comment la SRM continue de fonctionner si son siège social ou son centre de données principal est inutilisable."
      },
      {
        "id": "q-101",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "En cybersécurité, que signifie l'acronyme \"IAM\"?",
        "options": [
          "Intelligence Artificielle Marocaine.",
          "Identity and Access Management (Gestion des Identités et des Accès).",
          "Installation Automatique de Matériel."
        ],
        "correctAnswer": "B",
        "explanation": "L'IAM centralise qui est qui dans l'entreprise et qui a le droit de faire quoi sur quel serveur."
      },
      {
        "id": "q-102",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Quel est l'intérêt d'un \"VPN\" (Virtual Private Network) pour les employés de la SRM en télétravail?",
        "options": [
          "Accéder à des sites bloqués au Maroc.",
          "Créer un tunnel sécurisé et chiffré pour accéder au réseau interne de la SRM depuis internet.",
          "Augmenter la vitesse de la connexion internet."
        ],
        "correctAnswer": "B",
        "explanation": "Le VPN garantit que les données professionnelles ne sont pas interceptées lorsqu'un ingénieur travaille depuis chez lui ou un café."
      },
      {
        "id": "q-103",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Qu'est-ce que le \"Zero Trust\" (Confiance Zéro) en architecture de sécurité?",
        "options": [
          "Ne faire confiance à aucun employé de l'entreprise.",
          "Un modèle où aucun utilisateur ou système n'est considéré comme sûr par défaut, même s'il est à l'intérieur du réseau.",
          "Un système sans aucun mot de passe."
        ],
        "correctAnswer": "B",
        "explanation": "On vérifie l'identité et la sécurité de l'appareil à chaque tentative de connexion, partout et tout le temps."
      },
      {
        "id": "q-104",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Quelle est la fonction d'un IDS/IPS dans le réseau de la SRM?",
        "options": [
          "Détecter et bloquer automatiquement les tentatives d'intrusion et les comportements suspects sur le réseau.",
          "Améliorer la qualité de l'image des caméras de surveillance.",
          "Gérer l'inventaire des câbles réseau."
        ],
        "correctAnswer": "A",
        "explanation": "L'IDS détecte l'attaque, l'IPS (Prevention) la bloque activement."
      },
      {
        "id": "q-105",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Pourquoi est-il dangereux de laisser des \"Shadow IoT\" (objets connectés non déclarés) sur le réseau SRM?",
        "options": [
          "Parce qu'ils consomment trop de batterie.",
          "Parce qu'ils peuvent servir de porte d'entrée non sécurisée aux pirates pour infiltrer le réseau principal.",
          "Parce qu'ils interfèrent avec les ondes radio."
        ],
        "correctAnswer": "B",
        "explanation": "Une simple caméra ou une imprimante connectée mal configurée peut permettre à un hacker de contourner tous les pare-feu de la SRM."
      },
      {
        "id": "q-106",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Qu'est-ce que le \"Patch Management\" (Gestion des correctifs)?",
        "options": [
          "L'installation de nouvelles fonctionnalités chaque semaine.",
          "Le processus de mise à jour régulière des logiciels pour corriger les failles de sécurité connues.",
          "Le remplacement physique des serveurs usés."
        ],
        "correctAnswer": "B",
        "explanation": "La plupart des piratages utilisent des failles qui auraient pu être corrigées par une simple mise à jour (Windows, Linux, Java)."
      },
      {
        "id": "q-107",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Dans une architecture Cloud, qu'est-ce que la \"Responsabilité Partagée\"?",
        "options": [
          "Le fournisseur et le client sont tous deux responsables de la sécurité à différents niveaux.",
          "Seul le fournisseur de Cloud est responsable en cas de piratage.",
          "La responsabilité est divisée entre les employés de la SRM."
        ],
        "correctAnswer": "A",
        "explanation": "Amazon ou Microsoft sécurisent le serveur physique (Hardware), mais c'est l'ingénieur SRM qui doit sécuriser son code Spring Boot et ses accès (Software)."
      },
      {
        "id": "q-108",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Quel est l'objectif d'un audit de sécurité (ou Pentest) régulier?",
        "options": [
          "Vérifier que les employés arrivent à l'heure.",
          "Identifier les failles réelles du système en simulant une attaque avant qu'un vrai pirate ne les exploite.",
          "Compter le nombre de serveurs dans le centre de données."
        ],
        "correctAnswer": "B",
        "explanation": "C'est un \"crash-test\" pour l'informatique de la SRM."
      },
      {
        "id": "q-109",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Qu'est-ce qu'une \"Injection SQL\" et comment l'éviter avec Spring Boot?",
        "options": [
          "Une méthode pour ajouter des données rapidement.",
          "Une attaque où un pirate insère du code malveillant dans un formulaire, évitée en utilisant des \"Prepared Statements\" ou Spring Data JPA.",
          "Une mise à jour de la base de données."
        ],
        "correctAnswer": "B",
        "explanation": "En utilisant les outils standards de Spring (JPA/Hibernate), les requêtes sont automatiquement protégées contre l'injection de code pirate."
      },
      {
        "id": "q-110",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Quel est le rôle de la norme ISO/IEC 27001?",
        "options": [
          "Définir la qualité de l'eau potable.",
          "Fournir un cadre international pour la mise en place d'un Système de Gestion de la Sécurité de l'Information (SMSI).",
          "Régler la vitesse des moteurs électriques."
        ],
        "correctAnswer": "B",
        "explanation": "C'est la certification de référence. Si la SRM est certifiée 27001, cela prouve qu'elle gère sa sécurité avec des processus sérieux et reconnus."
      },
      {
        "id": "q-111",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Qu'est-ce que le \"Hameçonnage\" (Phishing) et comment la SRM peut-elle le limiter?",
        "options": [
          "Une technique de pêche dans les barrages.",
          "Une tentative de vol d'identifiants via des emails frauduleux, limitée par la sensibilisation et des filtres anti-spam.",
          "Une attaque contre les compteurs d'eau."
        ],
        "correctAnswer": "B",
        "explanation": "L'humain est souvent le maillon faible. La formation du personnel est aussi importante que les pare-feu."
      },
      {
        "id": "q-112",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "En réseau, qu'est-ce qu'un \"VLAN\"?",
        "options": [
          "Un câble réseau très long.",
          "Un réseau local virtuel qui permet de regrouper logiquement des équipements même s'ils sont sur des commutateurs différents.",
          "Un type de serveur de stockage."
        ],
        "correctAnswer": "B",
        "explanation": "Les VLAN permettent de séparer virtuellement le réseau des \"Ingénieurs\" de celui des \"Comptables\" pour plus de sécurité."
      },
      {
        "id": "q-113",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Qu'est-ce que la \"Souveraineté Numérique\" pour le Maroc en 2026?",
        "options": [
          "Utiliser uniquement des logiciels créés au Maroc.",
          "La capacité du pays à contrôler ses propres données, infrastructures et décisions dans l'espace numérique.",
          "Interdire l'utilisation d'internet provenant de l'étranger."
        ],
        "correctAnswer": "B",
        "explanation": "Pour la SRM, cela signifie ne pas dépendre d'une seule technologie étrangère qui pourrait être coupée ou espionnée."
      },
      {
        "id": "q-114",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Quel est le risque lié à l'utilisation de protocoles non chiffrés comme Telnet ou HTTP simple?",
        "options": [
          "Ils sont trop lents.",
          "Les données (y compris les mots de passe) circulent en texte clair et peuvent être lues par n'importe qui sur le réseau.",
          "Ils ne fonctionnent pas sur les nouveaux ordinateurs."
        ],
        "correctAnswer": "B",
        "explanation": "Il faut toujours privilégier SSH (pour Telnet) et HTTPS (pour HTTP)."
      },
      {
        "id": "q-115",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Qu'est-ce qu'un \"Data Loss Prevention\" (DLP)?",
        "options": [
          "Un système pour retrouver les fichiers effacés par erreur.",
          "Un outil qui surveille et empêche la fuite de données sensibles (ex: liste des clients) vers l'extérieur de l'entreprise.",
          "Une sauvegarde automatique sur le Cloud."
        ],
        "correctAnswer": "B",
        "explanation": "Le DLP empêche, par exemple, qu'un employé envoie le fichier de tous les clients de Casablanca sur sa boîte mail personnelle."
      },
      {
        "id": "q-116",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Pourquoi la sécurité physique des centres de données SRM est-elle aussi importante que la sécurité logique?",
        "options": [
          "Pour éviter que les serveurs ne prennent la poussière.",
          "Parce qu'un accès physique permet de voler des disques durs ou de brancher des dispositifs pirates directement sur le réseau.",
          "Pour économiser sur l'assurance du bâtiment."
        ],
        "correctAnswer": "B",
        "explanation": "Contrôle d'accès, caméras et badges sont indispensables pour protéger le cœur informatique de la SRM."
      },
      {
        "id": "q-117",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Qu'est-ce que le \"SIEM\" (Security Information and Event Management)?",
        "options": [
          "Un logiciel de gestion des salaires.",
          "Une plateforme qui centralise et analyse les logs de sécurité de toute l'entreprise pour détecter des menaces complexes.",
          "Un protocole pour les compteurs électriques."
        ],
        "correctAnswer": "B",
        "explanation": "Le SIEM est le cerveau du SOC (vu à la question 10). Il corrèle les données pour voir, par exemple, qu'une connexion suspecte à 3h du matin est liée à un téléchargement massif de données."
      },
      {
        "id": "q-118",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Quel est l'intérêt de la \"Double Adduction\" (Redondance réseau) pour la SRM-CS?",
        "options": [
          "Payer deux fois moins cher son abonnement internet.",
          "Avoir deux chemins physiques différents pour la fibre optique afin que le réseau reste actif si un câble est coupé par des travaux.",
          "Utiliser deux ordinateurs en même temps."
        ],
        "correctAnswer": "B",
        "explanation": "Dans une région en chantier comme Casablanca, les ruptures de câbles sont fréquentes. La redondance évite la coupure de service."
      },
      {
        "id": "q-119",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Qu'est-ce qu'un certificat SSL/TLS?",
        "options": [
          "Une attestation de réussite pour un ingénieur.",
          "Un fichier numérique qui permet d'authentifier l'identité d'un site web et de chiffrer les échanges de données.",
          "Un logiciel pour nettoyer les virus."
        ],
        "correctAnswer": "B",
        "explanation": "C'est ce qui active le petit cadenas vert dans le navigateur quand un client se connecte au portail SRM."
      },
      {
        "id": "q-120",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Quel est le rôle de la DNSSI (Directive Nationale de la Sécurité des Systèmes d'Information) au Maroc?",
        "options": [
          "Donner des cours d'informatique dans les écoles.",
          "Fixer les règles de sécurité obligatoires que toutes les administrations et IIV marocaines doivent appliquer.",
          "Vendre des logiciels de sécurité."
        ],
        "correctAnswer": "B",
        "explanation": "La SRM doit obligatoirement suivre les règles de la DNSSI pour être en conformité avec l'État."
      },
      {
        "id": "q-121",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "En développement mobile pour la SRM, qu'est-ce que le \"Certificate Pinning\"?",
        "options": [
          "Une façon de coller des étiquettes sur les téléphones.",
          "Une technique de sécurité qui force l'application à n'accepter qu'un certificat SSL spécifique, empêchant les interceptions de données.",
          "Un code PIN pour déverrouiller l'application."
        ],
        "correctAnswer": "B",
        "explanation": "C'est une sécurité avancée pour éviter qu'un pirate ne s'interpose entre l'application mobile et le serveur SRM."
      },
      {
        "id": "q-122",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Qu'est-ce que le \"Géo-fencing\" appliqué aux actifs de la SRM?",
        "options": [
          "Mettre des clôtures réelles autour de toutes les stations.",
          "Une technologie qui alerte si un équipement mobile (ex: tablette de technicien ou véhicule) sort d'une zone géographique définie.",
          "Un système de cartographie par satellite."
        ],
        "correctAnswer": "B",
        "explanation": "Cela permet de détecter immédiatement si une tablette contenant des données sensibles a été volée et emportée hors de la zone d'intervention."
      },
      {
        "id": "q-123",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Quelle est la différence entre un \"Cold Site\" et un \"Hot Site\" pour le secours informatique?",
        "options": [
          "Le Cold Site est à la montagne, le Hot Site est au désert.",
          "Le Cold Site est un local vide prêt à recevoir du matériel, le Hot Site est une copie miroir du centre de données prête à démarrer en quelques minutes.",
          "Le Hot Site est plus cher mais beaucoup plus rapide pour reprendre l'activité."
        ],
        "correctAnswer": "B",
        "alsoCorrect": "C",
        "explanation": "Pour des services critiques comme l'eau et l'électricité, la SRM privilégie des solutions proches du \"Hot Site\" pour éviter toute coupure longue."
      },
      {
        "id": "q-124",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Qu'est-ce qu'une \"Backdoor\" (Porte dérobée)?",
        "options": [
          "Une sortie de secours dans le bâtiment informatique.",
          "Un accès secret installé illégalement dans un logiciel ou un système pour en prendre le contrôle plus tard.",
          "Un mot de passe oublié qu'on peut récupérer."
        ],
        "correctAnswer": "B",
        "explanation": "C'est l'une des plus grandes craintes des ingénieurs sécurité: qu'un code malveillant soit caché dans un logiciel acheté à un fournisseur."
      },
      {
        "id": "q-125",
        "chapterName": "Cybersécurité, réseaux et infrastructures critiques (IoT)",
        "questionText": "Pourquoi la SRM doit-elle effectuer des sauvegardes \"Immuables\"?",
        "options": [
          "Parce qu'elles prennent moins de place.",
          "Parce que ce sont des sauvegardes qui ne peuvent pas être modifiées ou effacées, même par un administrateur piraté (protection contre les ransomwares).",
          "Parce qu'elles sont gratuites."
        ],
        "correctAnswer": "B",
        "explanation": "Si un ransomware crypte tout le réseau, les sauvegardes immuables restent intactes et permettent de tout reconstruire proprement."
      }
    ]
  },
  {
    "chapterId": "ch4",
    "chapterName": "Réseaux et protocoles de communication",
    "questions": [
      {
        "id": "q-126",
        "chapterName": "Réseaux et protocoles de communication",
        "questionText": "Quel est le rôle principal du modèle OSI (7 couches) pour un ingénieur?",
        "options": [
          "Organiser les dossiers sur le serveur.",
          "Fournir un cadre standard pour comprendre comment les données circulent d'une application à un câble physique.",
          "Calculer la vitesse de téléchargement."
        ],
        "correctAnswer": "B",
        "explanation": "En tant que dév, tu travailles en couche 7 (Application/HTTP), mais tu dois comprendre la couche 3 (IP) et 4 (TCP) pour débugger pourquoi ton API ne répond pas."
      },
      {
        "id": "q-127",
        "chapterName": "Réseaux et protocoles de communication",
        "questionText": "Quelle est la différence entre les protocoles TCP et UDP?",
        "options": [
          "TCP est plus rapide, UDP est plus sûr.",
          "TCP garantit la livraison des paquets (fiable), alors qu'UDP est plus rapide mais sans garantie (streaming, voix).",
          "UDP n'existe plus en 2026."
        ],
        "correctAnswer": "B",
        "explanation": "Pour la facturation SRM, on utilise TCP (on ne peut pas perdre une donnée de paiement). Pour la télésurveillance vidéo des stations, on peut utiliser UDP."
      },
      {
        "id": "q-128",
        "chapterName": "Réseaux et protocoles de communication",
        "questionText": "Dans un réseau SRM, à quoi sert le protocole DHCP?",
        "options": [
          "À crypter les emails.",
          "À attribuer automatiquement une adresse IP à chaque appareil (PC, tablette, compteur) qui se connecte au réseau.",
          "À mesurer la consommation d'eau."
        ],
        "correctAnswer": "B",
        "explanation": "Sans DHCP, l'administrateur devrait taper manuellement l'adresse IP sur chaque ordinateur de la SRM-CS."
      },
      {
        "id": "q-129",
        "chapterName": "Réseaux et protocoles de communication",
        "questionText": "Qu'est-ce que le DNS (Domain Name System)?",
        "options": [
          "Un système de sécurité contre les virus.",
          "Un annuaire qui traduit les noms de domaine (ex: portail.srm.ma) en adresses IP compréhensibles par les machines.",
          "Une marque de serveur."
        ],
        "correctAnswer": "B",
        "explanation": "C'est grâce au DNS que le client peut taper l'adresse web au lieu de retenir une suite de chiffres comme 196.x.x.x."
      },
      {
        "id": "q-130",
        "chapterName": "Réseaux et protocoles de communication",
        "questionText": "Quel est l'avantage de l'IPv6 par rapport à l'IPv4 pour la SRM en 2026?",
        "options": [
          "Il est plus facile à retenir.",
          "Il offre un nombre quasi illimité d'adresses, ce qui est indispensable pour connecter des millions d'objets (IoT) à Casablanca.",
          "Il rend internet gratuit."
        ],
        "correctAnswer": "B",
        "explanation": "L'IPv4 est saturé. Avec l'IPv6, chaque compteur d'eau au Maroc peut avoir sa propre adresse IP unique au monde."
      },
      {
        "id": "q-131",
        "chapterName": "Réseaux et protocoles de communication",
        "questionText": "Qu'est-ce qu'un \"Subnet Mask\" (Masque de sous-réseau)?",
        "options": [
          "Une protection pour les serveurs contre la poussière.",
          "Un paramètre qui définit la taille du réseau et sépare la partie \"Réseau\" de la partie \"Hôte\" dans une adresse IP.",
          "Un mot de passe réseau."
        ],
        "correctAnswer": "B",
        "explanation": "Cela permet de diviser le réseau de la SRM en petits groupes (ex: Agence Settat, Agence Casablanca) pour mieux gérer le trafic."
      },
      {
        "id": "q-132",
        "chapterName": "Réseaux et protocoles de communication",
        "questionText": "Quel équipement réseau travaille principalement sur la \"Couche 3\" (Réseau) pour diriger les données entre deux villes différentes?",
        "options": [
          "Le Switch (Commutateur).",
          "Le Router (Routeur).",
          "Le Hub."
        ],
        "correctAnswer": "B",
        "explanation": "Le routeur est le \"GPS\" du réseau. C'est lui qui sait quel chemin prendre pour envoyer une donnée de Settat vers le centre de calcul de Casablanca."
      },
      {
        "id": "q-133",
        "chapterName": "Réseaux et protocoles de communication",
        "questionText": "En développement web (React/Spring), que signifie le code d'erreur HTTP 504 (Gateway Timeout)?",
        "options": [
          "Le mot de passe est incorrect.",
          "Un serveur intermédiaire (comme un Proxy ou Load Balancer) n'a pas reçu de réponse rapide du serveur final.",
          "La page demandée n'existe pas."
        ],
        "correctAnswer": "B",
        "explanation": "C'est souvent un problème de réseau ou de serveur backend trop lent à répondre."
      },
      {
        "id": "q-134",
        "chapterName": "Réseaux et protocoles de communication",
        "questionText": "Qu'est-ce que le protocole \"ICMP\" utilisé par la commande \"ping\"?",
        "options": [
          "Un protocole pour transférer des fichiers.",
          "Un protocole de contrôle et de diagnostic pour vérifier si une machine est joignable sur le réseau.",
          "Un langage de programmation."
        ],
        "correctAnswer": "B",
        "explanation": "En tant qu'ingénieur, le \"ping\" est ton premier outil pour savoir si le serveur de base de données est \"vivant\"."
      },
      {
        "id": "q-135",
        "chapterName": "Réseaux et protocoles de communication",
        "questionText": "Qu'est-ce qu'une \"Passerelle par défaut\" (Default Gateway)?",
        "options": [
          "La porte d'entrée du bâtiment de la SRM.",
          "L'adresse IP du routeur qui permet à un ordinateur de sortir de son réseau local pour aller sur internet ou vers d'autres agences.",
          "Le serveur de sauvegarde."
        ],
        "correctAnswer": "B",
        "explanation": "Sans passerelle, un PC à l'agence d'El Jadida ne pourrait pas communiquer avec le siège à Casablanca."
      },
      {
        "id": "q-136",
        "chapterName": "Réseaux et protocoles de communication",
        "questionText": "Quel est l'intérêt du \"Port Forwarding\" (Redirection de port)?",
        "options": [
          "Augmenter la vitesse de connexion.",
          "Permettre à un utilisateur externe d'accéder à un service spécifique (ex: serveur web) situé à l'intérieur d'un réseau privé.",
          "Bloquer les publicités."
        ],
        "correctAnswer": "B",
        "explanation": "C'est utile pour rendre un service interne accessible de l'extérieur via une adresse IP publique unique."
      },
      {
        "id": "q-137",
        "chapterName": "Réseaux et protocoles de communication",
        "questionText": "En cybersécurité réseau, qu'est-ce que le \"Sniffing\"?",
        "options": [
          "Une technique pour nettoyer les serveurs.",
          "L'interception de paquets de données circulant sur le réseau par un pirate pour lire des informations sensibles non chiffrées.",
          "Une panne de câble."
        ],
        "correctAnswer": "B",
        "explanation": "C'est pour contrer le sniffing que la SRM utilise obligatoirement le protocole HTTPS."
      },
      {
        "id": "q-138",
        "chapterName": "Réseaux et protocoles de communication",
        "questionText": "Qu'est-ce que la \"Latence\" réseau?",
        "options": [
          "La quantité totale de données qu'on peut envoyer.",
          "Le délai (temps de retard) entre l'envoi d'une donnée et sa réception.",
          "La taille des câbles réseau."
        ],
        "correctAnswer": "B",
        "explanation": "Une latence trop haute rend l'application mobile SRM lente et désagréable pour le client, même si la bande passante est bonne."
      },
      {
        "id": "q-139",
        "chapterName": "Réseaux et protocoles de communication",
        "questionText": "Quel est le rôle du protocole \"ARP\" (Address Resolution Protocol)?",
        "options": [
          "Traduire un nom de site en IP.",
          "Faire le lien entre une adresse IP (logique) et une adresse MAC (physique) sur un réseau local.",
          "Chiffrer les transactions bancaires."
        ],
        "correctAnswer": "B",
        "explanation": "L'IP sert à voyager sur internet, mais dans le câble local, c'est l'adresse MAC de la carte réseau qui compte."
      },
      {
        "id": "q-140",
        "chapterName": "Réseaux et protocoles de communication",
        "questionText": "Pourquoi utilise-t-on des \"VLAN\" (Virtual LAN) dans les bureaux de la SRM?",
        "options": [
          "Pour ne pas avoir à acheter des câbles.",
          "Pour séparer le trafic (ex: isoler les téléphones IP des ordinateurs) afin d'améliorer la performance et la sécurité.",
          "Pour que le Wi-Fi soit plus puissant."
        ],
        "correctAnswer": "B",
        "explanation": "Si un virus infecte un PC, le VLAN empêche qu'il n'atteigne les téléphones ou les serveurs critiques sur le même commutateur."
      }
    ]
  },
  {
    "chapterId": "ch5",
    "chapterName": "Bases de données et data management (Big Data)",
    "questions": [
      {
        "id": "q-141",
        "chapterName": "Bases de données et data management (Big Data)",
        "questionText": "Pour le module de facturation et de paiement de la SRM, quel type de base de données est le plus adapté pour garantir l'intégrité des transactions?",
        "options": [
          "NoSQL (ex: MongoD",
          "B) Relationnelle SQL (ex: PostgreSQL / Oracle)",
          "Un simple fichier Excel partagé"
        ],
        "correctAnswer": "B",
        "explanation": "Les bases SQL garantissent les propriétés ACID, essentielles pour que chaque dirham payé soit enregistré sans erreur ni doublon."
      },
      {
        "id": "q-142",
        "chapterName": "Bases de données et data management (Big Data)",
        "questionText": "Qu'est-ce qu'une \"Transaction ACID\" dans le contexte des bases de données de la SRM?",
        "options": [
          "Un test pour vérifier l'acidité de l'eau.",
          "Un ensemble de propriétés (Atomicité, Cohérence, Isolement, Durabilité) garantissant qu'une opération se termine correctement ou s'annule totalement en cas d'erreur.",
          "Une méthode de compression des données."
        ],
        "correctAnswer": "B",
        "explanation": "Si le système plante pendant que tu valides une facture, ACID garantit que la base ne reste pas dans un état \"entre-deux\" corrompu."
      },
      {
        "id": "q-143",
        "chapterName": "Bases de données et data management (Big Data)",
        "questionText": "Lors de la création de la SRM, vous devez migrer les données de l'ancienne Régie vers le nouveau système. Quel processus allez-vous utiliser?",
        "options": [
          "Le copier-coller manuel.",
          "Un processus ETL (Extract, Transform, Load).",
          "Le protocole FTP simple."
        ],
        "correctAnswer": "B",
        "explanation": "L'ETL permet d'extraire les données, de les nettoyer (enlever les doublons) et de les charger dans le nouveau format de la SRM."
      },
      {
        "id": "q-144",
        "chapterName": "Bases de données et data management (Big Data)",
        "questionText": "À quoi sert l'indexation dans une table SQL contenant 4 millions d'abonnés à Casablanca?",
        "options": [
          "À trier les abonnés par ordre alphabétique uniquement.",
          "À accélérer considérablement les recherches de données sans avoir à parcourir toute la table.",
          "À réduire la taille du fichier sur le disque."
        ],
        "correctAnswer": "B",
        "explanation": "Sans index, chercher un client par son \"Code Contrat\" prendrait plusieurs secondes, ce qui ralentirait le portail web."
      },
      {
        "id": "q-145",
        "chapterName": "Bases de données et data management (Big Data)",
        "questionText": "La SRM reçoit des milliers de logs par seconde provenant de compteurs intelligents (IoT). Où est-il préférable de stocker ces données \"brutes\" avant analyse?",
        "options": [
          "Dans une base de données relationnelle classique.",
          "Dans un Data Lake (Lac de données).",
          "Sur une clé USB sécurisée."
        ],
        "correctAnswer": "B",
        "explanation": "Un Data Lake permet de stocker de très gros volumes de données variées et non structurées pour une analyse ultérieure (Big Data)."
      },
      {
        "id": "q-146",
        "chapterName": "Bases de données et data management (Big Data)",
        "questionText": "Qu'est-ce qu'un \"ORM\" (comme Hibernate utilisé avec Spring Boot)?",
        "options": [
          "Un langage de programmation pour les bases de données.",
          "Un outil qui fait le lien entre ton code Java (Objets) et tes tables SQL, automatisant les requêtes complexes.",
          "Un type de serveur de stockage."
        ],
        "correctAnswer": "B",
        "explanation": "L'ORM te permet de manipuler des objets \"Client\" en Java sans écrire des lignes de code SQL à chaque opération."
      },
      {
        "id": "q-147",
        "chapterName": "Bases de données et data management (Big Data)",
        "questionText": "En SQL, quelle est la différence entre une \"Jointure Interne\" (INNER JOIN) et une \"Jointure Gauche\" (LEFT JOIN)?",
        "options": [
          "Aucune, c'est une question de style de code.",
          "INNER JOIN retourne les correspondances exactes, LEFT JOIN retourne tout de la première table même s'il n'y a pas de correspondance.",
          "LEFT JOIN est plus rapide que INNER JOIN."
        ],
        "correctAnswer": "B",
        "explanation": "Utile si tu veux lister \"Tous les clients (LEFT)\" et \"Leur consommation si elle existe\", même pour ceux qui n'ont pas encore consommé."
      },
      {
        "id": "q-148",
        "chapterName": "Bases de données et data management (Big Data)",
        "questionText": "Qu'est-ce que le \"Sharding\" (Partitionnement horizontal) dans une architecture Big Data?",
        "options": [
          "Diviser une table géante en plusieurs petites tables réparties sur plusieurs serveurs pour améliorer les performances.",
          "Supprimer les données inutiles.",
          "Chiffrer les données avec une clé privée."
        ],
        "correctAnswer": "A",
        "explanation": "Pour la SRM, on pourrait faire du sharding par province: un serveur pour Casablanca, un pour Settat, un pour El Jadida."
      },
      {
        "id": "q-149",
        "chapterName": "Bases de données et data management (Big Data)",
        "questionText": "Quel est l'intérêt d'utiliser une base de données de type \"Redis\" (In-Memory) en plus de la base principale?",
        "options": [
          "Pour stocker les sauvegardes.",
          "Pour mettre en cache les données fréquentes et répondre aux utilisateurs en quelques millisecondes.",
          "Pour remplacer SQL définitivement."
        ],
        "correctAnswer": "B",
        "explanation": "Redis stocke les données dans la RAM, ce qui est beaucoup plus rapide que de lire sur un disque dur."
      },
      {
        "id": "q-150",
        "chapterName": "Bases de données et data management (Big Data)",
        "questionText": "Qu'est-ce qu'une \"Procédure Stockée\" (Stored Procedure)?",
        "options": [
          "Un manuel d'utilisation pour les bases de données.",
          "Un bloc de code SQL enregistré sur le serveur de base de données pour exécuter des calculs lourds directement côté serveur.",
          "Une méthode pour archiver les vieilles données."
        ],
        "correctAnswer": "B",
        "explanation": "Cela permet d'exécuter des calculs complexes (ex: calcul de tranches de consommation) sans faire voyager trop de données sur le réseau."
      },
      {
        "id": "q-151",
        "chapterName": "Bases de données et data management (Big Data)",
        "questionText": "Qu'est-ce que la \"Normalisation\" d'une base de données (1NF, 2NF, 3NF)?",
        "options": [
          "Transformer toutes les données en majuscules.",
          "Organiser les tables pour éviter la redondance des données et les erreurs lors des mises à jour.",
          "Suivre les normes de l'État marocain."
        ],
        "correctAnswer": "B",
        "explanation": "La normalisation évite, par exemple, de devoir modifier l'adresse d'un client à 5 endroits différents."
      },
      {
        "id": "q-152",
        "chapterName": "Bases de données et data management (Big Data)",
        "questionText": "Dans une architecture Microservices, qu'est-ce que le principe \"Database per Service\"?",
        "options": [
          "Chaque employé a sa propre base de données.",
          "Chaque microservice (Eau, Électricité, Client) possède sa propre base de données pour être totalement indépendant.",
          "Une seule base de données centrale pour tous les services."
        ],
        "correctAnswer": "B",
        "explanation": "Cela évite qu'une panne sur le service \"Électricité\" n'arrête le service \"Eau\". C'est la base de la résilience."
      },
      {
        "id": "q-153",
        "chapterName": "Bases de données et data management (Big Data)",
        "questionText": "Qu'est-ce qu'un \"Data Warehouse\" (Entrepôt de données)?",
        "options": [
          "Un bâtiment physique où l'on stocke des serveurs.",
          "Une base de données optimisée pour l'analyse décisionnelle et le reporting historique (BI).",
          "Un système de sauvegarde en temps réel."
        ],
        "correctAnswer": "B",
        "explanation": "Le Data Warehouse aide les directeurs de la SRM à voir l'évolution de la consommation sur 10 ans pour planifier les futurs barrages."
      },
      {
        "id": "q-154",
        "chapterName": "Bases de données et data management (Big Data)",
        "questionText": "Comment garantit-on la \"Haute Disponibilité\" d'une base de données critique à la SRM?",
        "options": [
          "En faisant une sauvegarde chaque soir à minuit.",
          "En mettant en place une \"Réplication\" (Master-Slave) avec basculement automatique en cas de panne.",
          "En achetant le serveur le plus cher du marché."
        ],
        "correctAnswer": "B",
        "explanation": "Si le serveur principal brûle, le serveur secondaire prend le relais en moins d'une minute sans perte de données."
      },
      {
        "id": "q-155",
        "chapterName": "Bases de données et data management (Big Data)",
        "questionText": "Quel est le rôle d'un \"DBA\" (Database Administrator) à la SRM-CS?",
        "options": [
          "Développer les interfaces React.",
          "Garantir la performance, la sécurité, les sauvegardes et l'intégrité des bases de données.",
          "Installer les câbles réseau dans les bureaux."
        ],
        "correctAnswer": "B",
        "explanation": "C'est le garant du \"cœur\" du système d'information."
      }
    ]
  },
  {
    "chapterId": "ch6",
    "chapterName": "Raisonnement logique et aptitude numérique (Partie 1)",
    "questions": [
      {
        "id": "q-156",
        "chapterName": "Raisonnement logique et aptitude numérique (Partie 1)",
        "questionText": "Complétez la suite logique: 2; 5; 10; 17; 26;?",
        "options": [
          "35",
          "37",
          "40"
        ],
        "correctAnswer": "B",
        "explanation": "L'écart entre les nombres augmente de +2 à chaque fois: +3, +5, +7, +9. Le suivant est donc +11 (26 + 11 = 37). Astuce: Ce sont aussi les carrés + 1 (1²+1, 2²+1, 3²+1...)."
      },
      {
        "id": "q-157",
        "chapterName": "Raisonnement logique et aptitude numérique (Partie 1)",
        "questionText": "Complétez la suite logique: 81; 64; 49; 36;?",
        "options": [
          "25",
          "30",
          "20"
        ],
        "correctAnswer": "A",
        "explanation": "Ce sont les carrés parfaits en ordre décroissant: 9², 8², 7², 6². Le suivant est 5² = 25."
      },
      {
        "id": "q-158",
        "chapterName": "Raisonnement logique et aptitude numérique (Partie 1)",
        "questionText": "Complétez la suite logique: 3; 6; 18; 72;?",
        "options": [
          "144",
          "216",
          "360"
        ],
        "correctAnswer": "C",
        "explanation": "La multiplication est croissante: x2, x3, x"
      },
      {
        "id": "q-159",
        "chapterName": "Raisonnement logique et aptitude numérique (Partie 1)",
        "questionText": "Le suivant est 72 x 5 = 360.4. Complétez la suite logique: 15; 12; 13; 10; 11;?",
        "options": [
          "8",
          "9",
          "12"
        ],
        "correctAnswer": "A",
        "explanation": "Suite alternée: -3, +1, -3, +1. Le suivant est 11 - 3 = 8.🚰 SECTION B: PROBLÈMES DE DÉBIT ET RÉSERVOIRS (Spécial SRM)"
      },
      {
        "id": "q-160",
        "chapterName": "Raisonnement logique et aptitude numérique (Partie 1)",
        "questionText": "Un réservoir de 2000 m³ est rempli par deux pompes. La pompe A débite 150 m³/h et la pompe B débite 250 m³/h. Combien de temps faut-il pour remplir le réservoir si les deux pompes fonctionnent ensemble?",
        "options": [
          "4 heures",
          "5 heures",
          "6 heures"
        ],
        "correctAnswer": "B",
        "explanation": "Débit cumulé = 150 + 250 = 400 m³/h. Temps = Volume / Débit = 2000 / 400 = 5 heures."
      },
      {
        "id": "q-161",
        "chapterName": "Raisonnement logique et aptitude numérique (Partie 1)",
        "questionText": "Un technicien SRM constate qu'une canalisation perd 5 litres d'eau toutes les 12 minutes. Quelle est la perte totale en 2 heures?",
        "options": [
          "50 litres",
          "60 litres",
          "45 litres"
        ],
        "correctAnswer": "A",
        "explanation": "2 heures = 120 minutes. Il y a 10 fois \"12 minutes\" dans 120 minutes (120/12=10). Perte = 10 x 5 litres = 50 litres."
      },
      {
        "id": "q-162",
        "chapterName": "Raisonnement logique et aptitude numérique (Partie 1)",
        "questionText": "Si une pompe remplit un bassin en 3 heures et qu'une fuite le vide en 6 heures, combien de temps faut-il pour remplir le bassin si la pompe tourne malgré la fuite?",
        "options": [
          "4 heures",
          "6 heures",
          "9 heures"
        ],
        "correctAnswer": "B",
        "explanation": "En 1h, la pompe remplit 1/3 du bassin. En 1h, la fuite vide 1/6. Remplissage net par heure = 1/3 - 1/6 = 2/6 - 1/6 = 1/6. Il faut donc 6 heures pour faire 6/6 (le plein).💰 SECTION C: POURCENTAGES ET GESTION (Aptitude)"
      },
      {
        "id": "q-163",
        "chapterName": "Raisonnement logique et aptitude numérique (Partie 1)",
        "questionText": "Le prix d'un abonnement SRM augmente de 10%, puis baisse de 10% l'année suivante. Quel est l'impact final sur le prix initial?",
        "options": [
          "Le prix reste le même.",
          "Le prix a baissé de 1%.",
          "Le prix a augmenté de 1%."
        ],
        "correctAnswer": "B",
        "explanation": "Si le prix est 100 DH. +10% = 110 DH. -10% de 110 DH = -11 DH. Prix final = 99 DH. Soit une baisse de 1% (100 -> 99)."
      },
      {
        "id": "q-164",
        "chapterName": "Raisonnement logique et aptitude numérique (Partie 1)",
        "questionText": "Une équipe de 5 ingénieurs réalise un projet en 12 jours. Si on ajoute 1 ingénieur à l'équipe, combien de temps prendra le même projet (en supposant la même efficacité)?",
        "options": [
          "14,4 jours",
          "10 jours",
          "8 jours"
        ],
        "correctAnswer": "B",
        "explanation": "C'est une proportionnalité inverse. 5 ingénieurs x 12 jours = 60 \"jours-homme\". À 6 ingénieurs: 60 / 6 = 10 jours."
      },
      {
        "id": "q-165",
        "chapterName": "Raisonnement logique et aptitude numérique (Partie 1)",
        "questionText": "La SRM décide d'accorder une remise de 15% sur une facture de 400 DH. Quel est le montant final à payer?",
        "options": [
          "340 DH",
          "360 DH",
          "385 DH"
        ],
        "correctAnswer": "A",
        "explanation": "10% de 400 = 40. 5% de 400 = 20. Total remise = 60 DH. 400 - 60 = 340 DH.🧩 SECTION D: LOGIQUE ABSTRAITE (Matrices et Formes)"
      },
      {
        "id": "q-166",
        "chapterName": "Raisonnement logique et aptitude numérique (Partie 1)",
        "questionText": "Dans une matrice 3x3, si la première ligne est (Cercle, Carré, Triangle) et la deuxième est (Carré, Triangle, Cercle), quelle devrait être la troisième ligne?",
        "options": [
          "Triangle, Cercle, Carré",
          "Triangle, Carré, Cercle",
          "Cercle, Triangle, Carré"
        ],
        "correctAnswer": "A",
        "explanation": "C'est un carré latin (décalage vers la gauche à chaque ligne)."
      },
      {
        "id": "q-167",
        "chapterName": "Raisonnement logique et aptitude numérique (Partie 1)",
        "questionText": "Si \"EAU\" est codé \"5-1-21\" (A=1, B=2...), comment est codé \"SRM\"?",
        "options": [
          "19-18-13",
          "18-17-12",
          "20-19-14"
        ],
        "correctAnswer": "A",
        "explanation": "S est la 19ème lettre, R la 18ème, M la 13ème."
      },
      {
        "id": "q-168",
        "chapterName": "Raisonnement logique et aptitude numérique (Partie 1)",
        "questionText": "Quel est l'intrus dans cette liste: Kilowatt, Volt, Newton, Ampère?",
        "options": [
          "Kilowatt",
          "Newton",
          "Ampère"
        ],
        "correctAnswer": "B",
        "explanation": "Le Watt, le Volt et l'Ampère sont des unités liées à l'électricité (domaine de la SRM). Le Newton est une unité de force mécanique.🗣️ SECTION E: RAISONNEMENT VERBAL"
      },
      {
        "id": "q-169",
        "chapterName": "Raisonnement logique et aptitude numérique (Partie 1)",
        "questionText": "Analogie: \"Ordinateur: Processeur:: Automobile:...?\"",
        "options": [
          "Volant",
          "Moteur",
          "Essence"
        ],
        "correctAnswer": "B",
        "explanation": "Le processeur est l'organe central de l'ordinateur, comme le moteur est l'organe central de la voiture."
      },
      {
        "id": "q-170",
        "chapterName": "Raisonnement logique et aptitude numérique (Partie 1)",
        "questionText": "Quel mot est le synonyme de \"PÉRENNITÉ\" (objectif de la SRM)?",
        "options": [
          "Rapidité",
          "Durabilité",
          "Fragilité"
        ],
        "correctAnswer": "B",
        "explanation": "La pérennité est le caractère de ce qui dure toujours.⚖️ SECTION F: JUGEMENT SITUATIONNEL (Comportement)"
      },
      {
        "id": "q-171",
        "chapterName": "Raisonnement logique et aptitude numérique (Partie 1)",
        "questionText": "Vous détectez une faille de sécurité majeure dans le code d'un collègue senior. Que faites-vous?",
        "options": [
          "Vous le dites à tout le monde pendant la pause café.",
          "Vous en parlez discrètement au collègue pour qu'il corrige, puis au manager si nécessaire.",
          "Vous ne dites rien pour ne pas créer de conflit."
        ],
        "correctAnswer": "B",
        "explanation": "L'ingénieur doit être constructif et prioriser la sécurité de l'entreprise tout en respectant l'éthique professionnelle."
      },
      {
        "id": "q-172",
        "chapterName": "Raisonnement logique et aptitude numérique (Partie 1)",
        "questionText": "Un projet urgent doit être livré demain, mais il vous reste 4 heures de travail et il est déjà 18h. Quelle est la meilleure réaction?",
        "options": [
          "Vous partez et vous finirez demain matin.",
          "Vous prévenez votre manager immédiatement et proposez de rester plus tard pour finir.",
          "Vous bâclez le travail pour finir à 18h30."
        ],
        "correctAnswer": "B",
        "explanation": "Responsabilité et communication sont les clés d'un cadre ingénieur."
      },
      {
        "id": "q-173",
        "chapterName": "Raisonnement logique et aptitude numérique (Partie 1)",
        "questionText": "En réunion, votre manager propose une solution technique que vous savez erronée. Que faites-vous?",
        "options": [
          "Vous le contredisez violemment devant tout le monde.",
          "Vous attendez la fin de la réunion pour lui expliquer votre point de vue avec des arguments techniques.",
          "Vous le laissez faire, c'est lui le chef."
        ],
        "correctAnswer": "B",
        "explanation": "L'ingénieur apporte son expertise mais doit savoir communiquer avec diplomatie."
      },
      {
        "id": "q-174",
        "chapterName": "Raisonnement logique et aptitude numérique (Partie 1)",
        "questionText": "Si tous les ingénieurs sont des experts et qu'Abdellah est un ingénieur, alors:",
        "options": [
          "Abdellah est peut-être un expert.",
          "Abdellah est obligatoirement un expert.",
          "Tous les experts sont des ingénieurs."
        ],
        "correctAnswer": "B",
        "explanation": "C'est un syllogisme classique (Si A=B et B=C, alors A=C)."
      },
      {
        "id": "q-175",
        "chapterName": "Raisonnement logique et aptitude numérique (Partie 1)",
        "questionText": "Quelle qualité est la plus importante pour un ingénieur travaillant sur les infrastructures vitales de la SRM?",
        "options": [
          "La créativité artistique.",
          "La rigueur et le sens des responsabilités.",
          "La rapidité de frappe au clavier."
        ],
        "correctAnswer": "B",
        "explanation": "La rigueur garantit que les erreurs critiques sont évitées dans la distribution d'eau et d'électricité."
      }
    ]
  },
  {
    "chapterId": "ch7",
    "chapterName": "Tests psychotechniques et logique (Partie 2)",
    "questions": [
      {
        "id": "q-176",
        "chapterName": "Tests psychotechniques et logique (Partie 2)",
        "questionText": "Quelle est la valeur du dernier domino? [2/4]; [3/3]; [4/2]; [5/1]; [?]",
        "options": [
          "[6/0]",
          "[0/6]",
          "[1/5]"
        ],
        "correctAnswer": "A",
        "explanation": "En haut, les chiffres montent (+1): 2, 3, 4, 5 -> 6. En bas, ils descendent (-1): 4, 3, 2, 1 -> 0."
      },
      {
        "id": "q-177",
        "chapterName": "Tests psychotechniques et logique (Partie 2)",
        "questionText": "Dans une suite de cartes: 2 de Cœur, 4 de Trèfle, 6 de Carreau,?",
        "options": [
          "8 de Pique",
          "7 de Cœur",
          "8 de Trèfle"
        ],
        "correctAnswer": "A",
        "explanation": "Les chiffres avancent de +2. Les couleurs suivent l'ordre classique des enseignes dans les tests: Cœur, Trèfle, Carreau, Pique."
      },
      {
        "id": "q-178",
        "chapterName": "Tests psychotechniques et logique (Partie 2)",
        "questionText": "Quel domino complète la série: [1/2]; [2/4]; [3/6]; [4/1]; [?]",
        "options": [
          "[5/2]",
          "[5/3]",
          "[6/1]"
        ],
        "correctAnswer": "B",
        "explanation": "En haut: +1 (1, 2, 3, 4 -> 5). En bas: x2 (2, 4, 6... attention après 6, on recommence le cycle du domino à 0). Donc 6 x 2 = 12, ce qui correspond à 5 dans le cycle (0,1,2,3,4,5,6). Note: Dans les dominos, après 6 vient 0.🔍 SECTION H: MATRICES ET TRANSFORMATIONS VISUELLES"
      },
      {
        "id": "q-179",
        "chapterName": "Tests psychotechniques et logique (Partie 2)",
        "questionText": "Si un carré devient un cube, un cercle devient:",
        "options": [
          "Un disque",
          "Une sphère",
          "Un cylindre"
        ],
        "correctAnswer": "B",
        "explanation": "C'est un passage de la 2D à la 3D."
      },
      {
        "id": "q-180",
        "chapterName": "Tests psychotechniques et logique (Partie 2)",
        "questionText": "Une flèche pointe vers le Nord. Après une rotation de 135° dans le sens des aiguilles d'une montre, elle pointe vers:",
        "options": [
          "Le Sud-Est",
          "Le Sud-Ouest",
          "L'Est"
        ],
        "correctAnswer": "A",
        "explanation": "90° = Est. + 45° (pour faire 135°) = Sud-Est."
      },
      {
        "id": "q-181",
        "chapterName": "Tests psychotechniques et logique (Partie 2)",
        "questionText": "Quel est l'intrus parmi ces formes géométriques: Triangle, Carré, Pentagone, Cercle?",
        "options": [
          "Triangle",
          "Pentagone",
          "Cercle"
        ],
        "correctAnswer": "C",
        "explanation": "Les trois autres sont des polygones (formés de segments de droite), le cercle est une courbe.🧠 SECTION I: PROBLÈMES DE RÉFLEXION (INGÉNIEUR)"
      },
      {
        "id": "q-182",
        "chapterName": "Tests psychotechniques et logique (Partie 2)",
        "questionText": "Trois collègues de la SRM (Ahmed, Driss, Kenza) ont chacun une spécialité (Dev, Réseau, Sécu). Ahmed n'est pas Dev. Kenza est experte en Sécu. Qui est le Dev?",
        "options": [
          "Ahmed",
          "Driss",
          "Kenza"
        ],
        "correctAnswer": "B",
        "explanation": "Kenza = Sécu. Il reste Ahmed et Driss pour Dev et Réseau. Ahmed n'est pas Dev, donc Ahmed = Réseau et Driss = Dev."
      },
      {
        "id": "q-183",
        "chapterName": "Tests psychotechniques et logique (Partie 2)",
        "questionText": "Pour acheminer l'eau d'un point A vers un point B, il y a 3 vannes en série. Pour que l'eau passe, il faut:",
        "options": [
          "Qu'au moins une vanne soit ouverte.",
          "Que toutes les vannes soient ouvertes.",
          "Que la première et la dernière soient ouvertes."
        ],
        "correctAnswer": "B",
        "explanation": "En série (comme en électronique), le circuit est coupé si un seul élément est fermé."
      },
      {
        "id": "q-184",
        "chapterName": "Tests psychotechniques et logique (Partie 2)",
        "questionText": "Un serveur SRM consomme 500W par heure. S'il fonctionne 24h/24, quelle est sa consommation hebdomadaire?",
        "options": [
          "12 kWh",
          "84 kWh",
          "120 kWh"
        ],
        "correctAnswer": "B",
        "explanation": "500W x 24h = 12 000 Wh (12 kWh) par jour. 12 kWh x 7 jours = 84 kWh.📝 SECTION J: APTITUDE VERBALE ET COMPRÉHENSION"
      },
      {
        "id": "q-185",
        "chapterName": "Tests psychotechniques et logique (Partie 2)",
        "questionText": "Quel est l'antonyme de \"OBSOLÈTE\"?",
        "options": [
          "Ancien",
          "Moderne",
          "Inutile"
        ],
        "correctAnswer": "B",
        "explanation": "Obsolète signifie dépassé, son contraire est moderne ou actuel."
      },
      {
        "id": "q-186",
        "chapterName": "Tests psychotechniques et logique (Partie 2)",
        "questionText": "\"Le SI de la SRM est redondant\". Cela signifie que:",
        "options": [
          "Le système est trop lent.",
          "Le système possède des composants en double pour éviter les pannes.",
          "Le système répète les mêmes erreurs."
        ],
        "correctAnswer": "B",
        "explanation": "La redondance est une sécurité technique (ex: deux serveurs au lieu d'un)."
      },
      {
        "id": "q-187",
        "chapterName": "Tests psychotechniques et logique (Partie 2)",
        "questionText": "Complétez l'analogie: \"Fuite: Gaspillage:: Cryptage:...?\"",
        "options": [
          "Hacker",
          "Protection",
          "Internet"
        ],
        "correctAnswer": "B",
        "explanation": "La fuite cause le gaspillage (relation de cause à effet négative), le cryptage cause la protection (relation de cause à effet positive).👤 SECTION K: PERSONNALITÉ ET SITUATIONS PROFESSIONNELLES"
      },
      {
        "id": "q-188",
        "chapterName": "Tests psychotechniques et logique (Partie 2)",
        "questionText": "Un utilisateur vous appelle furieux car l'application React que vous avez développée ne fonctionne pas. Que faites-vous?",
        "options": [
          "Vous lui raccrochez au nez car il est impoli.",
          "Vous l'écoutez calmement, vous l'aidez à identifier le problème et vous remontez le bug.",
          "Vous lui expliquez que c'est sûrement un problème de son ordinateur."
        ],
        "correctAnswer": "B",
        "explanation": "Un ingénieur doit faire preuve d'empathie client et de professionnalisme, même sous pression."
      },
      {
        "id": "q-189",
        "chapterName": "Tests psychotechniques et logique (Partie 2)",
        "questionText": "Vous avez une charge de travail trop lourde pour finir vos tâches à temps. Quelle est votre réaction?",
        "options": [
          "Vous travaillez en secret toute la nuit sans rien dire.",
          "Vous alertez votre responsable rapidement pour prioriser les tâches essentielles.",
          "Vous laissez tomber les tâches les moins intéressantes."
        ],
        "correctAnswer": "B",
        "explanation": "La communication proactive est une compétence de cadre (Échelle 11)."
      },
      {
        "id": "q-190",
        "chapterName": "Tests psychotechniques et logique (Partie 2)",
        "questionText": "On vous propose une formation sur une technologie que vous ne connaissez pas du tout (ex: Rust). Que dites-vous?",
        "options": [
          "\"Non merci, je maîtrise déjà Java et Spring Boot.\"",
          "\"C'est inutile pour mon poste actuel.\"",
          "\"C'est une excellente opportunité pour élargir mes compétences.\""
        ],
        "correctAnswer": "C",
        "explanation": "L'adaptabilité est primordiale dans l'IT en 2026.⚡ SECTION L: ATTENTION ET RAPIDITÉ"
      },
      {
        "id": "q-191",
        "chapterName": "Tests psychotechniques et logique (Partie 2)",
        "questionText": "Combien de fois le chiffre 9 apparaît-il entre 1 et 100?",
        "options": [
          "10",
          "19",
          "20"
        ],
        "correctAnswer": "C",
        "explanation": "9, 19, 29, 39, 49, 59, 69, 79, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99 (attention, 99 compte pour deux)."
      },
      {
        "id": "q-192",
        "chapterName": "Tests psychotechniques et logique (Partie 2)",
        "questionText": "Si vous doublez le deuxième dans une course, quelle place occupez-vous?",
        "options": [
          "Premier",
          "Deuxième",
          "Troisième"
        ],
        "correctAnswer": "B",
        "explanation": "Tu prends la place de celui que tu as doublé, donc tu es 2ème."
      },
      {
        "id": "q-193",
        "chapterName": "Tests psychotechniques et logique (Partie 2)",
        "questionText": "Laquelle de ces adresses IP est invalide?",
        "options": [
          "192.168.1.1",
          "256.0.0.1",
          "10.0.0.254"
        ],
        "correctAnswer": "B",
        "explanation": "Un octet d'adresse IP ne peut pas dépasser 255."
      },
      {
        "id": "q-194",
        "chapterName": "Tests psychotechniques et logique (Partie 2)",
        "questionText": "Si un logiciel coûte 1000 DH et que la SRM obtient une remise de 20%, puis une taxe de 20% est appliquée sur le prix remisé, quel est le prix final?",
        "options": [
          "1000 DH",
          "960 DH",
          "800 DH"
        ],
        "correctAnswer": "B",
        "explanation": "1000 - 20% = 800 DH. 800 + 20% (de 800) = 800 + 160 = 960 DH."
      },
      {
        "id": "q-195",
        "chapterName": "Tests psychotechniques et logique (Partie 2)",
        "questionText": "Quelle est la mission ultime d'un ingénieur au sein de la SRM-CS?",
        "options": [
          "Écrire le plus de lignes de code possible.",
          "Garantir la continuité et la qualité du service public d'eau et d'électricité via la technologie.",
          "Gagner le plus d'argent possible pour l'entreprise."
        ],
        "correctAnswer": "B",
        "explanation": "La SRM est une société de service public. L'intérêt du citoyen passe avant tout."
      }
    ]
  }
];

export const ALL_CHAPTER_METAS = CHAPTERS.map((c) => ({
  id: c.chapterId,
  name: c.chapterName,
  questionCount: c.questions.length,
}));
