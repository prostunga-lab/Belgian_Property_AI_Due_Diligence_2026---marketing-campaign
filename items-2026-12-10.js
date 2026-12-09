const { page, TEAL, LEGAL } = require('./lib.js');
const N = LEGAL + ' Information générale, à vérifier avec le notaire pour chaque vente.';

module.exports = {
  'post-selon-bien': page({ legal: N, url: 'belgimmo-duediligence.be', body: `<div class="kicker">Documents de vente · Selon le bien</div>
    <h1>Au-delà du PEB, <em>regarde aussi ceux-ci.</em></h1>
    <ul><li>Copropriété : charges, fonds de réserve, assemblées, litiges</li><li>Contrôle de la citerne à mazout</li><li>Bail en cours, d'habitation ou commercial</li><li>Plans et factures de travaux</li></ul>` }),

  'story-region-quiz': page({ story: true, body: `<div class="kicker">Vrai ou faux ?</div>
    <h1>Tu dois indiquer toi-même <em>la&nbsp;région du bien.</em></h1>
    <p class="sub">Réponse dans la prochaine story 👀</p>` }),
  'story-region-reponse': page({ story: true, dark: false, legal: LEGAL, body: `<div class="kicker">Réponse</div>
    <div class="big2" style="color:${TEAL}">FAUX</div>
    <p class="sub">L'outil lit l'adresse et le code postal dans les documents et applique les règles de la région. La région détectée est indiquée dans le rapport, avec sa source.</p>` }),
  'story-2min': page({ story: true, legal: LEGAL, url: 'belgimmo-duediligence.be', body: `<div class="kicker">Un premier rapport</div>
    <div class="big2">&lt;&nbsp;2&nbsp;min</div>
    <p class="sub">pour un dossier complet standard, chaque constat relié à la page qui le justifie.</p>` }),
};
