const url = "https://api.dictionaryapi.dev/api/v2/entries/en/";

const result = document.getElementById("result");
const sound = document.getElementById("sound");
const btn = document.getElementById("search-btn");

btn.addEventListener("click", () => {
  let inpWord = document.getElementById("inp-word").value.trim();

  // Check if input is empty
  if (!inpWord) {
    result.innerHTML = `<h3 class="error">Please enter a word</h3>`;
    return;
  }

  fetch(`${url}${inpWord}`)
    .then((response) => response.json())
    .then((data) => {
      console.log(data);

      // If word not found
      if (data.title) {
        result.innerHTML = `<h3 class="error">Couldn't find the word 😢</h3>`;
        return;
      }

      result.innerHTML = `
        <div class="word">
          <h3>${inpWord}</h3>
          <button onclick="playSound()">
            <i class="fa-solid fa-volume-high"></i>
          </button>
        </div>
        <div class="details">
          <p>${data[0].meanings[0].partOfSpeech}</p>
          <p>/${data[0].phonetic || ""}/</p>
        </div>
        <p class="word-meaning">
          ${data[0].meanings[0].definitions[0].definition}
        </p>
        <p class="word-example">
          ${data[0].meanings[0].definitions[0].example || "No example available"}
        </p>`;

      // Set pronunciation audio if available
      if (data[0].phonetics[0] && data[0].phonetics[0].audio) {
        sound.setAttribute("src", data[0].phonetics[0].audio);
      } else {
        sound.removeAttribute("src");
      }
    })
    .catch(() => {
      result.innerHTML = `<h3 class="error">⚠️ Something went wrong</h3>`;
    });
});

// ✅ Define playSound outside event listener
function playSound() {
  if (sound.src) {
    sound.play();
  } else {
    alert("No pronunciation available for this word 😔");
  }
}
