const { page, TEAL, LEGAL } = require('./lib.js');
const N = LEGAL + ' Information générale, à vérifier avec le notaire pour chaque vente.';

module.exports = {
  'post-elec-5points': page({ dark: false, legal: N, url: 'belgimmo-duediligence.be', body: `<div class="kicker">Contrôle électrique · RGIE / AREI</div>
    <h1>5 points vérifiés <em>sur le rapport électrique.</em></h1>
    <ul><li>Installation conforme ou non</li><li>Rapport de plus de 25 ans</li><li>Contrôle réalisé après la signature</li><li>Travaux électriques postérieurs au contrôle</li><li>Échéance de 18 mois, calculée à partir de l'acte</li></ul>` }),

  'story-elec-quiz': page({ story: true, body: `<div class="kicker">Vrai ou faux ?</div>
    <h1>Avec une installation non conforme, <em>on ne peut pas vendre.</em></h1>
    <p class="sub">Réponse dans la prochaine story 👀</p>` }),
  'story-elec-reponse': page({ story: true, dark: false, legal: N, url: 'belgimmo-duediligence.be', body: `<div class="kicker">Réponse</div>
    <div class="big2" style="color:${TEAL}">FAUX</div>
    <p class="sub">La vente reste possible. L'acheteur doit faire mettre l'installation en conformité et la faire contrôler à nouveau dans les 18 mois suivant l'acte (à vérifier).</p>` }),
  'story-elec-18mois': page({ story: true, legal: N, url: 'belgimmo-duediligence.be', body: `<div class="kicker">Échéance</div>
    <div class="big2">18 mois</div>
    <h1 style="font-size:72px">à partir de l'acte, <em>calculés pour toi.</em></h1>
    <p class="sub">Installation non conforme ? L'outil calcule l'échéance de 18 mois à partir de la date de l'acte.</p>` }),
};
