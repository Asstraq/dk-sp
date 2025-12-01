# Script de configuration Git et connexion GitHub
# Exécutez ce script pour configurer Git

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Configuration de Git" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Vérifier si Git est installé
try {
    $gitVersion = git --version
    Write-Host "✓ Git est installé : $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Git n'est pas trouvé. Assurez-vous qu'il est installé et redémarrez PowerShell." -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "ÉTAPE 1 : Configuration de votre identité Git" -ForegroundColor Yellow
Write-Host ""

# Demander le nom d'utilisateur
$userName = Read-Host "Entrez votre nom (ex: John Doe)"
if ($userName) {
    git config --global user.name $userName
    Write-Host "✓ Nom configuré : $userName" -ForegroundColor Green
} else {
    Write-Host "✗ Nom non fourni" -ForegroundColor Red
}

Write-Host ""

# Demander l'email
$userEmail = Read-Host "Entrez votre email (ex: john@example.com)"
if ($userEmail) {
    git config --global user.email $userEmail
    Write-Host "✓ Email configuré : $userEmail" -ForegroundColor Green
} else {
    Write-Host "✗ Email non fourni" -ForegroundColor Red
}

Write-Host ""
Write-Host "ÉTAPE 2 : Vérification de la configuration" -ForegroundColor Yellow
Write-Host ""
Write-Host "Votre configuration Git :" -ForegroundColor Cyan
git config --global --list | Select-String "user.name|user.email"

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Configuration terminée !" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "ÉTAPE 3 : Connexion à GitHub" -ForegroundColor Yellow
Write-Host ""
Write-Host "Pour vous connecter à GitHub, vous avez plusieurs options :" -ForegroundColor Cyan
Write-Host ""
Write-Host "OPTION 1 : Personal Access Token (Recommandé)" -ForegroundColor Yellow
Write-Host "  1. Allez sur : https://github.com/settings/tokens" -ForegroundColor White
Write-Host "  2. Cliquez sur 'Generate new token' → 'Generate new token (classic)'" -ForegroundColor White
Write-Host "  3. Donnez un nom (ex: 'Portainer Deploy')" -ForegroundColor White
Write-Host "  4. Sélectionnez la durée d'expiration" -ForegroundColor White
Write-Host "  5. Cochez la permission 'repo' (toutes les cases sous 'repo')" -ForegroundColor White
Write-Host "  6. Cliquez sur 'Generate token'" -ForegroundColor White
Write-Host "  7. COPIEZ le token (vous ne pourrez plus le voir après !)" -ForegroundColor Red
Write-Host "  8. Utilisez ce token comme mot de passe lors du 'git push'" -ForegroundColor White
Write-Host ""
Write-Host "OPTION 2 : GitHub CLI (Plus simple)" -ForegroundColor Yellow
Write-Host "  1. Installez GitHub CLI : winget install --id GitHub.cli" -ForegroundColor White
Write-Host "  2. Exécutez : gh auth login" -ForegroundColor White
Write-Host "  3. Suivez les instructions" -ForegroundColor White
Write-Host ""
Write-Host "OPTION 3 : SSH (Avancé)" -ForegroundColor Yellow
Write-Host "  Pour une configuration SSH, consultez : https://docs.github.com/en/authentication/connecting-to-github-with-ssh" -ForegroundColor White
Write-Host ""
Write-Host "Une fois configuré, vous pourrez pousser votre code avec :" -ForegroundColor Cyan
Write-Host "  .\push-to-github.ps1" -ForegroundColor Green
Write-Host ""


