const { page, TEAL, LEGAL } = require('./lib.js');
const T = LEGAL + ' Prix TVA comprise.';

module.exports = {
  'story-bf-dernier-jour': page({ story: true, legal: T, url: 'belgimmo-duediligence.be/pricing', body: `<div class="kicker">Black Friday</div>
    <div class="big2">-30 %</div>
    <h1 style="font-size:72px">Dernier jour : <em>aujourd'hui, 01/12.</em></h1>
    <p class="sub">Sur les dossiers à l'unité et sur les 3 premiers mois d'abonnement.</p>` }),
  'story-essai-quiz': page({ story: true, body: `<div class="kicker">Agents · Vrai ou faux ?</div>
    <h1>Pendant l'essai gratuit de 7 jours, <em>les dossiers sont illimités.</em></h1>
    <p class="sub">Réponse dans la prochaine story 👀</p>` }),
  'story-essai-reponse': page({ story: true, dark: false, legal: T + ' Carte bancaire requise, un essai par organisation.', body: `<div class="kicker">Réponse</div>
    <div class="big2" style="color:${TEAL}">FAUX</div>
    <p class="sub">Pendant l'essai : 5 dossiers au maximum. Aucun paiement pendant les 7 jours, résiliable avant la fin. Et 1 dossier complet offert à l'inscription d'un compte pro.</p>` }),
  'story-2h': page({ story: true, legal: T, url: 'belgimmo-duediligence.be/pricing', body: `<div class="kicker">Agents et agences</div>
    <div class="big2">~2 h</div>
    <h1 style="font-size:72px">pour relire et recouper <em>un dossier à la main.</em></h1>
    <p class="sub">Soit environ 120 € de temps d'agent. Avec un abonnement, un dossier revient entre 9,36 € et 14,90 €.</p>` }),
};
