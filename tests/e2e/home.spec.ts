import { expect, test } from '@playwright/test';
import { profil } from '../../src/data/profil';
import { projets } from '../../src/data/projets';
import { t } from '../../src/i18n/ui';
import { GABARITS, NOEUDS, calculerScene } from '../../src/lib/noyau';
import { sectionPath } from '../../src/lib/routes';
import { statut } from '../../src/lib/statut';

const ADRESSE = 'matis.nico123@gmail.com';
const NOEUDS_LARGES = '[data-scene="large"] a[data-noeud]';
const NOEUDS_COMPACTS = '[data-scene="compact"] a[data-noeud]';

/** Adresse attendue de chaque nœud : sa page de section, et le statut sur la page contact. */
function cible(lang: 'fr' | 'en', id: (typeof NOEUDS)[number]): string {
  return id === 'statut' ? `${sectionPath(lang, 'contact')}#statut` : sectionPath(lang, id);
}

test.describe('accueil avec JavaScript', () => {
  test('assemble le lien mailto: du contact au chargement', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('footer a[data-email]')).toHaveAttribute('href', `mailto:${ADRESSE}`);
  });

  test('passe de FR à EN et revient à FR avec les liens de l’en-tête', async ({ page }) => {
    await page.goto('/');
    const entete = page.locator('header');

    await entete.getByRole('link', { name: 'EN — Voir le site en anglais', exact: true }).click();
    await expect(page).toHaveURL('/en/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    await entete.getByRole('link', { name: 'FR — View the site in French', exact: true }).click();
    await expect(page).toHaveURL('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  });

  test('lit « Matis Demore » dans le titre h1', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('h1')).toHaveText(profil.nom);
  });

  test('relie les sept nœuds du noyau à leur page, dans l’ordre des sections', async ({ page }) => {
    for (const lang of ['fr', 'en'] as const) {
      await page.goto(lang === 'fr' ? '/' : '/en/');

      const noeuds = page.locator(NOEUDS_LARGES);
      await expect(noeuds).toHaveCount(NOEUDS.length);
      const ids = await noeuds.evaluateAll((liens) => liens.map((lien) => lien.getAttribute('data-noeud')));
      expect(ids).toEqual([...NOEUDS]);
      for (const id of NOEUDS) {
        await expect(page.locator(`[data-scene="large"] [data-noeud="${id}"]`), `${id} (${lang})`).toHaveAttribute(
          'href',
          cible(lang, id),
        );
      }
    }
  });

  test('calcule les textes des nœuds à partir des données : nombre de projets et statut', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('[data-scene="large"] [data-noeud="projets"]')).toContainText(
      `${projets.length} projets`,
    );
    const etat = statut('fr');
    const noeudStatut = page.locator('[data-scene="large"] [data-noeud="statut"]');
    await expect(noeudStatut).toContainText(etat.titre);
    await expect(noeudStatut).toContainText(etat.court);
  });

  test('anime la scène : les nœuds bougent d’eux-mêmes', async ({ page }) => {
    await page.goto('/');
    const noeud = page.locator('[data-scene="large"] [data-noeud="projets"]');

    const avant = await noeud.evaluate((lien: HTMLElement) => lien.style.left);
    await expect.poll(() => noeud.evaluate((lien: HTMLElement) => lien.style.left), { timeout: 5000 }).not.toBe(avant);
  });

  test('déploie l’étiquette cliquée en page : la transition relie le nœud au panneau de la section', async ({
    page,
  }) => {
    // Enregistre, à chaque affichage d'une nouvelle page, s'il y a une transition et quel élément porte
    // le nom « panneau » (lu juste après les scripts de la page, pendant la transition)
    await page.addInitScript(() => {
      window.addEventListener('pagereveal', (evenement) => {
        const transition = (evenement as Event & { viewTransition?: unknown }).viewTransition;
        setTimeout(() => {
          const porteur = Array.from(document.querySelectorAll<HTMLElement>('*')).find(
            (el) => getComputedStyle(el).viewTransitionName === 'panneau',
          );
          sessionStorage.setItem(
            `transition:${location.pathname}`,
            JSON.stringify({ transition: Boolean(transition), panneau: porteur?.closest('[data-noeud]')?.getAttribute('data-noeud') ?? porteur?.className ?? null }),
          );
        }, 0);
      });
    });
    // En local, la page suivante répond en quelques millisecondes : plus vite que Chrome ne finit de capturer
    // l'ancienne, et la transition est alors parfois sautée. Une latence réaliste (celle du réseau) l'évite.
    await page.route(
      (url) => url.pathname === '/' || url.pathname === sectionPath('fr', 'parcours'),
      async (route) => {
        await new Promise((resolve) => setTimeout(resolve, 150));
        await route.continue();
      },
    );
    await page.goto('/');

    // Le nœud bouge sans cesse : Playwright refuserait de cliquer sur un élément « instable »,
    // on lui envoie donc directement le clic (bouton gauche, sans touche de modification)
    await page.locator('[data-scene="large"] [data-noeud="parcours"]').dispatchEvent('click', { button: 0 });
    await expect(page).toHaveURL(sectionPath('fr', 'parcours'));
    await expect(page.locator('h1')).toHaveText(t('fr', 'parcours.titre'));
    await expect
      .poll(async () => JSON.parse((await page.evaluate(() => sessionStorage.getItem('transition:/parcours/'))) ?? '{}'))
      .toMatchObject({ transition: true, panneau: expect.stringMatching(/panneau/) });

    // Retour au noyau : le panneau se replie dans l'étiquette du nœud « Parcours »
    await page.locator('[data-retour-noyau]').click();
    await expect(page).toHaveURL('/');
    await expect
      .poll(async () => JSON.parse((await page.evaluate(() => sessionStorage.getItem('transition:/'))) ?? '{}'))
      .toEqual({ transition: true, panneau: 'parcours' });
  });

  test('met la rotation en pause et la reprend', async ({ page }) => {
    await page.goto('/');
    const bouton = page.getByRole('button', { name: t('fr', 'noyau.pause') });

    await expect(bouton).toBeVisible();
    await bouton.click();
    const pause = page.getByRole('button', { name: t('fr', 'noyau.reprendre') });
    await expect(pause).toHaveAttribute('aria-pressed', 'true');

    // En pause, la scène ne bouge plus
    const noeud = page.locator('[data-scene="large"] [data-noeud="projets"]');
    const fige = await noeud.evaluate((lien: HTMLElement) => lien.style.left);
    await page.waitForTimeout(600);
    expect(await noeud.evaluate((lien: HTMLElement) => lien.style.left)).toBe(fige);

    await pause.click();
    await expect(page.getByRole('button', { name: t('fr', 'noyau.pause') })).toHaveAttribute('aria-pressed', 'false');
  });
});

test.describe('accueil avec mouvement réduit', () => {
  test.use({ reducedMotion: 'reduce' });

  test('démarre en pause, et un clic sur un nœud ouvre la section sans plongée', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('button', { name: t('fr', 'noyau.reprendre') })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await page.locator('[data-scene="large"] [data-noeud="cv"]').click();
    await expect(page).toHaveURL(sectionPath('fr', 'cv'));
  });

  test('passe les étiquettes des nœuds du fond derrière le noyau, celles de devant au-dessus', async ({ page }) => {
    await page.goto('/');
    const scene = calculerScene(GABARITS.large, { yaw: 0, pitch: 0 });
    const plan = (selecteur: string) =>
      page.locator(selecteur).evaluate((el) => Number(getComputedStyle(el).zIndex));
    const noyau = await plan('[data-scene="large"] [data-couche="noyau"]');

    for (const n of scene.noeuds) {
      const noeud = await plan(`[data-scene="large"] [data-noeud="${n.id}"]`);
      if (n.z < 0) expect(noeud, `${n.id} (z = ${n.z.toFixed(2)})`).toBeLessThan(noyau);
      else expect(noeud, `${n.id} (z = ${n.z.toFixed(2)})`).toBeGreaterThan(noyau);
    }
    // Le noyau ne capte pas les clics : un nœud du fond, même caché derrière, reste cliquable
    const fond = scene.noeuds.find((n) => n.z < 0)!;
    await page.locator(`[data-scene="large"] [data-noeud="${fond.id}"]`).click();
    await expect(page).toHaveURL(new RegExp(sectionPath('fr', fond.id === 'statut' ? 'contact' : fond.id)));
  });
});

test.describe('accueil sur téléphone', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test('montre la scène compacte et la liste des sections, sans la scène large', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('[data-scene="large"]')).toBeHidden();
    await expect(page.locator(NOEUDS_COMPACTS)).toHaveCount(NOEUDS.length);
    const liste = page.getByRole('navigation', { name: t('fr', 'nav.label') }).filter({ has: page.locator('.ligne') });
    await expect(liste.getByRole('link')).toHaveCount(NOEUDS.length);
    for (const id of NOEUDS) {
      await expect(liste.locator(`a[href="${cible('fr', id)}"]`), id).toBeVisible();
    }
  });

  test('donne aux nœuds compacts un nom qui commence par leur numéro', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('link', { name: `01 · ${t('fr', 'nav.projets')}`, exact: true })).toHaveAttribute(
      'href',
      sectionPath('fr', 'projets'),
    );
  });
});

test.describe('accueil sans JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('épelle l’adresse et ne la publie pas dans le HTML', async ({ page }) => {
    const reponse = await page.goto('/');
    expect(reponse).not.toBeNull();

    await expect(page.getByText('matis.nico123 (arobase) gmail (point) com')).toBeVisible();
    expect(await reponse!.text()).not.toContain(ADRESSE);
  });

  test('rend la scène fixe, avec des nœuds qui restent des liens, et cache le bouton pause', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator(NOEUDS_LARGES)).toHaveCount(NOEUDS.length);
    await expect(page.locator('[data-pause]')).toBeHidden();
    await page.locator('[data-scene="large"] [data-noeud="contact"]').click();
    await expect(page).toHaveURL(sectionPath('fr', 'contact'));
  });
});
