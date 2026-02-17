# Script pour pousser les modifications sur le dépôt distant GitHub
# Ce script détecte automatiquement l'emplacement de Git s'il n'est pas dans le PATH

Write-Host "Préparation du push vers le dépôt distant GitHub" -ForegroundColor Green

# Fonction pour trouver Git s'il n'est pas dans le PATH
function Get-GitPath {
    # Vérifier si git est accessible directement
    if (Get-Command git -ErrorAction SilentlyContinue) {
        return "git"
    }
    
    # Chercher dans les chemins habituels
    $possiblePaths = @(
        "C:\Program Files\Git\bin\git.exe",
        "C:\Program Files (x86)\Git\bin\git.exe",
        "$env:ProgramW6432\Git\bin\git.exe"
    )
    
    foreach ($path in $possiblePaths) {
        if (Test-Path $path) {
            Write-Host "Git trouvé à: $path" -ForegroundColor Yellow
            return $path
        }
    }
    
    Write-Host "Erreur: Git n'a pas été trouvé sur ce système." -ForegroundColor Red
    Write-Host "Veuillez vérifier que Git est correctement installé." -ForegroundColor Red
    exit 1
}

# Obtenir le chemin de Git
$gitCmd = Get-GitPath

# Vérifier l'état du dépôt
Write-Host "`nÉtat actuel du dépôt :" -ForegroundColor Cyan
& $gitCmd status

# Pousser les modifications vers le dépôt distant
Write-Host "`nPousser les modifications vers GitHub..." -ForegroundColor Cyan
Write-Host "Le dépôt distant est : https://github.com/djossegaston/Ndigit-Market.git" -ForegroundColor Yellow

# Vérifier si des modifications locales doivent être poussées
$localBranch = (& $gitCmd rev-parse --abbrev-ref HEAD).Trim()
Write-Host "Branche actuelle : $localBranch" -ForegroundColor Yellow

# Pousser les modifications
& $gitCmd push -u origin $localBranch

Write-Host "`n`nOpération terminée !" -ForegroundColor Green
Write-Host "Si vous avez été invité à entrer un nom d'utilisateur/mot de passe, utilisez votre token d'accès personnel GitHub." -ForegroundColor White
Write-Host "Consultez les paramètres de votre compte GitHub > Settings > Developer settings > Personal access tokens pour obtenir un token." -ForegroundColor White