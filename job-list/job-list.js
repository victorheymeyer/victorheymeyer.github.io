// Shared by every page in /job-list/.
// Date sort (newest first by default) and metro filter. The filter shows once there are two or more metros.
(function () {
  const body = document.querySelector(".job-list tbody");
  const rows = Array.from(body.rows);
  const select = document.getElementById("metro");
  const sortBtn = document.getElementById("sortDate");
  let newestFirst = true;

  const metros = Array.from(new Set(rows.map((r) => r.dataset.metro))).sort();
  metros.forEach((m) => select.add(new Option(m, m)));
  document.getElementById("metroFilter").hidden = metros.length < 2;

  function sortRows() {
    const dir = newestFirst ? -1 : 1;
    rows.sort((a, b) => dir * a.dataset.date.localeCompare(b.dataset.date) || a.dataset.metro.localeCompare(b.dataset.metro));
    rows.forEach((r) => body.appendChild(r));
    sortBtn.parentElement.setAttribute("aria-sort", newestFirst ? "descending" : "ascending");
    sortBtn.querySelector("span").textContent = newestFirst ? "\u25BC" : "\u25B2";
  }
  sortBtn.addEventListener("click", () => { newestFirst = !newestFirst; sortRows(); });
  select.addEventListener("change", () => rows.forEach((r) => { r.hidden = select.value !== "" && r.dataset.metro !== select.value; }));
  sortRows();
})();
