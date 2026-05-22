let countriesData = [];
let sortMethod = "";

// Sélections DOM
const inputSearch = document.getElementById("inputSearch");
const inputRange = document.getElementById("inputRange");
const rangeValue = document.getElementById("rangeValue");

const minToMax = document.getElementById("minToMax");
const maxToMin = document.getElementById("maxToMin");
const alpha = document.getElementById("alpha");

// Fetch les données

async function fetchCountries(search) {
  try {
    const res = await fetch(
      `https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital`,
    );

    // Transforme en JSON

    const data = await res.json();

    // Passer les données à une variable

    countriesData = data;

    displayCountries(countriesData);
  } catch (error) {
    console.error(error);
  }
}

// Fonction d'affichage
function displayCountries(countries) {
  const container = document.querySelector(".countries-container");

  // FILTER
  let filteredCountries = countries.filter((country) =>
    country.name?.common
      ?.toLowerCase()
      .includes(inputSearch.value.toLowerCase()),
  );

  // SORT
  if (sortMethod === "minToMax") {
    filteredCountries.sort((a, b) => a.population - b.population);
  }

  if (sortMethod === "maxToMin") {
    filteredCountries.sort((a, b) => b.population - a.population);
  }

  if (sortMethod === "alpha") {
    filteredCountries.sort((a, b) =>
      a.name?.common.localeCompare(b.name.common),
    );
  }

  // SLICE
  filteredCountries = filteredCountries.slice(0, inputRange.value);

  // Affichage
  container.innerHTML = filteredCountries
    .map((country) => {
      return `
        <div class="card">
        
          <img src="${country.flags.png}" alt="drapeau${country.name.common}" />  
          
          <h2>${country.name.common}</h2>
          
          <p>Population : ${country.population.toLocaleString()}</p>
          
          <p>Région : ${country.region}</p>
          
          <p>Capitale : ${country.capital?.[0] || "Aucune"}</p>
        </div>
      `;
    })
    .join("");
}

fetchCountries();

// SEARCH
inputSearch.addEventListener("input", () => {
  displayCountries(countriesData);
});

// RANGE
inputRange.addEventListener("input", () => {
  rangeValue.textContent = inputRange.value;
  displayCountries(countriesData);
});

// TRI CROISSANT
minToMax.addEventListener("click", () => {
  sortMethod = "minToMax";
  displayCountries(countriesData);
});

// TRI DÉCROISSANT
maxToMin.addEventListener("click", () => {
  sortMethod = "maxToMin";
  displayCountries(countriesData);
});

// TRI ALPHABÉTIQUE
alpha.addEventListener("click", () => {
  sortMethod = "alpha";
  displayCountries(countriesData);
});
