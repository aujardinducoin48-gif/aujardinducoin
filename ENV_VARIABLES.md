# Variables d'environnement

Le site utilise des fonctions serveur (formulaire de devis, idées IA). Il doit donc être hébergé
sur une plateforme qui exécute du code serveur (Cloudflare Workers, Netlify/Vercel avec SSR),
pas en hébergement 100 % statique.

| Variable | Où | Rôle |
|---|---|---|
| `VITE_SUPABASE_URL` | build + serveur | Adresse de la base de données |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | build + serveur | Clé publique de la base |
| `VITE_SUPABASE_PROJECT_ID` | build | Identifiant du projet |
| `SUPABASE_URL` | serveur | Adresse de la base (côté serveur) |
| `SUPABASE_PUBLISHABLE_KEY` | serveur | Clé publique (côté serveur) |
| `SUPABASE_SERVICE_ROLE_KEY` | serveur (secret) | Enregistrer les demandes et photos — **non accessible sur Lovable Cloud** |
| `LOVABLE_API_KEY` | serveur (secret) | Idées d'aménagement IA — liée à Lovable |

Les valeurs publiques se trouvent dans le fichier `.env` du projet.
