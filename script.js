
const btnFetch     = document.getElementById("btn-fetch");
const btnClear     = document.getElementById("btn-clear");
const dataContainer = document.getElementById("data-container");
const loadingEl    = document.getElementById("loading");
const errorBox     = document.getElementById("error-box");
const errorMsg     = document.getElementById("error-msg");
const statsEl      = document.getElementById("stats");
const statCount    = document.getElementById("stat-count");
const statTime     = document.getElementById("stat-time");

const API_URL = "https://jsonplaceholder.typicode.com/users";

btnFetch.addEventListener("click", fetchUsers);
btnClear.addEventListener("click", clearData);


async function fetchUsers() {
  showLoading(true);
  hideError();
  clearData(false);

  const startTime = Date.now();

  try {
    // Step 4.2: Fetch data from public API
    const response = await fetch(API_URL);

    // Handle HTTP errors (e.g. 404, 500)
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    // Step 4.3: Convert response to JSON
    const users = await response.json();

    const elapsed = Date.now() - startTime;

    // Step 5.1: Display data
    displayUsers(users, elapsed);

  } catch (err) {
    // Step 5.2: Handle errors
    showError(err.message);
  } finally {
    showLoading(false);
  }
}


function displayUsers(users, elapsed) {
  // Stats bar
  statCount.setAttribute("data-label", "Users:");
  statCount.textContent = users.length;
  statTime.setAttribute("data-label", "Loaded in:");
  statTime.textContent = `${elapsed}ms`;
  statsEl.classList.remove("hidden");

  // Build a card for each user
  users.forEach((user, index) => {
    const card = document.createElement("div");
    card.className = "user-card";
    card.style.animationDelay = `${index * 40}ms`;

    // Avatar initials
    const initials = user.name
      .split(" ")
      .slice(0, 2)
      .map(n => n[0])
      .join("");

    card.innerHTML = `
      <div class="card-top">
        <div class="avatar">${initials}</div>
        <div>
          <div class="card-name">${user.name}</div>
          <div class="card-username">@${user.username}</div>
        </div>
      </div>
      <div class="card-row">
        <span class="card-label">EMAIL</span>
        <span class="card-val">
          <a href="mailto:${user.email}">${user.email}</a>
        </span>
      </div>
      <div class="card-row">
        <span class="card-label">PHONE</span>
        <span class="card-val">${user.phone}</span>
      </div>
      <div class="card-row">
        <span class="card-label">WEB</span>
        <span class="card-val">
          <a href="https://${user.website}" target="_blank" rel="noopener">
            ${user.website}
          </a>
        </span>
      </div>
      <div class="card-row">
        <span class="card-label">CITY</span>
        <span class="card-val">${user.address.city}</span>
      </div>
      <div class="card-row">
        <span class="card-label">CO.</span>
        <span class="card-val">${user.company.name}</span>
      </div>
    `;

    dataContainer.appendChild(card);
  });

  btnClear.disabled = false;
  btnFetch.disabled = true;
}

function showLoading(show) {
  loadingEl.classList.toggle("hidden", !show);
  btnFetch.disabled = show;
}


function showError(message) {
  errorMsg.textContent = `⚠ Error: ${message}`;
  errorBox.classList.remove("hidden");
}

function hideError() {
  errorBox.classList.add("hidden");
  errorMsg.textContent = "";
}


function clearData(resetBtn = true) {
  dataContainer.innerHTML = "";
  statsEl.classList.add("hidden");
  hideError();
  if (resetBtn) {
    btnFetch.disabled = false;
    btnClear.disabled = true;
  }
}