# Guide : Pousser le projet sur GitHub pour Portainer

## Étapes pour mettre le projet sur GitHub

### 1. Créer un dépôt sur GitHub

1. Allez sur [GitHub.com](https://github.com)
2. Cliquez sur le bouton **"+"** en haut à droite → **"New repository"**
3. Donnez un nom à votre dépôt (ex: `food-express`)
4. Choisissez **Public** ou **Private** (selon vos préférences)
5. **NE cochez PAS** "Initialize this repository with a README" (vous avez déjà des fichiers)
6. Cliquez sur **"Create repository"**

### 2. Initialiser Git dans votre projet local (si pas déjà fait)

Ouvrez un terminal dans le dossier de votre projet et exécutez :

```bash
# Vérifier si Git est déjà initialisé
git status

# Si ce n'est pas initialisé, exécutez :
git init
```

### 3. Ajouter tous les fichiers au dépôt

```bash
# Ajouter tous les fichiers (sauf ceux dans .gitignore)
git add .

# Faire un commit
git commit -m "Initial commit: Food Express app with Docker"
```

### 4. Connecter votre dépôt local à GitHub

```bash
# Remplacez VOTRE-USERNAME et VOTRE-REPO par vos valeurs
git remote add origin https://github.com/VOTRE-USERNAME/VOTRE-REPO.git

# Pousser le code sur GitHub
git branch -M main
git push -u origin main
```

**Exemple concret** :
```bash
git remote add origin https://github.com/astraq/food-express.git
git branch -M main
git push -u origin main
```

### 5. Vérifier que tout est bien sur GitHub

- Allez sur votre dépôt GitHub
- Vérifiez que vous voyez :
  - ✅ `docker-compose.yml`
  - ✅ `Dockerfile`
  - ✅ `package.json`
  - ✅ Tous les autres fichiers du projet

## Utiliser dans Portainer

Une fois le projet sur GitHub, utilisez cette URL dans Portainer :

```
https://github.com/VOTRE-USERNAME/VOTRE-REPO.git
```

Dans Portainer :
- **Repository URL** : `https://github.com/VOTRE-USERNAME/VOTRE-REPO.git`
- **Repository reference** : `main` (ou `master` si c'est votre branche principale)
- **Compose path** : `docker-compose.yml`

## Notes importantes

⚠️ **Fichiers sensibles** : Assurez-vous que votre `.gitignore` exclut les fichiers sensibles comme :
- `.env` (avec vos secrets)
- `node_modules/`
- Fichiers de configuration locaux

✅ **Fichiers à inclure** :
- `docker-compose.yml` ✅
- `Dockerfile` ✅
- `package.json` ✅
- Tous les fichiers source de l'application ✅

## Alternative : Si vous ne voulez pas utiliser GitHub

Si vous préférez ne pas utiliser GitHub, vous pouvez :

1. **Construire l'image localement** et la pousser sur Docker Hub
2. **Modifier le docker-compose.yml** pour utiliser l'image au lieu de build
3. **Utiliser "Web editor" dans Portainer** avec le docker-compose.yml modifié

Voir la section "Méthode 2" dans `PORTAINER.md` pour plus de détails.


