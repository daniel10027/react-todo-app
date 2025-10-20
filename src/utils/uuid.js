/**
 * Petit utilitaire pour générer un id unique.
 * (Évite d'ajouter une dépendance externe)
 */
export function uuid() {
    // Combine timestamp & random for reasonable uniqueness in this app
    return `t_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}
