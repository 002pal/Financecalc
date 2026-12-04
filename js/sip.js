//  =============== ID-GEM : 04-12-08 ===============
// Core SIP Monthly Compounding Schedule Engine
function calculateSipSchedule({ monthlyInvestment, annualRate, tenureMonths }) {
    const sip = Math.max(0, Number(monthlyInvestment) || 0);
    const safeRate = Math.max(0, Number(annualRate) || 0);
    const months = Math.max(1, Math.min(480, Math.round(Number(tenureMonths) || 1)));

    const monthlyRate = safeRate / 12 / 100;
    const schedule = [];

    for (let month = 1; month <= months; month++) {
        const cumulativeInvested = sip * month;
        let totalValue = 0;

        if (monthlyRate === 0) {
            totalValue = cumulativeInvested;
        } else {
            const factor = Math.pow(1 + monthlyRate, month);
            totalValue = sip * ((factor - 1) / monthlyRate) * (1 + monthlyRate);
        }

        const estimatedReturns = Math.max(0, totalValue - cumulativeInvested);

        schedule.push({
            month,
            sip,
            cumulativeInvested,
            estimatedReturns,
            totalValue,
        });
    }

    const finalRow = schedule[schedule.length - 1] || {
        cumulativeInvested: 0,
        estimatedReturns: 0,
        totalValue: 0,
    };

    return {
        invested: finalRow.cumulativeInvested,
        returns: finalRow.estimatedReturns,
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
    const sipInput = document.getElementById("monthlySip");
    const sipRange = document.getElementById("monthlySipRange");
    const rateInput = document.getElementById("sipRate");
    const rateRange = document.getElementById("sipRateRange");
    const tenureInput = document.getElementById("sipTenure");
    const tenureRange = document.getElementById("sipTenureRange");
    const unitButtons = document.querySelectorAll(".unit-btn");
    const tenureMinLabel = document.getElementById("tenureMinLabel");
    const tenureMaxLabel = document.getElementById("tenureMaxLabel");

    // Outputs
    const maturityValueEl = document.getElementById("maturityValue");
    const tenureSummaryEl = document.getElementById("tenureSummary");
    const summaryInvestedEl = document.getElementById("summaryInvested");
    const summaryReturnsEl = document.getElementById("summaryReturns");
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
    const investedLine = document.getElementById("investedLine");
    const returnsLine = document.getElementById("returnsLine");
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
        const { invested, returns, totalValue, schedule } = result;
        const investedRatio = totalValue > 0 ? Math.min(1, invested / totalValue) : 1;
        const rPct = Math.round((1 - investedRatio) * 100);
        const pPct = 100 - rPct;

        // 1. Donut
        const principalDash = investedRatio * CIRCUMFERENCE;
        const interestDash = (1 - investedRatio) * CIRCUMFERENCE;
        principalArc.style.strokeDasharray = `${principalDash} ${CIRCUMFERENCE}`;
        principalArc.style.strokeDashoffset = "0";
        interestArc.style.strokeDasharray = `${interestDash} ${CIRCUMFERENCE}`;
        interestArc.style.strokeDashoffset = `${-principalDash}`;

        principalPctEl.textContent = `${pPct}%`;
        interestPctEl.textContent = `${rPct}%`;

        // 2. Stacked Bar
        barPrincipalPct.textContent = `${pPct}%`;
        barInterestPct.textContent = `${rPct}%`;
        barPrincipalSeg.style.width = `${pPct}%`;
        barInterestSeg.style.width = `${rPct}%`;
        barPrincipalVal.textContent = formatINR(invested);
        barInterestVal.textContent = formatINR(returns);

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
                Math.max(row.totalValue, row.cumulativeInvested, row.estimatedReturns)
            )
        );

        const toY = (val) => {
            const ratio = Math.max(0, Math.min(1, val / maxVal));
            return (plotBottom - ratio * plotHeight).toFixed(1);
        };

        const totPts = [];
        const invPts = [];
        const retPts = [];

        schedule.forEach((row, idx) => {
            const x =
                totalPts === 1
                    ? ((plotLeft + plotRight) / 2).toFixed(1)
                    : (plotLeft + (idx / (totalPts - 1)) * plotWidth).toFixed(1);

            totPts.push(`${x},${toY(row.totalValue)}`);
            invPts.push(`${x},${toY(row.cumulativeInvested)}`);
            retPts.push(`${x},${toY(row.estimatedReturns)}`);
        });

        totalValueLine.setAttribute("points", totPts.join(" "));
        investedLine.setAttribute("points", invPts.join(" "));
        returnsLine.setAttribute("points", retPts.join(" "));

        if (graphMaxLabel) graphMaxLabel.textContent = `Peak: ${formatINR(maxVal)}`;
        graphEndLabel.textContent = `Month ${schedule.length} (Time)`;
    }

    function renderSchedule(schedule) {
        scheduleBody.innerHTML = schedule
            .map(
                (row) => `
        <tr>
          <td>Month ${row.month}</td>
          <td>${formatINR(row.sip)}</td>
          <td>${formatINR(row.cumulativeInvested)}</td>
          <td>${formatINR(row.estimatedReturns)}</td>
          <td>${formatINR(row.totalValue)}</td>
        </tr>`
            )
            .join("");
    }

    function recalculate() {
        const monthlyInvestment = parseAmount(sipInput.value);
        const annualRate = parseFloat(rateInput.value) || 0;
        const rawTenure = parseFloat(tenureInput.value) || 1;
        const tenureMonths =
            tenureUnit === "years"
                ? Math.min(480, Math.max(1, Math.round(rawTenure * 12)))
                : Math.min(480, Math.max(1, Math.round(rawTenure)));

        const result = calculateSipSchedule({
            monthlyInvestment,
            annualRate,
            tenureMonths,
        });

        currentSchedule = result.schedule;

        maturityValueEl.textContent = formatINR(result.totalValue);
        tenureSummaryEl.textContent = `${tenureMonths} ${tenureMonths === 1 ? "month" : "months"}`;
        summaryInvestedEl.textContent = formatINR(result.invested);
        summaryReturnsEl.textContent = formatINR(result.returns);
        summaryTotalEl.textContent = formatINR(result.totalValue);

        updateVisuals(result);
        renderSchedule(result.schedule);
    }

    // Monthly SIP with Indian Comma Formatting
    sipInput.addEventListener("input", () => {
        const val = Math.min(100000000, parseAmount(sipInput.value));
        sipInput.value = val > 0 ? formatCommas(val) : "";
        sipRange.value = Math.min(1000000, Math.max(500, val));
        recalculate();
    });

    sipInput.addEventListener("blur", () => {
        const val = Math.max(500, parseAmount(sipInput.value));
        sipInput.value = formatCommas(val);
        recalculate();
    });

    sipRange.addEventListener("input", () => {
        const val = Number(sipRange.value);
        sipInput.value = formatCommas(val);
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
                const converted = Math.min(480, Math.max(1, Math.round(currentVal * 12)));
                tenureInput.max = "480";
                tenureRange.max = "480";
                tenureInput.value = converted;
                tenureRange.value = converted;
                tenureMinLabel.textContent = "1 Mo";
                tenureMaxLabel.textContent = "480 Mos";
            } else {
                const converted = Math.min(40, Math.max(1, Math.round(currentVal / 12)));
                tenureInput.max = "40";
                tenureRange.max = "40";
                tenureInput.value = converted;
                tenureRange.value = converted;
                tenureMinLabel.textContent = "1 Yr";
                tenureMaxLabel.textContent = "40 Yrs";
            }

            tenureUnit = nextUnit;
            recalculate();
        });
    });

    // Reset Button
    resetBtn.addEventListener("click", () => {
        tenureUnit = "years";
        unitButtons.forEach((b) => b.classList.toggle("active", b.dataset.unit === "years"));

        sipInput.value = "10,000";
        sipRange.value = "10000";
        rateInput.value = "12.0";
        rateRange.value = "12.0";
        tenureInput.max = "40";
        tenureRange.max = "40";
        tenureInput.value = "10";
        tenureRange.value = "10";
        tenureMinLabel.textContent = "1 Yr";
        tenureMaxLabel.textContent = "40 Yrs";

        recalculate();
    });

    // Download CSV
    downloadCsvBtn.addEventListener("click", () => {
        if (!currentSchedule.length) return;

        const headers = ["Month", "Monthly SIP (INR)", "Cumulative Invested (INR)", "Estimated Returns (INR)", "Total Value (INR)"];
        const rows = currentSchedule.map((r) => [
            r.month,
            Math.round(r.sip),
            Math.round(r.cumulativeInvested),
            Math.round(r.estimatedReturns),
            Math.round(r.totalValue),
        ]);

        const csvContent = [headers, ...rows].map((row) => row.join(",")).join("\n");
        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "FinanceCalc-SIP-Schedule.csv";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    });

    recalculate();
});
//  =============== ID-GEM : 04-12-08 ===============