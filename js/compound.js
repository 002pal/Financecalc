//  =============== ID-GEM : 04-12-10  ===============
// Core Compound Interest Schedule Engine
function calculateCompoundSchedule({ principal, annualRate, tenureMonths, compoundsPerYear }) {
    const safePrincipal = Math.max(0, Number(principal) || 0);
    const rate = Math.max(0, Number(annualRate) || 0) / 100;
    const months = Math.max(1, Math.min(360, Math.round(Number(tenureMonths) || 1)));
    const freq = Math.max(1, Number(compoundsPerYear) || 1);

    const getAmountAtMonth = (m) => {
        const yearsElapsed = m / 12;
        if (rate === 0) return safePrincipal;
        return safePrincipal * Math.pow(1 + rate / freq, freq * yearsElapsed);
    };

    let prevValue = safePrincipal;
    const schedule = [];

    for (let month = 1; month <= months; month++) {
        const openingValue = prevValue;
        const totalValue = getAmountAtMonth(month);
        const periodInterest = Math.max(0, totalValue - openingValue);
        const cumulativeInterest = Math.max(0, totalValue - safePrincipal);

        schedule.push({
            month,
            openingValue,
            periodInterest,
            cumulativeInterest,
            totalValue,
            principal: safePrincipal,
        });

        prevValue = totalValue;
    }

    const finalRow = schedule[schedule.length - 1] || {
        cumulativeInterest: 0,
        totalValue: safePrincipal,
    };

    return {
        principal: safePrincipal,
        interest: finalRow.cumulativeInterest,
        totalValue: finalRow.totalValue,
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
    const principalInput = document.getElementById("ciPrincipal");
    const principalRange = document.getElementById("ciPrincipalRange");
    const rateInput = document.getElementById("ciRate");
    const rateRange = document.getElementById("ciRateRange");
    const tenureInput = document.getElementById("ciTenure");
    const tenureRange = document.getElementById("ciTenureRange");
    const freqSelect = document.getElementById("ciFrequency");
    const unitButtons = document.querySelectorAll(".unit-btn");
    const tenureMinLabel = document.getElementById("tenureMinLabel");
    const tenureMaxLabel = document.getElementById("tenureMaxLabel");

    // Outputs
    const totalValueEl = document.getElementById("totalValue");
    const tenureSummaryEl = document.getElementById("tenureSummary");
    const freqSummaryEl = document.getElementById("freqSummary");
    const summaryPrincipalEl = document.getElementById("summaryPrincipal");
    const summaryInterestEl = document.getElementById("summaryInterest");
    const summaryTotalEl = document.getElementById("summaryTotal");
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

    const totalValueLine = document.getElementById("totalValueLine");
    const principalLine = document.getElementById("principalLine");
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

    const freqLabels = {
        1: "Yearly",
        2: "Half-Yearly",
        4: "Quarterly",
        12: "Monthly",
    };

    function updateVisuals(result) {
        const { principal, interest, totalValue, schedule } = result;
        const principalRatio = totalValue > 0 ? Math.min(1, principal / totalValue) : 1;
        const iPct = Math.round((1 - principalRatio) * 100);
        const pPct = 100 - iPct;

        // 1. Donut
        const principalDash = principalRatio * CIRCUMFERENCE;
        const interestDash = (1 - principalRatio) * CIRCUMFERENCE;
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
        barPrincipalVal.textContent = formatINR(principal);
        barInterestVal.textContent = formatINR(interest);

        // 3. Combined Graph with X (Time) and Y (Amount) bounds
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
                Math.max(row.totalValue, row.principal, row.cumulativeInterest)
            )
        );

        const toY = (val) => {
            const ratio = Math.max(0, Math.min(1, val / maxVal));
            return (plotBottom - ratio * plotHeight).toFixed(1);
        };

        const totPts = [];
        const priPts = [];
        const intPts = [];

        schedule.forEach((row, idx) => {
            const x =
                totalPts === 1
                    ? ((plotLeft + plotRight) / 2).toFixed(1)
                    : (plotLeft + (idx / (totalPts - 1)) * plotWidth).toFixed(1);

            totPts.push(`${x},${toY(row.totalValue)}`);
            priPts.push(`${x},${toY(row.principal)}`);
            intPts.push(`${x},${toY(row.cumulativeInterest)}`);
        });

        totalValueLine.setAttribute("points", totPts.join(" "));
        principalLine.setAttribute("points", priPts.join(" "));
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
          <td>${formatINR(row.openingValue)}</td>
          <td>${formatINR(row.periodInterest)}</td>
          <td>${formatINR(row.cumulativeInterest)}</td>
          <td>${formatINR(row.totalValue)}</td>
        </tr>`
            )
            .join("");
    }

    function recalculate() {
        const principal = parseAmount(principalInput.value);
        const annualRate = parseFloat(rateInput.value) || 0;
        const rawTenure = parseFloat(tenureInput.value) || 1;
        const tenureMonths =
            tenureUnit === "years"
                ? Math.min(360, Math.max(1, Math.round(rawTenure * 12)))
                : Math.min(360, Math.max(1, Math.round(rawTenure)));
        const compoundsPerYear = Number(freqSelect.value) || 1;

        const result = calculateCompoundSchedule({
            principal,
            annualRate,
            tenureMonths,
            compoundsPerYear,
        });

        currentSchedule = result.schedule;

        totalValueEl.textContent = formatINR(result.totalValue);
        tenureSummaryEl.textContent =
            tenureUnit === "years"
                ? `${rawTenure} ${Number(rawTenure) === 1 ? "year" : "years"}`
                : `${tenureMonths} ${tenureMonths === 1 ? "month" : "months"}`;
        freqSummaryEl.textContent = freqLabels[compoundsPerYear] || "Yearly";
        summaryPrincipalEl.textContent = formatINR(result.principal);
        summaryInterestEl.textContent = formatINR(result.interest);
        summaryTotalEl.textContent = formatINR(result.totalValue);

        updateVisuals(result);
        renderSchedule(result.schedule);
    }

    // Principal Amount with Indian Comma Formatting
    principalInput.addEventListener("input", () => {
        const val = Math.min(100000000, parseAmount(principalInput.value));
        principalInput.value = val > 0 ? formatCommas(val) : "";
        principalRange.value = Math.min(10000000, Math.max(1000, val));
        recalculate();
    });

    principalInput.addEventListener("blur", () => {
        const val = Math.max(1000, parseAmount(principalInput.value));
        principalInput.value = formatCommas(val);
        recalculate();
    });

    principalRange.addEventListener("input", () => {
        const val = Number(principalRange.value);
        principalInput.value = formatCommas(val);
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
    freqSelect.addEventListener("change", recalculate);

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
                const converted = Math.min(360, Math.max(1, Math.round(currentVal * 12)));
                tenureInput.max = "360";
                tenureRange.max = "360";
                tenureInput.value = converted;
                tenureRange.value = converted;
                tenureMinLabel.textContent = "1 Mo";
                tenureMaxLabel.textContent = "360 Mos";
            } else {
                const converted = Math.min(30, Math.max(1, Math.round(currentVal / 12)));
                tenureInput.max = "30";
                tenureRange.max = "30";
                tenureInput.value = converted;
                tenureRange.value = converted;
                tenureMinLabel.textContent = "1 Yr";
                tenureMaxLabel.textContent = "30 Yrs";
            }

            tenureUnit = nextUnit;
            recalculate();
        });
    });

    // Reset Button
    resetBtn.addEventListener("click", () => {
        tenureUnit = "years";
        unitButtons.forEach((b) => b.classList.toggle("active", b.dataset.unit === "years"));

        principalInput.value = "1,00,000";
        principalRange.value = "100000";
        rateInput.value = "10.0";
        rateRange.value = "10.0";
        tenureInput.max = "30";
        tenureRange.max = "30";
        tenureInput.value = "5";
        tenureRange.value = "5";
        freqSelect.value = "1";
        tenureMinLabel.textContent = "1 Yr";
        tenureMaxLabel.textContent = "30 Yrs";

        recalculate();
    });

    // Download CSV
    downloadCsvBtn.addEventListener("click", () => {
        if (!currentSchedule.length) return;

        const headers = ["Month", "Opening Value (INR)", "Monthly Interest (INR)", "Cumulative Interest (INR)", "Total Value (INR)"];
        const rows = currentSchedule.map((r) => [
            r.month,
            Math.round(r.openingValue),
            Math.round(r.periodInterest),
            Math.round(r.cumulativeInterest),
            Math.round(r.totalValue),
        ]);

        const csvContent = [headers, ...rows].map((row) => row.join(",")).join("\n");
        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "FinanceCalc-Compound-Interest-Schedule.csv";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    });

    recalculate();
});
//  =============== ID-GEM : 04-12-10  ===============