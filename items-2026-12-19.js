const { page, TEAL, LEGAL } = require('./lib.js');
const N = LEGAL + ' Information générale, à vérifier avec le notaire pour chaque vente.';
const NUM = 'style="font-size:34px"';

module.exports = {
  'post-regions-documents': page({ dark: false, legal: N, url: 'belgimmo-duediligence.be', body: `<div class="kicker">Flandre · Bruxelles · Wallonie</div>
    <h1 style="font-size:76px">Ton bien, ta région, <em>ta liste de documents.</em></h1>
    <div class="steps">
      <div class="step"><div class="num" ${NUM}>VL</div><div><b>Flandre</b><small>PEB (EPC), asbestattest (avant 2001), contrôle électrique, bodemattest, urbanisme via le VIP.</small></div></div>
      <div class="step"><div class="num" ${NUM}>BXL</div><div><b>Bruxelles-Capitale</b><small>PEB, contrôle électrique, attestation du sol de Bruxelles Environnement, urbanisme de la commune.</small></div></div>
      <div class="step"><div class="num" ${NUM}>WAL</div><div><b>Wallonie</b><small>PEB, contrôle électrique, extrait conforme de la BDES, renseignements urbanistiques (CoDT).</small></div></div>
    </div>
    <p class="sub" style="font-size:34px">Région détectée d'après le code postal du bien.</p>` }),

  'story-regions-quiz': page({ story: true, body: `<div class="kicker">Vrai ou faux ?</div>
    <h1>L'attestation du sol, <em>c'est le même document dans les 3&nbsp;régions.</em></h1>
    <p class="sub">Réponse dans la prochaine story 👀</p>` }),
  'story-regions-reponse': page({ story: true, dark: false, legal: N, url: 'belgimmo-duediligence.be', body: `<div class="kicker">Réponse</div>
    <div class="big2" style="color:${TEAL}">FAUX</div>
    <ul><li>Flandre : bodemattest</li><li>Bruxelles : attestation du sol de Bruxelles Environnement</li><li>Wallonie : extrait conforme de la BDES</li></ul>` }),
  'story-regions-source': page({ story: true, legal: LEGAL, url: 'belgimmo-duediligence.be', body: `<div class="kicker">Code postal</div>
    <h1>La région détectée, <em>avec sa source.</em></h1>
    <p class="sub">L'outil lit l'adresse et le code postal dans les documents et applique les règles de la bonne région. Rapport en français, néerlandais ou anglais.</p>` }),
};
