//  =============== ID-GEM : 04-12-12  ===============
// Core Simple Interest Schedule Engine
function calculateSimpleInterestSchedule({ principal, annualRate, tenureMonths }) {
    const safePrincipal = Math.max(0, Number(principal) || 0);
    const safeRate = Math.max(0, Number(annualRate) || 0);
    const months = Math.max(1, Math.min(360, Math.round(Number(tenureMonths) || 1)));

    let prevCumulativeInterest = 0;
    const schedule = [];

    for (let month = 1; month <= months; month++) {
        const yearsElapsed = month / 12;
        const cumulativeInterest = (safePrincipal * safeRate * yearsElapsed) / 100;
        const monthlyInterest = Math.max(0, cumulativeInterest - prevCumulativeInterest);
        const totalAmount = safePrincipal + cumulativeInterest;

        schedule.push({
            month,
            principal: safePrincipal,
            monthlyInterest,
            cumulativeInterest,
            totalAmount,
        });

        prevCumulativeInterest = cumulativeInterest;
    }

    const finalRow = schedule[schedule.length - 1] || {
        cumulativeInterest: 0,
        totalAmount: safePrincipal,
    };

    return {
        principal: safePrincipal,
        interest: finalRow.cumulativeInterest,
        totalAmount: finalRow.totalAmount,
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
    const principalInput = document.getElementById("siPrincipal");
    const principalRange = document.getElementById("siPrincipalRange");
    const rateInput = document.getElementById("siRate");
    const rateRange = document.getElementById("siRateRange");
    const tenureInput = document.getElementById("siTenure");
    const tenureRange = document.getElementById("siTenureRange");
    const unitButtons = document.querySelectorAll(".unit-btn");
    const tenureMinLabel = document.getElementById("tenureMinLabel");
    const tenureMaxLabel = document.getElementById("tenureMaxLabel");

    // Outputs
    const simpleInterestValueEl = document.getElementById("simpleInterestValue");
    const tenureSummaryEl = document.getElementById("tenureSummary");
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

    const totalAmountLine = document.getElementById("totalAmountLine");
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

    function updateVisuals(result) {
        const { principal, interest, totalAmount, schedule } = result;
        const principalRatio = totalAmount > 0 ? Math.min(1, principal / totalAmount) : 1;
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
                Math.max(row.totalAmount, row.principal, row.cumulativeInterest)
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

            totPts.push(`${x},${toY(row.totalAmount)}`);
            priPts.push(`${x},${toY(row.principal)}`);
            intPts.push(`${x},${toY(row.cumulativeInterest)}`);
        });

        totalAmountLine.setAttribute("points", totPts.join(" "));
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
          <td>${formatINR(row.principal)}</td>
          <td>${formatINR(row.monthlyInterest)}</td>
          <td>${formatINR(row.cumulativeInterest)}</td>
          <td>${formatINR(row.totalAmount)}</td>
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

        const result = calculateSimpleInterestSchedule({
            principal,
            annualRate,
            tenureMonths,
        });

        currentSchedule = result.schedule;

        simpleInterestValueEl.textContent = formatINR(result.interest);
        tenureSummaryEl.textContent =
            tenureUnit === "years"
                ? `${rawTenure} ${Number(rawTenure) === 1 ? "year" : "years"}`
                : `${tenureMonths} ${tenureMonths === 1 ? "month" : "months"}`;
        summaryPrincipalEl.textContent = formatINR(result.principal);
        summaryInterestEl.textContent = formatINR(result.interest);
        summaryTotalEl.textContent = formatINR(result.totalAmount);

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
        rateInput.value = "8.0";
        rateRange.value = "8.0";
        tenureInput.max = "30";
        tenureRange.max = "30";
        tenureInput.value = "5";
        tenureRange.value = "5";
        tenureMinLabel.textContent = "1 Yr";
        tenureMaxLabel.textContent = "30 Yrs";

        recalculate();
    });

    // Download CSV
    downloadCsvBtn.addEventListener("click", () => {
        if (!currentSchedule.length) return;

        const headers = ["Month", "Principal (INR)", "Monthly Interest (INR)", "Cumulative Interest (INR)", "Total Amount (INR)"];
        const rows = currentSchedule.map((r) => [
            r.month,
            Math.round(r.principal),
            Math.round(r.monthlyInterest),
            Math.round(r.cumulativeInterest),
            Math.round(r.totalAmount),
        ]);

        const csvContent = [headers, ...rows].map((row) => row.join(",")).join("\n");
        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "FinanceCalc-Simple-Interest-Schedule.csv";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    });

    recalculate();
});
//  =============== ID-GEM : 04-12-12  ===============