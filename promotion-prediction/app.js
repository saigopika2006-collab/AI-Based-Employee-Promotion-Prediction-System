// ============================================
// AI Promotion Prediction System - Flask API
// ============================================

function getVal(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : "";
}

async function runPrediction() {
  const name = getVal("emp-name") || "Employee";
  const dept = getVal("emp-dept");
  const role = getVal("emp-role");
  const years = getVal("emp-years");
  const perf = getVal("perf");
  const training = getVal("training");
  const kpi = getVal("kpi");
  const projects = getVal("projects");
  const leadership = getVal("leadership");
  const teamwork = getVal("teamwork");
  const innovation = getVal("innovation");
  const awards = getVal("awards") || "0";

  const btn = document.getElementById("predict-btn");
  const resultDiv = document.getElementById("result");

  btn.disabled = true;
  btn.innerHTML = "Analyzing...";
  resultDiv.innerHTML = "";

  try {
    const response = await fetch(
      "http://127.0.0.1:5000/api/predict",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: name,
          department: dept || "Engineering",
          role: role,

          age: 30,
          years_in_company: Number(years) || 2,
          years_since_last_promotion: 1,

          performance_rating: Number(perf) || 3,
          manager_rating: 3,

          kpi_achievement_pct: Number(kpi) || 80,
          training_sessions: Number(training) || 5,
          projects_led: Number(projects) || 2,

          awards: Number(awards) || 0,
          certifications: 0,

          attendance_rate_pct: 95,
          overtime_hours_monthly: 8,

          education: "Bachelor's",

          leadership: leadership || "Developing",
          teamwork: teamwork || "Developing",
          innovation: innovation || "Developing"
        })
      }
    );

    if (!response.ok) {
      throw new Error(`Server Error: ${response.status}`);
    }

    const data = await response.json();

    renderResult({
      score: data.score_pct,
      likelihood: data.likelihood,
      verdict: `Promotion probability is ${data.score_pct}%`,
      strengths: [
        "Strong performance metrics",
        "Good training participation",
        "Positive contribution to projects"
      ],
      improvements: [
        "Increase KPI achievement",
        "Develop additional leadership skills"
      ],
      timeline: "6 - 12 months",
      summary:
        `The machine learning model predicts a ${data.score_pct}% chance of promotion. ` +
        `Current likelihood category is ${data.likelihood}.`
    }, name, role, dept);

  } catch (err) {
    console.error(err);

    resultDiv.innerHTML = `
      <div class="error-box">
        <strong>Error:</strong> ${err.message}<br>
        <small>Could not connect to Flask backend.</small>
      </div>
    `;
  }

  btn.disabled = false;
  btn.innerHTML = "Predict Again";
}

function renderResult(r, name, role, dept) {

  const resultDiv = document.getElementById("result");

  const scoreClass =
    r.likelihood === "High"
      ? "score-high"
      : r.likelihood === "Medium"
      ? "score-medium"
      : "score-low";

  const badgeClass =
    r.likelihood === "High"
      ? "badge-high"
      : r.likelihood === "Medium"
      ? "badge-medium"
      : "badge-low";

  const roleStr = [role, dept].filter(Boolean).join(" · ");

  resultDiv.innerHTML = `
    <div class="result-card">

      <div class="result-header">

        <div class="score-circle ${scoreClass}">
          ${r.score}%
        </div>

        <div>
          <div class="result-name">${name}</div>

          ${
            roleStr
              ? `<div class="result-sub">${roleStr}</div>`
              : ""
          }

          <span class="badge ${badgeClass}">
            ${r.likelihood} Likelihood
          </span>
        </div>

      </div>

      <div class="verdict">
        ${r.verdict}
      </div>

      <br>

      <div>
        <strong>Recommended Timeline:</strong>
        ${r.timeline}
      </div>

      <br>

      <div>
        <strong>Strengths</strong>
        <ul>
          ${r.strengths.map(s => `<li>${s}</li>`).join("")}
        </ul>
      </div>

      <div>
        <strong>Areas to Improve</strong>
        <ul>
          ${r.improvements.map(s => `<li>${s}</li>`).join("")}
        </ul>
      </div>

      <div class="analysis-text">
        ${r.summary}
      </div>

    </div>
  `;
}