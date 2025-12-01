# Instructions pour pousser sur GitHub

## ⚠️ Je ne peux pas le faire automatiquement pour vous

Je ne peux pas créer de dépôt GitHub ou pousser du code à votre place car cela nécessite :
- Votre authentification GitHub
- La création d'un dépôt sur votre compte

## ✅ Ce que je peux faire pour vous

J'ai créé un **script PowerShell** qui automatise tout le processus ! 

## 🚀 Méthode rapide avec le script

### 1. Installez Git (si pas déjà fait)
- Téléchargez : https://git-scm.com/download/win
- Installez-le avec les options par défaut

### 2. Créez un dépôt sur GitHub
1. Allez sur https://github.com/new
2. Donnez un nom (ex: `food-express`)
3. **NE cochez PAS** "Initialize with README"
4. Cliquez sur **"Create repository"**
5. **Copiez l'URL** du dépôt (ex: `https://github.com/votre-username/food-express.git`)

### 3. Exécutez le script PowerShell

Ouvrez PowerShell dans le dossier du projet et exécutez :

```powershell
.\push-to-github.ps1
```

Le script va :
- ✅ Vérifier que Git est installé
- ✅ Initialiser le dépôt Git (si nécessaire)
- ✅ Ajouter tous les fichiers
- ✅ Créer un commit
- ✅ Vous demander l'URL de votre dépôt GitHub
- ✅ Pousser le code sur GitHub

## 📝 Méthode manuelle (si vous préférez)

Si vous préférez faire manuellement :

```powershell
# 1. Initialiser Git (si pas déjà fait)
git init

# 2. Ajouter tous les fichiers
git add .

# 3. Créer un commit
git commit -m "Initial commit: Food Express with Docker"

# 4. Ajouter le remote GitHub (remplacez par votre URL)
git remote add origin https://github.com/VOTRE-USERNAME/VOTRE-REPO.git

# 5. Pousser sur GitHub
git branch -M main
git push -u origin main
```

## 🔐 Authentification GitHub

Lors du `git push`, GitHub vous demandera de vous authentifier. Vous pouvez :

1. **Utiliser un Personal Access Token** (recommandé)
   - GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
   - Créez un token avec les permissions `repo`
   - Utilisez-le comme mot de passe lors du push

2. **Utiliser GitHub CLI** (`gh auth login`)

3. **Utiliser SSH** (configuration plus avancée)

## ✅ Après le push

Une fois le code sur GitHub, utilisez cette URL dans Portainer :
- **Repository URL** : `https://github.com/VOTRE-USERNAME/VOTRE-REPO.git`
- **Repository reference** : `main`
- **Compose path** : `docker-compose.yml`

## 🆘 Besoin d'aide ?

Si vous rencontrez des problèmes :
1. Vérifiez que Git est bien installé : `git --version`
2. Vérifiez que vous êtes connecté à GitHub
3. Vérifiez que le dépôt GitHub existe et est accessible


