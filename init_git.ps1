# Script d'initialisation Git pour le projet NDMARK
# Ce script détecte automatiquement l'emplacement de Git s'il n'est pas dans le PATH

Write-Host "Initialisation du dépôt Git pour le projet NDMARK" -ForegroundColor Green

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

# Vérifier si on est dans le bon répertoire
$projectDir = Get-Location
Write-Host "Répertoire courant: $projectDir" -ForegroundColor Yellow

# Configurer l'identité Git si elle n'est pas déjà configurée
$gitUserName = & $gitCmd config --global user.name
$gitUserEmail = & $gitCmd config --global user.email

if (-not $gitUserName) {
    Write-Host "`nConfiguration de votre identité Git..." -ForegroundColor Cyan
    & $gitCmd config --global user.name "Adechina Gaston"
    Write-Host "Nom configuré: Adechina Gaston" -ForegroundColor Green
}

if (-not $gitUserEmail) {
    & $gitCmd config --global user.email "djossegaston7@gmail.com"
    Write-Host "Email configuré: djossegaston7@gmail.com" -ForegroundColor Green
}

# Initialiser le dépôt Git
Write-Host "`n1. Initialisation du dépôt Git..." -ForegroundColor Cyan
& $gitCmd init
if ($LASTEXITCODE -ne 0) {
    Write-Host "Erreur lors de l'initialisation de Git" -ForegroundColor Red
    exit 1
}

# Créer un fichier .gitignore approprié pour un projet web
Write-Host "`n2. Création du fichier .gitignore..." -ForegroundColor Cyan
@"
node_modules/
dist/
build/
.DS_Store
Thumbs.db
.qoder/
*.log
.env
!important_files/
"@ | Out-File -FilePath ".gitignore" -Encoding UTF8

# Ajouter tous les fichiers
Write-Host "`n3. Ajout de tous les fichiers au suivi Git..." -ForegroundColor Cyan
& $gitCmd add .

# Créer le premier commit
Write-Host "`n4. Création du premier commit..." -ForegroundColor Cyan
& $gitCmd commit -m "feat: Initial commit - NDMARK Marketplace Statique"

# Configurer la branche principale
Write-Host "`n5. Configuration de la branche principale..." -ForegroundColor Cyan
& $gitCmd branch -M main

Write-Host "`n6. Liste des fichiers suivis par Git :" -ForegroundColor Cyan
& $gitCmd ls-files

Write-Host "`n`n=== Initialisation terminée ===" -ForegroundColor Green
Write-Host "Vous pouvez maintenant lier ce dépôt à un dépôt distant (GitHub, GitLab, etc.) avec la commande :" -ForegroundColor White
Write-Host "git remote add origin <URL_du_dépôt_distant>" -ForegroundColor Magenta
Write-Host "Puis pousser avec :" -ForegroundColor White
Write-Host "git push -u origin main" -ForegroundColor Magenta

Write-Host "`nPour créer et basculer vers une nouvelle branche, utilisez :" -ForegroundColor White
Write-Host "git checkout -b nom_de_la_branche" -ForegroundColor Magenta