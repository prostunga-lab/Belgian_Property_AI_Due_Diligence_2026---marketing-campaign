const { page, TEAL, LEGAL } = require('./lib.js');
const N = LEGAL + ' Information générale, à vérifier avec le notaire pour chaque vente.';

module.exports = {
  'post-cas-185-240': page({ dark: false, legal: N, url: 'belgimmo-duediligence.be', body: `<div class="kicker">Cas pratique · rapport de démonstration</div>
    <h1>185 m² dans l'acte, <em>240 m² dans le&nbsp;PEB.</em></h1>
    <ul><li>Écart de 30 % signalé</li><li>Les deux pages sources citées</li><li>Extension de 32 m² mentionnée dans le PEB</li><li>Recommandation : comparer avec les plans autorisés</li></ul>` }),

  'story-cas-quiz': page({ story: true, body: `<div class="kicker">Vrai ou faux ?</div>
    <h1>Un écart de surface entre l'acte et le PEB, <em>c'est forcément une&nbsp;infraction.</em></h1>
    <p class="sub">Réponse dans la prochaine story 👀</p>` }),
  'story-cas-reponse': page({ story: true, dark: false, legal: N, url: 'belgimmo-duediligence.be', body: `<div class="kicker">Réponse</div>
    <div class="big2" style="color:${TEAL}">FAUX</div>
    <p class="sub">C'est une divergence à vérifier, pas une preuve de non-conformité. Les définitions (habitable ou utile) peuvent différer, mais une extension non autorisée est aussi&nbsp;possible.</p>` }),
  'story-cas-validation': page({ story: true, legal: N, url: 'belgimmo-duediligence.be', body: `<div class="kicker">Validation humaine</div>
    <h1>L'outil signale. <em>Tu décides.</em></h1>
    <p class="sub">Tu confirmes ou écartes chaque constat et tu ajoutes tes commentaires ; tes décisions sont conservées.</p>` }),
};
