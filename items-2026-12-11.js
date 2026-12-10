const { page, TEAL, LEGAL } = require('./lib.js');

module.exports = {
  'post-confidentialite': page({ dark: false, legal: LEGAL, url: 'belgimmo-duediligence.be', body: `<div class="kicker">Confidentialité</div>
    <h1>Tes documents, <em>c'est toi qui décides.</em></h1>
    <ul><li>Les fichiers sont chiffrés au repos</li><li>Tu peux supprimer un dossier à tout moment</li><li>Ou tout ton compte, à tout moment</li></ul>` }),

  'story-abo-quiz': page({ story: true, body: `<div class="kicker">Vrai ou faux ?</div>
    <h1>Il faut un abonnement <em>pour analyser un&nbsp;dossier.</em></h1>
    <p class="sub">Réponse dans la prochaine story 👀</p>` }),
  'story-abo-reponse': page({ story: true, dark: false, legal: LEGAL, url: 'belgimmo-duediligence.be/pricing', body: `<div class="kicker">Réponse</div>
    <div class="big2" style="color:${TEAL}">FAUX</div>
    <p class="sub">39&nbsp;€ le dossier complet, sans abonnement ni engagement. Aperçu gratuit avant de payer, et le dossier reste disponible sans limite de temps.</p>` }),
  'story-pack3': page({ story: true, legal: LEGAL, url: 'belgimmo-duediligence.be/pricing', body: `<div class="kicker">Tu hésites entre plusieurs biens ?</div>
    <div class="big2">59&nbsp;€</div>
    <h1 style="font-size:72px">le pack de 3 dossiers, <em>pour comparer 2 ou 3 biens.</em></h1>
    <p class="sub">Soit 19,67&nbsp;€ par dossier, TVA comprise.</p>` }),
};
