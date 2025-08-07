const quote = document.getElementById("quote");
const author = document.getElementById("author");
const api_url = "https://api.api-ninjas.com/v1/quotes";
const api_key = "s8y4jMSwfJrRHgPWKADC3A==lUHsOZYXaodavIpj";

async function getQuote(url, key) {
  const respone = await fetch(url, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "X-Api-Key": key,
    },
  });
  const data = await respone.json();
  console.log(data);
  quote.innerHTML = data[0].quote;
  author.innerHTML = `--- ${data[0].author} `;
}
document.getElementById("quote-btn").addEventListener("click", () => {
  getQuote(api_url, api_key);
});
