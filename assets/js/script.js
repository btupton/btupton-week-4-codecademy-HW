// Flash Card — Hogwarts House Theme Version
(function () {
  'use strict';

  // --- Hogwarts House Themes ---
  const houseThemes = ['theme-gryffindor', 'theme-slytherin', 'theme-ravenclaw', 'theme-hufflepuff'];
  let currentThemeIndex = 0;

  // Apply theme to the <body>
  function applyTheme() {
    document.body.classList.remove(...houseThemes);
    document.body.classList.add(houseThemes[currentThemeIndex]);
  }

  // Cycle themes each time user clicks next/prev
  function nextTheme() {
    currentThemeIndex = (currentThemeIndex + 1) % houseThemes.length;
    applyTheme();
  }

  function prevTheme() {
    currentThemeIndex = (currentThemeIndex - 1 + houseThemes.length) % houseThemes.length;
    applyTheme();
  }

  // --- Flashcard Data ---
  var cards = [
    { front: "What is the name of the potion that allows a person to disguise themselves as someone else?", back: "Polyjuice Potion" },
    { front: "What creature is Aragog?", back: "An Acromantula (a giant talking spider)" },
    { front: "What is the incantation to summon the Dark Mark?", back: "Morsemordre" },
    { front: "What is the name of Voldemort's mother?", back: "Merope Gaunt" },
    { front: "Who was the Half-Blood Prince?", back: "Severus Snape" },
    { front: "What 3 elements make up the symbol for the Deathly Hallows?", back: "The Elder Wand, Resurrection Stone, and Invisibility Cloak" },
    { front: "What did the inscription say on the Golden Snitch left to Harry Potter after Dumbledore's death?", back: "I open at the close" },
    { front: "What is Dumbledore's full name?", back: "Albus Percival Wulfric Brian Dumbledore" },
    { front: "What is the name of the invisible beast (only seen by those who have witnessed death) that pulls the Hogwarts carriages?", back: "Thestral" },
    { front: "Which 2 artifacts were left by Godric Gryffindor that played significant roles in the books?", back: "The Sorting Hat & The Sword of Gryffindor" },
    { front: "What rare ability did Harry Potter, Voldemort, and Salazar Slytherin all share?", back: "The ability to talk to snakes (Parseltongue)" },
    { front: "What relic, originally belonging to Rowena Ravenclaw, later became a Horcrux?", back: "The Lost Diadem of Ravenclaw" },
    { front: "Which famous Hufflepuff authored the book 'Fantastic Beasts and Where to Find Them'?", back: "Newt Scamander" },
    { front: "What position does Harry play on his Quidditch team?", back: "Seeker" },
    { front: "What is the name of the Weasleys’ house?", back: "The Burrow" },
    { front: "Who gives Harry his first broomstick?", back: "Professor McGonagall" },
    { front: "What is the name of the room that appears when someone is in great need?", back: "The Room of Requirement" },
    { front: "What does Felix Felicis do for the drinker?", back: "It gives the drinker good luck" },
    { front: "Who was the headmaster of Hogwarts before Dumbledore?", back: "Armando Dippet" },
    { front: "What is the core of Harry Potter’s wand?", back: "Phoenix feather" },
    { front: "Who teaches Herbology at Hogwarts?", back: "Professor Sprout" },
    { front: "What is the name of Hagrid’s giant half-brother?", back: "Grawp" },
    { front: "What spell is used to conjure a Patronus?", back: "Expecto Patronum" },
    { front: "Who kills Bellatrix Lestrange during the Battle of Hogwarts?", back: "Molly Weasley" },
    { front: "What is the name of the Black family’s house-elf?", back: "Kreacher" },
    { front: "Who was the original master of the Elder Wand before Dumbledore?", back: "Gellert Grindelwald" },
    { front: "What potion forces the drinker to tell the truth?", back: "Veritaserum" },
    { front: "What is the name of Voldemort’s snake companion?", back: "Nagini" },
    { front: "What spell is used to repair broken objects?", back: "Reparo" },
    { front: "Who replaced Cornelius Fudge as Minister for Magic?", back: "Rufus Scrimgeour" },
    { front: "What magical object shows the viewer their deepest desire?", back: "The Mirror of Erised" },
    { front: "What position did James Potter play on the Gryffindor Quidditch team?", back: "Chaser" },
    { front: "What magical creature guards the entrance to the Chamber of Secrets?", back: "The Basilisk" },
    { front: "What magical device did Hermione use in her third year to attend multiple classes at once?", back: "A Time-Turner" },
    { front: "What creature does Dumbledore have as a pet and companion?", back: "A phoenix named Fawkes" }


  ];

  // --- State ---
  var current = 0;
  var showingFront = true;

  // Create a randomized order of card indexes (0 → cards.length-1)
  var order = shuffle([...Array(cards.length).keys()]);
  var completedRounds = 0; // optional tracker if you want to show how many full passes you've done

  // --- Shuffle helper ---
  function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  // --- Elements ---
  var flashcardEl = document.getElementById('flashcard');
  var cardTextEl = document.getElementById('card-text');
  var prevBtn = document.getElementById('prev-btn');
  var nextBtn = document.getElementById('next-btn');
  var flipBtn = document.getElementById('flip-btn');
  var counterEl = document.getElementById('counter');

    // Optional UI
  var counterEl = document.getElementById('counter');
  var progressBarEl = document.getElementById('progress-bar');
  var percentLabelEl = document.getElementById('percent-label');
  var sideBadgeEl = document.getElementById('side-badge');

  

 // --- Render function (front/back text + basic counter) ---
  function render() {
  var c = cards[order[current]];
    cardTextEl.textContent = showingFront ? c.front : c.back;

    // Counter is implemented so you can see effect of prev/next
    if (counterEl) {
      counterEl.textContent = (current + 1) + ' of ' + cards.length;
    }

    // TODO: Update progress width (percent complete)
  let percentComplete = ((current + 1) / cards.length) * 100;
  if (progressBarEl) {
  progressBarEl.style.width = percentComplete + '%';
}
if (percentLabelEl) {
  percentLabelEl.textContent = Math.round(percentComplete) + '%';
} 
  
    // TODO: Update side badge to "Front" / "Back"
  if (showingFront === true) {
    sideBadgeEl.textContent = 'Front';// do something when front
  } else {
    sideBadgeEl.textContent = 'Back'; // do something when back
  }
    }

   // --- Prev/Next: fully implemented with wrap-around ---
  function goNext() {
    current++;
    if (current >= cards.length) {
      current = 0;
      order = shuffle(order); // reshuffle for next round
      completedRounds++;
    }
    showingFront = true;
    render();
  }

  function goPrev() {
    current--;
    if (current < 0) {
      current = cards.length - 1;
    }
    showingFront = true;
    render();
  }


  // --- Events: Prev/Next wired for students to build on ---
  nextBtn.addEventListener('click', function () {
    goNext();
    nextTheme(); // 🎨 changes house colors forward
  });

  prevBtn.addEventListener('click', function () {
    goPrev();
    prevTheme(); // 🎨 changes house colors backward
  });
  // TODO: Flip behavior (click card or Flip button to toggle front/back)
  flipBtn.addEventListener('click', function () {
    showingFront = !showingFront;
    render();
  })

  flashcardEl.addEventListener('click', function () {
    showingFront = !showingFront;
    render();
  })

  // TODO: Keyboard shortcuts: ArrowRight = next, ArrowLeft = prev, Space/Enter = flip
document.addEventListener('keydown', function (event) {
  if (event.key === 'ArrowRight') {
    goNext();
    nextTheme();
  } else if (event.key === 'ArrowLeft') {
    goPrev();
    prevTheme();
  } else if (event.key === ' ' || event.key === 'Enter') {
    flashcardEl.classList.toggle('flipped');
    render();
  }
});


  // Initial render
  applyTheme(); // 🪄 start with Gryffindor
  render();
})();