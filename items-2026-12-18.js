const { page, TEAL, LEGAL } = require('./lib.js');
const N = LEGAL;

module.exports = {
  'post-agents-formules': page({ dark: false, legal: N, url: 'belgimmo-duediligence.be/pricing', body: `<div class="kicker">Agents et agences</div>
    <h1>Un quota de dossiers <em>chaque mois.</em></h1>
    <ul><li>Solo : 10 dossiers, 149&nbsp;€/mois</li><li>Pro : 25 dossiers, 299&nbsp;€/mois</li><li>Agence : 80 dossiers, 749&nbsp;€/mois</li><li>7 jours d'essai gratuit (5 dossiers max)</li><li>Dossier supplémentaire : 19&nbsp;€</li></ul>` }),

  'story-agents-quiz': page({ story: true, body: `<div class="kicker">Vrai ou faux ?</div>
    <h1>Les dossiers non utilisés <em>passent au mois&nbsp;suivant.</em></h1>
    <p class="sub">Réponse dans la prochaine story 👀</p>` }),
  'story-agents-reponse': page({ story: true, dark: false, legal: N, url: 'belgimmo-duediligence.be/pricing', body: `<div class="kicker">Réponse</div>
    <div class="big2" style="color:${TEAL}">FAUX</div>
    <p class="sub">Le quota se renouvelle chaque mois ; les dossiers non utilisés ne sont pas reportés. Résiliable à tout moment depuis ton&nbsp;compte.</p>` }),
  'story-agents-2h': page({ story: true, legal: N, url: 'belgimmo-duediligence.be/pricing', body: `<div class="kicker">Pour un agent</div>
    <div class="big2">~2 h</div>
    <h1 style="font-size:72px">pour relire et recouper un dossier <em>à la main.</em></h1>
    <p class="sub">Soit ~120&nbsp;€ de temps d'agent. Avec un abonnement, un dossier revient entre 9,36&nbsp;€ et 14,90&nbsp;€.</p>` }),
};
