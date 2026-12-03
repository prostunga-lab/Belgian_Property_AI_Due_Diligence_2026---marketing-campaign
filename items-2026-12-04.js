const { page, TEAL, LEGAL } = require('./lib.js');
const N = LEGAL + ' Information générale, à vérifier avec le notaire pour chaque vente.';
const T = LEGAL + ' Prix TVA comprise.';

module.exports = {
  'post-extension': page({ legal: N, url: 'belgimmo-duediligence.be/guides', body: `<div class="kicker">Urbanisme · Avant de signer</div>
    <h1>Ton extension a un permis <em>en règle ?</em></h1>
    <ul><li>Une extension sans permis est une infraction possible</li><li>Elle peut entraîner une régularisation, voire une remise en état</li><li>Compare les surfaces aux plans autorisés</li></ul>
    <p class="sub">L'outil la signale quand une surface ou une extension n'est couverte par aucun permis du dossier.</p>` }),

  'story-quota-quiz': page({ story: true, body: `<div class="kicker">Agents · Vrai ou faux ?</div>
    <h1>Les dossiers non utilisés <em>sont reportés</em> au mois suivant.</h1>
    <p class="sub">Réponse dans la prochaine story 👀</p>` }),
  'story-quota-reponse': page({ story: true, dark: false, legal: T, body: `<div class="kicker">Réponse</div>
    <div class="big2" style="color:${TEAL}">FAUX</div>
    <p class="sub">Le quota se renouvelle chaque mois et n'est pas reporté. Quota épuisé ? Dossier supplémentaire : 19 €. Résiliable à tout moment depuis ton compte.</p>` }),
  'story-periodicite': page({ story: true, legal: T, url: 'belgimmo-duediligence.be/pricing', body: `<div class="kicker">Abonnements pros</div>
    <h1>Paie au semestre ou à l'année, <em>économise jusqu'à 10 %.</em></h1>
    <ul><li>Semestriel : -5 %</li><li>Annuel : -10 %</li><li>Le quota se renouvelle chaque mois, quelle que soit la facturation</li></ul>` }),
};
