const { page, TEAL, LEGAL } = require('./lib.js');
const N = LEGAL + ' Information générale, à vérifier avec le notaire pour chaque vente.';

module.exports = {
  'post-peb-lettres': page({ legal: N, url: 'belgimmo-duediligence.be/guides/peb-epc', body: `<div class="kicker">PEB / EPC · 3 régions</div>
    <h1>Même consommation, <em>pas la même lettre.</em></h1>
    <ul><li>Flandre : de A+ à F, selon un score en kWh/m² par an</li><li>Bruxelles : de A à G</li><li>Wallonie : de A++ à G</li><li>Compare le score, pas seulement la lettre</li></ul>` }),

  'story-pebfg-quiz': page({ story: true, body: `<div class="kicker">Vrai ou faux ?</div>
    <h1>Un PEB F ou G <em>empêche de vendre.</em></h1>
    <p class="sub">Réponse dans la prochaine story 👀</p>` }),
  'story-pebfg-reponse': page({ story: true, dark: false, legal: N, body: `<div class="kicker">Réponse</div>
    <div class="big2" style="color:${TEAL}">FAUX</div>
    <p class="sub">Le bien peut être vendu. Mais le label signale des coûts de rénovation importants et, en Flandre, une obligation de rénovation pour l'acheteur (label&nbsp;D dans les 6&nbsp;ans).</p>` }),
  'story-reanalyse': page({ story: true, legal: LEGAL, url: 'belgimmo-duediligence.be/pricing', body: `<div class="kicker">Bon à savoir</div>
    <h1>Ré-analyse <em>gratuite.</em></h1>
    <p class="sub">Et si une analyse échoue, rien n'est décompté de tes dossiers.</p>` }),
};
