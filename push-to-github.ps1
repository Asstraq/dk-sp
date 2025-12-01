# Script PowerShell pour pousser le projet sur GitHub
# Exécutez ce script après avoir créé votre dépôt GitHub

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Script de déploiement sur GitHub" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Vérifier si Git est installé
try {
    $gitVersion = git --version
    Write-Host "✓ Git est installé : $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Git n'est pas installé ou pas dans le PATH" -ForegroundColor Red
    Write-Host "  Téléchargez Git depuis : https://git-scm.com/download/win" -ForegroundColor Yellow
    exit 1
}

Write-Host ""
Write-Host "ÉTAPE 1 : Vérification de l'état Git..." -ForegroundColor Yellow

# Vérifier si c'est déjà un dépôt Git
if (Test-Path .git) {
    Write-Host "✓ Dépôt Git déjà initialisé" -ForegroundColor Green
} else {
    Write-Host "→ Initialisation du dépôt Git..." -ForegroundColor Yellow
    git init
    Write-Host "✓ Dépôt Git initialisé" -ForegroundColor Green
}

Write-Host ""
Write-Host "ÉTAPE 2 : Ajout des fichiers..." -ForegroundColor Yellow
git add .
Write-Host "✓ Fichiers ajoutés" -ForegroundColor Green

Write-Host ""
Write-Host "ÉTAPE 3 : Création du commit..." -ForegroundColor Yellow
git commit -m "Initial commit: Food Express app with Docker and MongoDB"
Write-Host "✓ Commit créé" -ForegroundColor Green

Write-Host ""
Write-Host "ÉTAPE 4 : Configuration du remote GitHub..." -ForegroundColor Yellow
Write-Host ""
Write-Host "⚠️  IMPORTANT : Vous devez d'abord créer un dépôt sur GitHub !" -ForegroundColor Red
Write-Host ""
Write-Host "1. Allez sur https://github.com/new" -ForegroundColor Cyan
Write-Host "2. Créez un nouveau dépôt (ne cochez PAS 'Initialize with README')" -ForegroundColor Cyan
Write-Host "3. Copiez l'URL de votre dépôt (ex: https://github.com/VOTRE-USERNAME/food-express.git)" -ForegroundColor Cyan
Write-Host ""

$repoUrl = Read-Host "Entrez l'URL de votre dépôt GitHub"

if ($repoUrl) {
    Write-Host ""
    Write-Host "→ Configuration du remote..." -ForegroundColor Yellow
    
    # Vérifier si remote existe déjà
    $existingRemote = git remote get-url origin 2>$null
    if ($existingRemote) {
        Write-Host "  Remote 'origin' existe déjà : $existingRemote" -ForegroundColor Yellow
        $update = Read-Host "  Voulez-vous le mettre à jour ? (O/N)"
        if ($update -eq "O" -or $update -eq "o") {
            git remote set-url origin $repoUrl
            Write-Host "✓ Remote mis à jour" -ForegroundColor Green
        }
    } else {
        git remote add origin $repoUrl
        Write-Host "✓ Remote ajouté" -ForegroundColor Green
    }
    
    Write-Host ""
    Write-Host "ÉTAPE 5 : Push vers GitHub..." -ForegroundColor Yellow
    Write-Host "→ Pousse du code vers GitHub (branche main)..." -ForegroundColor Yellow
    
    git branch -M main
    git push -u origin main
    
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host "  ✓ Projet poussé sur GitHub avec succès !" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Vous pouvez maintenant utiliser cette URL dans Portainer :" -ForegroundColor Yellow
    Write-Host "  $repoUrl" -ForegroundColor Cyan
    Write-Host ""
} else {
    Write-Host "✗ URL non fournie. Exécutez le script à nouveau avec l'URL de votre dépôt." -ForegroundColor Red
}

