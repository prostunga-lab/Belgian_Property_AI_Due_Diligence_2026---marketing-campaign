const { page, TEAL, LEGAL } = require('./lib.js');
const N = LEGAL + ' Information générale, à vérifier avec le notaire pour chaque vente.';

module.exports = {
  'post-citerne': page({ dark: false, legal: N, url: 'belgimmo-duediligence.be', body: `<div class="kicker">Sol · citerne à mazout</div>
    <h1>Une vieille citerne&nbsp;? <em>Regarde aussi le&nbsp;sol.</em></h1>
    <ul><li>Une citerne enterrée ou non conforme est un risque de pollution</li><li>L'outil la signale dans le rapport</li><li>Et rappelle de vérifier l'attestation du sol</li></ul>` }),

  'story-bodem-quiz': page({ story: true, body: `<div class="kicker">Vrai ou faux ?</div>
    <h1>En Flandre, le bodemattest <em>peut arriver après la&nbsp;signature.</em></h1>
    <p class="sub">Réponse dans la prochaine story 👀</p>` }),
  'story-bodem-reponse': page({ story: true, dark: false, legal: N, url: 'belgimmo-duediligence.be', body: `<div class="kicker">Réponse</div>
    <div class="big2" style="color:${TEAL}">FAUX</div>
    <p class="sub">Délivré par l'OVAM, il doit être communiqué à l'acheteur avant la signature. À vérifier avec le notaire.</p>` }),
  'story-langues': page({ story: true, legal: LEGAL, url: 'belgimmo-duediligence.be', body: `<div class="kicker">FR · NL · EN</div>
    <h1>Un dossier en néerlandais, <em>un rapport en français.</em></h1>
    <p class="sub">Interface et rapports en français, néerlandais et anglais. La région est détectée d'après le code postal du&nbsp;bien.</p>` }),
};
