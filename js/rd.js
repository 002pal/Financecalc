//  =============== ID-GEM : 04-12-07 ===============
// Core RD Quarterly-Compounding Schedule Engine
function calculateRdSchedule({ monthlyDeposit, annualRate, tenureMonths }) {
    const deposit = Math.max(0, Number(monthlyDeposit) || 0);
    const rate = Math.max(0, Number(annualRate) || 0) / 100;
    const months = Math.max(1, Math.min(120, Math.round(Number(tenureMonths) || 1)));

    const quartersPerYear = 4;
    const quarterlyRate = rate / quartersPerYear;

    let cumulativeInvested = 0;
    const schedule = [];

    for (let month = 1; month <= months; month++) {
        cumulativeInvested += deposit;

        // Each instalment k earns quarterly-compounded interest for (months - k + 1) / 12 years
        let projectedValue = 0;
        if (quarterlyRate === 0) {
            projectedValue = deposit * month;
        } else {
            for (let k = 1; k <= month; k++) {
                const yearsRemaining = (month - k + 1) / 12;
                projectedValue += deposit * Math.pow(1 + quarterlyRate, quartersPerYear * yearsRemaining);
            }
        }

        const interestEarned = Math.max(0, projectedValue - cumulativeInvested);

        schedule.push({
            month,
            deposit,
            cumulativeInvested,
            interestEarned,
            projectedValue,
        });
    }

    const finalRow = schedule[schedule.length - 1] || {
        cumulativeInvested: 0,
        interestEarned: 0,
        projectedValue: 0,
    };

    return {
        invested: finalRow.cumulativeInvested,
        interest: finalRow.interestEarned,
        maturity: finalRow.projectedValue,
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

    // Inputs & Sliders
    const depositInput = document.getElementById("monthlyDeposit");
    const depositRange = document.getElementById("monthlyDepositRange");
    const rateInput = document.getElementById("rdRate");
    const rateRange = document.getElementById("rdRateRange");
    const tenureInput = document.getElementById("rdTenure");
    const tenureRange = document.getElementById("rdTenureRange");
    const unitButtons = document.querySelectorAll(".unit-btn");
    const tenureMinLabel = document.getElementById("tenureMinLabel");
    const tenureMaxLabel = document.getElementById("tenureMaxLabel");

    // Outputs
    const maturityValueEl = document.getElementById("maturityValue");
    const tenureSummaryEl = document.getElementById("tenureSummary");
    const summaryInvestedEl = document.getElementById("summaryInvested");
    const summaryInterestEl = document.getElementById("summaryInterest");
    const summaryMaturityEl = document.getElementById("summaryMaturity");
    const principalPctEl = document.getElementById("principalPct");
    const interestPctEl = document.getElementById("interestPct");
    const chartLegend = document.getElementById("chartLegend");

    // Chart Switcher & Visuals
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

    const maturityLine = document.getElementById("maturityLine");
    const investedLine = document.getElementById("investedLine");
    const interestLine = document.getElementById("interestLine");
    const graphMaxLabel = document.getElementById("graphMaxLabel");
    const graphEndLabel = document.getElementById("graphEndLabel");

    const scheduleBody = document.getElementById("scheduleBody");
    const resetBtn = document.getElementById("resetBtn");
    const downloadCsvBtn = document.getElementById("downloadCsvBtn");

    let tenureUnit = "years";
    let activeChart = "donut";
    let currentSchedule = [];
    const CIRCUMFERENCE = 2 * Math.PI * 54;

    function updateVisuals(result) {
        const { invested, interest, maturity, schedule } = result;
        const investedRatio = maturity > 0 ? Math.min(1, invested / maturity) : 1;
        const iPct = Math.round((1 - investedRatio) * 100);
        const pPct = 100 - iPct;

        // 1. Donut
        const principalDash = investedRatio * CIRCUMFERENCE;
        const interestDash = (1 - investedRatio) * CIRCUMFERENCE;
        principalArc.style.strokeDasharray = `${principalDash} ${CIRCUMFERENCE}`;
        principalArc.style.strokeDashoffset = "0";
        interestArc.style.strokeDasharray = `${interestDash} ${CIRCUMFERENCE}`;
        interestArc.style.strokeDashoffset = `${-principalDash}`;

        principalPctEl.textContent = `${pPct}%`;
        interestPctEl.textContent = `${iPct}%`;

        // 2. Stacked Bar
        barPrincipalPct.textContent = `${pPct}%`;
        barInterestPct.textContent = `${iPct}%`;
        barPrincipalSeg.style.width = `${pPct}%`;
        barInterestSeg.style.width = `${iPct}%`;
        barPrincipalVal.textContent = formatINR(invested);
        barInterestVal.textContent = formatINR(interest);

        // 3. Combined Monthly Graph with X (Time) and Y (Amount) bounds
        const plotLeft = 26;
        const plotRight = 254;
        const plotTop = 10;
        const plotBottom = 95;
        const plotWidth = plotRight - plotLeft;
        const plotHeight = plotBottom - plotTop;
        const totalPts = Math.max(1, schedule.length);

        const maxVal = Math.max(
            1,
            ...schedule.map((row) =>
                Math.max(row.projectedValue, row.cumulativeInvested, row.interestEarned)
            )
        );

        const toY = (val) => {
            const ratio = Math.max(0, Math.min(1, val / maxVal));
            return (plotBottom - ratio * plotHeight).toFixed(1);
        };

        const matPts = [];
        const invPts = [];
        const intPts = [];

        schedule.forEach((row, idx) => {
            const x =
                totalPts === 1
                    ? ((plotLeft + plotRight) / 2).toFixed(1)
                    : (plotLeft + (idx / (totalPts - 1)) * plotWidth).toFixed(1);

            matPts.push(`${x},${toY(row.projectedValue)}`);
            invPts.push(`${x},${toY(row.cumulativeInvested)}`);
            intPts.push(`${x},${toY(row.interestEarned)}`);
        });

        maturityLine.setAttribute("points", matPts.join(" "));
        investedLine.setAttribute("points", invPts.join(" "));
        interestLine.setAttribute("points", intPts.join(" "));

        if (graphMaxLabel) graphMaxLabel.textContent = `Peak: ${formatINR(maxVal)}`;
        graphEndLabel.textContent = `Month ${schedule.length} (Time)`;
    }

    function renderSchedule(schedule) {
        scheduleBody.innerHTML = schedule
            .map(
                (row) => `
        <tr>
          <td>Month ${row.month}</td>
          <td>${formatINR(row.deposit)}</td>
          <td>${formatINR(row.cumulativeInvested)}</td>
          <td>${formatINR(row.interestEarned)}</td>
          <td>${formatINR(row.projectedValue)}</td>
        </tr>`
            )
            .join("");
    }

    function recalculate() {
        const monthlyDeposit = parseAmount(depositInput.value);
        const annualRate = parseFloat(rateInput.value) || 0;
        const rawTenure = parseFloat(tenureInput.value) || 1;
        const tenureMonths =
            tenureUnit === "years"
                ? Math.min(120, Math.max(1, Math.round(rawTenure * 12)))
                : Math.min(120, Math.max(1, Math.round(rawTenure)));

        const result = calculateRdSchedule({
            monthlyDeposit,
            annualRate,
            tenureMonths,
        });

        currentSchedule = result.schedule;

        maturityValueEl.textContent = formatINR(result.maturity);
        tenureSummaryEl.textContent = `${tenureMonths} ${tenureMonths === 1 ? "month" : "months"}`;
        summaryInvestedEl.textContent = formatINR(result.invested);
        summaryInterestEl.textContent = formatINR(result.interest);
        summaryMaturityEl.textContent = formatINR(result.maturity);

        updateVisuals(result);
        renderSchedule(result.schedule);
    }

    // Monthly Deposit with Indian Comma Formatting
    depositInput.addEventListener("input", () => {
        const val = Math.min(10000000, parseAmount(depositInput.value));
        depositInput.value = val > 0 ? formatCommas(val) : "";
        depositRange.value = Math.min(1000000, Math.max(500, val));
        recalculate();
    });

    depositInput.addEventListener("blur", () => {
        const val = Math.max(500, parseAmount(depositInput.value));
        depositInput.value = formatCommas(val);
        recalculate();
    });

    depositRange.addEventListener("input", () => {
        const val = Number(depositRange.value);
        depositInput.value = formatCommas(val);
        recalculate();
    });

    function bindPair(numberEl, rangeEl) {
        numberEl.addEventListener("input", () => {
            rangeEl.value = numberEl.value;
            recalculate();
        });
        rangeEl.addEventListener("input", () => {
            numberEl.value = rangeEl.value;
            recalculate();
        });
    }

    bindPair(rateInput, rateRange);
    bindPair(tenureInput, tenureRange);

    // Chart Switcher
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

    // Years / Months Toggle
    unitButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const nextUnit = btn.dataset.unit;
            if (nextUnit === tenureUnit) return;

            unitButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const currentVal = parseFloat(tenureInput.value) || 1;
            if (nextUnit === "months") {
                const converted = Math.min(120, Math.max(1, Math.round(currentVal * 12)));
                tenureInput.max = "120";
                tenureRange.max = "120";
                tenureInput.value = converted;
                tenureRange.value = converted;
                tenureMinLabel.textContent = "1 Mo";
                tenureMaxLabel.textContent = "120 Mos";
            } else {
                const converted = Math.min(10, Math.max(1, Math.round(currentVal / 12)));
                tenureInput.max = "10";
                tenureRange.max = "10";
                tenureInput.value = converted;
                tenureRange.value = converted;
                tenureMinLabel.textContent = "1 Yr";
                tenureMaxLabel.textContent = "10 Yrs";
            }

            tenureUnit = nextUnit;
            recalculate();
        });
    });

    // Reset Button
    resetBtn.addEventListener("click", () => {
        tenureUnit = "years";
        unitButtons.forEach((b) => b.classList.toggle("active", b.dataset.unit === "years"));

        depositInput.value = "5,000";
        depositRange.value = "5000";
        rateInput.value = "6.8";
        rateRange.value = "6.8";
        tenureInput.max = "10";
        tenureRange.max = "10";
        tenureInput.value = "3";
        tenureRange.value = "3";
        tenureMinLabel.textContent = "1 Yr";
        tenureMaxLabel.textContent = "10 Yrs";

        recalculate();
    });

    // Download CSV
    downloadCsvBtn.addEventListener("click", () => {
        if (!currentSchedule.length) return;

        const headers = ["Month", "Monthly Deposit (INR)", "Cumulative Invested (INR)", "Interest Earned (INR)", "Projected Value (INR)"];
        const rows = currentSchedule.map((r) => [
            r.month,
            Math.round(r.deposit),
            Math.round(r.cumulativeInvested),
            Math.round(r.interestEarned),
            Math.round(r.projectedValue),
        ]);

        const csvContent = [headers, ...rows].map((row) => row.join(",")).join("\n");
        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "FinanceCalc-RD-Schedule.csv";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    });

    recalculate();
});
//  =============== ID-GEM : 04-12-07 ===============