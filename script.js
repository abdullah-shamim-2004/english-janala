const loadLessons = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((json) => displaylesson(json.data));
};

const loadLevelWords = (id) => {
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {

      displayLevelWords(data.data);
    });
};
// create word container
const displayLevelWords = (words) => {
  const wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML = "";

  // {
  //     "id": 5,
  //     "level": 1,
  //     "word": "Eager",
  //     "meaning": "আগ্রহী",
  //     "pronunciation": "ইগার"
  // }

  for (let word of words) {
    console.log(word);
    const card = document.createElement("div");
    card.innerHTML = `<div
        class="bg-slate-100 rounded-xl shadow-sm text-center py-10 px-5 space-y-4"
      >
        <h2 class="text-2xl font-bold">${word.word}</h2>
        <p class="font-semibold">Meaning /Pronounciation</p>
        <div class="text-2xl font-medium font-bangla">"${word.meaning} / ${word.pronunciation}"</div>
        <div class="flex justify-between items-center">
          <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]">
            <i class="fa-solid fa-circle-info"></i>
          </button>
          <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]">
            <i class="fa-solid fa-volume-high"></i>
          </button>
        </div>
      </div>`;
    wordContainer.append(card);
  }
};

//Create level
const displaylesson = (lessons) => {
  //Get the container and empty it
  const levelContainer = document.getElementById("level-container");
  // levelContainer.innerHTML = "";
  // Get into every lesson with for loop
  for (let lesson of lessons) {
    //create element
    const btnDiv = document.createElement("div");
    btnDiv.innerHTML = ` 
                  <button  onclick = "loadLevelWords(${lesson.level_no})"  class="btn btn-outline btn-primary"
                  ><i class="fa-solid fa-book-open"></i>Lesson-${lesson.level_no}</button>`;
    // append into container
    levelContainer.append(btnDiv);
  }
};
loadLessons();
