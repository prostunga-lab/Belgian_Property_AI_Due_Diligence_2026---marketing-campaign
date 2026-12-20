const { page, TEAL, LEGAL } = require('./lib.js');
const N = LEGAL;
const NUM = 'style="font-size:40px"';

module.exports = {
  'post-produit-constat': page({ dark: false, legal: N, url: 'belgimmo-duediligence.be', body: `<div class="kicker">Lire un constat</div>
    <h1 style="font-size:76px">Ce qui est lu, <em>ce qui est déduit.</em></h1>
    <div class="steps">
      <div class="step"><div class="num" ${NUM}>1</div><div><b>Fait</b><small>185&nbsp;m² dans l'acte, 240&nbsp;m² dans le PEB, avec la page source.</small></div></div>
      <div class="step"><div class="num" ${NUM}>2</div><div><b>Inférence</b><small>Divergence entre documents&nbsp;: à vérifier, pas une preuve.</small></div></div>
      <div class="step"><div class="num" ${NUM}>3</div><div><b>Risque</b><small>La gravité mesure l'impact si le point est confirmé.</small></div></div>
      <div class="step"><div class="num" ${NUM}>4</div><div><b>Action</b><small>Demander les renseignements urbanistiques et comparer avec les plans autorisés.</small></div></div>
    </div>` }),

  'story-produit-quiz': page({ story: true, body: `<div class="kicker">Vrai ou faux ?</div>
    <h1>Gravité «&nbsp;élevée&nbsp;»&nbsp;= <em>le problème est&nbsp;certain.</em></h1>
    <p class="sub">Réponse dans la prochaine story 👀</p>` }),
  'story-produit-reponse': page({ story: true, dark: false, legal: N, url: 'belgimmo-duediligence.be', body: `<div class="kicker">Réponse</div>
    <div class="big2" style="color:${TEAL}">FAUX</div>
    <p class="sub">La gravité mesure l'impact potentiel si le point est confirmé, pas la certitude qu'il le soit. Un écart entre documents reste un point à&nbsp;vérifier.</p>` }),
  'story-produit-scans': page({ story: true, legal: N, url: 'belgimmo-duediligence.be', body: `<div class="kicker">Documents scannés</div>
    <h1>Un scan ou une photo&nbsp;? <em>Il est lu aussi.</em></h1>
    <p class="sub">Les pages scannées sont lues par OCR, chaque document est nommé d'après son contenu, et la qualité de lecture fait partie des contrôles.</p>` }),
};
