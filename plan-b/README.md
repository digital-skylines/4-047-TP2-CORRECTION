# Plan B : une API locale

Si JSONPlaceholder est bloqué par le réseau, lancez cette API locale.

1. Copiez `db.json` à la racine du projet `annuaire`.
2. Dans un second terminal, dans le dossier du projet :

   ```powershell
   npx json-server@0.17.4 --watch db.json --port 3000
   ```

3. Dans `.env`, remplacez l'adresse par :

   ```
   VITE_API_URL=http://localhost:3000
   ```

4. Relancez `npm run dev`.

Les adresses `/users` et `/users/1` fonctionnent comme sur JSONPlaceholder.
