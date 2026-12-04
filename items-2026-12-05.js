const { page, TEAL, LEGAL } = require('./lib.js');
const N = LEGAL + ' Information générale, à vérifier avec le notaire pour chaque vente.';
const D = LEGAL + ' Recommandations tirées du rapport de démonstration, aucun dossier réel.';

module.exports = {
  'post-demandes': page({ legal: D, url: 'belgimmo-duediligence.be/demo', body: `<div class="kicker">Cas pratique · Avant de signer</div>
    <h1>5 demandes à faire <em>avant le compromis.</em></h1>
    <ul><li>Les renseignements urbanistiques et les plans autorisés</li><li>Le registre des permis</li><li>Le rapport d'inventaire amiante</li><li>Un devis de mise en conformité électrique</li><li>Plusieurs devis pour les travaux</li></ul>` }),

  'post-boite-noire': page({ dark: false, url: 'belgimmo-duediligence.be', body: `<div class="kicker">Pas de boîte noire</div>
    <h1>Un score que tu peux <em>vérifier.</em></h1>
    <ul><li>Le score vient de règles déterministes et traçables</li><li>La lecture IA, facultative, est affichée à part et n'entre jamais dans le score</li><li>Ce qui est lu est séparé de ce qui est déduit</li><li>Tu confirmes ou écartes chaque constat</li></ul>` }),

  'story-parcelle-quiz': page({ story: true, body: `<div class="kicker">Vrai ou faux ?</div>
    <h1>L'attestation de sol porte <em>forcément sur la bonne parcelle.</em></h1>
    <p class="sub">Réponse dans la prochaine story 👀</p>` }),
  'story-parcelle-reponse': page({ story: true, dark: false, legal: N, body: `<div class="kicker">Réponse</div>
    <div class="big2" style="color:${TEAL}">FAUX</div>
    <p class="sub">Elle peut viser une autre parcelle, surtout quand le bien en compte plusieurs. L'outil compare la référence cadastrale de l'attestation à celle de l'acte.</p>` }),
  'story-dossier-offert': page({ story: true, legal: LEGAL, url: 'belgimmo-duediligence.be/pricing', body: `<div class="kicker">Agents et agences</div>
    <div class="big2">1</div>
    <h1 style="font-size:72px">dossier complet <em>offert pour essayer.</em></h1>
    <p class="sub">À l'inscription d'un compte professionnel. Et 7 jours d'essai gratuit sur les abonnements.</p>` }),
};
