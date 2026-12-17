const { LEGAL } = require('./lib.js');
const N = LEGAL + ' Information générale, à vérifier avec le notaire pour chaque vente.';

module.exports = {
  'reel-cas-185-240': { duree: 21, legal: N, scenes: [
    { de: 0, a: 3.6, html: `<div class="kicker" data-t="0">Cas pratique</div>
      <h1 data-t="0.3">Même maison. <em>Deux surfaces.</em></h1>
      <p class="sub" data-t="1.2">Tiré de notre rapport de démonstration 👇</p>` },
    { de: 3.6, a: 8.2, dark: false, html: `<div class="kicker" data-t="0">Ce que disent les documents</div>
      <div class="vs"><div class="card" data-t="0.3"><div class="src">L'acte</div><div class="big" data-count="185" data-t="0.3" data-suf=" m²">185 m²</div><div class="src">akte-demo.pdf, p.1</div></div>
      <div class="card" data-t="1.6"><div class="src">Le PEB</div><div class="big" data-count="240" data-t="1.6" data-suf=" m²">240 m²</div><div class="src">epc-demo.pdf, p.1</div></div></div>
      <p class="sub" data-t="2.8">Et le PEB mentionne une extension de 32&nbsp;m².</p>` },
    { de: 8.2, a: 12.2, html: `<div class="kicker" data-t="0">L'outil signale</div>
      <div class="big2" data-count="30" data-t="0.2" data-suf=" %">30 %</div>
      <p class="sub" data-t="1.4">d'écart, avec les deux pages sources citées.</p>` },
    { de: 12.2, a: 16.6, dark: false, html: `<div class="kicker" data-t="0">Attention</div>
      <h1 data-t="0.2">Un point à vérifier, <em>pas une preuve.</em></h1>
      <p class="sub" data-t="1.3">Surface habitable ou utile&nbsp;: les définitions peuvent différer. Mais une extension non autorisée est aussi&nbsp;possible.</p>` },
    { de: 16.6, a: 21, html: `<div class="kicker" data-t="0">Recommandation</div>
      <h1 style="font-size:84px" data-t="0.2">Demande les renseignements urbanistiques <em>et compare avec les plans autorisés.</em></h1>
      <p class="sub" data-t="1.4">Tu déposes les documents du bien&nbsp;: chaque constat arrive avec sa page source.</p>` },
  ] },

  'reel-elec-18-mois': { duree: 20, legal: N, scenes: [
    { de: 0, a: 3.6, html: `<div class="kicker" data-t="0">Contrôle électrique</div>
      <h1 data-t="0.3">Installation non conforme&nbsp;? <em>La vente est-elle bloquée&nbsp;?</em></h1>` },
    { de: 3.6, a: 7.6, dark: false, html: `<div class="kicker" data-t="0">Réponse</div>
      <div class="big2" data-t="0.2" style="color:#1e4a52">Non.</div>
      <p class="sub" data-t="1.1">La vente reste possible.</p>` },
    { de: 7.6, a: 12, html: `<div class="kicker" data-t="0">Mais l'acheteur doit</div>
      <div class="big2" data-count="18" data-t="0.2" data-suf=" mois">18 mois</div>
      <p class="sub" data-t="1.3">pour mettre l'installation en conformité et la faire contrôler à nouveau, à partir de l'acte (à vérifier).</p>` },
    { de: 12, a: 16, dark: false, html: `<div class="kicker" data-t="0">Bon à savoir</div>
      <h1 data-t="0.2">Un rapport conforme&nbsp;: <em>en principe 25&nbsp;ans.</em></h1>
      <p class="sub" data-t="1.2">Sauf modification importante de l'installation. La règle est fédérale&nbsp;: la même dans les trois régions.</p>` },
    { de: 16, a: 20, html: `<div class="kicker" data-t="0">Ce que l'outil vérifie</div>
      <ul><li data-t="0.2">Conforme ou non</li><li data-t="0.5">Rapport de plus de 25 ans</li><li data-t="0.8">Contrôle après la signature</li><li data-t="1.1">Travaux postérieurs au contrôle</li><li data-t="1.4">Échéance de 18 mois calculée</li></ul>` },
  ] },

  'reel-comment-ca-marche': { duree: 19, legal: LEGAL, scenes: [
    { de: 0, a: 3.6, html: `<div class="kicker" data-t="0">Avant le compromis</div>
      <h1 data-t="0.3">Ton dossier immobilier, <em>relu et recoupé.</em></h1>
      <p class="sub" data-t="1.2">PEB, acte, amiante, électricité, cadastre, sol, urbanisme.</p>` },
    { de: 3.6, a: 7.4, dark: false, html: `<div class="steps"><div class="step" data-t="0.1"><div class="num">1</div><div><b>Tu déposes</b><small>PDF, Word, texte ou photo. Les scans sont lus par OCR.</small></div></div></div>` },
    { de: 7.4, a: 11.2, dark: false, html: `<div class="steps"><div class="step" data-t="0.1"><div class="num">2</div><div><b>L'outil analyse</b><small>Classement, champs clés et contrôles de cohérence entre les documents.</small></div></div></div>` },
    { de: 11.2, a: 15, dark: false, html: `<div class="steps"><div class="step" data-t="0.1"><div class="num">3</div><div><b>Tu décides</b><small>Un score de risque par domaine, des constats sourcés, des questions pour le notaire, un rapport PDF.</small></div></div></div>` },
    { de: 15, a: 19, html: `<div class="kicker" data-t="0">Dossier complet standard</div>
      <h1 data-t="0.2">Moins de 2 minutes <em>pour un premier rapport.</em></h1>
      <p class="sub" data-t="1.2">Chaque constat relié à la page qui le justifie.</p>` },
  ] },
};
