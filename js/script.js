console.log("App loaded");

const btn = document.querySelector("#searchBtn");

if (btn) {
  btn.addEventListener("click", () => {
    const value = document.querySelector("#search").value;
    const results = document.querySelector("#results");

    results.innerHTML = `
      <div class="col-12 card p-3">
        You searched for: ${value}
      </div>
    `;
  });
}