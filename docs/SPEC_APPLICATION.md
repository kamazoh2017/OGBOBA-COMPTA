# SPÉCIFICATION TECHNIQUE — APPLICATION DE GESTION FINANCIÈRE OPÉRATIONNELLE

## 1. Vue d'ensemble

Application de gestion financière opérationnelle multi-activités (supermarchés) centrée sur la **journée de caisse**.

### Cycle métier principal

```
Activité → Ouverture journée de caisse → Flux financiers → Contrôle de caisse → Clôture → Reporting
```

### Cycle journalier détaillé

1. Ouverture de caisse
2. Saisie des approvisionnements
3. Saisie des recettes (par moyen de paiement et type de recette)
4. Saisie des dépenses (par moyen de paiement et nature, fournisseur optionnel)
5. Saisie des versements bancaires
6. Comptage physique de la caisse (billetterie)
7. Calcul automatique du solde théorique
8. Calcul de l'écart (théorique vs physique)
9. Justification de l'écart
10. Fermeture des saisies (LOCKED)
11. Clôture journalière (CLOSED) — après billetterie, souvent J+1 matin

---

## 2. Modèle de données Prisma — SCHÉMA COMPLET

### 2.1 Convention commune

Presque toutes les tables opérationnelles portent :
- `activityId`
- `operationDate`
- `status`
- `createdBy` / `updatedBy`
- `createdAt` / `updatedAt`
- `deletedAt` (soft delete si pertinent)
- `cashDayId` (pour les opérations journalières)

### 2.2 Schéma Prisma

```prisma
...existing code...
```

---

## 3. Valeurs des entités de référence (seed data)

...existing code...

---

## 4. Règles métier critiques

...existing code...
