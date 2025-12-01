# Guide : Connexion à GitHub après installation de Git

## ⚠️ Important : Redémarrer PowerShell

Après l'installation de Git, **fermez et rouvrez PowerShell** pour que Git soit disponible.

## 📝 Configuration de Git (Première fois)

### 1. Ouvrez un nouveau PowerShell

Fermez et rouvrez PowerShell pour que Git soit dans le PATH.

### 2. Vérifiez que Git fonctionne

```powershell
git --version
```

Vous devriez voir quelque chose comme : `git version 2.xx.x`

### 3. Configurez votre identité Git

```powershell
# Remplacez par votre nom et email
git config --global user.name "Votre Nom"
git config --global user.email "votre.email@example.com"
```

**Exemple :**
```powershell
git config --global user.name "Astraq"
git config --global user.email "astraq@example.com"
```

### 4. Vérifiez la configuration

```powershell
git config --global --list
```

## 🔐 Connexion à GitHub

Vous avez **3 options** pour vous connecter à GitHub :

---

### ✅ OPTION 1 : Personal Access Token (Recommandé - Le plus simple)

C'est la méthode la plus simple pour commencer.

#### Étapes :

1. **Allez sur GitHub** : https://github.com/settings/tokens
2. **Cliquez sur** : "Generate new token" → "Generate new token (classic)"
3. **Donnez un nom** : Ex: "Portainer Deploy" ou "Mon PC"
4. **Sélectionnez la durée** : 30, 60, 90 jours ou "No expiration"
5. **Cochez les permissions** :
   - ✅ **repo** (toutes les cases sous "repo")
     - ✅ repo:status
     - ✅ repo_deployment
     - ✅ public_repo
     - ✅ repo:invite
     - ✅ security_events
6. **Cliquez sur** : "Generate token" (en bas de la page)
7. **⚠️ IMPORTANT** : **COPIEZ le token immédiatement** (vous ne pourrez plus le voir après !)
   - Il ressemble à : `ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

#### Utilisation :

Quand vous ferez `git push`, GitHub vous demandera :
- **Username** : Votre nom d'utilisateur GitHub
- **Password** : **Collez le token** (pas votre mot de passe GitHub !)

---

### ✅ OPTION 2 : GitHub CLI (Très pratique)

#### Installation :

```powershell
# Avec winget (Windows 11/10)
winget install --id GitHub.cli

# Ou téléchargez depuis : https://cli.github.com/
```

#### Connexion :

```powershell
gh auth login
```

Suivez les instructions :
- Choisissez "GitHub.com"
- Choisissez "HTTPS"
- Choisissez "Login with a web browser"
- Autorisez l'accès

C'est tout ! Plus besoin de token, tout est automatique.

---

### ✅ OPTION 3 : SSH (Pour les utilisateurs avancés)

Si vous préférez SSH, consultez : https://docs.github.com/en/authentication/connecting-to-github-with-ssh

---

## 🚀 Après la configuration

Une fois Git configuré et connecté à GitHub :

1. **Créez un dépôt sur GitHub** :
   - Allez sur https://github.com/new
   - Donnez un nom (ex: `food-express`)
   - **NE cochez PAS** "Initialize with README"
   - Créez le dépôt

2. **Poussez votre code** :
   ```powershell
   .\push-to-github.ps1
   ```
   
   Ou manuellement :
   ```powershell
   git init
   git add .
   git commit -m "Initial commit: Food Express with Docker"
   git remote add origin https://github.com/VOTRE-USERNAME/VOTRE-REPO.git
   git branch -M main
   git push -u origin main
   ```

## 🆘 Problèmes courants

### "git n'est pas reconnu"
- **Solution** : Redémarrez PowerShell complètement
- Si ça ne marche pas, redémarrez votre ordinateur

### "Authentication failed"
- Vérifiez que vous utilisez le **token** et non votre mot de passe
- Vérifiez que le token a les bonnes permissions (repo)

### "Repository not found"
- Vérifiez que le dépôt existe sur GitHub
- Vérifiez que vous avez les droits d'accès

## 💡 Astuce

Pour éviter de retaper le token à chaque fois, vous pouvez utiliser **Git Credential Manager** (installé avec Git) qui sauvegarde vos identifiants.


