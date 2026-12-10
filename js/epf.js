//  =============== ID-GEM : 10-12-30  ===============
// EPF Corpus & Annual Running-Balance Engine (EPFO Rules)
function calculateEpfSchedule({
    monthlyBasic,
    currentAge,
    retirementAge,
    existingBalance,
    employeePct,
    annualIncrementPct,
    annualInterestRate,
    capEpsAt15k,
}) {
    const safeBasic = Math.max(0, Number(monthlyBasic) || 0);
    const startAge = Math.max(18, Math.min(59, Math.round(Number(currentAge) || 28)));
    const endAge = Math.max(startAge + 1, Math.min(65, Math.round(Number(retirementAge) || 58)));
    const years = endAge - startAge;

    const opening = Math.max(0, Number(existingBalance) || 0);
    const empRate = Math.max(0, Number(employeePct) || 12) / 100;
    const hikeRate = Math.max(0, Number(annualIncrementPct) || 0) / 100;
    const yearlyInterestRate = Math.max(0, Number(annualInterestRate) || 0) / 100;
    const monthlyInterestRate = yearlyInterestRate / 12;

    let balance = opening;
    let currentBasic = safeBasic;
    let cumEmployeePlusOpening = opening;
    let cumEmployer = 0;
    let cumInterest = 0;

    let monthOneTotalCredit = 0;
    const schedule = [];

    for (let y = 1; y <= years; y++) {
        let yearEmployee = 0;
        let yearEmployer = 0;
        let yearInterest = 0;

        // EPFO calculates interest monthly on running balance and credits once at year-end
        for (let m = 1; m <= 12; m++) {
            const empMonthly = currentBasic * empRate;
            const employerTotal12 = currentBasic * 0.12;
            const epsMonthly = capEpsAt15k
                ? Math.min(currentBasic, 15000) * 0.0833333333
                : currentBasic * 0.0833333333;
            const employerEpfMonthly = Math.max(0, employerTotal12 - epsMonthly);

            if (y === 1 && m === 1) {
                monthOneTotalCredit = empMonthly + employerEpfMonthly;
            }

            // Interest accrues on opening balance of the month (standard EPFO rule)
            const monthlyInt = balance * monthlyInterestRate;
            yearInterest += monthlyInt;

            balance += empMonthly + employerEpfMonthly;
            yearEmployee += empMonthly;
            yearEmployer += employerEpfMonthly;
        }

        // Credit accumulated annual interest at end of financial year
        balance += yearInterest;
        cumEmployeePlusOpening += yearEmployee;
        cumEmployer += yearEmployer;
        cumInterest += yearInterest;

        schedule.push({
            year: y,
            age: startAge + y,
            monthlyBasic: currentBasic,
            employeeContrib: yearEmployee,
            employerContrib: yearEmployer,
            interestEarned: yearInterest,
            closingBalance: balance,
            cumDeposit: cumEmployeePlusOpening + cumEmployer,
            cumInterest,
        });

        currentBasic = currentBasic * (1 + hikeRate);
    }

    return {
        years,
        startAge,
        endAge,
        monthOneTotalCredit,
        employeePlusOpening: cumEmployeePlusOpening,
        employerTotal: cumEmployer,
        totalDeposit: cumEmployeePlusOpening + cumEmployer,
        totalInterest: cumInterest,
        maturityCorpus: balance,
        schedule,
    };
}

document.addEventListener("DOMContentLoaded", () => {
    const inrFormatter = new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    });

    const numberFormatter = new Intl.NumberFormat("en-IN", {
        maximumFractionDigits: 0,
    });

    const formatINR = (val) => inrFormatter.format(Math.round(val || 0));
    const formatCommas = (val) => numberFormatter.format(Math.round(val || 0));
    const parseAmount = (str) => Number(String(str).replace(/[^0-9]/g, "")) || 0;

    // Inputs
    const basicInput = document.getElementById("basicSalary");
    const basicRange = document.getElementById("basicSalaryRange");
    const currentAgeInput = document.getElementById("currentAge");
    const currentAgeRange = document.getElementById("currentAgeRange");
    const retirementAgeInput = document.getElementById("retirementAge");
    const retirementAgeRange = document.getElementById("retirementAgeRange");
    const existingInput = document.getElementById("existingBalance");
    const existingRange = document.getElementById("existingBalanceRange");
    const empPctInput = document.getElementById("employeeContribPct");
    const empPctRange = document.getElementById("employeeContribPctRange");
    const hikeInput = document.getElementById("annualIncrement");
    const hikeRange = document.getElementById("annualIncrementRange");
    const rateInput = document.getElementById("epfRate");
    const rateRange = document.getElementById("epfRateRange");
    const capEpsToggle = document.getElementById("capEpsToggle");

    // Outputs
    const maturityCorpusEl = document.getElementById("maturityCorpus");
    const tenureSummaryEl = document.getElementById("tenureSummary");
    const ageRangeSummaryEl = document.getElementById("ageRangeSummary");
    const monthOneCreditEl = document.getElementById("monthOneCredit");
    const summaryEmployeeEl = document.getElementById("summaryEmployee");
    const summaryEmployerEl = document.getElementById("summaryEmployer");
    const summaryInterestEl = document.getElementById("summaryInterest");
    const summaryTotalEl = document.getElementById("summaryTotal");
    const principalPctEl = document.getElementById("principalPct");
    const interestPctEl = document.getElementById("interestPct");
    const chartLegend = document.getElementById("chartLegend");

    // Visuals
    const chartButtons = document.querySelectorAll(".chart-btn");
    const viewDonut = document.getElementById("viewDonut");
    const viewBar = document.getElementById("viewBar");
    const viewGraph = document.getElementById("viewGraph");

    const principalArc = document.getElementById("principalArc");
    const interestArc = document.getElementById("interestArc");

    const barPrincipalPct = document.getElementById("barPrincipalPct");
    const barInterestPct = document.getElementById("barInterestPct");
    const barPrincipalSeg = document.getElementById("barPrincipalSeg");
    const barInterestSeg = document.getElementById("barInterestSeg");
    const barPrincipalVal = document.getElementById("barPrincipalVal");
    const barInterestVal = document.getElementById("barInterestVal");

    const corpusLine = document.getElementById("corpusLine");
    const depositLine = document.getElementById("depositLine");
    const interestLine = document.getElementById("interestLine");
    const graphMaxLabel = document.getElementById("graphMaxLabel");
    const graphEndLabel = document.getElementById("graphEndLabel");

    const scheduleBody = document.getElementById("scheduleBody");
    const resetBtn = document.getElementById("resetBtn");
    const downloadCsvBtn = document.getElementById("downloadCsvBtn");

    let activeChart = "donut";
    let currentSchedule = [];
    const CIRCUMFERENCE = 2 * Math.PI * 54;

    function updateVisuals(result) {
        const { totalDeposit, totalInterest, maturityCorpus, schedule } = result;
        const depositRatio = maturityCorpus > 0 ? Math.min(1, totalDeposit / maturityCorpus) : 1;
        const iPct = Math.round((1 - depositRatio) * 100);
        const dPct = 100 - iPct;

        // 1. Donut
        const depositDash = depositRatio * CIRCUMFERENCE;
        const interestDash = (1 - depositRatio) * CIRCUMFERENCE;
        principalArc.style.strokeDasharray = `${depositDash} ${CIRCUMFERENCE}`;
        principalArc.style.strokeDashoffset = "0";
        interestArc.style.strokeDasharray = `${interestDash} ${CIRCUMFERENCE}`;
        interestArc.style.strokeDashoffset = `${-depositDash}`;

        principalPctEl.textContent = `${dPct}%`;
        interestPctEl.textContent = `${iPct}%`;

        // 2. Stacked Bar
        barPrincipalPct.textContent = `${dPct}%`;
        barInterestPct.textContent = `${iPct}%`;
        barPrincipalSeg.style.width = `${dPct}%`;
        barInterestSeg.style.width = `${iPct}%`;
        barPrincipalVal.textContent = formatINR(totalDeposit);
        barInterestVal.textContent = formatINR(totalInterest);

        // 3. Multi-Line Growth Graph
        const plotLeft = 26;
        const plotRight = 254;
        const plotTop = 10;
        const plotBottom = 95;
        const plotWidth = plotRight - plotLeft;
        const plotHeight = plotBottom - plotTop;
        const totalPts = Math.max(1, schedule.length);

        const maxVal = Math.max(
            1,
            ...schedule.map((row) => Math.max(row.closingBalance, row.cumDeposit, row.cumInterest))
        );

        const toY = (val) => {
            const ratio = Math.max(0, Math.min(1, val / maxVal));
            return (plotBottom - ratio * plotHeight).toFixed(1);
        };

        const corpusPts = [];
        const depositPts = [];
        const interestPts = [];

        schedule.forEach((row, idx) => {
            const x =
                totalPts === 1
                    ? ((plotLeft + plotRight) / 2).toFixed(1)
                    : (plotLeft + (idx / (totalPts - 1)) * plotWidth).toFixed(1);

            corpusPts.push(`${x},${toY(row.closingBalance)}`);
            depositPts.push(`${x},${toY(row.cumDeposit)}`);
            interestPts.push(`${x},${toY(row.cumInterest)}`);
        });

        corpusLine.setAttribute("points", corpusPts.join(" "));
        depositLine.setAttribute("points", depositPts.join(" "));
        interestLine.setAttribute("points", interestPts.join(" "));

        if (graphMaxLabel) graphMaxLabel.textContent = `Peak: ${formatINR(maxVal)}`;
        if (graphEndLabel) graphEndLabel.textContent = `Year ${schedule.length} (Age ${result.endAge})`;
    }

    function renderSchedule(schedule) {
        scheduleBody.innerHTML = schedule
            .map(
                (row) => `
        <tr>
          <td>Year ${row.year} (Age ${row.age})</td>
          <td>${formatINR(row.monthlyBasic)}</td>
          <td>${formatINR(row.employeeContrib)}</td>
          <td>${formatINR(row.employerContrib)}</td>
          <td>${formatINR(row.interestEarned)}</td>
          <td><strong>${formatINR(row.closingBalance)}</strong></td>
        </tr>`
            )
            .join("");
    }

    function recalculate() {
        let startAge = Math.max(18, Math.min(59, parseInt(currentAgeInput.value, 10) || 28));
        let endAge = Math.max(startAge + 1, Math.min(65, parseInt(retirementAgeInput.value, 10) || 58));

        const result = calculateEpfSchedule({
            monthlyBasic: parseAmount(basicInput.value),
            currentAge: startAge,
            retirementAge: endAge,
            existingBalance: parseAmount(existingInput.value),
            employeePct: parseFloat(empPctInput.value) || 12,
            annualIncrementPct: parseFloat(hikeInput.value) || 0,
            annualInterestRate: parseFloat(rateInput.value) || 8.25,
            capEpsAt15k: capEpsToggle.checked,
        });

        currentSchedule = result.schedule;

        maturityCorpusEl.textContent = formatINR(result.maturityCorpus);
        tenureSummaryEl.textContent = `${result.years} ${result.years === 1 ? "year" : "years"}`;
        ageRangeSummaryEl.textContent = `${result.startAge} → ${result.endAge}`;
        monthOneCreditEl.textContent = `${formatINR(result.monthOneTotalCredit)}/mo`;

        summaryEmployeeEl.textContent = formatINR(result.employeePlusOpening);
        summaryEmployerEl.textContent = formatINR(result.employerTotal);
        summaryInterestEl.textContent = formatINR(result.totalInterest);
        summaryTotalEl.textContent = formatINR(result.maturityCorpus);

        updateVisuals(result);
        renderSchedule(result.schedule);
    }

    function bindCurrencyPair(inputEl, rangeEl, minVal, maxSliderVal) {
        inputEl.addEventListener("input", () => {
            const val = Math.min(100000000, parseAmount(inputEl.value));
            inputEl.value = val > 0 ? formatCommas(val) : "";
            rangeEl.value = Math.min(maxSliderVal, Math.max(minVal, val));
            recalculate();
        });
        inputEl.addEventListener("blur", () => {
            const val = Math.max(minVal, parseAmount(inputEl.value));
            inputEl.value = formatCommas(val);
            recalculate();
        });
        rangeEl.addEventListener("input", () => {
            inputEl.value = formatCommas(Number(rangeEl.value));
            recalculate();
        });
    }

    function bindNumberPair(inputEl, rangeEl) {
        inputEl.addEventListener("input", () => {
            rangeEl.value = inputEl.value;
            recalculate();
        });
        rangeEl.addEventListener("input", () => {
            inputEl.value = rangeEl.value;
            recalculate();
        });
    }

    bindCurrencyPair(basicInput, basicRange, 1000, 500000);
    bindCurrencyPair(existingInput, existingRange, 0, 10000000);
    bindNumberPair(currentAgeInput, currentAgeRange);
    bindNumberPair(retirementAgeInput, retirementAgeRange);
    bindNumberPair(empPctInput, empPctRange);
    bindNumberPair(hikeInput, hikeRange);
    bindNumberPair(rateInput, rateRange);
    capEpsToggle.addEventListener("change", recalculate);

    // Chart View Toggle
    chartButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            activeChart = btn.dataset.chart;
            chartButtons.forEach((b) => b.classList.toggle("active", b === btn));

            viewDonut.hidden = activeChart !== "donut";
            viewBar.hidden = activeChart !== "bar";
            viewGraph.hidden = activeChart !== "graph";
            chartLegend.style.display = activeChart === "donut" ? "grid" : "none";
        });
    });

    // Reset to Defaults
    resetBtn.addEventListener("click", () => {
        basicInput.value = "40,000";
        basicRange.value = "40000";
        currentAgeInput.value = "28";
        currentAgeRange.value = "28";
        retirementAgeInput.value = "58";
        retirementAgeRange.value = "58";
        existingInput.value = "1,00,000";
        existingRange.value = "100000";
        empPctInput.value = "12";
        empPctRange.value = "12";
        hikeInput.value = "5";
        hikeRange.value = "5";
        rateInput.value = "8.25";
        rateRange.value = "8.25";
        capEpsToggle.checked = true;
        recalculate();
    });

    // Download CSV
    downloadCsvBtn.addEventListener("click", () => {
        if (!currentSchedule.length) return;

        const headers = [
            "Year",
            "Age",
            "Monthly Basic+DA (INR)",
            "Your Contribution (INR)",
            "Employer EPF (INR)",
            "Interest Earned (INR)",
            "Closing Balance (INR)",
        ];
        const rows = currentSchedule.map((r) => [
            r.year,
            r.age,
            Math.round(r.monthlyBasic),
            Math.round(r.employeeContrib),
            Math.round(r.employerContrib),
            Math.round(r.interestEarned),
            Math.round(r.closingBalance),
        ]);

        const csvContent = [headers, ...rows].map((row) => row.join(",")).join("\n");
        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "FinanceCalc-EPF-Schedule.csv";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    });

    recalculate();
});
//  =============== ID-GEM : 10-12-30  ===============