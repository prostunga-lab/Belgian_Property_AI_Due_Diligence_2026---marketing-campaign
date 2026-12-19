const { page, TEAL, LEGAL } = require('./lib.js');
const N = LEGAL;

module.exports = {
  'post-prix-particuliers': page({ dark: false, legal: N, url: 'belgimmo-duediligence.be', body: `<div class="kicker">Sans abonnement</div>
    <h1>Tu achètes un&nbsp;bien&nbsp;? <em>Paie au dossier.</em></h1>
    <ul><li>1 dossier complet : 39&nbsp;€</li><li>Pack de 3 : 59&nbsp;€ (19,67&nbsp;€ le dossier)</li><li>Pack de 5 : 89&nbsp;€ (17,80&nbsp;€ le dossier)</li><li>Aperçu gratuit avant de payer</li><li>Dossiers disponibles sans limite de temps</li></ul>
    <p class="sub" style="font-size:34px">Offre de bienvenue&nbsp;: -20&nbsp;% sur ton premier achat de dossiers. Prix TVA comprise.</p>` }),

  'story-prix-quiz': page({ story: true, body: `<div class="kicker">Vrai ou faux ?</div>
    <h1>Je dois payer <em>avant de voir quoi que ce soit.</em></h1>
    <p class="sub">Réponse dans la prochaine story 👀</p>` }),
  'story-prix-reponse': page({ story: true, dark: false, legal: N, url: 'belgimmo-duediligence.be', body: `<div class="kicker">Réponse</div>
    <div class="big2" style="color:${TEAL}">FAUX</div>
    <p class="sub">Chaque dossier a un aperçu gratuit avant de payer. Sans abonnement et sans engagement&nbsp;: 39&nbsp;€ le dossier complet.</p>` }),
  'story-prix-25docs': page({ story: true, legal: N, url: 'belgimmo-duediligence.be', body: `<div class="kicker">Un dossier, c'est</div>
    <div class="big2">25</div>
    <h1 style="font-size:72px">documents maximum, <em>croisés entre eux.</em></h1>
    <p class="sub">Acte, PEB, amiante, contrôle électrique, extrait cadastral, attestation du sol… Avec un score de risque et un rapport&nbsp;PDF.</p>` }),
};
