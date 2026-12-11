// Site statique : la date du jour est celle de la construction du site.
// La mise en ligne GitHub reconstruit le site chaque nuit (voir .github/workflows/deploy.yml),
// donc « prochaine course » et badges « Complète » restent à jour.
export async function getToday() {
  return new Date().toISOString().slice(0, 10);
}
