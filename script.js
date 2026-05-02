const averageData = {
  "2014": { english: 31.31, japanese: 29.70, nihonshi: 21.56, sekaishi: 30.95 },
  "2015": { english: 22.25, japanese: 25.90, nihonshi: 22.66, sekaishi: 33.00 },
  "2016": { english: 26.85, japanese: 28.42, nihonshi: 24.35, seikei: 22.62 },
  "2017": { english: 27.22, japanese: 27.11, nihonshi: 25.83, sekaishi: 25.87 },
  "2018": { english: 27.72, japanese: 27.87, nihonshi: 29.56, sekaishi: 34.32 },
  "2019": { english: 30.90, japanese: 30.85, nihonshi: 25.70, sekaishi: 31.44 },
  "2020": { english: 31.90, japanese: 27.84, nihonshi: 30.21, sekaishi: 32.31, seikei: 25.82 },
  "2021": { english: 31.53, japanese: 33.85, nihonshi: 25.98, sekaishi: 34.50 }
};

const passLineData = {
  "教育学専攻-教育学専修": {
    "2014": 89.500, "2015": 93.450, "2016": 91.450, "2017": 95.950, "2018": 98.495,
    "2019": 95.913, "2020": 94.623, "2021": 97.688, "2022": 95.160, "2023": 93.682, "2024": 95.342
  },
  "教育学専攻-生涯教育学専修": {
    "2014": 91.500, "2015": 91.950, "2016": 88.450, "2017": 93.950, "2018": 94.495,
    "2019": 92.224, "2020": 94.882, "2021": 93.818, "2022": 96.741, "2023": 90.002, "2024": 96.675
  },
  "教育学専攻-教育心理学専修": {
    "2014": 93.500, "2015": 92.950, "2016": 92.450, "2017": 97.450, "2018": 96.745,
    "2019": 100.304, "2020": 98.202, "2021": 95.653, "2022": 95.679, "2023": 94.023, "2024": 96.251
  },
  "初等教育学専攻": {
    "2014": 93.500, "2015": 89.450, "2016": 94.450, "2017": 90.450, "2018": 91.745,
    "2019": 94.254, "2020": 91.746, "2021": 92.096, "2022": 93.047, "2023": 92.795, "2024": 93.554
  },
  "国語国文学科": {
    "2014": 104.500, "2015": 104.950, "2016": 104.950, "2017": 109.450, "2018": 112.245,
    "2019": 108.371, "2020": 108.651, "2021": 107.224, "2022": 106.903, "2023": 106.451, "2024": 104.915
  },
  "英語英文学科": {
    "2014": 106.500, "2015": 106.450, "2016": 108.950, "2017": 110.450, "2018": 113.245,
    "2019": 109.548, "2020": 109.081, "2021": 110.955, "2022": 110.163, "2023": 107.858, "2024": 104.488
  },
  "社会科-地理歴史専修": {
    "2014": 93.500, "2015": 93.450, "2016": 95.950, "2017": 95.950, "2018": 98.745,
    "2019": 98.178, "2020": 97.133, "2021": 97.496, "2022": 97.443, "2023": 97.546, "2024": 96.865
  },
  "社会科-公共市民学専修": {
    "2014": 93.500, "2015": 93.950, "2016": 96.450, "2017": 97.450, "2018": 96.995,
    "2019": 96.495, "2020": 96.849, "2021": 95.140, "2022": 96.009, "2023": 94.899, "2024": 92.292
  },
  "複合文化学科": {
    "2014": 111.500, "2015": 106.450, "2016": 111.450, "2017": 114.950, "2018": 114.495,
    "2019": 117.270, "2020": 112.245, "2021": 112.554, "2022": 114.255, "2023": 117.045, "2024": 110.781
  }
};

function applyDepartmentRules() {
  const department = document.getElementById("departmentSelect").value;

  document.getElementById("full1").value = 50;
  document.getElementById("full2").value = 50;
  document.getElementById("full3").value = 50;

  document.getElementById("mult1").value = 1;
  document.getElementById("mult2").value = 1;
  document.getElementById("mult3").value = 1;

  if (department === "英語英文学科" || department === "複合文化学科") {
    document.getElementById("mult1").value = 1.5;
  }

  if (department === "国語国文学科") {
    document.getElementById("mult2").value = 1.5;
  }
}

function calcAdjustedScore(raw, avg, full, mult) {
  if (isNaN(raw) || isNaN(avg) || isNaN(full) || isNaN(mult) || full === 0) {
    return {
      adjusted: 0,
      avgRate: 0,
      type: "-"
    };
  }

  const avgRate = avg / full;
  let adjusted;
  let type;

  if (avgRate <= 0.5) {
    adjusted = mult * (full / 2 + 0.826 * (raw - avg));
    type = "平均5割以下";
  } else {
    adjusted = mult * (full / 2 + 1.213 * (raw - avg));
    type = "平均5割超";
  }

  return {
    adjusted,
    avgRate,
    type
  };
}

function updatePassLineDisplay() {
  const year = document.getElementById("yearSelect").value;
  const department = document.getElementById("departmentSelect").value;

  if (department && year && passLineData[department] && passLineData[department][year] !== undefined) {
    const passLine = passLineData[department][year];
    document.getElementById("passLineDisplay").textContent = passLine.toFixed(3);
  } else {
    document.getElementById("passLineDisplay").textContent = "-";
  }
}

document.getElementById("yearSelect").addEventListener("change", updatePassLineDisplay);
document.getElementById("departmentSelect").addEventListener("change", function () {
  applyDepartmentRules();
  updatePassLineDisplay();
});

document.getElementById("loadAverageBtn").addEventListener("click", function () {
  const year = document.getElementById("yearSelect").value;
  const selectSubject = document.getElementById("selectSubject").value;

  applyDepartmentRules();
  updatePassLineDisplay();

  if (!year) {
    alert("年度を選択してください。");
    return;
  }

  if (averageData[year]) {
    const yearData = averageData[year];
    document.getElementById("avg1").value = yearData.english ?? "";
    document.getElementById("avg2").value = yearData.japanese ?? "";
    document.getElementById("avg3").value = yearData[selectSubject] ?? "";
  } else {
    document.getElementById("avg1").value = "";
    document.getElementById("avg2").value = "";
    document.getElementById("avg3").value = "";
    alert("この年度の平均点は手入力してください。");
  }
});

document.getElementById("calcBtn").addEventListener("click", function () {
  const subjects = [1, 2, 3];
  let total = 0;

  for (const i of subjects) {
    const raw = Number(document.getElementById(`raw${i}`).value);
    const avg = Number(document.getElementById(`avg${i}`).value);
    const full = Number(document.getElementById(`full${i}`).value);
    const mult = Number(document.getElementById(`mult${i}`).value);

    const result = calcAdjustedScore(raw, avg, full, mult);

    document.getElementById(`avgRate${i}`).textContent = result.avgRate.toFixed(3);
    document.getElementById(`type${i}`).textContent = result.type;
    document.getElementById(`result${i}`).textContent = result.adjusted.toFixed(3);

    total += result.adjusted;
  }

  document.getElementById("totalResult").textContent = total.toFixed(3);

  const year = document.getElementById("yearSelect").value;
  const department = document.getElementById("departmentSelect").value;

  if (department && year && passLineData[department] && passLineData[department][year] !== undefined) {
    const passLine = passLineData[department][year];
    const diff = total - passLine;

    document.getElementById("passLineDisplay").textContent = passLine.toFixed(3);
    document.getElementById("diffResult").textContent = diff.toFixed(3);

    if (diff >= 0) {
      document.getElementById("judgeResult").textContent = "合格最低点以上";
    } else {
      document.getElementById("judgeResult").textContent = `あと${Math.abs(diff).toFixed(3)}点`;
    }
  } else {
    document.getElementById("diffResult").textContent = "-";
    document.getElementById("judgeResult").textContent = "学科・年度を選択してください";
  }
});