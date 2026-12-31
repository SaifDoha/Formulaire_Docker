# Gestion des étudiants, servie par nginx dans Docker

Un formulaire pour ajouter, modifier et supprimer des étudiants. Les données restent dans le navigateur (localStorage). La page est servie par nginx dans un conteneur.

**[Essayer en ligne](https://saifdoha.github.io/Formulaire_Docker/)**

## Lancer

```bash
docker build -t etudiants .
docker run --rm -p 8080:80 etudiants
```

La page est ensuite sur http://localhost:8080.

Doha Saif, étudiante ingénieure ILISI, FST Mohammedia
