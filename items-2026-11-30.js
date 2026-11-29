const { page, TEAL, LEGAL } = require('./lib.js');
const N = LEGAL + ' Information générale, à vérifier avec le notaire pour chaque vente.';

module.exports = {
  'post-amiante-et-maintenant': page({ legal: N + ' Montants indicatifs (rapport de démo), pas un devis.', url: 'belgimmo-duediligence.be/guides', body: `<div class="kicker">Amiante · Avant de signer</div>
    <h1>L'attestation signale de l'amiante. <em>Et maintenant ?</em></h1>
    <ul><li>Demande le rapport d'inventaire et la localisation des matériaux</li><li>Fais chiffrer le retrait ou la gestion</li><li>Tiens-en compte dans le prix</li></ul>
    <p class="sub">Dans le rapport de démo : inventaire 150 à 600&nbsp;€, retrait ou gestion 3 à 15&nbsp;k€.</p>` }),

  'story-amiante-quiz': page({ story: true, body: `<div class="kicker">Vrai ou faux ?</div>
    <h1>En Flandre, une maison construite en 2005 <em>doit avoir une attestation amiante</em> à la vente.</h1>
    <p class="sub">Réponse dans la prochaine story 👀</p>` }),
  'story-amiante-reponse': page({ story: true, dark: false, legal: N, body: `<div class="kicker">Réponse</div>
    <div class="big2" style="color:${TEAL}">FAUX</div>
    <p class="sub">En principe, l'obligation vise les bâtiments construits avant 2001 (à confirmer selon la date du permis). À Bruxelles et en Wallonie, pas d'attestation générale exigée à la vente à ce jour.</p>` }),
  'story-bf-demain': page({ story: true, legal: LEGAL + ' Prix TVA comprise.', url: 'belgimmo-duediligence.be/pricing', body: `<div class="kicker">Black Friday</div>
    <div class="big2">-30 %</div>
    <h1 style="font-size:72px">Jusqu'à <em>demain inclus.</em></h1>
    <p class="sub">Sur les dossiers à l'unité et sur les 3 premiers mois d'abonnement. Fin le 01/12.</p>` }),
};
