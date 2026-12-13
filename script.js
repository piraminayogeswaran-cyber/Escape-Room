const uiText = {
  en: {
    language: 'Language', openMenu: 'Open manor menu', closeMenu: 'Close manor menu', menu: 'Manor menu',
    story: 'Story journal', results: 'Player results', pockets: 'Pockets', noItems: 'No items yet',
    rooms: 'Rooms', study: 'Study', library: 'Library', exit: 'Exit', room1: 'Room 1', room2: 'Room 2',
    sceneAria: 'Inside Blackwood Manor', lookAround: 'Look around the room', lookInstructions: 'DRAG TO LOOK · W A S D · SCROLL TO ZOOM',
    thingsToInspect: 'Things to inspect', clueAndKeypad: 'Clues and combination',
    showPuzzle: 'Show puzzle', inspect: 'Inspect',
    lookUp: 'Look up', lookLeft: 'Look left', resetView: 'Reset view', lookRight: 'Look right',
    lookDown: 'Look down', zoomIn: 'Zoom in', zoomOut: 'Zoom out', timerAria: 'Time remaining',
    finalRoom: 'Final room', inProgress: 'In progress', finalKey: 'Final key', escaped: 'Escaped',
    timeExpired: 'Time expired', desk: 'Room clues', studyPuzzle: 'Study: the four-part combination', libraryPuzzle: 'Library: the answering voice',
    exitPuzzle: 'Midnight: the final calculation', getHint: 'Get a hint', hintAria: 'Get a hint for this puzzle',
    enterAnswer: 'Enter the answer in this order', enterCode: 'Enter the answer', placeholder: 'Type the characters in order',
    submit: 'Unlock', digit: 'number', letter: 'letter', word: 'word',
    orderArrow: '→', noSpaces: 'Enter the parts in order; do not add spaces.',
    resultsKicker: 'Saved on this device', resultsNote: 'Completed, timed-out, and restarted games are recorded in this browser only.',
    runs: 'runs', run: 'run', escapedCount: 'escaped', hintsUsed: 'used hints', date: 'Date', result: 'Result',
    time: 'Time', hints: 'Hints', yes: 'Yes', no: 'No', noResults: 'No games have been recorded on this device yet.',
    resultsReadError: 'Saved results could not be read from this browser.',
    saveError: 'This run could not be saved in this browser. Check the browser storage settings.',
    storyKicker: 'A Blackwood Manor mystery', storyTitle: 'Before the storm',
    storyIntro: 'For three generations, the Blackwood family kept one room locked: the room where Mara Blackwood vanished on the night the clock stopped at 11:47. The house was abandoned soon after. Last week, a letter arrived in your name, written in a hand that has been dead for a century: “She is still waiting. Come before midnight.”',
    storyHook: 'Now the front door is locked behind you. Somewhere in the house, a clock has begun to tick.',
    storyInstructions: 'Drag the room to look around. Use the arrows or W/A/S/D to pan, and scroll or use +/− to zoom. Move the pointer across the room to find things to inspect. The puzzle panel hides while you explore.',
    enterManor: 'Enter the manor', returnRoom: 'Return to the room', closeStory: 'Close story journal',
    closeResults: 'Close player results', thingsNoticed: 'Things you noticed',
    foundClue: 'You inspect {object}. The detail is added to your journal.',
    missingClues: 'The lock stays cold. There is still something in the room to inspect.',
    emptyAnswer: 'The lock waits. Enter an answer.', correct: 'The lock clicks open. You found {reward}.',
    wrongAnswer: 'The lock shudders. Somewhere in the house, a floorboard creaks.',
    finalDescription: 'The front door opens onto the storm. Behind you, the clock strikes twelve—and a voice whispers your name from inside the house.',
    victoryTitle: 'You escaped!', victoryNumber: 'Victory', finalMessage: 'Final message',
    victoryMessage: 'You solved every puzzle and escaped with your prize.', timeRanOut: 'Time ran out',
    timeoutDescription: 'The clock strikes twelve. Every door in the manor closes at once. From behind the portrait, someone begins to knock.',
    midnight: 'Midnight', restart: 'Start over', restartAria: 'Start over',
    studyGlobalClue: 'Look around the study and inspect the objects to gather the four parts of its combination.',
    libraryGlobalClue: 'Search the library for the book and its riddle. Put both answers together in the order shown.',
    exitGlobalClue: 'Mara’s clock froze at 11:47. An inscription on the lock reads: “Count the minutes owed before twelve. Take away every knock that came from the library wall. What remains?”',
    studyDescription: 'Rain rattles the windows of Blackwood Manor. You came looking for its vanished heir; the front door slammed shut behind you. The clock has stopped at 11:47. Somewhere in the study, a portrait whispers your name.',
    libraryDescription: 'The key turns by itself. Beyond the door is a library that was not there a moment ago. A book slides from the shelf and falls open. The ink on its page is still wet.',
    exitDescription: 'The map leads to the front hall. The clock begins to tick again. Behind you, a shadow crosses the landing—though you can hear no footsteps.',
    hintStep: 'Hint {number} of 3:',
    answerReveal: 'You have used all three hints. The answer is: {answer}',
    studyHint1: 'The first part is a four-letter thing that represents places.',
    studyHint2: 'The globe riddle asks for something that shows cities, forests, and rivers.',
    studyHint3: 'After that word, use the number of knocks, the letters in MARA, and Mara’s initial.',
    libraryHint1: 'The page describes two knocks followed by one more. Count every knock.',
    libraryHint2: 'The second part is a sound that comes back after you call into an empty place.',
    libraryHint3: 'Put the number of knocks first, then the four-letter answer to the echo riddle.',
    exitHint1: 'The clock stopped at 11:47. How many minutes remain until midnight?',
    exitHint2: 'There are thirteen minutes until twelve. Now recall how many knocks came from the library wall.',
    exitHint3: 'Subtract the library knocks from the minutes remaining until midnight.',
    globe: 'Brass globe', letterObject: 'Folded letter', cabinet: 'Glass-fronted cabinet',
    portrait: 'Mara’s portrait', openBook: 'Open book', shelf: 'The whispering shelf',
    frontLock: 'Front-door lock',
    globeClue: 'A riddle is scratched into the globe: “I show cities, forests, and rivers, yet contain no houses, trees, or water. What am I?” Use the answer as part 1.',
    letterClue: 'The letter says: “Three knocks came from behind the wall. I dared not answer.” This is part 2.',
    cabinetClue: 'Behind the glass rests a silver locket. Its tiny engraving reads M A R A. Count the letters for part 3, then use the first letter of the name for part 4.',
    bookClue: 'A damp line in the book reads: “Two knocks. A pause. One more.” Count them; this is the first part of the library answer.',
    shelfClue: 'A riddle is written between the books: “I answer though no one is there. I repeat your last words, then vanish. What am I?”',
    lockClue: 'Mara’s clock froze at 11:47. An inscription on the lock reads: “Count the minutes owed before twelve. Take away every knock that came from the library wall. What remains?”',
    brassKey: 'A cold brass key', tornMap: 'A torn map', freedom: 'Freedom',
    studyCaption: 'Blackwood Manor · 11:47 PM', libraryCaption: 'The impossible library · 11:47 PM',
    exitCaption: 'The front hall · 11:47 PM'
  },
  de: {
    language: 'Sprache', openMenu: 'Menü öffnen', closeMenu: 'Menü schließen', menu: 'Hausmenü',
    story: 'Tagebuch', results: 'Spielergebnisse', pockets: 'Taschen', noItems: 'Noch keine Gegenstände',
    rooms: 'Räume', study: 'Arbeitszimmer', library: 'Bibliothek', exit: 'Ausgang', room1: 'Raum 1', room2: 'Raum 2',
    sceneAria: 'In Blackwood Manor', lookAround: 'Im Raum umsehen', lookInstructions: 'ZIEHEN ZUM UMSCHAUEN · W A S D · MAUSRAD ZUM ZOOMEN',
    thingsToInspect: 'Untersuchbare Gegenstände', clueAndKeypad: 'Hinweise und Kombination',
    showPuzzle: 'Rätsel anzeigen', inspect: 'Untersuchen',
    lookUp: 'Nach oben sehen', lookLeft: 'Nach links sehen', resetView: 'Ansicht zurücksetzen',
    lookRight: 'Nach rechts sehen', lookDown: 'Nach unten sehen', zoomIn: 'Vergrößern',
    zoomOut: 'Verkleinern', timerAria: 'Verbleibende Zeit',
    finalRoom: 'Letzter Raum', inProgress: 'Im Gange', finalKey: 'Letzter Schlüssel', escaped: 'Entkommen',
    timeExpired: 'Zeit abgelaufen', desk: 'Hinweise im Raum', studyPuzzle: 'Arbeitszimmer: die vier Teile',
    libraryPuzzle: 'Bibliothek: die antwortende Stimme', exitPuzzle: 'Mitternacht: die letzte Rechnung', getHint: 'Hinweis anzeigen',
    hintAria: 'Einen Hinweis zu diesem Rätsel anzeigen', enterAnswer: 'Gib die Lösung in dieser Reihenfolge ein',
    enterCode: 'Lösung eingeben', placeholder: 'Zeichen der Reihe nach eingeben', submit: 'Öffnen',
    digit: 'Zahl', letter: 'Buchstabe', word: 'Wort', orderArrow: '→',
    noSpaces: 'Gib die Teile in dieser Reihenfolge ein; keine Leerzeichen verwenden.',
    resultsKicker: 'Auf diesem Gerät gespeichert',
    resultsNote: 'Abgeschlossene, abgelaufene und neu gestartete Spiele werden nur in diesem Browser gespeichert.',
    runs: 'Spiele', run: 'Spiel', escapedCount: 'entkommen', hintsUsed: 'mit Hinweisen',
    date: 'Datum', result: 'Ergebnis', time: 'Zeit', hints: 'Hinweise', yes: 'Ja', no: 'Nein',
    noResults: 'Auf diesem Gerät wurden noch keine Spiele aufgezeichnet.',
    resultsReadError: 'Die gespeicherten Ergebnisse konnten nicht gelesen werden.',
    saveError: 'Dieses Spiel konnte im Browser nicht gespeichert werden. Überprüfe die Speichereinstellungen.',
    storyKicker: 'Ein Geheimnis von Blackwood Manor', storyTitle: 'Vor dem Sturm',
    storyIntro: 'Seit drei Generationen hielt die Familie Blackwood einen Raum verschlossen: jenen, in dem Mara Blackwood verschwand, als die Uhr in der Nacht um 23:47 Uhr stehen blieb. Kurz darauf wurde das Haus verlassen. Letzte Woche kam ein Brief an dich, geschrieben in einer Handschrift, die seit hundert Jahren tot ist: „Sie wartet noch immer. Komm vor Mitternacht.“',
    storyHook: 'Nun ist die Eingangstür hinter dir verriegelt. Irgendwo im Haus beginnt eine Uhr zu ticken.',
    storyInstructions: 'Ziehe das Zimmer mit der Maus, um dich umzusehen. Nutze Pfeiltasten oder W/A/S/D zum Schwenken und Mausrad oder +/− zum Zoomen. Bewege den Zeiger über den Raum, um Dinge zu entdecken. Beim Erkunden verschwindet das Rätselpanel.',
    enterManor: 'Das Anwesen betreten', returnRoom: 'Zurück zum Raum', closeStory: 'Tagebuch schließen',
    closeResults: 'Spielergebnisse schließen', thingsNoticed: 'Entdeckte Hinweise',
    foundClue: 'Du untersuchst {object}. Der Hinweis steht jetzt in deinem Tagebuch.',
    missingClues: 'Das Schloss bleibt kalt. Im Raum gibt es noch etwas zu untersuchen.',
    emptyAnswer: 'Das Schloss wartet. Gib eine Lösung ein.', correct: 'Das Schloss klickt. Du findest: {reward}.',
    wrongAnswer: 'Das Schloss bebt. Irgendwo im Haus knarrt eine Diele.',
    finalDescription: 'Die Eingangstür öffnet sich zum Sturm. Hinter dir schlägt die Uhr Mitternacht – und aus dem Haus flüstert eine Stimme deinen Namen.',
    victoryTitle: 'Du bist entkommen!', victoryNumber: 'Geschafft', finalMessage: 'Letzte Botschaft',
    victoryMessage: 'Du hast alle Rätsel gelöst und bist mit deiner Beute entkommen.', timeRanOut: 'Die Zeit ist abgelaufen',
    timeoutDescription: 'Die Uhr schlägt Mitternacht. Alle Türen des Anwesens fallen ins Schloss. Hinter dem Porträt beginnt jemand zu klopfen.',
    midnight: 'Mitternacht', restart: 'Neu starten', restartAria: 'Spiel neu starten',
    studyGlobalClue: 'Sieh dich im Arbeitszimmer um und untersuche die Gegenstände, um die vier Teile der Kombination zu finden.',
    libraryGlobalClue: 'Suche in der Bibliothek nach dem Buch und seinem Rätsel. Setze beide Lösungen in der angezeigten Reihenfolge zusammen.',
    exitGlobalClue: 'Maras Uhr blieb um 23:47 stehen. In das Schloss ist geritzt: „Zähle die Minuten bis zwölf. Ziehe jedes Klopfen von der Bibliothekswand ab. Was bleibt übrig?“',
    studyDescription: 'Regen prasselt gegen die Fenster von Blackwood Manor. Du suchst nach der verschwundenen Erbin; hinter dir ist die Eingangstür zugefallen. Die Uhr steht auf 23:47. Irgendwo im Arbeitszimmer flüstert ein Porträt deinen Namen.',
    libraryDescription: 'Der Schlüssel dreht sich von selbst. Hinter der Tür liegt eine Bibliothek, die eben noch nicht da war. Ein Buch rutscht aus dem Regal und schlägt auf. Die Tinte auf der Seite ist noch feucht.',
    exitDescription: 'Die Karte führt dich in die Eingangshalle. Die Uhr beginnt wieder zu ticken. Hinter dir huscht ein Schatten über den Treppenabsatz – doch Schritte hörst du keine.',
    hintStep: 'Hinweis {number} von 3:',
    answerReveal: 'Alle drei Hinweise wurden genutzt. Die Lösung lautet: {answer}',
    studyHint1: 'Der erste Teil ist ein Wort für etwas, das Orte darstellt.',
    studyHint2: 'Das Globusrätsel sucht etwas, das Städte, Wälder und Flüsse zeigt.',
    studyHint3: 'Auf dieses Wort folgen die Anzahl der Klopfzeichen, die Buchstaben in MARA und Maras Anfangsbuchstabe.',
    libraryHint1: 'Die Seite beschreibt zweimaliges Klopfen und danach noch einmal. Zähle alle Klopfzeichen.',
    libraryHint2: 'Der zweite Teil ist ein Laut, der zurückkommt, wenn man in einen leeren Ort ruft.',
    libraryHint3: 'Schreibe zuerst die Anzahl der Klopfzeichen und dann die vier Buchstaben der Echo-Lösung.',
    exitHint1: 'Die Uhr blieb um 23:47 stehen. Wie viele Minuten sind es noch bis Mitternacht?',
    exitHint2: 'Bis zwölf sind es dreizehn Minuten. Erinnere dich nun an die Klopfzeichen aus der Bibliothek.',
    exitHint3: 'Ziehe die Klopfzeichen der Bibliothek von den verbleibenden Minuten bis Mitternacht ab.',
    globe: 'Messingglobus', letterObject: 'Gefalteter Brief', cabinet: 'Glasschrank',
    portrait: 'Maras Porträt', openBook: 'Aufgeschlagenes Buch', shelf: 'Das flüsternde Regal',
    frontLock: 'Schloss der Eingangstür',
    globeClue: 'Auf dem Globus steht ein Rätsel: „Ich zeige Städte, Wälder und Flüsse, doch enthalte keine Häuser, Bäume oder Wasser. Was bin ich?“ Nutze die Lösung als Teil 1.',
    letterClue: 'Im Brief steht: „Dreimal klopfte es hinter der Wand. Ich wagte nicht zu antworten.“ Das ist Teil 2.',
    cabinetClue: 'Hinter dem Glas liegt ein silbernes Medaillon. Die Gravur lautet M A R A. Zähle die Buchstaben für Teil 3 und nutze dann den ersten Buchstaben des Namens für Teil 4.',
    bookClue: 'Eine feuchte Zeile im Buch lautet: „Zweimal klopfen. Eine Pause. Noch einmal.“ Zähle die Klopfzeichen; das ist der erste Teil der Bibliothekslösung.',
    shelfClue: 'Zwischen den Büchern steht ein Rätsel: „Ich antworte, obwohl niemand da ist. Ich wiederhole deine letzten Worte und verschwinde dann. Was bin ich?“',
    lockClue: 'Maras Uhr blieb um 23:47 stehen. In das Schloss ist geritzt: „Zähle die Minuten bis zwölf. Ziehe jedes Klopfen von der Bibliothekswand ab. Was bleibt übrig?“',
    brassKey: 'Ein kalter Messingschlüssel', tornMap: 'Eine zerrissene Karte', freedom: 'Freiheit',
    studyCaption: 'Blackwood Manor · 23:47 Uhr', libraryCaption: 'Die unmögliche Bibliothek · 23:47 Uhr',
    exitCaption: 'Die Eingangshalle · 23:47 Uhr'
  }
};

const initialLanguage = (() => {
  try {
    return localStorage.getItem('blackwood-manor-language') === 'de' ? 'de' : 'en';
  } catch (error) {
    console.error('Could not read the saved language preference.', error);
    return 'en';
  }
})();

const rooms = [
  {
    id: 'study',
    roomNumber: 'room1',
    title: { en: 'The Study', de: 'Das Arbeitszimmer' },
    description: 'studyDescription',
    clue: 'studyGlobalClue',
    puzzleTitle: 'studyPuzzle',
    answer: { en: 'MAP34M', de: 'KARTE34M' },
    reward: 'brassKey',
    hints: ['studyHint1', 'studyHint2', 'studyHint3'],
    answerOrder: ['word', 'digit', 'digit', 'letter'],
    hotspots: [
      { id: 'globe', label: 'globe', x: 19, y: 59, clue: 'globeClue' },
      { id: 'letter', label: 'letterObject', x: 44, y: 58, clue: 'letterClue' },
      { id: 'cabinet', label: 'cabinet', x: 92, y: 58, clue: 'cabinetClue' }
    ]
  },
  {
    id: 'library',
    roomNumber: 'room2',
    title: { en: 'The Library', de: 'Die Bibliothek' },
    description: 'libraryDescription',
    clue: 'libraryGlobalClue',
    puzzleTitle: 'libraryPuzzle',
    answer: { en: '3ECHO', de: '3ECHO' },
    reward: 'tornMap',
    hints: ['libraryHint1', 'libraryHint2', 'libraryHint3'],
    answerOrder: ['digit', 'word'],
    hotspots: [
      { id: 'book', label: 'openBook', x: 51, y: 48, clue: 'bookClue' },
      { id: 'shelf', label: 'shelf', x: 18, y: 54, clue: 'shelfClue' }
    ]
  },
  {
    id: 'exit',
    roomNumber: 'finalRoom',
    title: { en: 'The Exit Door', de: 'Die Ausgangstür' },
    description: 'exitDescription',
    clue: 'exitGlobalClue',
    puzzleTitle: 'exitPuzzle',
    answer: '10',
    reward: 'freedom',
    hints: ['exitHint1', 'exitHint2', 'exitHint3'],
    answerOrder: ['digit'],
    hotspots: [
      { id: 'lock', label: 'frontLock', x: 51, y: 74, clue: 'lockClue' }
    ]
  }
];

const resultsStorageKey = 'blackwood-manor-results';
const state = {
  language: initialLanguage,
  roomIndex: 0,
  inventory: [],
  secondsRemaining: 15 * 60,
  ended: false,
  transitioning: false,
  gameStarted: false,
  cameraX: 0,
  cameraY: 0,
  cameraZoom: 1.2,
  observations: [],
  activeHotspotId: null,
  hintCount: 0,
  hintLevels: {},
  runRecorded: false,
  resultsError: ''
};

const scenePhoto = document.querySelector('#scene-photo');
const hotspotLayer = document.querySelector('#hotspot-layer');
const roomNumber = document.querySelector('#room-number');
const roomTitle = document.querySelector('#room-title');
const roomDescription = document.querySelector('#room-description');
const clueBox = document.querySelector('#clue-box');
const puzzleContainer = document.querySelector('#puzzle-container');
const feedback = document.querySelector('#feedback');
const inventoryList = document.querySelector('#inventory-list');
const hintButton = document.querySelector('#hint-btn');
const restartButton = document.querySelector('#restart-btn');
const gameStatus = document.querySelector('#game-status');
const timerDisplay = document.querySelector('#timer');
const progressItems = document.querySelectorAll('#progress-list li');
const appShell = document.querySelector('.app-shell');
const sceneCaption = document.querySelector('#scene-caption-text');
const showPuzzleButton = document.querySelector('#show-puzzle');
const exploreToast = document.querySelector('#explore-toast');
const storyButton = document.querySelector('#story-button');
const storyModal = document.querySelector('#story-modal');
const storyCloseButton = document.querySelector('#story-close');
const storyContinueButton = document.querySelector('#story-continue');
const journalNotes = document.querySelector('#journal-notes');
const lookControls = document.querySelector('.look-controls');
const resultsButton = document.querySelector('#results-button');
const resultsModal = document.querySelector('#results-modal');
const resultsCloseButton = document.querySelector('#results-close');
const resultsSummary = document.querySelector('#results-summary');
const resultsList = document.querySelector('#results-list');
const resultsSaveError = document.querySelector('#results-save-error');
const languageSelect = document.querySelector('#language-select');
const menuToggle = document.querySelector('#corner-menu-toggle');
const inventoryPanel = document.querySelector('.inventory-panel');
const puzzleEyebrow = document.querySelector('#puzzle-eyebrow');
const puzzleTitle = document.querySelector('#puzzle-title');
const hintTooltip = document.querySelector('#hint-tooltip');
const storyKicker = document.querySelector('#story-kicker');
const storyHook = document.querySelector('#story-hook');
const storyInstructions = document.querySelector('#story-instructions');
const resultsKicker = document.querySelector('#results-kicker');
const resultsNote = document.querySelector('#results-note');
let timerInterval;
let exploreToastTimeout;

function t(key) {
  const text = uiText[state.language][key];
  if (text === undefined) {
    console.error(`Missing ${state.language} translation: ${key}`);
    return key;
  }
  return text;
}

function localized(value) {
  return typeof value === 'string' ? t(value) : value[state.language];
}

function roomAnswer(room) {
  return typeof room.answer === 'string' ? room.answer : room.answer[state.language];
}

function formatText(key, values) {
  return Object.entries(values).reduce(
    (text, [name, value]) => text.replace(`{${name}}`, value),
    t(key)
  );
}

function setMenuOpen(open) {
  inventoryPanel.classList.toggle('menu-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? t('closeMenu') : t('openMenu'));
  menuToggle.title = open ? t('closeMenu') : t('openMenu');
}

function setExploring(exploring) {
  appShell.classList.toggle('exploring', exploring);
  showPuzzleButton.setAttribute('aria-expanded', String(exploring));
}

function showExploreToast(message) {
  clearTimeout(exploreToastTimeout);
  exploreToast.textContent = message;
  exploreToast.classList.add('visible');
  exploreToastTimeout = setTimeout(() => exploreToast.classList.remove('visible'), 5000);
}

function formatDuration(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

function renderResults() {
  resultsList.replaceChildren();
  resultsSummary.textContent = '';
  resultsSaveError.hidden = !state.resultsError;
  resultsSaveError.textContent = state.resultsError;

  try {
    const saved = localStorage.getItem(resultsStorageKey);
    const records = saved ? JSON.parse(saved) : [];
    if (!Array.isArray(records)) throw new Error('Saved results have an invalid format.');

    const escaped = records.filter((record) => record.outcome === 'Escaped').length;
    const hinted = records.filter((record) => record.hintCount > 0).length;
    resultsSummary.textContent = `${records.length} ${records.length === 1 ? t('run') : t('runs')} · ${escaped} ${t('escapedCount')} · ${hinted} ${t('hintsUsed')}`;

    if (!records.length) {
      const empty = document.createElement('p');
      empty.className = 'results-empty';
      empty.textContent = t('noResults');
      resultsList.appendChild(empty);
      return;
    }

    const table = document.createElement('table');
    const header = document.createElement('thead');
    const headerRow = document.createElement('tr');
    ['date', 'result', 'time', 'hints'].forEach((key) => {
      const cell = document.createElement('th');
      cell.textContent = t(key);
      headerRow.appendChild(cell);
    });
    header.appendChild(headerRow);
    table.appendChild(header);
    const body = document.createElement('tbody');
    records.slice().reverse().forEach((record) => {
      const row = document.createElement('tr');
      const date = document.createElement('td');
      date.textContent = new Date(record.timestamp).toLocaleString(state.language === 'de' ? 'de-DE' : 'en-US');
      const outcome = document.createElement('td');
      outcome.textContent = record.outcome === 'Escaped'
        ? t('escaped')
        : record.outcome === 'Time expired'
          ? t('timeExpired')
          : (state.language === 'de' ? 'Abgebrochen' : 'Abandoned');
      const duration = document.createElement('td');
      duration.textContent = formatDuration(record.elapsedSeconds);
      const hints = document.createElement('td');
      hints.textContent = record.hintCount ? `${t('yes')} (${record.hintCount})` : t('no');
      row.append(date, outcome, duration, hints);
      body.appendChild(row);
    });
    table.appendChild(body);
    resultsList.appendChild(table);
  } catch (error) {
    console.error('Could not read saved player results.', error);
    const message = document.createElement('p');
    message.className = 'results-error';
    message.textContent = t('resultsReadError');
    resultsList.appendChild(message);
  }
}

function recordRun(outcome) {
  if (!state.gameStarted || state.runRecorded) return;
  state.runRecorded = true;
  const record = {
    timestamp: new Date().toISOString(),
    outcome,
    elapsedSeconds: 15 * 60 - state.secondsRemaining,
    hintCount: state.hintCount,
    roomsSolved: Math.min(rooms.length, state.roomIndex + (outcome === 'Escaped' ? 1 : 0))
  };

  try {
    const saved = localStorage.getItem(resultsStorageKey);
    const records = saved ? JSON.parse(saved) : [];
    if (!Array.isArray(records)) throw new Error('Saved results have an invalid format.');
    records.push(record);
    localStorage.setItem(resultsStorageKey, JSON.stringify(records));
    state.resultsError = '';
  } catch (error) {
    console.error('Could not save this player result.', error);
    state.resultsError = t('saveError');
    setFeedback(state.resultsError, 'error');
  }
}

function renderInventory() {
  inventoryList.innerHTML = '';

  if (!state.inventory.length) {
    const emptyItem = document.createElement('li');
    emptyItem.className = 'empty';
    emptyItem.textContent = t('noItems');
    inventoryList.appendChild(emptyItem);
    return;
  }

  state.inventory.forEach((item) => {
    const inventoryItem = document.createElement('li');
    inventoryItem.textContent = t(item);
    inventoryList.appendChild(inventoryItem);
  });
}

function renderRoom(resetView = true) {
  const room = rooms[state.roomIndex];
  const previousAnswer = document.querySelector('#answer-input')?.value ?? '';

  roomNumber.textContent = t(room.roomNumber);
  roomTitle.textContent = localized(room.title);
  roomDescription.textContent = t(room.description);
  puzzleEyebrow.textContent = t('desk');
  puzzleTitle.textContent = t(room.puzzleTitle);
  hintButton.setAttribute('aria-label', t('hintAria'));
  hintButton.title = t('getHint');
  hintTooltip.textContent = t('getHint');
  hintButton.disabled = state.ended || (state.hintLevels[room.id] ?? 0) >= 4;
  scenePhoto.dataset.room = room.id;
  scenePhoto.style.setProperty('--room-position', {
    study: 'center center',
    library: 'center center',
    exit: 'center 44%'
  }[room.id]);
  if (resetView) {
    state.cameraX = 0;
    state.cameraY = 0;
    state.cameraZoom = 1.2;
    updateCamera();
    setExploring(false);
    state.activeHotspotId = null;
  }
  sceneCaption.textContent = t(`${room.id}Caption`);

  hotspotLayer.innerHTML = '';
  room.hotspots.forEach((hotspot) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'hotspot';
    button.style.left = `${hotspot.x}%`;
    button.style.top = `${hotspot.y}%`;
    button.dataset.hotspot = hotspot.id;
    button.setAttribute('aria-label', `${t('inspect')} ${t(hotspot.label)}`);
    button.setAttribute('aria-pressed', String(state.observations.some((observation) => observation.key === `${room.id}:${hotspot.id}`)));
    if (button.getAttribute('aria-pressed') === 'true') button.classList.add('found');
    const label = document.createElement('span');
    label.className = 'hotspot-label';
    label.textContent = t(hotspot.label);
    button.appendChild(label);
    button.addEventListener('click', () => inspectHotspot(hotspot));
    hotspotLayer.appendChild(button);
  });

  const activeHotspot = room.hotspots.find((hotspot) => hotspot.id === state.activeHotspotId);
  clueBox.replaceChildren();
  const clueParagraph = document.createElement('p');
  clueParagraph.textContent = t(activeHotspot ? activeHotspot.clue : room.clue);
  clueBox.appendChild(clueParagraph);

  puzzleContainer.replaceChildren();
  const orderLabel = document.createElement('p');
  orderLabel.className = 'answer-order-label';
  orderLabel.textContent = t('enterAnswer');
  puzzleContainer.appendChild(orderLabel);

  const answerOrder = document.createElement('div');
  answerOrder.className = 'answer-order';
  answerOrder.setAttribute('aria-label', t('enterAnswer'));
  let partNumber = 0;
  room.answerOrder.forEach((part, index) => {
    partNumber += 1;
    const token = document.createElement('span');
    token.className = 'answer-order-part';
    const orderNumber = document.createElement('span');
    orderNumber.className = 'answer-order-index';
    orderNumber.textContent = `${partNumber}.`;
    const kind = document.createElement('span');
    kind.textContent = t(part);
    token.append(orderNumber, kind);
    answerOrder.appendChild(token);
    if (index < room.answerOrder.length - 1) {
      const arrow = document.createElement('span');
      arrow.className = 'answer-order-arrow';
      arrow.textContent = t('orderArrow');
      arrow.setAttribute('aria-hidden', 'true');
      answerOrder.appendChild(arrow);
    }
  });
  puzzleContainer.appendChild(answerOrder);

  const orderHint = document.createElement('p');
  orderHint.className = 'answer-order-label';
  orderHint.id = 'answer-order-hint';
  orderHint.textContent = t('noSpaces');
  puzzleContainer.appendChild(orderHint);

  const form = document.createElement('form');
  form.id = 'puzzle-form';
  form.className = 'puzzle-form';
  const field = document.createElement('div');
  const inputLabel = document.createElement('label');
  inputLabel.htmlFor = 'answer-input';
  inputLabel.className = 'puzzle-label';
  inputLabel.textContent = t('enterCode');
  const input = document.createElement('input');
  input.id = 'answer-input';
  input.className = 'puzzle-input';
  input.type = 'text';
  input.autocomplete = 'off';
  input.autocapitalize = 'characters';
  input.spellcheck = false;
  input.maxLength = roomAnswer(room).length;
  input.placeholder = t('placeholder');
  input.setAttribute('aria-describedby', 'answer-order-hint');
  input.value = previousAnswer;
  field.append(inputLabel, input);
  const submitButton = document.createElement('button');
  submitButton.type = 'submit';
  submitButton.className = 'button primary';
  submitButton.textContent = t('submit');
  form.append(field, submitButton);
  puzzleContainer.appendChild(form);

  const puzzleForm = document.querySelector('#puzzle-form');
  puzzleForm.addEventListener('submit', handleSubmit);

  progressItems.forEach((item, index) => {
    item.classList.toggle('active', index === state.roomIndex);
    item.classList.toggle('complete', index < state.roomIndex);
    item.replaceChildren();
    const number = document.createElement('span');
    number.textContent = String(index + 1).padStart(2, '0');
    item.append(number, document.createTextNode(` ${t(['study', 'library', 'exit'][index])}`));
  });
  feedback.className = 'feedback';
  feedback.textContent = '';
  gameStatus.textContent = state.roomIndex === rooms.length - 1 ? t('finalKey') : t('inProgress');
  state.transitioning = false;
}

function inspectHotspot(hotspot) {
  if (state.ended || state.transitioning) return;
  setExploring(true);
  const room = rooms[state.roomIndex];
  const key = `${room.id}:${hotspot.id}`;
  if (!state.observations.some((observation) => observation.key === key)) {
    state.observations.push({ key, roomId: room.id, hotspotId: hotspot.id });
  }

  state.activeHotspotId = hotspot.id;
  clueBox.querySelector('p').textContent = t(hotspot.clue);
  const button = hotspotLayer.querySelector(`[data-hotspot="${hotspot.id}"]`);
  button.classList.add('found');
  button.setAttribute('aria-pressed', 'true');
  setFeedback(formatText('foundClue', { object: t(hotspot.label).toLowerCase() }), 'hint');
  showExploreToast(t(hotspot.clue));
  renderJournalNotes();
}

function renderJournalNotes() {
  journalNotes.replaceChildren();
  if (!state.observations.length) return;

  const heading = document.createElement('h3');
  heading.textContent = t('thingsNoticed');
  journalNotes.appendChild(heading);
  state.observations.forEach((observation) => {
    const room = rooms.find((item) => item.id === observation.roomId);
    const hotspot = room.hotspots.find((item) => item.id === observation.hotspotId);
    const note = document.createElement('p');
    note.textContent = `${localized(room.title)} — ${t(hotspot.label)}: ${t(hotspot.clue)}`;
    journalNotes.appendChild(note);
  });
}

function applyLanguage() {
  document.documentElement.lang = state.language;
  languageSelect.value = state.language;
  languageSelect.setAttribute('aria-label', t('language'));
  document.querySelector('#language-label').textContent = t('language');
  document.querySelector('.room-scene').setAttribute('aria-label', t('sceneAria'));
  hotspotLayer.setAttribute('aria-label', t('thingsToInspect'));
  document.querySelector('.puzzle-area').setAttribute('aria-label', t('clueAndKeypad'));
  lookControls.setAttribute('aria-label', t('lookAround'));
  lookControls.querySelector('span').textContent = t('lookInstructions');
  const controlLabels = {
    up: 'lookUp', left: 'lookLeft', reset: 'resetView', right: 'lookRight',
    down: 'lookDown', 'zoom-in': 'zoomIn', 'zoom-out': 'zoomOut'
  };
  lookControls.querySelectorAll('button[data-move]').forEach((button) => {
    const label = t(controlLabels[button.dataset.move]);
    button.setAttribute('aria-label', label);
    button.title = label;
  });
  document.querySelector('.timer-chip').setAttribute('aria-label', t('timerAria'));
  menuToggle.querySelector('.visually-hidden').textContent = t('menu');
  setMenuOpen(inventoryPanel.classList.contains('menu-open'));
  storyButton.setAttribute('aria-label', t('story'));
  storyButton.title = t('story');
  storyButton.querySelector('span').textContent = t('story');
  resultsButton.setAttribute('aria-label', t('results'));
  resultsButton.querySelector('span').textContent = t('results');
  document.querySelector('.inventory-heading h2').textContent = t('pockets');
  document.querySelector('#progress-list').setAttribute('aria-label', t('rooms'));
  restartButton.setAttribute('aria-label', t('restartAria'));
  restartButton.title = t('restartAria');
  restartButton.querySelector('span').textContent = t('restart');
  document.querySelector('#show-puzzle span').textContent = t('showPuzzle');
  storyKicker.textContent = t('storyKicker');
  document.querySelector('#story-title').textContent = t('storyTitle');
  document.querySelector('#story-intro').textContent = t('storyIntro');
  storyHook.textContent = t('storyHook');
  storyInstructions.textContent = t('storyInstructions');
  storyCloseButton.setAttribute('aria-label', t('closeStory'));
  storyContinueButton.textContent = state.gameStarted ? t('returnRoom') : t('enterManor');
  resultsKicker.textContent = t('resultsKicker');
  document.querySelector('#results-title').textContent = t('results');
  resultsNote.textContent = t('resultsNote');
  resultsCloseButton.setAttribute('aria-label', t('closeResults'));
  hintButton.setAttribute('aria-label', t('hintAria'));
  hintButton.title = t('getHint');
  hintTooltip.textContent = t('getHint');
  if (state.resultsError) state.resultsError = t('saveError');

  if (appShell.classList.contains('victory')) {
    gameStatus.textContent = t('escaped');
    roomNumber.textContent = t('victoryNumber');
    roomTitle.textContent = t('victoryTitle');
    roomDescription.textContent = t('finalDescription');
    clueBox.replaceChildren();
    const finalMessage = document.createElement('p');
    finalMessage.textContent = t('victoryMessage');
    clueBox.appendChild(finalMessage);
  } else if (appShell.classList.contains('locked')) {
    gameStatus.textContent = t('timeExpired');
    roomTitle.textContent = t('timeRanOut');
    roomDescription.textContent = t('timeoutDescription');
    clueBox.replaceChildren();
    const midnight = document.createElement('p');
    midnight.textContent = t('timeoutDescription');
    clueBox.appendChild(midnight);
  }
}

function openStoryJournal() {
  setMenuOpen(false);
  clearInterval(timerInterval);
  storyContinueButton.textContent = state.gameStarted ? t('returnRoom') : t('enterManor');
  storyCloseButton.hidden = !state.gameStarted;
  storyModal.hidden = false;
  renderJournalNotes();
  storyContinueButton.focus();
}

function openResults() {
  setMenuOpen(false);
  clearInterval(timerInterval);
  renderResults();
  resultsModal.hidden = false;
  resultsCloseButton.focus();
}

function closeResults() {
  resultsModal.hidden = true;
  if (!state.ended && state.gameStarted) resumeTimer();
  menuToggle.focus();
}

function closeStoryJournal() {
  if (!state.gameStarted) return;
  storyModal.hidden = true;
  if (!state.ended) resumeTimer();
  menuToggle.focus();
}

function updateCamera() {
  const maxX = scenePhoto.clientWidth * (state.cameraZoom - 1) / 2;
  const maxY = scenePhoto.clientHeight * (state.cameraZoom - 1) / 2;
  state.cameraX = Math.max(-maxX, Math.min(maxX, state.cameraX));
  state.cameraY = Math.max(-maxY, Math.min(maxY, state.cameraY));
  scenePhoto.style.setProperty('--camera-x', `${state.cameraX}px`);
  scenePhoto.style.setProperty('--camera-y', `${state.cameraY}px`);
  scenePhoto.style.setProperty('--camera-zoom', String(state.cameraZoom));
}

function moveView(direction) {
  setExploring(true);
  const horizontalStep = scenePhoto.clientWidth * 0.12;
  const verticalStep = scenePhoto.clientHeight * 0.12;
  if (direction === 'left') state.cameraX += horizontalStep;
  if (direction === 'right') state.cameraX -= horizontalStep;
  if (direction === 'up') state.cameraY += verticalStep;
  if (direction === 'down') state.cameraY -= verticalStep;
  if (direction === 'zoom-in') state.cameraZoom = Math.min(2.4, state.cameraZoom + 0.12);
  if (direction === 'zoom-out') state.cameraZoom = Math.max(1.2, state.cameraZoom - 0.12);
  if (direction === 'reset') {
    state.cameraX = 0;
    state.cameraY = 0;
    state.cameraZoom = 1.2;
  }
  updateCamera();
}

scenePhoto.addEventListener('wheel', (event) => {
  event.preventDefault();
  setExploring(true);
  state.cameraZoom += event.deltaY < 0 ? 0.08 : -0.08;
  state.cameraZoom = Math.max(1.2, Math.min(2.4, state.cameraZoom));
  updateCamera();
}, { passive: false });

function handleSubmit(event) {
  event.preventDefault();
  if (state.ended || state.transitioning) return;

  const input = document.querySelector('#answer-input');
  const guess = input.value.trim();
  const room = rooms[state.roomIndex];

  if (!guess) {
    setFeedback(t('emptyAnswer'), 'error');
    return;
  }

  const allCluesFound = room.hotspots.every((hotspot) =>
    state.observations.some((observation) => observation.key === `${room.id}:${hotspot.id}`)
  );
  if (!allCluesFound) {
    setFeedback(t('missingClues'), 'error');
    return;
  }

  if (guess.replace(/\s+/g, '').toUpperCase() === roomAnswer(room).toUpperCase()) {
    state.inventory.push(room.reward);
    renderInventory();
    setFeedback(formatText('correct', { reward: t(room.reward) }), 'success');

    if (state.roomIndex < rooms.length - 1) {
      state.transitioning = true;
      input.disabled = true;
      document.querySelector('#puzzle-form button').disabled = true;
      state.roomIndex += 1;
      state.activeHotspotId = null;
      setTimeout(() => {
        if (!state.ended) renderRoom();
      }, 1200);
      return;
    }

    recordRun('Escaped');
    state.ended = true;
    clearInterval(timerInterval);
    appShell.classList.add('victory');
    gameStatus.textContent = t('escaped');
    roomNumber.textContent = t('victoryNumber');
    roomTitle.textContent = t('victoryTitle');
    roomDescription.textContent = t('finalDescription');
    clueBox.innerHTML = `
      <strong>${t('finalMessage')}</strong>
      <p>${t('victoryMessage')}</p>
    `;
    puzzleContainer.innerHTML = '';
    hintButton.disabled = true;
    progressItems.forEach((item) => {
      item.classList.remove('active');
      item.classList.add('complete');
    });
    return;
  }

  setFeedback(t('wrongAnswer'), 'error');
}

function setFeedback(message, type) {
  feedback.textContent = message;
  feedback.className = `feedback ${type}`;
}

function updateTimer() {
  const minutes = Math.floor(state.secondsRemaining / 60);
  const seconds = state.secondsRemaining % 60;
  timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  if (state.secondsRemaining <= 0) {
    clearInterval(timerInterval);
    recordRun('Time expired');
    state.ended = true;
    setExploring(false);
    appShell.classList.add('locked');
    gameStatus.textContent = t('timeExpired');
    roomTitle.textContent = t('timeRanOut');
    roomDescription.textContent = t('timeoutDescription');
    clueBox.innerHTML = `<strong>${t('midnight')}</strong><p>${t('timeoutDescription')}</p>`;
    puzzleContainer.innerHTML = '';
    feedback.textContent = '';
    hintButton.disabled = true;
  }
}

function startTimer() {
  clearInterval(timerInterval);
  updateTimer();
  resumeTimer();
}

function resumeTimer() {
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    if (!state.gameStarted || state.ended || !storyModal.hidden || !resultsModal.hidden) return;
    if (state.secondsRemaining > 0) {
      state.secondsRemaining -= 1;
      updateTimer();
    }
  }, 1000);
}

hintButton.addEventListener('click', () => {
  if (state.ended || state.transitioning) return;
  state.hintCount += 1;
  const room = rooms[state.roomIndex];
  const stage = Math.min((state.hintLevels[room.id] ?? 0) + 1, 4);
  state.hintLevels[room.id] = stage;

  if (stage <= 3) {
    setFeedback(`${formatText('hintStep', { number: stage })} ${t(room.hints[stage - 1])}`, 'hint');
    return;
  }

  const answer = roomAnswer(room);
  const input = document.querySelector('#answer-input');
  if (input) input.value = answer;
  hintButton.disabled = true;
  setFeedback(formatText('answerReveal', { answer }), 'hint');
});

restartButton.addEventListener('click', () => {
  recordRun('Abandoned');
  state.roomIndex = 0;
  state.inventory = [];
  state.secondsRemaining = 15 * 60;
  state.ended = false;
  state.transitioning = false;
  state.gameStarted = false;
  state.observations = [];
  state.activeHotspotId = null;
  state.hintCount = 0;
  state.hintLevels = {};
  state.runRecorded = false;
  appShell.classList.remove('victory', 'locked');
  hintButton.disabled = false;
  renderInventory();
  renderRoom();
  gameStatus.textContent = t('inProgress');
  openStoryJournal();
});

menuToggle.addEventListener('click', () => {
  setMenuOpen(!inventoryPanel.classList.contains('menu-open'));
});

languageSelect.addEventListener('change', () => {
  state.language = languageSelect.value === 'de' ? 'de' : 'en';
  try {
    localStorage.setItem('blackwood-manor-language', state.language);
  } catch (error) {
    console.error('Could not save the language preference.', error);
  }
  applyLanguage();
  if (!state.ended) renderRoom(false);
  renderInventory();
  renderJournalNotes();
  if (!resultsModal.hidden) renderResults();
});

storyButton.addEventListener('click', openStoryJournal);
resultsButton.addEventListener('click', openResults);
resultsCloseButton.addEventListener('click', closeResults);
storyCloseButton.addEventListener('click', closeStoryJournal);
storyContinueButton.addEventListener('click', () => {
  if (!state.gameStarted) {
    state.gameStarted = true;
    storyModal.hidden = true;
    startTimer();
    return;
  }
  closeStoryJournal();
});

storyModal.addEventListener('click', (event) => {
  if (event.target === storyModal) closeStoryJournal();
});

resultsModal.addEventListener('click', (event) => {
  if (event.target === resultsModal) closeResults();
});

storyModal.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && state.gameStarted) closeStoryJournal();
});

resultsModal.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeResults();
});

lookControls.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-move]');
  if (button) moveView(button.dataset.move);
});

showPuzzleButton.addEventListener('click', () => {
  setExploring(false);
  document.querySelector('#answer-input')?.focus();
});

let dragStartX = null;
let dragStartY = null;
let dragCameraX = 0;
let dragCameraY = 0;
scenePhoto.addEventListener('pointerdown', (event) => {
  if (event.target.closest('button')) return;
  dragStartX = event.clientX;
  dragStartY = event.clientY;
  dragCameraX = state.cameraX;
  dragCameraY = state.cameraY;
  scenePhoto.setPointerCapture(event.pointerId);
  scenePhoto.classList.add('dragging');
});

scenePhoto.addEventListener('pointermove', (event) => {
  if (dragStartX === null) return;
  setExploring(true);
  state.cameraX = dragCameraX + event.clientX - dragStartX;
  state.cameraY = dragCameraY + event.clientY - dragStartY;
  updateCamera();
});

function stopDragging() {
  dragStartX = null;
  dragStartY = null;
  scenePhoto.classList.remove('dragging');
}

scenePhoto.addEventListener('pointerup', stopDragging);
scenePhoto.addEventListener('pointercancel', stopDragging);

document.addEventListener('keydown', (event) => {
  if (!storyModal.hidden || !resultsModal.hidden || event.target.matches('input, textarea, select, button')) return;
  const keyDirections = {
    ArrowLeft: 'left', a: 'left', A: 'left',
    ArrowRight: 'right', d: 'right', D: 'right',
    ArrowUp: 'up', w: 'up', W: 'up',
    ArrowDown: 'down', s: 'down', S: 'down',
    '+': 'zoom-in', '=': 'zoom-in', '-': 'zoom-out', _: 'zoom-out', '0': 'reset'
  };
  const direction = keyDirections[event.key];
  if (direction) {
    event.preventDefault();
    moveView(direction);
  }
});

window.addEventListener('pagehide', () => recordRun('Abandoned'));

renderInventory();
applyLanguage();
renderRoom();
openStoryJournal();
