const { page, TEAL, LEGAL } = require('./lib.js');
const N = LEGAL + ' Information générale, à vérifier avec le notaire pour chaque vente.';

module.exports = {
  'post-elec-negocier': page({ legal: N, url: 'belgimmo-duediligence.be/guides', body: `<div class="kicker">Contrôle électrique · Avant de signer</div>
    <h1>Installation non conforme : <em>qui paie ?</em></h1>
    <ul><li>La vente reste possible</li><li>L'acheteur doit faire la mise en conformité et un nouveau contrôle dans les 18 mois suivant l'acte</li><li>Le coût se discute souvent dans le prix</li></ul>
    <p class="sub">Règles fédérales (RGIE / AREI) : les mêmes en Flandre, à Bruxelles et en Wallonie.</p>` }),

  'story-suppr-quiz': page({ story: true, body: `<div class="kicker">Vrai ou faux ?</div>
    <h1>Une fois déposés, <em>tes documents ne peuvent plus être supprimés.</em></h1>
    <p class="sub">Réponse dans la prochaine story 👀</p>` }),
  'story-suppr-reponse': page({ story: true, dark: false, body: `<div class="kicker">Réponse</div>
    <div class="big2" style="color:${TEAL}">FAUX</div>
    <p class="sub">Les fichiers sont chiffrés au repos et tu peux supprimer un dossier, ou tout ton compte, à tout moment.</p>` }),
  'story-validation': page({ story: true, body: `<div class="kicker">Validation humaine</div>
    <h1>Chaque constat, <em>c'est toi qui le valides.</em></h1>
    <p class="sub">Tu confirmes ou écartes chaque constat et tu ajoutes tes commentaires. Tes décisions sont conservées.</p>` }),
};
