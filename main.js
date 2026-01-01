calcBtn.onclick = function (e) {
  e.preventDefault();

  const start = document.querySelector('input[name="start-choice"]:checked');
  const end = document.querySelector('input[name="end-choice"]:checked');
  if (!start || !end) return;

  let percent = 0;
  let level = "No Traffic 🟢";

  if (start.value !== end.value) {
    percent = Math.floor(Math.random() * 81) + 10;

    if (percent <= 30) level = "Low 🟢";
    else if (percent <= 60) level = "Medium 🟡";
    else level = "High 🔴";
  }

  trafficBox.innerHTML = `${percent}% — ${level}`;
};
