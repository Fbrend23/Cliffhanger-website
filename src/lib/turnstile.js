// Le widget Cloudflare Turnstile du formulaire de réservation, côté navigateur.
// Rendu explicite : la page d'un spectacle arrive souvent par le ClientRouter,
// que le rendu automatique du script ne voit pas. Une seule page à la fois
// porte un formulaire : un seul widget.

/**
 * @typedef {{
 *   render(boîte: HTMLElement, options: Record<string, string|undefined>): string,
 *   getResponse(id: string): string|undefined,
 *   reset(id: string): void,
 *   remove(id: string): void,
 * }} Turnstile
 */

const SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

/** @type {Promise<Turnstile>|null} */
let chargement = null;
/** @type {string|null} */
let widget = null;

const api = () => /** @type {Window & { turnstile?: Turnstile }} */ (window).turnstile;

/** Le script de Cloudflare, chargé une fois ; après un échec, le prochain appel réessaie. */
function charger() {
  chargement ??= new Promise((réussir, échouer) => {
    const script = document.createElement('script');
    script.src = SCRIPT;
    script.async = true;
    script.onload = () => réussir(/** @type {Turnstile} */ (api()));
    script.onerror = () => {
      chargement = null;
      script.remove();
      échouer(new Error('Turnstile injoignable'));
    };
    document.head.append(script);
  });
  return chargement;
}

/** Pose le widget dans le formulaire de la page, s'il y en a un et qu'il n'y est pas déjà. */
export async function monterTurnstile() {
  const boîte = /** @type {HTMLElement|null} */ (document.querySelector('.js-turnstile'));
  if (!boîte) return;
  // Bloqué (réseau, extension) : l'envoi le dira, faute de token.
  const turnstile = await charger().catch(() => null);
  // La page a pu changer, ou un autre appel poser le widget, pendant le chargement.
  if (!turnstile || !boîte.isConnected || boîte.childElementCount) return;
  widget = turnstile.render(boîte, { sitekey: boîte.dataset.sitekey, language: 'fr', theme: 'dark', size: 'flexible' });
}

/** Le token à envoyer, vide tant que la vérification n'a pas abouti. */
export const tokenTurnstile = () => (widget ? (api()?.getResponse(widget) ?? '') : '');

export function renouvelerTurnstile() {
  if (widget) api()?.reset(widget);
}

export function retirerTurnstile() {
  if (widget) api()?.remove(widget);
  widget = null;
}
