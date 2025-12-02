import './style.css'
import javascriptLogo from './javascript.svg'
import viteLogo from '/vite.svg'
import { setupCounter } from './counter.js'







const triviaQuestions = [
  // --- Science (10) ---
  { id: 1, genre: "Science", question: "What planet is known as the Red Planet?", options: ["Mars", "Venus", "Jupiter", "Mercury"], answer: "Mars" },
  { id: 2, genre: "Science", question: "What gas do plants absorb from the atmosphere?", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], answer: "Carbon dioxide" },
  { id: 3, genre: "Science", question: "What part of the cell contains genetic material?", options: ["Nucleus", "Mitochondria", "Ribosome", "Cytoplasm"], answer: "Nucleus" },
  { id: 4, genre: "Science", question: "What is the chemical symbol for water?", options: ["O2", "H2O", "CO2", "NaCl"], answer: "H2O" },
  { id: 5, genre: "Science", question: "What force keeps us anchored to Earth?", options: ["Magnetism", "Gravity", "Inertia", "Friction"], answer: "Gravity" },
  { id: 6, genre: "Science", question: "What is the hardest natural substance on Earth?", options: ["Diamond", "Quartz", "Gold", "Iron"], answer: "Diamond" },
  { id: 7, genre: "Science", question: "How many bones are in the adult human body?", options: ["198", "200", "206", "212"], answer: "206" },
  { id: 8, genre: "Science", question: "What gas do humans exhale?", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], answer: "Carbon dioxide" },
  { id: 9, genre: "Science", question: "What is the nearest star to Earth?", options: ["Alpha Centauri", "Betelgeuse", "The Sun", "Sirius"], answer: "The Sun" },
  { id: 10, genre: "Science", question: "What organ pumps blood throughout the body?", options: ["Brain", "Lungs", "Heart", "Liver"], answer: "Heart" },

  // --- History (10) ---
  { id: 11, genre: "History", question: "Who was the first President of the United States?", options: ["Abraham Lincoln", "George Washington", "Thomas Jefferson", "John Adams"], answer: "George Washington" },
  { id: 12, genre: "History", question: "In what year did World War II end?", options: ["1940", "1945", "1939", "1950"], answer: "1945" },
  { id: 13, genre: "History", question: "Who was known as the Maid of Orléans?", options: ["Cleopatra", "Joan of Arc", "Marie Antoinette", "Queen Elizabeth I"], answer: "Joan of Arc" },
  { id: 14, genre: "History", question: "What ancient civilization built the pyramids?", options: ["Romans", "Greeks", "Egyptians", "Mayans"], answer: "Egyptians" },
  { id: 15, genre: "History", question: "Who discovered America in 1492?", options: ["Ferdinand Magellan", "Christopher Columbus", "Vasco da Gama", "Marco Polo"], answer: "Christopher Columbus" },
  { id: 16, genre: "History", question: "Which wall divided Berlin during the Cold War?", options: ["Berlin Wall", "Iron Curtain", "Great Wall", "Wall of Europe"], answer: "Berlin Wall" },
  { id: 17, genre: "History", question: "Who wrote the Declaration of Independence?", options: ["Benjamin Franklin", "Thomas Jefferson", "John Adams", "James Madison"], answer: "Thomas Jefferson" },
  { id: 18, genre: "History", question: "What empire was ruled by Julius Caesar?", options: ["Greek Empire", "Roman Empire", "Persian Empire", "Ottoman Empire"], answer: "Roman Empire" },
  { id: 19, genre: "History", question: "Which ship sank in 1912 after hitting an iceberg?", options: ["Lusitania", "Titanic", "Britannic", "Endurance"], answer: "Titanic" },
  { id: 20, genre: "History", question: "Who was the British Prime Minister during most of World War II?", options: ["Neville Chamberlain", "Winston Churchill", "Clement Attlee", "Margaret Thatcher"], answer: "Winston Churchill" },

  // --- Geography (10) ---
  { id: 21, genre: "Geography", question: "What is the largest ocean on Earth?", options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"], answer: "Pacific Ocean" },
  { id: 22, genre: "Geography", question: "Which continent is the Sahara Desert located on?", options: ["Asia", "Africa", "Australia", "North America"], answer: "Africa" },
  { id: 23, genre: "Geography", question: "What is the capital of Japan?", options: ["Kyoto", "Osaka", "Tokyo", "Nagoya"], answer: "Tokyo" },
  { id: 24, genre: "Geography", question: "What river runs through Egypt?", options: ["Amazon", "Nile", "Tigris", "Danube"], answer: "Nile" },
  { id: 25, genre: "Geography", question: "What is the largest country in the world by area?", options: ["China", "Russia", "Canada", "United States"], answer: "Russia" },
  { id: 26, genre: "Geography", question: "What mountain range separates Europe and Asia?", options: ["Andes", "Himalayas", "Ural Mountains", "Rockies"], answer: "Ural Mountains" },
  { id: 27, genre: "Geography", question: "Which U.S. state has the Grand Canyon?", options: ["California", "Arizona", "Nevada", "Utah"], answer: "Arizona" },
  { id: 28, genre: "Geography", question: "What is the smallest country in the world?", options: ["Monaco", "San Marino", "Vatican City", "Liechtenstein"], answer: "Vatican City" },
  { id: 29, genre: "Geography", question: "What is the capital city of Australia?", options: ["Sydney", "Melbourne", "Canberra", "Perth"], answer: "Canberra" },
  { id: 30, genre: "Geography", question: "Which country is both in Europe and Asia?", options: ["Russia", "Turkey", "Kazakhstan", "Georgia"], answer: "Turkey" },

  // --- Entertainment (10) ---
  { id: 31, genre: "Entertainment", question: "Who played Iron Man in the Marvel Cinematic Universe?", options: ["Chris Evans", "Robert Downey Jr.", "Chris Hemsworth", "Mark Ruffalo"], answer: "Robert Downey Jr." },
  { id: 32, genre: "Entertainment", question: "Which movie features the song 'Let It Go'?", options: ["Moana", "Frozen", "Tangled", "Encanto"], answer: "Frozen" },
  { id: 33, genre: "Entertainment", question: "Who directed 'Jurassic Park'?", options: ["James Cameron", "Steven Spielberg", "George Lucas", "Ridley Scott"], answer: "Steven Spielberg" },
  { id: 34, genre: "Entertainment", question: "What is the name of the wizarding school in Harry Potter?", options: ["Beauxbatons", "Durmstrang", "Hogwarts", "Ilvermorny"], answer: "Hogwarts" },
  { id: 35, genre: "Entertainment", question: "Which band released the album 'Abbey Road'?", options: ["The Rolling Stones", "The Beatles", "Queen", "The Who"], answer: "The Beatles" },
  { id: 36, genre: "Entertainment", question: "Who won the first American Idol competition?", options: ["Carrie Underwood", "Kelly Clarkson", "Jennifer Hudson", "Fantasia Barrino"], answer: "Kelly Clarkson" },
  { id: 37, genre: "Entertainment", question: "What is the highest-grossing film of all time (as of 2025)?", options: ["Avengers: Endgame", "Avatar", "Titanic", "Star Wars: The Force Awakens"], answer: "Avatar" },
  { id: 38, genre: "Entertainment", question: "Which TV show features the character Walter White?", options: ["Breaking Bad", "The Sopranos", "Better Call Saul", "Mad Men"], answer: "Breaking Bad" },
  { id: 39, genre: "Entertainment", question: "Who is the voice of Woody in 'Toy Story'?", options: ["Tom Hanks", "Tim Allen", "Billy Crystal", "John Goodman"], answer: "Tom Hanks" },
  { id: 40, genre: "Entertainment", question: "What year was the first Star Wars movie released?", options: ["1975", "1977", "1980", "1983"], answer: "1977" },

  // --- Sports (10) ---
  { id: 41, genre: "Sports", question: "How many players are on a soccer team on the field?", options: ["9", "10", "11", "12"], answer: "11" },
  { id: 42, genre: "Sports", question: "Which country hosts the Wimbledon tennis tournament?", options: ["France", "United Kingdom", "Australia", "United States"], answer: "United Kingdom" },
  { id: 43, genre: "Sports", question: "In what sport would you perform a slam dunk?", options: ["Basketball", "Volleyball", "Football", "Baseball"], answer: "Basketball" },
  { id: 44, genre: "Sports", question: "Which sport uses a puck instead of a ball?", options: ["Ice hockey", "Cricket", "Lacrosse", "Rugby"], answer: "Ice hockey" },
  { id: 45, genre: "Sports", question: "Who has won the most Olympic gold medals?", options: ["Usain Bolt", "Michael Phelps", "Simone Biles", "Carl Lewis"], answer: "Michael Phelps" },
  { id: 46, genre: "Sports", question: "What sport is known as the 'king of sports'?", options: ["Basketball", "Soccer", "Baseball", "Tennis"], answer: "Soccer" },
  { id: 47, genre: "Sports", question: "In baseball, how many bases are there?", options: ["3", "4", "5", "6"], answer: "4" },
  { id: 48, genre: "Sports", question: "What country won the first FIFA World Cup?", options: ["Brazil", "Argentina", "Uruguay", "Italy"], answer: "Uruguay" },
  { id: 49, genre: "Sports", question: "What is the national sport of Japan?", options: ["Karate", "Baseball", "Sumo wrestling", "Judo"], answer: "Sumo wrestling" },
  { id: 50, genre: "Sports", question: "How many holes are there in a standard round of golf?", options: ["9", "12", "18", "24"], answer: "18" }
];

const scienceBtn = document.querySelector('.ScienceBtn')
const historyBtn = document.querySelector('.HistoryBtn')
const geographyBtn = document.querySelector('.GeographyBtn')
const entertainmentBtn = document.querySelector('.EntertainmentBtn')
const sportsBtn = document.querySelector('.SportsBtn')
const output = document.querySelector('.app')
let currentIndex= 0

function displayQuestion(triviaQuestions) {
  scienceBtn.addEventListener('click', () => {
    output.innerHTML = "";     

    triviaQuestions.forEach(element => {
      if (element.genre === "Science") {
        const DomSelectors = `
            ${element.genre}
            ${element.question}
            ${element.options}
        `;
        output.insertAdjacentHTML("beforeend", DomSelectors);
      }
    });
  });

  historyBtn.addEventListener('click', () => {
    output.innerHTML = "";     

    triviaQuestions.forEach(element => {
      if (element.genre === "History") {
        const DomSelectors = `
            ${element.genre}
            ${element.question}
            ${element.options}
        `;
        output.insertAdjacentHTML("beforeend", DomSelectors);
      }
    });
  });

    geographyBtn.addEventListener('click', () => {
    output.innerHTML = "";     

    triviaQuestions.forEach(element => {
      if (element.genre === "Geography") {
        const DomSelectors = `
            ${element.genre}
            ${element.question}
            ${element.options}
        `;
        output.insertAdjacentHTML("beforeend", DomSelectors);
      }
    });
  });

      entertainmentBtn.addEventListener('click', () => {
    output.innerHTML = "";     

    triviaQuestions.forEach(element => {
      if (element.genre === "Entertainment") {
        const DomSelectors = `
            ${element.genre}
            ${element.question}
            ${element.options}
        `;
        output.insertAdjacentHTML("beforeend", DomSelectors);
      }
    });
  });
        sportsBtn.addEventListener('click', () => {
    output.innerHTML = "";     

    triviaQuestions.forEach(element => {
      if (element.genre === "Sports") {
        const DomSelectors = `
            ${element.genre}
            ${element.question}
            ${element.options}
        `;
        output.insertAdjacentHTML("beforeend", DomSelectors);
      }
    });
  });


}

displayQuestion(triviaQuestions);



const uInput = document.querySelector('.answer')
const submitBtn = document.querySelector(".Submit")
const form = document.querySelector(".user")
const answers = []


function submitA(triviaQuestions){
  //display the first question


}

//display the question and options

