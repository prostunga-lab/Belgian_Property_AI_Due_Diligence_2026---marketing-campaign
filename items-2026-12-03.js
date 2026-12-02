const { page, TEAL, LEGAL } = require('./lib.js');
const N = LEGAL + ' Information générale, à vérifier avec le notaire pour chaque vente.';

module.exports = {
  'post-rapport': page({ dark: false, url: 'belgimmo-duediligence.be/demo', body: `<div class="kicker">Ce que tu reçois</div>
    <h1>Un rapport PDF <em>pour décider.</em></h1>
    <ul><li>Un score de risque par domaine</li><li>Des constats sourcés : document, page, extrait</li><li>Des questions pour le notaire ou le vendeur</li><li>Les échéances calculées à partir de l'acte</li></ul>
    <p class="sub">Un premier rapport en moins de 2 minutes pour un dossier complet standard.</p>` }),

  'story-urba-vip-quiz': page({ story: true, body: `<div class="kicker">Vrai ou faux ?</div>
    <h1>En Flandre, c'est à l'acheteur <em>de demander les renseignements urbanistiques.</em></h1>
    <p class="sub">Réponse dans la prochaine story 👀</p>` }),
  'story-urba-vip-reponse': page({ story: true, dark: false, legal: N, body: `<div class="kicker">Réponse</div>
    <div class="big2" style="color:${TEAL}">FAUX</div>
    <p class="sub">Ils passent par le Vastgoedinformatieplatform (VIP), et c'est le notaire qui les demande avant la signature. À Bruxelles, la lettre de la commune est à obtenir avant le compromis.</p>` }),
  'story-bienvenue': page({ story: true, legal: LEGAL + ' Prix TVA comprise.', url: 'belgimmo-duediligence.be/pricing', body: `<div class="kicker">Offre de bienvenue</div>
    <div class="big2">-20 %</div>
    <h1 style="font-size:72px">sur ton premier achat <em>de dossiers.</em></h1>
    <p class="sub">Ou pendant les 3 premiers mois de ton abonnement si tu es pro.</p>` }),
};
