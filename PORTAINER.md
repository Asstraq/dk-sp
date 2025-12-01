# Guide d'utilisation avec Portainer

## Fichier à utiliser dans Portainer

Utilisez le fichier **`docker-compose.yml`** dans Portainer.

## ⚠️ IMPORTANT : Méthode recommandée

Pour que Portainer puisse accéder au `Dockerfile` et à tous les fichiers nécessaires, vous devez utiliser l'option **"Repository"** (Git) au lieu de "Web editor".

## Instructions pour Portainer

### Méthode 1 : Via Git Repository (RECOMMANDÉ) ✅

Cette méthode permet à Portainer d'accéder à tous les fichiers du projet, y compris le Dockerfile.

1. **Préparez votre dépôt Git**
   - Assurez-vous que votre projet est sur GitHub, GitLab, ou un autre dépôt Git
   - Vérifiez que les fichiers suivants sont présents :
     - `docker-compose.yml`
     - `Dockerfile`
     - `package.json`
     - Tous les fichiers de l'application

2. **Connectez-vous à Portainer**
   - Accédez à votre interface Portainer (généralement `http://votre-serveur:9000`)

3. **Créez une nouvelle Stack**
   - Dans le menu de gauche, cliquez sur **"Stacks"**
   - Cliquez sur **"Add stack"**

4. **Configurez la Stack avec Git Repository**
   - **Name** : `food-express` (ou le nom de votre choix)
   - **Build method** : Sélectionnez **"Repository"**
   - **Repository URL** : Entrez l'URL de votre dépôt Git
     - Exemple GitHub : `https://github.com/votre-username/food-express-main.git`
     - Exemple GitLab : `https://gitlab.com/votre-username/food-express-main.git`
   - **Repository reference** : `main` ou `master` (selon votre branche)
   - **Compose path** : `docker-compose.yml` (laissez par défaut si le fichier est à la racine)

5. **Variables d'environnement (optionnel)**
   - Vous pouvez ajouter des variables d'environnement dans la section dédiée
   - Variables importantes :
     - `JWT_SECRET` : Changez la valeur par défaut pour la production
     - `PORT` : 8080 (par défaut)
     - `MONGO_URI` : `mongodb://localhost:27017/food-express`
     - `MONGO_URL` : `mongodb://localhost:27017/food-express`

6. **Déployez**
   - Cliquez sur **"Deploy the stack"**
   - Portainer va cloner le dépôt, construire l'image avec le Dockerfile et démarrer le conteneur

### Méthode 2 : Construire l'image localement puis utiliser Portainer

Si vous ne pouvez pas utiliser Git Repository :

1. **Construisez l'image Docker localement** :
   ```bash
   docker build -t food-express:latest .
   ```

2. **Poussez l'image vers un registry** (Docker Hub, etc.) :
   ```bash
   docker tag food-express:latest votre-username/food-express:latest
   docker push votre-username/food-express:latest
   ```

3. **Modifiez le docker-compose.yml** pour utiliser l'image au lieu de build :
   - Remplacez la section `build:` par `image: votre-username/food-express:latest`

4. **Utilisez "Web editor" dans Portainer** avec le docker-compose.yml modifié

### Méthode 2 : Via l'API Portainer (avancé)

Vous pouvez également utiliser l'API Portainer pour déployer la stack programmatiquement.

## Vérification

Une fois déployé, vous pouvez :

- **Accéder à l'application** : `http://votre-serveur:8080`
- **Documentation Swagger** : `http://votre-serveur:8080/api-docs`
- **MongoDB** : Accessible sur le port `27017` (si exposé)

## Gestion dans Portainer

- **Voir les logs** : Stacks → food-express → Logs
- **Redémarrer** : Stacks → food-express → Editor → Redeploy
- **Arrêter** : Stacks → food-express → Stop
- **Supprimer** : Stacks → food-express → Remove

## Notes importantes

⚠️ **Sécurité** : Changez le `JWT_SECRET` dans les variables d'environnement pour la production !

💾 **Données** : Les données MongoDB sont persistées dans un volume Docker nommé `mongodb_data`

🔧 **Personnalisation** : Vous pouvez modifier les variables d'environnement directement dans Portainer après le déploiement

