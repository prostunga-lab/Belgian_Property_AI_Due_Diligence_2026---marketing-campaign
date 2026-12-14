const { page, TEAL, LEGAL } = require('./lib.js');
const N = LEGAL + ' Information générale, à vérifier avec le notaire pour chaque vente.';

module.exports = {
  'post-urba-6points': page({ dark: false, legal: N, url: 'belgimmo-duediligence.be', body: `<div class="kicker">Renseignements urbanistiques</div>
    <h1>6 points vérifiés <em>avant d'acheter.</em></h1>
    <ul><li>Infraction urbanistique</li><li>Bien protégé ou inscrit au patrimoine</li><li>Zone inondable</li><li>Extension sans permis démontrable</li><li>Renseignements absents de l'acte</li><li>Superficies contradictoires entre documents</li></ul>` }),

  'story-urba-quiz': page({ story: true, body: `<div class="kicker">Vrai ou faux ?</div>
    <h1>Les renseignements urbanistiques, <em>c'est à moi d'aller les&nbsp;chercher.</em></h1>
    <p class="sub">Réponse dans la prochaine story 👀</p>` }),
  'story-urba-reponse': page({ story: true, dark: false, legal: N, url: 'belgimmo-duediligence.be', body: `<div class="kicker">Réponse</div>
    <div class="big2" style="color:${TEAL}">FAUX</div>
    <p class="sub">Le plus souvent, c'est le notaire qui s'en charge : auprès de la commune, ou via le Vastgoedinformatieplatform en&nbsp;Flandre.</p>` }),
  'story-urba-superficies': page({ story: true, legal: N, url: 'belgimmo-duediligence.be', body: `<div class="kicker">Superficies</div>
    <h1>Des superficies qui ne collent&nbsp;pas&nbsp;? <em>On compare pour toi.</em></h1>
    <p class="sub">L'outil signale les superficies contradictoires entre les documents du dossier, et une extension qu'aucun permis ne couvre.</p>` }),
};
