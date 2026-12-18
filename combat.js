const $ = id => document.getElementById(id), KEY = 'denerim_affrontement_v5';
const ATTR = [['Charisme', 4], ['Force', 16], ['Constitution', 19], ['Dextérité', 1], ['Intelligence', 2], ['Sagesse', 2]];
const RULES = {
  heroHP: 5,
  enemyHP: 4,
  enemyArmor: 32,
  waterArmorLoss: 5,
  weapon: 24,
  enemyWeapon: 25,
  offensiveBonus: 8,
  rageBonus: 8,
  rageArmorBonus: 6,
  holdSilalDamageBonus: 15,
  defensiveArmor: 42,
  offensiveArmor: 36,
  armyRound: 12,
  plankStress: 5,
  waterPenalty: 5,
  silalArmor: 32,
  silalAttackDamage: 20,
  soldierAttackDamage: 20
};

const SCENE_IMG = {
  combat: 'raclissa_combat.png',
  firstScene: 'attaque_abominations.png',
  enemyTurn: 'battle.png',
  waterAfterCollapse: 'Fight_in_water.png',
  collapse: 'Docks_collapsing.png',
  protects: 'Raclissa_protects.png',
  attackSuccess: 'Raclissa_attack_succeed.png',
  holding: 'Raclissa_holding_abo.png',
  finalStrikeFirst: 'final_strike.png',
  finalStrikeSecond: 'final_strike2.png',
  raclissaEnd: 'raclissa_end.png',
  allAbosDeadEnd: 'raclissa_end2.png',
  waterVictory: 'victory.png',
  orcRage: 'orc_rage.png',
  orcTaunt: 'orc_taunt.png',
  pushWater: 'foe_water.png',
  foeInWater: 'foe_water2.png',
  lastAbomination: 'fight_scene.png',
  fleeing: 'fleeing.png'
};

const BEATS = [
 'Soudain, une des abominations se projette en avant, toutes griffes dehors. Raclissa n’avait pas anticipé une telle vitesse. La créature est déjà sur elle lorsque Raclissa ajuste sa prise sur la masse, relevant son bouclier. Elle plante son regard dans les pupilles noircies de la créature, prête à anticiper son mouvement.',
  'Le choc des corps résonne sur les docks, dans des éclaboussures et des éclats de bois. Consciente de la puissance de la guerrière, la seconde abomination cherche l’angle mort de la guerrière. Raclissa doit surveiller les deux adversaires à la fois. Ses épaules se tendent et ses bottes glissent sur le bois détrempé.',
  'Chaque mouvement lui coûte davantage qu’elle ne voudrait l’admettre. Du coin de l’œil, elle aperçoit Silal qui bondit haletante pour échapper de peu aux assauts de la troisième abomination. Son arc est tendu, son regard tente de saisir une ouverture, tout en se camouflant derrière un panache d’embruns. Raclissa ne peut compter que sur des signes fugaces pour s’assurer que l’elfe résiste : une flèche, un cri, un mouvement aperçu du coin de l’œil.',
  'Les abominations ont compris que leur nombre est leur meilleur avantage. Elles se gênent parfois, mais leurs mouvements se répondent avec une brutalité inquiétante, tentant de déséquilibrer la guerrière. Raclissa pivote lentement, maintient sa posture sur ces planches de bois glissantes, consciente que son armure ne peut protéger tous ses flancs à la fois.',
  'Le dernier coup porté a traversé de part en part son genou. Une douleur sourde remonte dans la jambe de Raclissa qui serre les dents pour ne pas faiblir. Il suffirait que les abominations voient cette faiblesse pour l’exploiter et renverser l’équilibre du combat. Raclissa sent que sa blessure demandera plusieurs semaines de repos, mais elle tend ses muscles pour ne rien laisser paraître.',
  'Après plusieurs assauts bloqués, le bouclier pèse davantage, la poignée de sa masse devient glissante. Son épaule droite s’est déboîtée sur le dernier assaut et réveille chez Raclissa de lointaines mémoires de la guerre. Le goût du sel se mêle à celui du sang dans sa bouche. Elle garde les yeux fixés sur les créatures, qui montrent des signes de fatigue. Cette vision lui redonne du cœur à l’ouvrage, et Raclissa lance l’offensive.',
  'Le ponton gémit, puis grince, sous le tumulte et les frappes des adversaires. Des échardes sautent, les pieux d’amarrage vibrent. Une planche est projetée en l’air quand l’abomination cisaille le ponton là où Raclissa se tenait quelques secondes auparavant. On aperçoit l’eau noire clapoter à travers les interstices et Raclissa doit regarder où elle pose le pied, sentant le sol se dérober par instants. Les abominations, plus lourdes, sont parfaitement déséquilibrées dans ce chaos, offrant à Silal des cibles de choix.',
  'Une nouvelle rafale balaie le quai, soufflant l’odeur de chair tuméfiée des abominations vers le large. Raclissa serre les dents. La douleur irradie maintenant tout son corps. L’adrénaline, pourtant puissante chez l’orc, peine à réduire les sensations dans sa jambe. Son souffle est plus lourd, ses gestes moins amples, mais elle tient encore tête aux monstres, qui ont l’air tout à fait insensibles à la douleur.',
  'Les cris des passants se sont tus. Ils ont sûrement tous quitté le port à présent. Il ne reste que le choc des coups, les grognements sourds de Raclissa et des créatures, et le claquement des armes. Chaque seconde paraît s’étirer.',
  'Raclissa pare de justesse une frappe fulgurante sur son flanc gauche, mais son bras encaisse le choc. Profitant de la proximité de la créature, la guerrière passe son bras autour du cou de la bête, serre, prend une grande inspiration et donne un grand coup de tête dans sa face. Une gerbe de sang et des débris de dents sont projetés sur plusieurs mètres. Raclissa jubile avant de redonner un grand coup de front à son adversaire.',
  'Soudain, la masse lui glisse des mains. Raclissa tente de la rattraper, mais offrirait une ouverture à l’abomination qui se prépare déjà au prochain assaut. La guerrière se penche vers sa masse, feintant. Mais l’abomination, plus maligne, la prend à revers et vise le genou blessé de Raclissa. Raclissa a tout juste le temps de ramener sa jambe avant de refaire face à l’ennemi.',
  'Essoufflée, Raclissa ne pousse plus de grognements, mais seulement des râles. Ses frappes sont affaiblies et semblent à peine venir à bout de l’abomination, qui n’en mène pas large, dépenaillée, le bras brisé formant un deuxième coude. Raclissa entend à peine au-delà des pontons : des silhouettes armées commencent à se rassembler sur la rive.',
  'La fatigue pèse maintenant sur tous les combattants. Raclissa a laissé tomber son bouclier, son épaule ne tenant plus, et tient à deux mains sa masse d’arme dont elle perçoit seulement maintenant le véritable poids. La rage de l’abomination n’est pas entamée, mais elle semble ne plus tenir debout. Au bout du quai, Raclissa voit les soldats de Dénérim mettre leurs arbalètes en joue. Elle pensait s’en sortir toute seule. La douleur dans sa jambe met immédiatement sa fierté de côté.',
];

let S = null;
let currentActions = [];
let outcomeActions = [];

const die = () => Math.floor(Math.random() * 20) + 1;
const alive = () => S.enemies.filter(e => e.alive);
const foe = id => S.enemies.find(e => e.id === id);

function enemyEffectiveArmor(e) {
  const base = e.armor ?? RULES.enemyArmor;
  return e.location === 'water' ? Math.max(0, base - RULES.waterArmorLoss) : base;
}

function holdTargets() {
  if (!S) return [];
  const againstRaclissa = alive().filter(e => e.location === 'raclissa');
  return againstRaclissa.length === 1 ? againstRaclissa : [];
}

function canRaclissaHoldForSilal() {
  return holdTargets().length === 1;
}

function fresh(name) {
  return {
    version: 5,
    player: name,
    createdAt: new Date().toISOString(),
    round: 1,
    posture: null,
    hero: { hp: 5, maxHp: 5, armor: 36, reroll: true, fallen: false, skipNextTurn: false, unconscious: false, inWater: false, rage: 0, stats: Object.fromEntries(ATTR) },
    pontoon: { stress: 0, broken: false },
    silal: { hp: 3, max: 3, armor: RULES.silalArmor, attackDamage: RULES.silalAttackDamage, status: 'combat' },
    enemies: [
      { id: 'A1', name: 'Abomination I', hp: 4, max: 4, armor: 32, skip: 0, location: 'raclissa', weakpoint: false, alive: true },
      { id: 'A2', name: 'Abomination II', hp: 4, max: 4, armor: 32, skip: 0, location: 'raclissa', weakpoint: false, alive: true },
      { id: 'A3', name: 'Abomination III', hp: 4, max: 4, armor: 32, skip: 0, location: 'silal', weakpoint: false, alive: true }
    ],
    history: [],
    flags: {},
    pendingTurnNotices: [],
    deathCount: 0,
    lastDeathImage: null,
    lastKilledInWater: false,
    done: false,
    ending: null,
    phase: 'posture',
    beat: 0,
    enemyQueue: [],
    enemyQueueIndex: 0
  };
}

function save() { localStorage.setItem(KEY, JSON.stringify(S)); }
function log(type, text, data = {}) { S.history.push({ at: new Date().toISOString(), round: S.round, type, text, ...data }); save(); }

function registerEnemyDeath(e, killedInWater = null) {
  if (!e) return S.lastDeathImage || SCENE_IMG.finalStrikeFirst;
  const wasInWater = killedInWater !== null ? killedInWater : Boolean(S.pontoon.broken || e.location === 'water');
  const remainingAfterThisDeath = S.enemies.filter(x => x.alive && x.id !== e.id).length;
  const isFinalAbominationInWater = remainingAfterThisDeath === 0 && wasInWater;

  if (!e.countedDead) {
    e.alive = false;
    e.hp = 0;
    e.countedDead = true;
    S.deathCount = (S.deathCount || 0) + 1;
    const img = isFinalAbominationInWater
      ? SCENE_IMG.waterVictory
      : (S.deathCount === 1 ? SCENE_IMG.finalStrikeFirst : SCENE_IMG.finalStrikeSecond);
    S.lastDeathImage = img;
    S.lastKilledInWater = wasInWater;
    save();
    return img;
  }

  S.lastKilledInWater = wasInWater;
  if (isFinalAbominationInWater) {
    S.lastDeathImage = SCENE_IMG.waterVictory;
  }
  save();
  return S.lastDeathImage || SCENE_IMG.finalStrikeSecond;
}

function setSceneBg(img) {
  const safeImg = img || SCENE_IMG.combat;
  if ($('sceneArt')) {
    $('sceneArt').style.backgroundImage = `linear-gradient(0deg,#0b0d1099,#0b0d1018),url('${safeImg}')`;
  }
}

function defaultSceneImage() {
  if (!S) return SCENE_IMG.combat;
  if (S.phase === 'posture' || S.phase === 'tension') return SCENE_IMG.firstScene;
  if (S.pontoon.broken) return SCENE_IMG.waterAfterCollapse;
  if (alive().length === 1) return SCENE_IMG.lastAbomination;
  if (S.phase === 'enemy') return SCENE_IMG.enemyTurn;
  if (alive().some(e => e.location === 'water')) return SCENE_IMG.foeInWater;
  return SCENE_IMG.combat;
}

function story(narrativeText, actionTitle, phase = 'AFFRONTEMENT', customImg = null) {
  $('narrative').textContent = narrativeText;
  $('sceneTitle').textContent = actionTitle;
  $('phase').textContent = phase;
  $('round').textContent = 'ROUND ' + S.round;
  setSceneBg(customImg || defaultSceneImage());
  if ($('sceneArt')) $('sceneArt').classList.toggle('water-scene', Boolean(S && S.pontoon.broken));
}

function notice(t) {
  if (S && S.done) return;
  $('notice').textContent = t;
  $('notice').classList.remove('hidden');
}

function clearNotice() {
  $('notice').textContent = '';
  $('notice').classList.add('hidden');
}

function queueTurnNotice(text) {
  if (!S) return;
  S.pendingTurnNotices.push(text);
  save();
}

function flushTurnNotices() {
  clearNotice();
  if (!S || !S.pendingTurnNotices || !S.pendingTurnNotices.length) return;
  const combined = S.pendingTurnNotices.join(' ');
  S.pendingTurnNotices = [];
  save();
  notice(combined);
}

function hideOutcome() {
  outcomeActions = [];
  $('actionOutcomeScreen').classList.add('hidden');
  $('actionOutcomeScreen').classList.remove('crit', 'hit', 'miss', 'fumble');
  $('outcomeButtons').innerHTML = '';
  if (!S || !S.done) $('actionsSection').classList.remove('hidden');
}

function showOutcome({ tone = 'miss', badge = 'RÉSULTAT', title, text, meta = '', sceneImg = null, buttonsList = [] }) {
  clearNotice();
  const resolvedImg = sceneImg || defaultSceneImage();
  setSceneBg(resolvedImg);
  const box = $('actionOutcomeScreen');
  box.classList.remove('hidden', 'crit', 'hit', 'miss', 'fumble');
  box.classList.add(tone);
  $('actionsSection').classList.add('hidden');

  $('outcomeBadge').textContent = badge;
  $('outcomeRollMeta').textContent = meta;
  $('outcomeTitle').textContent = title;
  $('outcomeText').textContent = text;

  const list = buttonsList.length ? buttonsList : [{
    title: 'Poursuivre vers l’assaut ennemi',
    sub: 'Insensibles à la fatigue, les abominations lancent leur offensive.',
    run: () => { hideOutcome(); enemyPhaseStart(); }
  }];

  outcomeActions = list;
  currentActions = list;
  $('outcomeButtons').innerHTML = '';
  list.forEach((x, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    const keyNum = idx + 1;
    b.innerHTML = `<span class="key-hint">${keyNum}</span>${x.title}${x.sub ? `<small>${x.sub}</small>` : ''}`;
    b.onclick = x.run;
    $('outcomeButtons').append(b);
  });
}

function buttons(items) {
  hideOutcome();
  currentActions = items;
  $('actionButtons').innerHTML = '';
  items.forEach((x, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    const keyNum = idx + 1;
    b.innerHTML = `<span class="key-hint">${keyNum}</span>${x.title}${x.sub ? `<small>${x.sub}</small>` : ''}`;
    b.onclick = x.run;
    $('actionButtons').append(b);
  });
}

document.addEventListener('keydown', e => {
  if (!S || S.done || document.activeElement.tagName === 'INPUT') return;
  if (!$('gameView').classList.contains('hidden')) {
    const num = parseInt(e.key, 10);
    if (num >= 1 && num <= currentActions.length) {
      e.preventDefault();
      currentActions[num - 1].run();
    } else if ((e.key === ' ' || e.key === 'Enter') && currentActions.length === 1) {
      e.preventDefault();
      currentActions[0].run();
    }
  }
});

function effectiveArmor() {
  if (S.hero.rage > 0) {
    if (S.posture === 'defensive') return RULES.defensiveArmor;
    return Math.max(S.hero.armor + RULES.rageArmorBonus, RULES.defensiveArmor);
  }
  return S.hero.armor;
}

function heroAttackDamageBonus() {
  const postureBonus = S.posture === 'offensive' ? RULES.offensiveBonus : 0;
  if (S.hero.rage > 0) {
    if (S.posture === 'offensive') return postureBonus;
    return postureBonus + RULES.rageBonus;
  }
  return postureBonus;
}

function render() {
  if (!S) return;
  const h = S.hero;
  const atkBonus = heroAttackDamageBonus();
  $('hpLabel').textContent = `${h.hp} / ${h.maxHp} PV`;
  $('hpBar').style.width = `${(h.hp / h.maxHp) * 100}%`;
  $('attributes').innerHTML = ATTR.map(([n, v]) => `<div class="attr"><span>${n}</span><b>${v}</b></div>`).join('');
  $('postureLabel').textContent = S.posture === 'defensive' ? 'Défensive · armure 42' : S.posture === 'offensive' ? `Offensive · armure 36 (+${RULES.offensiveBonus} dégâts)` : 'À choisir';
  $('rerollLabel').textContent = h.reroll ? 'Disponible · relancer un dé' : 'Utilisé';
  $('rageLabel').textContent = h.rage > 0
    ? `Active · ${Math.min(3, h.rage)} round(s) (Arm. ${effectiveArmor()} · +${atkBonus} dégâts)`
    : (S.flags.rageUsed ? 'Déchaînée' : `Disponible · 3 rounds`);

  $('enemyList').innerHTML = S.enemies.map(e => {
    const effArm = enemyEffectiveArmor(e);
    return `
    <div class="enemy">
      <div class="enemy-head"><b>${e.name}</b><span>${e.alive ? `${e.hp}/${e.max} PV · Arm. ${effArm}` : 'Vaincue'}</span></div>
      <div class="bar"><i style="width:${e.alive ? (e.hp / e.max) * 100 : 0}%;background:${e.alive ? 'linear-gradient(90deg,#6e221d,#c9443b)' : '#333'}"></i></div>
      <small>${!e.alive ? 'Hors de combat' : e.skip ? `A perdu ${e.skip} tour(s)` : e.location === 'water' ? `Dans l’eau (−${RULES.waterArmorLoss} armure)` : e.location === 'silal' ? 'Face à Silal' : e.weakpoint ? 'Plexus découvert' : e.location === 'raclissa' ? 'Face à Raclissa' : 'Sur le ponton voisin'}</small>
    </div>`;
  }).join('');

  $('silalStatus').textContent = S.silal.hp <= 0
    ? `Armure ${S.silal.armor} · Attaque ${S.silal.attackDamage} — Du coin de l’oeil, Raclissa voit Silal essuyer une frappe terrible avant de tomber, inconsciente, sur les docks. Satisfaite, Abomination III se tourne alors vers Raclissa.`
    : S.silal.status === 'combat'
      ? `Armure ${S.silal.armor} · Attaque ${S.silal.attackDamage} — Elle esquive les assauts de la troisième abomination sur le ponton voisin, cherchant une ouverture pour tirer.`
      : S.silal.status === 'air'
        ? `Armure ${S.silal.armor} · Attaque ${S.silal.attackDamage} — Elle est remontée sur les docks et cherche une ligne de tir.`
        : S.silal.status === 'fallen'
          ? `Armure ${S.silal.armor} · Attaque ${S.silal.attackDamage} — Silal a perdu pied et se remet difficilement de sa chute.`
          : `Armure ${S.silal.armor} · Attaque ${S.silal.attackDamage} — Les créatures, trop lentes, parviennent difficilement à atteindre l’elfe.`;
  $('silalBar').style.width = `${(S.silal.hp / S.silal.max) * 100}%`;

  $('combatFlags').innerHTML = [
    S.hero.fallen ? 'Raclissa déséquilibrée' : null,
    S.pontoon.broken ? 'Docks effondrés · combat dans l’eau' : null,
    alive().length === 1 ? 'Dernière abomination' : null,
    S.flags.army ? 'Soldats intervenus (Round 12)' : null,
    S.flags.plexus ? 'Plexus découvert' : null,
    S.flags.attracted ? 'Troisième abomination attirée' : null,
    S.hero.rage > 0 ? `Rage orque (Arm. ${effectiveArmor()} · +${atkBonus} dégâts)` : null
  ].filter(Boolean).map(x => `<span class="flag">${x}</span>`).join('') || '<span class="flag">Combat engagé</span>';

  renderJournal();
}

function finish(text, endSceneImg = null, subtitle = 'Fin de l’aventure') {
  S.done = true;
  S.ending = text;
  S.phase = 'done';
  S.pendingTurnNotices = [];
  clearNotice();
  hideOutcome();
  $('actionsSection').classList.add('hidden');

  const bardText = `Votre aventure épique sur les docks de Denerim a été consignée par un barde renommé dans les chroniques du royaume — Veuillez télécharger l’enregistrement de la partie et me l’envoyer.`;
  log('Fin du chapitre', `${text} (${bardText})`);

  document.querySelector('.scene-panel').classList.add('finished-light');
  $('resultPanel').classList.add('finished-light');
  $('resultPanel').classList.remove('hidden');
  $('resultText').innerHTML = `<p>${text}</p><p class="bard-note">✦ ${bardText}</p>`;

  buttons([]);
  story(text, subtitle, 'CHAPITRE TERMINÉ', endSceneImg || SCENE_IMG.allAbosDeadEnd);
  render();
}

function unconscious() {
  S.hero.unconscious = true;
  S.silal.status = 'takes_over';
  finish(
    'Raclissa essuit de plein fouet une frappe de l’abomination, qui enfonce ses griffes dans son flanc gauche. Raclissa s’effondre sur les quais de Denerim dans un fracas de métal et de sang chaud. Le chapitre s’achève ici.',
    SCENE_IMG.raclissaEnd,
    'La nuit se fait, tandis que Raclissa tombe dans l’inconscience au terme d’un combat acharné.'
  );
}

function triggerAllAbosDefeatedEnd() {
  const endText = S.pontoon.broken && S.lastKilledInWater
    ? 'Raclissa abat la dernière abomination à mains nues dans l’eau glacée : le calme revient sur les docks de Denerim.'
    : 'Ces abominations sont vaincues ! Raclissa, éreintée mais encore debout, se fait un garrot de fortune au genou. Elle entend des esprits continuer leur assaut sur les docks. La menace n’est pas complétement anéantie.';
  finish(endText, SCENE_IMG.allAbosDeadEnd, 'Victoire sur les docks de Denerim');
}

function checkWin(deferIfOutcomeShowing = false) {
  if (alive().length === 0) {
    if (!deferIfOutcomeShowing) {
      triggerAllAbosDefeatedEnd();
    }
    return true;
  }
  return false;
}

function attackPenalty() { return S.pontoon.broken ? RULES.waterPenalty : 0; }

function rollAgainstArmor(attackerName, attackBonus, target, forcedInWater = null) {
  const d = die();
  const pen = attackPenalty();
  const total = Math.max(0, d + attackBonus - pen);
  const armor = enemyEffectiveArmor(target);
  let dmg = 0;
  let hit = false;

  if (total > armor) {
    hit = true;
    dmg = (d === 20 || total >= armor + 10) ? 2 : 1;
    target.hp = Math.max(0, target.hp - dmg);
    if (!target.hp && target.alive) {
      registerEnemyDeath(target, forcedInWater);
    }
  }

  const summary = `${attackerName} · D20 ${d} + ${attackBonus}${pen ? ` −${pen} eau` : ''} = ${total} contre Armure ${armor} (${target.name}) · ${hit ? `${dmg} PV infligé(s)` : 'attaque manquée'}.`;
  return { die: d, total, armor, dmg, hit, summary };
}

function breakPontoon() {
  if (S.pontoon.broken) return;
  S.pontoon.broken = true;
  S.hero.inWater = true;
  S.enemies.filter(e => e.alive).forEach(e => e.location = 'water');
  const text = `Dans un fracas assourdissant, les docks s’effondrent sous le poids des combattants. Les madriers cèdent, les chaînes se tendent et Raclissa, comme son assaillant, plongent dans l’eau glacée.`;
  log('Les docks s’effondrent', text);
  story(text, 'Les pontons cèdent et plongent le combat dans l’eau', 'LES DOCKS S’EFFONDRENT', SCENE_IMG.collapse);
  render();
}

function showDockCollapseScreen(afterCollapseRun) {
  breakPontoon();
  render();
  const collapseText = `Raclissa se remet rapidement sur pied, l’eau est peu profonde. Les abominations, elles, perdent ${RULES.waterArmorLoss} d’armure dans l’eau. Les pénalités de dégâts d’attaque affectant les combattants sont limitées à ${RULES.waterPenalty} points.`;
  showOutcome({
    tone: 'crit',
    badge: 'EFFONDREMENT DES DOCKS',
    title: 'Les docks s’effondrent sous vos pieds',
    text: collapseText,
    meta: `Armure ennemie −${RULES.waterArmorLoss} dans l’eau · Malus d’attaque ${RULES.waterPenalty}`,
    sceneImg: SCENE_IMG.collapse,
    buttonsList: [{
      title: 'Poursuivre dans l’eau',
      sub: 'Continuer vers l’assaut ennemi',
      run: () => {
        hideOutcome();
        afterCollapseRun();
      }
    }]
  });
}

function testStat(stat, desc, callback) {
  const target = S.hero.stats[stat], d = die(), ok = d < target;
  log('Épreuve', `${desc} : D20 ${d} ${ok ? '<' : '≥'} ${target} (${stat}) — ${ok ? 'réussite' : 'échec'}.`, { die: d, stat, target, success: ok });
  callback(ok, d);
}

function posture() {
  S.phase = 'posture';
  clearNotice();
  story(
    'Raclissa plante ses bottes sur les planches humides et jauge les deux silhouettes qui avancent vers elle. Son corps est encore engourdi par le portail : il lui faut choisir comment répartir ses forces avant que l’orage n’éclate pleinement.',
    'Raclissa choisit la posture à adopter pendant l’assaut',
    'CHOIX DE POSTURE',
    SCENE_IMG.firstScene
  );
  buttons([
    {
      title: 'Posture défensive',
      sub: 'Armure +6 · Raclissa serre son bouclier contre elle; elle pourra encaisser plus facilement les assauts mais le combat durera plus longtemps.',
      run: () => {
        S.posture = 'defensive';
        S.hero.armor = 42;
        log('Posture', 'Raclissa adopte une posture défensive : armure 42.');
        tensionBuildUp();
      }
    },
    {
      title: 'Posture offensive',
      sub: `+${RULES.offensiveBonus} aux dégâts d’attaque · Raclissa est plus souple sur ses appuis et se tient prête a un comabt plus agressif, réduisant son endurance.`,
      run: () => {
        S.posture = 'offensive';
        S.hero.armor = 36;
        log('Posture', `Raclissa adopte une posture offensive : +${RULES.offensiveBonus} aux dégâts d’attaque.`);
        tensionBuildUp();
      }
    }
  ]);
  render();
}

function tensionBuildUp() {
  S.phase = 'tension';
  clearNotice();
  const text = 'L’instant s’étire. Les amarres des bateaux alentours grincent, les cris des dernières mouettes qui s’arrachent aux toits et la sensation des docks qui vibrent sous ses bottes. Elle entend les cris étouffés des passants qui fuient à la vue des esprits. Il va falloir faire vite. Son souffle reste court depuis le passage du portail, et la compétition endiablée dans l’arène de Dénérim dans la matinée lui a laissé des séquelles. Déterminée, elle rassemble pourtant ses forces, tandis que les silhouettes difformes des abominations se raidissent avant l’assaut.';
  log('Montée de la tension', text);
  story(text, 'La tension monte', 'LE CALME AVANT LA TEMPETE', SCENE_IMG.firstScene);
  buttons([{
    title: 'Lancer les hostilités',
    sub: 'Début du round 1',
    run: () => startFight()
  }]);
  render();
}

function startFight() {
  S.phase = 'hero';
  S.round = 1;
  clearNotice();
  story(
    'Soudain, une des abominations se projette en avant, toutes griffes dehors. Raclissa n’avait pas anticipé une telle vitesse. La créature est déjà sur elle lorsque Raclissa ajuste sa prise sur la masse, relevant son bouclier. Elle plante son regard dans les pupilles noircies de la créature, prête à anticiper son mouvement.',
    'Le combat s’engage sur les docks',
    'TOUR DE RACLISSA',
    SCENE_IMG.combat
  );
  log('Début du combat', 'Le combat commence au round 1 sur les docks de Denerim.');
  buttons([{
    title: 'Agir avec Raclissa',
    sub: 'Choisir la prochaine manœuvre de Raclissa',
    run: () => heroTurn(SCENE_IMG.combat)
  }]);
  render();
}

function nextBeat() {
  const index = Math.min(Math.max(0, S.round - 1), BEATS.length - 1);
  S.beat = index;
  return BEATS[index];
}

function rollWithReroll(label, base, resolve) {
  if (S.hero.reroll) {
    buttons([
      { title: `Conserver le résultat : ${base}`, run: () => resolve(base) },
      { title: 'Réflexe de guerrière', sub: 'Relancer ce dé une seule fois pendant le combat', run: () => { S.hero.reroll = false; const r = die(); log('Réflexe de guerrière', `${label} : ${base} est remplacé par ${r}.`, { old: base, die: r }); resolve(r); } }
    ]);
  } else resolve(base);
}

function discoverPlexus() {
  if (S.flags.plexus) return;
  const d = die(), ok = d < S.hero.stats.Sagesse;
  log('Observation', 'Dans le tumulte, Raclissa cherche instinctivement une faiblesse chez son adversaire : D20 ' + d + ' contre Sagesse 2 — ' + (ok ? 'réussite' : 'échec') + '.', { die: d, stat: 'Sagesse', target: 2, success: ok });
  if (ok) {
    S.flags.plexus = true;
    const e = alive().find(x => x.location === 'raclissa' || x.location === 'water');
    if (e) e.weakpoint = true;
    queueTurnNotice('Au détour d’un mouvement, Raclissa aperçoit un renfoncement vulnérable au niveau du plexus de l’abomination. L’option « Viser le plexus » est désormais disponible.');
  }
}

function canSubmergeSingleFoe() {
  const rem = alive();
  return S.pontoon.broken && rem.length === 1 && (rem[0].location === 'water' || rem[0].location === 'raclissa');
}

function heroTurn(overrideImg = null) {
  if (S.done) return;
  S.phase = 'hero';
  clearNotice();
  discoverPlexus();
  const beat = nextBeat();
  story(beat, 'Raclissa réfléchit à sa prochaine action', 'TOUR DE RACLISSA', overrideImg || defaultSceneImage());
  log('Description de scène', beat);
  flushTurnNotices();

  const opts = [];
  if (canSubmergeSingleFoe()) {
    const target = alive()[0];
    opts.push({
      title: `Plonger et maintenir ${target.name} sous l’eau`,
      sub: 'Épreuve de Force puis Charisme pour l’achever avec panache',
      run: () => submergeAndFinish(target)
    });
  }
  if (!S.pontoon.broken) {
    alive().filter(e => e.location === 'raclissa').forEach(e => opts.push({
      title: `Renverser ${e.name} dans l’eau`,
      sub: 'Épreuve de Force · lui faire perdre 2 rounds',
      run: () => pushIntoWater(e)
    }));
  }
  opts.push({ title: 'Attaquer une abomination', sub: 'Choisir une cible · une attaque par action', run: chooseTarget });
  if (S.flags.plexus && alive().some(e => e.weakpoint && (e.location === 'raclissa' || e.location === 'water'))) {
    opts.push({ title: 'Viser le plexus', sub: 'Frappe réussie = mort instantanée de la cible', run: chooseWeakTarget });
  }
  if (!S.flags.rageUsed) {
    const rageSub = S.posture === 'offensive'
      ? `Armure +${RULES.rageArmorBonus} (Arm. ${RULES.defensiveArmor}) · bonus d’attaque +${RULES.offensiveBonus} inchangé · 3 rounds`
      : S.posture === 'defensive'
        ? `Armure ${RULES.defensiveArmor} inchangée · +${RULES.rageBonus} dégâts d’attaque · 3 rounds`
        : `Armure +${RULES.rageArmorBonus} · +${RULES.rageBonus} dégâts d’attaque · 3 rounds`;
    opts.push({ title: 'Déchaîner la rage orque', sub: rageSub, run: rage });
  }
  if (foe('A3').alive && foe('A3').location === 'silal' && !S.flags.attracted && S.silal.hp > 0) {
    opts.push({ title: 'Attirer la troisième abomination', sub: 'Elle abandonne Silal et se tourne vers Raclissa', run: attractThird });
  }
  if (canRaclissaHoldForSilal()) {
    const holdDamage = S.silal.attackDamage + RULES.holdSilalDamageBonus;
    opts.push({
      title: 'Bloquer et exposer l’abomination à Silal',
      sub: `Une seule abomination face à Raclissa · Silal +${RULES.holdSilalDamageBonus} dégâts (Attaque ${holdDamage})`,
      run: chooseBlockTarget
    });
  }
  opts.push({ title: 'Fuir', sub: 'Au bord de la syncope, Raclissa renonce, laisse tomber sa masse et s’échappe du combat en courant sur les quais, laissant les créatures derrière elle', run: flee });

  buttons(opts);
  render();
}

function chooseBlockTarget() {
  const targets = holdTargets();
  if (!canRaclissaHoldForSilal() || !targets.length) {
    notice('Le blocage pour Silal exige qu’une seule abomination soit face à Raclissa.');
    heroTurn(SCENE_IMG.combat);
    return;
  }
  const holdDamage = S.silal.attackDamage + RULES.holdSilalDamageBonus;
  buttons(
    targets.map(e => ({
      title: `Bloquer ${e.name}`,
      sub: `${e.hp}/${e.max} PV · Arm. ${enemyEffectiveArmor(e)} · Silal (D20 + ${holdDamage})`,
      run: () => blockAndExposeToSilal(e)
    })).concat([{ title: 'Retour', run: () => heroTurn(SCENE_IMG.combat) }])
  );
}

function blockAndExposeToSilal(e) {
  setSceneBg(SCENE_IMG.holding);
  if (!canRaclissaHoldForSilal() || e.location !== 'raclissa') {
    const text = `La situation a changé : le blocage pour Silal n’est plus disponible.`;
    log('Blocage annulé', text);
    render();
    showOutcome({
      tone: 'miss',
      badge: 'MANŒUVRE IMPOSSIBLE',
      title: 'Blocage indisponible',
      text,
      meta: 'Condition requise : une seule abomination face à Raclissa',
      sceneImg: SCENE_IMG.combat
    });
    return;
  }

  if (S.silal.hp <= 0 || S.silal.status === 'fallen' || S.silal.status === 'wounded') {
    const text = `Raclissa maintient ${e.name} pour offrir un tir à Silal, mais l’archère est hors d’état de tirer. ${e.name} reste au combat face à Raclissa.`;
    log('Blocage sans tir de Silal', text);
    render();
    showOutcome({
      tone: 'miss',
      badge: 'BLOCAGE · SILAL INDISPONIBLE',
      title: 'Silal ne peut pas tirer',
      text,
      meta: `${e.name} reste face à Raclissa`,
      sceneImg: SCENE_IMG.holding
    });
    return;
  }

  const wasInWater = Boolean(S.pontoon.broken || e.location === 'water');
  const boostedAttack = S.silal.attackDamage + RULES.holdSilalDamageBonus;
  const shot = rollAgainstArmor('Silal (cible tenue par Raclissa)', boostedAttack, e, wasInWater);
  const allDeadNow = checkWin(true);
  const sceneImg = !e.alive
    ? (allDeadNow && wasInWater ? SCENE_IMG.waterVictory : S.lastDeathImage)
    : SCENE_IMG.holding;

  const text = shot.hit
    ? (!e.alive
      ? `Raclissa maintient fermement ${e.name} : la flèche de Silal (+${RULES.holdSilalDamageBonus} dégâts d’attaque) perce le crane de la créature, l’achevant sur le coup (-${shot.dmg} PV).`
      : `Raclissa bloque ${e.name} et offre une ouverture à Silal, qui tire (+${RULES.holdSilalDamageBonus} dégâts d’attaque). La flèche s’enfonce dans la chair de la bête, arrachant un hurlement (-${shot.dmg} PV).`)
    : `Raclissa maintient ${e.name}, mais le tir de Silal (${shot.total}) est arrêté par l’armure de la bête (${shot.armor}).`;

  log('Bloquer et exposer à Silal', `${shot.summary} ${text}`, { target: e.id, damage: shot.dmg, boostedAttack, remainedInFight: e.alive });
  render();

  const nextButtons = allDeadNow
    ? [{
        title: 'Voir la fin de l’aventure',
        sub: 'La dernière abomination est tombée sous un tir majestueux de Silal, traversant l’oeil de l’abomination.',
        run: () => {
          hideOutcome();
          triggerAllAbosDefeatedEnd();
        }
      }]
    : [{
        title: 'Poursuivre vers l’assaut ennemi',
        sub: 'Passer au tour des créatures',
        run: () => { hideOutcome(); enemyPhaseStart(); }
      }];

  showOutcome({
    tone: shot.hit ? 'hit' : 'miss',
    badge: shot.hit ? `TIR DE SILAL (+${RULES.holdSilalDamageBonus}) · −${shot.dmg} PV` : 'TIR MANQUÉ',
    title: shot.hit ? (!e.alive ? `${e.name} abattue par Silal` : `${e.name} touchée et maintenue`) : 'La flèche manque sa cible',
    text,
    meta: `D20 ${shot.die} + ${boostedAttack} (${S.silal.attackDamage} +${RULES.holdSilalDamageBonus}) = ${shot.total} vs Armure ${shot.armor}`,
    sceneImg,
    buttonsList: nextButtons
  });
}

function submergeAndFinish(e) {
  setSceneBg(SCENE_IMG.holding);
  testStat('Force', `Raclissa bondit dans l’eau et plaque ${e.name} sous la surface`, (okForce, dForce) => {
    render();
    if (!okForce) {
      const text = `Raclissa s’élance dans l’eau noire pour maintenir ${e.name} sous la surface, mais la créature se dégage d’un coup de reins brutal, projetant l’orcque dans l’eau. Raclissa boit la tasse et perd l’avantage.`;
      log('Maintien sous l’eau (Force)', `Échec (D20 ${dForce} ≥ 16). ${text}`);
      showOutcome({
        tone: 'miss',
        badge: 'ÉPREUVE DE FORCE · ÉCHEC',
        title: 'La créature se dégage',
        text,
        meta: `D20 ${dForce} contre Force 16`,
        sceneImg: SCENE_IMG.waterAfterCollapse
      });
      return;
    }

    testStat('Charisme', `Raclissa maintient ${e.name} sous l’eau et tente de l’achever avec éclat`, (okCharisma, dCharisma) => {
      registerEnemyDeath(e, true);
      const lastStrikeImg = SCENE_IMG.waterVictory;
      render();

      if (okCharisma) {
        const text = `Sous le regard des docks en ruine, Raclissa maintient ${e.name} sous l’eau, lui brisant le cou avec un panache saisissant et se redresse dans l’écume en triomphatrice.`;
        log('Achèvement épique (Charisme)', `Réussite (D20 ${dCharisma} < 4). ${text}`);
        showOutcome({
          tone: 'crit',
          badge: 'ACHÈVEMENT ÉPIQUE · RÉUSSITE',
          title: 'Triomphe dans les flots',
          text,
          meta: `Force : D20 ${dForce} < 16 · Charisme : D20 ${dCharisma} < 4`,
          sceneImg: lastStrikeImg,
          buttonsList: [{
            title: 'Conclure l’aventure',
            sub: 'Découvrir l’issue de l’aventure',
            run: () => {
              hideOutcome();
              triggerAllAbosDefeatedEnd();
            }
          }]
        });
      } else {
        const text = `Raclissa parvient à maintenir ${e.name} sous l’eau et lui briser difficilement le cou dans le tumulte des vagues, mais le geste manque d’éclat : elle émerge, trempée et haletante mais victorieuse.`;
        log('Achèvement sans éclat (Charisme)', `Échec (D20 ${dCharisma} ≥ 4). ${text}`);
        showOutcome({
          tone: 'hit',
          badge: 'MAINTIEN RÉUSSI · CHARISME MANQUÉ',
          title: 'Victoire brute sous l’eau',
          text,
          meta: `Force : D20 ${dForce} < 16 · Charisme : D20 ${dCharisma} ≥ 4`,
          sceneImg: lastStrikeImg,
          buttonsList: [{
            title: 'Conclure l’aventure',
            sub: 'Découvrir l’issue de l’aventure (Espace)',
            run: () => {
              hideOutcome();
              triggerAllAbosDefeatedEnd();
            }
          }]
        });
      }
    });
  });
}

function chooseTarget() {
  const targets = alive().filter(e => e.location === 'raclissa' || e.location === 'water');
  if (!targets.length) { notice('Aucune abomination n’est à portée.'); heroTurn(SCENE_IMG.combat); return; }
  buttons(
    targets.map(e => ({
      title: e.name,
      sub: `${e.hp}/${e.max} PV · armure ${enemyEffectiveArmor(e)}${e.location === 'water' ? ` (dont −${RULES.waterArmorLoss} eau)` : ''}`,
      run: () => heroAttack(e)
    })).concat([{ title: 'Retour', run: () => heroTurn(SCENE_IMG.combat) }])
  );
}

function chooseWeakTarget() {
  const targets = alive().filter(e => e.weakpoint && (e.location === 'raclissa' || e.location === 'water'));
  buttons(
    targets.map(e => ({
      title: e.name,
      sub: `Plexus exposé · Arm. ${enemyEffectiveArmor(e)} · coup réussi = mort immédiate`,
      run: () => heroAttack(e, true)
    })).concat([{ title: 'Retour', run: () => heroTurn(SCENE_IMG.combat) }])
  );
}

function heroAttack(e, aim = false) {
  const beat = nextBeat();
  story(
    beat,
    aim ? `Raclissa vise le plexus de ${e.name}` : `Raclissa tente d’enfoncer sa masse dans le thorax de ${e.name}`,
    'ATTAQUE DE RACLISSA'
  );
  log('Description de scène', beat);
  const d = die();
  rollWithReroll('Attaque de Raclissa', d, roll => {
    const pen = attackPenalty();
    const atkBonus = heroAttackDamageBonus();
    const total = Math.max(0, roll + 24 + atkBonus - pen);
    const armor = enemyEffectiveArmor(e);
    const wasInWater = Boolean(S.pontoon.broken || e.location === 'water');
    const remainingAfterThisHit = alive().filter(x => x.id !== e.id).length;

    let dmg = 0;
    let tone = 'miss';
    let badge = 'COUP MANQUÉ';
    let title = 'L’attaque est repoussée';
    let result = '';
    let sceneImg = defaultSceneImage();

    if (roll === 1) {
      tone = 'fumble';
      badge = 'D20 = 1 · TOUR PERDU';
      title = 'Raclissa perd son prochain tour';
      result = 'Sur un jet de 1 au D20, Raclissa se déséquilibre et perdra son prochain tour.';
      e.skip = 0;
      S.hero.skipNextTurn = true;
    } else if (total < armor) {
      tone = 'miss';
      badge = 'COUP MANQUÉ';
      title = 'Attaque manquée';
      result = `L’attaque (${total}) est inférieure à l’armure de ${e.name} (${armor}) : le coup rate sa cible.`;
    } else if (aim) {
      dmg = e.hp;
      sceneImg = registerEnemyDeath(e, wasInWater);
      if (remainingAfterThisHit === 0 && wasInWater) sceneImg = SCENE_IMG.waterVictory;
      tone = 'crit';
      badge = 'FRAPPE AU PLEXUS · MORT IMMÉDIATE';
      title = `${e.name} est abattue sur le coup !`;
      result = `Raclissa enfonce sa frappe au cœur du plexus découvert : ${e.name} meurt immédiatement dans un hurlement puissant et terrible.`;
    } else {
      const isCrit = roll === 20 || total >= armor + 10;
      dmg = isCrit ? 2 : 1;
      e.hp = Math.max(0, e.hp - dmg);
      if (!e.hp) {
        sceneImg = registerEnemyDeath(e, wasInWater);
        if (remainingAfterThisHit === 0 && wasInWater) sceneImg = SCENE_IMG.waterVictory;
      } else {
        sceneImg = SCENE_IMG.attackSuccess;
      }

      if (roll === 20) {
        tone = 'crit';
        badge = 'COUP CRITIQUE';
        title = 'Frappe dévastatrice !';
        e.weakpoint = true;
        S.flags.plexus = true;
        result = `Coup critique de Raclissa ! ${e.name} perd ${dmg} PV: la frappe puissante arrache un épais morceau d’armure de l’abomination, dévoilant une zone vulnérable.`;
        if (e.alive) {
          e.skip = Math.max(e.skip, 1);
          result += ' La créature chancelle et perdra son prochain tour.';
        }
      } else {
        tone = 'hit';
        badge = 'COUP RÉUSSI';
        title = 'La masse porte !';
        result = `Raclissa touche ${e.name} et lui inflige ${dmg} PV.`;
        if (roll > 17 && e.alive) {
          e.skip = Math.max(e.skip, 1);
          result += ' La créature chancelle et perdra son prochain tour.';
        }
      }
    }

    const meta = `D20 ${roll} + 24${atkBonus ? ` +${atkBonus} bonus` : ''}${pen ? ` −${pen} eau` : ''} = ${total} (Armure ${armor})`;
    log(aim ? 'Attaque au plexus' : 'Attaque de Raclissa', `${badge} · ${meta} · ${result}`, { die: roll, total, armor, target: e.id, damage: dmg });
    render();

    const allDeadNow = checkWin(true);
    if (allDeadNow) {
      showOutcome({
        tone,
        badge,
        title,
        text: result,
        meta,
        sceneImg,
        buttonsList: [{
          title: 'Voir la fin de l’aventure',
          sub: 'Découvrir la conclusion sur les docks de Denerim',
          run: () => {
            hideOutcome();
            triggerAllAbosDefeatedEnd();
          }
        }]
      });
      return;
    }

    const docksWillCollapse = !S.pontoon.broken && (S.pontoon.stress + 1 >= RULES.plankStress);
    if (!docksWillCollapse) advancePontoon();

    showOutcome({
      tone,
      badge,
      title,
      text: result,
      meta,
      sceneImg,
      buttonsList: [{
        title: docksWillCollapse ? 'Voir les docks s’effondrer' : 'Poursuivre vers l’assaut ennemi',
        sub: docksWillCollapse ? 'L’impact fait céder les planches' : 'Passer à la riposte des abominations',
        run: () => {
          hideOutcome();
          if (docksWillCollapse) {
            showDockCollapseScreen(() => enemyPhaseStart());
          } else {
            enemyPhaseStart();
          }
        }
      }]
    });
  });
}

function enemyPhaseStart() {
  if (S.done) return;
  hideOutcome();
  S.phase = 'enemy';

  if (S.hero.skipNextTurn) {
    S.hero.skipNextTurn = false;
    const t = 'Raclissa reprend son souffle et rétablit sa garde après son jet de 1 : elle passe ce tour d’action avant l’assaut des créatures.';
    log('Tour de Raclissa passé', t);
    story(t, 'Raclissa reprend sa garde après un jet de 1', 'TOUR PASSÉ', defaultSceneImage());
    render();
    buttons([{
      title: 'Poursuivre vers l’assaut ennemi',
      sub: 'Laisser agir les abominations',
      run: () => {
        S.enemyQueue = [foe('A1'), foe('A2'), foe('A3')].filter(e => e.alive);
        S.enemyQueueIndex = 0;
        enemyAction();
      }
    }]);
    return;
  }

  S.enemyQueue = [foe('A1'), foe('A2'), foe('A3')].filter(e => e.alive);
  S.enemyQueueIndex = 0;
  enemyAction();
}

function enemyAction() {
  if (S.done) return;
  if (S.enemyQueueIndex >= S.enemyQueue.length) { endEnemyRound(); return; }
  const e = S.enemyQueue[S.enemyQueueIndex];
  if (!e || !e.alive) { S.enemyQueueIndex++; enemyAction(); return; }

  const activeImg = S.pontoon.broken
    ? SCENE_IMG.waterAfterCollapse
    : (e.location === 'water' ? SCENE_IMG.foeInWater : SCENE_IMG.enemyTurn);

  if (e.skip > 0) {
    e.skip--;
    const wasInWater = e.location === 'water' && !S.pontoon.broken;
    if (wasInWater && e.skip === 0) e.location = e.waterReturnLocation || 'raclissa';
    const t = wasInWater
      ? `${e.name}, dans l’eau, se débat et peine à remonter sur les docks. Elle perd ce tour (encore ${e.skip} tour(s) perdu(s)).`
      : `${e.name} vacille, incapable de reprendre son assaut. Elle perd cette action (encore ${e.skip} tour(s) perdu(s)).`;
    story(t, `${e.name} perd son action ce tour-ci`, 'TOUR DES ABOMINATIONS', activeImg);
    notice(t); log('Tour perdu', t, { target: e.id, climbsBack: wasInWater, remainingSkip: e.skip }); render();
    buttons([{ title: 'Poursuivre', sub: 'Passer à l’action ennemie suivante', run: () => { S.enemyQueueIndex++; enemyAction(); } }]);
    return;
  }

  if (e.id === 'A3' && S.silal.hp <= 0) {
    e.location = S.pontoon.broken ? 'water' : 'raclissa';
    enemyAttack(e, activeImg);
    return;
  }

  if (e.location === 'silal' && !S.flags.attracted && S.silal.hp > 0) {
    const d = die(), hit = d + 25 - (S.pontoon.broken ? RULES.waterPenalty : 0);
    const text = nextBeat();
    story(text, 'Silal subit un assaut fulgurant', 'TOUR DES ABOMINATIONS · SILAL', activeImg);
    log('Description de scène', text);
    const success = hit > S.silal.armor;
    if (success) {
      S.silal.hp = Math.max(0, S.silal.hp - 1);
      if (S.silal.hp <= 0) {
        S.silal.status = 'wounded';
        foe('A3').location = S.pontoon.broken ? 'water' : 'raclissa';
      }
    }
    const summary = `Abomination III · D20 ${d} +25${S.pontoon.broken ? ` −${RULES.waterPenalty} eau` : ''} = ${hit} (Armure Silal ${S.silal.armor}) · Silal ${success ? `perd 1 PV (${S.silal.hp}/${S.silal.max})` : 'évite l’assaut'}.`;
    notice(summary); log('Attaque contre Silal', summary, { die: d, total: hit, damage: success ? 1 : 0 }); render();
    buttons([{ title: 'Poursuivre', sub: 'Laisser agir la prochaine créature (Espace)', run: () => { S.enemyQueueIndex++; enemyAction(); } }]);
    return;
  }
  enemyAttack(e, activeImg);
}

function enemyAttack(e, activeImg = SCENE_IMG.enemyTurn) {
  const beat = nextBeat();
  const livingCount = alive().length;
  const actionSubtitle = livingCount > 1
    ? 'Les abominations lancent des attaques coordonnées'
    : `${e.name} attaque Raclissa`;
  story(beat, actionSubtitle, 'TOUR DES ABOMINATIONS', activeImg);
  log('Description de scène', beat);
  const d = die(), total = d + 25 - (S.pontoon.broken ? RULES.waterPenalty : 0), armor = effectiveArmor();
  let result = '', damage = 0;

  if (d === 1) {
    result = 'D20 = 1 : la créature se déséquilibre et perdra son prochain tour.';
    e.skip = 1;
  } else if (S.hero.fallen && e.id === 'A2') {
    damage = (total >= armor + 10 || d === 20) ? 2 : 1;
    S.hero.hp = Math.max(0, S.hero.hp - damage);
    result = `Raclissa est au sol et ne parvient pas parer correctement. Elle perd ${damage} PV.`;
    S.hero.fallen = false;
    if (S.hero.hp <= 0) { unconscious(); return; }
  } else if (total < armor) {
    result = `L’assaut (${total}) est inférieur à l’armure de Raclissa (${armor}) : Raclissa place son bouclier pour devier le coup puissant de la créature.`;
  } else {
    damage = (total >= armor + 10 || d === 20) ? 2 : 1;
    S.hero.hp = Math.max(0, S.hero.hp - damage);
    result = `Raclissa perd ${damage} PV.`;
    if (d === 20) { S.hero.inWater = true; result += ' Le coup critique la projette en arrière.'; }
    if (S.hero.hp <= 0) { unconscious(); return; }
  }

  const summary = `${e.name} · D20 ${d} +25${S.pontoon.broken ? ` −${RULES.waterPenalty} eau` : ''} = ${total} · armure de Raclissa ${armor} · ${result}`;
  notice(summary); log('Attaque ennemie', summary, { die: d, total, armor, damage, target: e.id }); render();
  buttons([{ title: 'Poursuivre', sub: 'Passer à l’assaut suivant (Espace)', run: () => { S.enemyQueueIndex++; enemyAction(); } }]);
}

function advancePontoon() {
  if (S.pontoon.broken) return;
  S.pontoon.stress++;
  if (S.pontoon.stress >= RULES.plankStress) breakPontoon();
}

function endEnemyRound() {
  if (S.done) return;

  if (S.hero.rage > 0) {
    S.hero.rage--;
    if (S.hero.rage === 0) queueTurnNotice('La rage orque retombe. Les muscles de Raclissa tremblent sous l’effort et l’adrenaline.');
  }

  if (S.round >= RULES.armyRound && !S.flags.army) {
    S.flags.army = true;
    const target = alive()[0];
    if (target) {
      const shot = rollAgainstArmor('Soldats de Denerim (arbalètes)', RULES.soldierAttackDamage, target);
      const armyMsg = shot.hit
        ? `Les soldats de Denerim, positionnés sur les quais, visent les abominations à l’arbalète (${shot.summary}) et infligent ${shot.dmg} PV à ${target.name}.`
        : `Les soldats de Denerim, positionnés sur les quais, tirent à l’arbalète (${shot.summary}) mais manquent ${target.name}.`;
      log('Tir d’arbalète des soldats (Round 12)', armyMsg, { target: target.id, damage: shot.dmg, roll: shot.total, armor: shot.armor });
      queueTurnNotice(armyMsg);
      if (checkWin()) return;
    }
  }

  if (S.silal.hp > 0 && S.silal.status !== 'fallen' && S.silal.status !== 'wounded' && Math.random() < 0.55) {
    const e = alive().find(x => x.id === 'A3') || alive().find(x => x.location === 'silal') || alive()[0];
    if (e) {
      const shot = rollAgainstArmor('Silal', S.silal.attackDamage, e);
      S.flags.silalSupportUsed = true;
      const silalMsg = shot.hit
        ? `Silal trouve une ouverture, décoche une flèche perforante (${shot.summary}) et inflige ${shot.dmg} PV à ${e.name}.`
        : `Silal peine à trouver une ouverture, décoche une flèche (${shot.summary}) sans entamer ${e.name}.`;
      log('Attaque de Silal', silalMsg, { target: e.id, damage: shot.dmg, roll: shot.total, armor: shot.armor });
      queueTurnNotice(silalMsg);
      if (checkWin()) return;
    }
  }

  S.round++;
  S.beat = Math.min(S.round - 1, BEATS.length - 1);
  heroTurn();
}

function rage() {
  S.hero.rage = 4;
  S.flags.rageUsed = true;
  const newArmor = effectiveArmor();
  const atkBonus = heroAttackDamageBonus();

  const text = S.posture === 'offensive'
    ? `Un grondement sourd monte de la poitrine de Raclissa, qui lance un hurlement orc qui fige ses opposants. Déjà en posture offensive (+${RULES.offensiveBonus} dégâts), la rage orque lui offre plus de résistance (+${RULES.rageArmorBonus} armure → Armure ${newArmor}) pendant 3 rounds.`
    : S.posture === 'defensive'
      ? `Un grondement sourd monte de la poitrine de Raclissa, qui lance un hurlement orc qui fige ses opposants. Déjà en posture défensive (Armure ${newArmor}), elle ajoute la férocité de la rage orque (+${RULES.rageBonus} dégâts d’attaque) pendant 3 rounds.`
      : `Un grondement sourd monte de la poitrine de Raclissa, qui lance un hurlement orc qui fige ses opposants. Son armure passe à ${newArmor} et ses frappes gagnent +${RULES.rageBonus} dégâts d’attaque pendant 3 rounds.`;

  log('Rage orque', text);
  story(text, 'Raclissa libère sa rage orque', 'RAGE ORQUE', SCENE_IMG.orcRage);
  render();
  showOutcome({
    tone: 'crit',
    badge: 'RAGE ORQUE ACTIVÉE',
    title: 'La fureur s’empare de Raclissa',
    text,
    meta: `Armure ${newArmor} · Bonus d’attaque +${atkBonus} · 3 rounds`,
    sceneImg: SCENE_IMG.orcRage,
    buttonsList: [{
      title: 'Subir l’assaut des abominations',
      sub: 'Passer au tour ennemi',
      run: () => { hideOutcome(); enemyPhaseStart(); }
    }]
  });
}

function attractThird() {
  S.flags.attracted = true;
  const a3 = foe('A3');
  if (a3 && a3.alive) a3.location = S.pontoon.broken ? 'water' : 'raclissa';
  const text = 'Raclissa provoque Abomination III avec un défi cinglant et frappe son bouclier. La créature abandonne Silal, pivote vers la guerrière et se rue vers elle. Silal peut souffler, mais Raclissa affrontera désormais une menace supplémentaire.';
  log('Provocation', 'Raclissa attire la troisième abomination à elle.');
  story(text, 'Raclissa provoque Abomination III', 'PROVOCATION', SCENE_IMG.orcTaunt);
  render();
  showOutcome({
    tone: 'hit',
    badge: 'TROISIÈME ABOMINATION ATTIRÉE',
    title: 'La menace converge sur Raclissa',
    text,
    meta: 'Abomination III cible désormais Raclissa',
    sceneImg: SCENE_IMG.orcTaunt,
    buttonsList: [{
      title: 'Affronter la riposte ennemie',
      sub: 'Passer au tour ennemi',
      run: () => { hideOutcome(); enemyPhaseStart(); }
    }]
  });
}

function pushIntoWater(e) {
  if (S.pontoon.broken || e.location !== 'raclissa') {
    notice('Cette manœuvre n’est plus possible : les docks se sont effondrés ou la créature n’est plus sur les planches.');
    heroTurn(SCENE_IMG.combat); return;
  }
  const beat = nextBeat();
  story(beat, `Raclissa tente de précipiter ${e.name} dans l’eau`, 'MANŒUVRE DE FORCE', SCENE_IMG.pushWater);
  log('Description de scène', beat);
  testStat('Force', `Raclissa tente de renverser ${e.name} dans l’eau`, (ok, d) => {
    render();
    if (ok) {
      e.waterReturnLocation = e.location;
      e.location = 'water';
      e.skip = 2;
      const text = `${e.name} bascule dans l’eau, perd ${RULES.waterArmorLoss} d’armure dans les flots et perd 2 rounds à se débattre.`;
      log('Abomination renversée', text);
      showOutcome({
        tone: 'hit',
        badge: 'MANŒUVRE RÉUSSIE · 2 ROUNDS PERDUS',
        title: `${e.name} précipitée dans l’eau`,
        text,
        meta: `D20 ${d} < Force 16 · −${RULES.waterArmorLoss} armure dans l’eau · 2 rounds perdus`,
        sceneImg: SCENE_IMG.pushWater
      });
    } else {
      const text = `La créature résiste a la frappe de Raclissa, qui ne parvient pas à la faire basculer.`;
      log('Manœuvre échouée', text);
      showOutcome({
        tone: 'miss',
        badge: 'MANŒUVRE MANQUÉE',
        title: 'La créature tient bon',
        text,
        meta: `D20 ${d} ≥ Force 16`,
        sceneImg: SCENE_IMG.pushWater
      });
    }
  });
}

function flee() {
  S.silal.status = 'alone';
  S.flags.fled = true;
  alive().forEach(e => e.location = 'silal');
  log('Fuite', 'Raclissa fuit les docks. Silal reste seule face aux créatures.');
  finish(
    'Raclissa décide de battre en retraite et s’éloigne des docks en furie, laissant Silal seule face aux abominations.',
    SCENE_IMG.fleeing,
    'Raclissa prend la fuite loin des docks'
  );
}

function begin() {
  document.querySelector('.scene-panel').classList.remove('finished-light');
  $('resultPanel').classList.remove('finished-light');
  S = fresh(($('playerName').value || 'Joueur').trim());
  log('Début', 'À Denerim, Raclissa et Silal affrontent trois abominations colossales.');
  $('intro').classList.add('hidden');
  $('battle').classList.remove('hidden');
  $('resultPanel').classList.add('hidden');
  hideOutcome();
  render();
  posture();
}

function restartGame() {
  if (!S || confirm('Recommencer l’aventure depuis le début ?')) {
    localStorage.removeItem(KEY);
    S = null;
    document.querySelector('.scene-panel').classList.remove('finished-light');
    $('resultPanel').classList.remove('finished-light');
    hideOutcome();
    $('battle').classList.add('hidden');
    $('resultPanel').classList.add('hidden');
    $('intro').classList.remove('hidden');
    view('game');
  }
}

function renderJournal() {
  $('journal').innerHTML = S ? S.history.slice().reverse().map(h => `<div class="log"><small>ROUND ${h.round} · ${new Date(h.at).toLocaleTimeString('fr-FR')} · ${h.type}</small><p>${h.text}</p></div>`).join('') : 'Aucune partie.';
}

function renderAdmin() {
  if (!S) return;
  $('summary').innerHTML = `<p><b>Joueur :</b> ${S.player} · <b>Round :</b> ${S.round} · <b>État :</b> ${S.done ? 'Terminé' : 'En cours'}</p><p><b>Raclissa :</b> ${S.hero.hp}/5 PV · posture ${S.posture} · rage ${S.hero.rage}</p><p><b>Silal :</b> ${S.silal.hp}/3 PV · armure ${S.silal.armor} · attaque ${S.silal.attackDamage} · ${S.silal.status}</p><p><b>Abominations :</b> ${S.enemies.map(e => `${e.name} ${e.hp}/4 PV · armure effective ${enemyEffectiveArmor(e)} · ${e.alive ? 'vivante' : 'vaincue'}`).join(' ; ')}</p><p><b>Docks :</b> ${S.pontoon.broken ? 'effondrés' : 'encore debout'} · <b>Fin :</b> ${S.ending || '—'}</p>`;
  $('adminLog').innerHTML = S.history.map((h, i) => `<div class="log"><small>${i + 1}. ROUND ${h.round} · ${h.type}</small><p>${h.text}</p></div>`).join('');
}

function view(v) {
  ['game', 'journal', 'admin'].forEach(x => $(`${x}View`).classList.toggle('hidden', x !== v));
  document.querySelectorAll('.tab').forEach(b => b.classList.toggle('active', b.dataset.view === v));
  if (v === 'journal') renderJournal();
  if (v === 'admin') renderAdmin();
}

$('begin').onclick = begin;
if ($('restart')) $('restart').onclick = restartGame;
document.querySelectorAll('.tab').forEach(b => b.onclick = () => view(b.dataset.view));

$('export').onclick = () => {
  if (!S) return;
  const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' }), url = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = url; a.download = 'denerim-affrontement-raclissa.json'; a.click(); URL.revokeObjectURL(url);
};
$('print').onclick = () => window.print();

try {
  const saved = JSON.parse(localStorage.getItem(KEY));
  if (saved && saved.version === 5) {
    S = saved;
    if (!Array.isArray(S.pendingTurnNotices)) S.pendingTurnNotices = [];
    if (!S.silal.armor) S.silal.armor = RULES.silalArmor;
    if (!S.silal.attackDamage) S.silal.attackDamage = RULES.silalAttackDamage;
    if (typeof S.deathCount !== 'number') S.deathCount = S.enemies.filter(e => !e.alive).length;
    if (typeof S.lastKilledInWater !== 'boolean') S.lastKilledInWater = Boolean(S.pontoon && S.pontoon.broken);
    $('intro').classList.add('hidden');
    $('battle').classList.remove('hidden');
    render();
    if (S.done) {
      finish(S.ending, S.lastDeathImage || SCENE_IMG.allAbosDeadEnd);
    } else if (S.phase === 'posture') {
      posture();
    } else if (S.phase === 'tension') {
      tensionBuildUp();
    } else {
      heroTurn();
    }
  }
} catch (e) { console.warn('Sauvegarde illisible', e); }
