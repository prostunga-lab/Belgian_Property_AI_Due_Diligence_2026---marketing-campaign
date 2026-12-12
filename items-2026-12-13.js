const { page, TEAL, LEGAL } = require('./lib.js');
const N = LEGAL + ' Information générale, à vérifier avec le notaire pour chaque vente.';

module.exports = {
  'post-amiante-4points': page({ dark: false, legal: N, url: 'belgimmo-duediligence.be', body: `<div class="kicker">Amiante · Flandre</div>
    <h1>4 points vérifiés <em>sur l'attestation d'amiante.</em></h1>
    <ul><li>Amiante constaté ou non</li><li>Attestation « sans amiante » pour un bien d'avant 2001 : point de vigilance</li><li>Attestation datée après la signature</li><li>Document manquant en Flandre</li></ul>` }),

  'story-amiante-bxl-quiz': page({ story: true, body: `<div class="kicker">Vrai ou faux ?</div>
    <h1>À Bruxelles, une attestation d'amiante <em>est obligatoire à la&nbsp;vente.</em></h1>
    <p class="sub">Réponse dans la prochaine story 👀</p>` }),
  'story-amiante-bxl-reponse': page({ story: true, dark: false, legal: N, url: 'belgimmo-duediligence.be', body: `<div class="kicker">Réponse</div>
    <div class="big2" style="color:${TEAL}">FAUX</div>
    <p class="sub">À ce jour, pas d'attestation d'amiante générale exigée à la vente à Bruxelles ni en Wallonie (la réglementation évolue). En Flandre, oui, pour un bâtiment d'avant 2001. Un inventaire reste utile pour un bien ancien.</p>` }),
  'story-page-source': page({ story: true, legal: LEGAL, url: 'belgimmo-duediligence.be', body: `<div class="kicker">Rapport</div>
    <h1>Chaque constat, <em>relié à sa page source.</em></h1>
    <p class="sub">Moins de 2 minutes pour un premier rapport sur un dossier complet standard, chaque constat relié à la page qui le&nbsp;justifie.</p>` }),
};
