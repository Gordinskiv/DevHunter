const job1 = {
    id: 1,
    title: "Створити чат-бота",
    technology: "JavaScript",
    difficulty: "Початковий"
}
const job2 = {
    id: 2,
    title: "Розробка веб-сайту",
    technology: "HTML/CSS",
    difficulty: "Середній"
}
const job3 = {
    id: 3,
    title: "Створення мобільного додатку",
    technology: "React Native",
    difficulty: "Високий"
}
const job4 = {
    id: 4,
    title: "Розробка REST API",
    technology: "Node.js",
    difficulty: "Середній"
}
const job5 = {
    id: 5,
    title: "Аналіз даних",
    technology: "Python",
    difficulty: "Початковий"
}
const job6 = {
    id: 6,
    title: "Розробка гри",
    technology: "Unity",
    difficulty: "Високий"
}
const jobs = [job1, job2, job3, job4, job5, job6];

const searchForm = document.querySelector("#search-form");
const searchResults = document.querySelector(".search-results");

const jobList = document.querySelector(".job-list ul");

for (const job of jobs) {
    let isSaved = false;
    const jobListItem = document.createElement("li");
    jobListItem.dataset.difficulty = job.difficulty;
    jobListItem.dataset.technology = job.technology;
    jobListItem.classList.add("job-card");

    localStorage.getItem(`saved_${job.id}`) === "true" ? isSaved = true : isSaved = false;
    const saveButton = document.createElement("button");
    saveButton.textContent = isSaved ? "Прибрати збереження" : "Зберегти";
    if (isSaved){
        jobListItem.classList.add("saved");
    }
    saveButton.addEventListener("click", () => {
        isSaved = !isSaved;
        localStorage.setItem(`saved_${job.id}`, isSaved);
        if (isSaved) {
            saveButton.textContent = "Прибрати збереження";
            jobListItem.classList.add("saved");
        } else {
            saveButton.textContent = "Зберегти";
            jobListItem.classList.remove("saved");
        }
        applyFilters();
    });
    
    const jobTitle = document.createElement("h3");
    jobTitle.textContent = job.title;
    const jobTechnology = document.createElement("p");
    jobTechnology.textContent = `Технологія: ${job.technology}`;
    const jobDifficulty = document.createElement("p");
    jobDifficulty.textContent = `Складність: ${job.difficulty}`;
    jobListItem.append(jobTitle, jobTechnology, jobDifficulty, saveButton);
    jobList.append(jobListItem);
}

const uniqueTechnologies = [...new Set(jobs.map(job => job.technology))];

uniqueTechnologies.forEach(tech => {
    const option = document.createElement("option");
    option.value = tech;
    option.textContent = tech;
    document.getElementById("technology").appendChild(option);
});

function applyFilters() {
    const searchInput = document.getElementById("search").value.trim().toLowerCase();
    const jobListItems = document.querySelectorAll(".job-list li");

    const difficultyFilter = document.getElementById("difficulty").value;
    const technologyFilter = document.getElementById("technology").value;
    const onlySavedFilter = document.getElementById("only-saved").checked;

    let foundCount = 0;

    jobListItems.forEach((item) => {
        const jobTitle = item.textContent.toLowerCase();
        const jobDifficulty = item.dataset.difficulty;
        const jobTechnology = item.dataset.technology;
        
        const isSaved = item.classList.contains("saved");
        if (jobTitle.includes(searchInput) && (difficultyFilter === "" || jobDifficulty === difficultyFilter) && (technologyFilter === "" || jobTechnology === technologyFilter) && (!onlySavedFilter || isSaved)) {
            item.style.display = "list-item";
            foundCount++;
        } else {
            item.style.display = "none";
        }
    });
    console.log(`Знайдено ${foundCount} замовлень за запитом: "${searchInput}"`);

    if (foundCount === 0) {
        searchResults.textContent = "Нічого не знайдено. Спробуй інший запит.";
    } else {
        searchResults.textContent = `Знайдено ${foundCount} замовлень`;
    }
}

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    applyFilters();
});

const onlySavedCheckbox = document.getElementById("only-saved");
onlySavedCheckbox.addEventListener("change", applyFilters);

const resetButton = document.getElementById("reset-filters");

resetButton.addEventListener("click", () => {
    searchForm.reset();
    onlySavedCheckbox.checked = false;
    applyFilters();
});

applyFilters();