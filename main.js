let from = document.querySelector(".from");
let to = document.querySelector(".to");
let text = document.querySelector(".text");
let translation = document.querySelector(".translation");
let translate = document.querySelector(".translate");

let tranlatefunction = async () => {
  const url =
    "https://google-translate113.p.rapidapi.com/api/v1/translator/text";
  const options = {
    method: "POST",
    headers: {
      "x-rapidapi-key": "07041ed6e5mshbf971042cd9516cp171e9djsn669473a82311",
      "x-rapidapi-host": "google-translate113.p.rapidapi.com",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: from.value,
      to: to.value,
      text: text.value,
    }),
  };

  try {
    const response = await fetch(url, options);
    const result = await response.json();
    translation.textContent = result.trans;
  } catch (error) {
    console.error(error);
  }
};
translate.addEventListener("click", () => {
  tranlatefunction();
});
