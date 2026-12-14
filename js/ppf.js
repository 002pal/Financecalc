//  =============== ID-GEM : 14-12-33  ===============
function calculatePpfSchedule(monthlyInvestment, tenureYears, annualRatePercent) {
    const safeMonthly = Math.max(0, Math.min(12500, Number(monthlyInvestment) || 0));
    const years = Math.max(15, Math.min(50, Math.round(Number(tenureYears) || 15)));
    const annualRate = Math.max(0, Number(annualRatePercent) || 0) / 100;
    const monthlyRate = annualRate / 12;

    let balance = 0;
    let cumulativeInvested = 0;
    let cumulativeInterest = 0;
    const schedule = [];

    for (let year = 1; year <= years; year++) {
        const openingBalance = balance;
        let yearlyDeposit = 0;
        let yearlyInterest = 0;

        for (let month = 1; month <= 12; month++) {
            balance += safeMonthly;
            yearlyDeposit += safeMonthly;
            yearlyInterest += balance * monthlyRate;
        }

        balance += yearlyInterest;
        cumulativeInvested += yearlyDeposit;
        cumulativeInterest += yearlyInterest;

        schedule.push({
            year,
            openingBalance,
            monthlyDeposit: safeMonthly,
            deposit: yearlyDeposit,
            interestEarned: yearlyInterest,
            closingBalance: balance,
            cumulativeInvested,
        });
    }

    return {
        invested: cumulativeInvested,
        interest: cumulativeInterest,
        maturity: balance,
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
    const monthlyInput = document.getElementById("monthlyInvestment");
    const monthlyRange = document.getElementById("monthlyInvestmentRange");
    const rateInput = document.getElementById("ppfRate");
    const rateRange = document.getElementById("ppfRateRange");
    const tenureInput = document.getElementById("ppfTenure");
    const tenureRange = document.getElementById("ppfTenureRange");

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

    const balanceLine = document.getElementById("balanceLine");
    const investedLine = document.getElementById("investedLine");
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

        // 3. Combined Yearly Graph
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
                Math.max(row.closingBalance, row.cumulativeInvested, row.interestEarned)
            )
        );

        const toY = (val) => {
            const ratio = Math.max(0, Math.min(1, val / maxVal));
            return (plotBottom - ratio * plotHeight).toFixed(1);
        };

        const balPts = [];
        const invPts = [];
        const intPts = [];

        schedule.forEach((row, idx) => {
            const x =
                totalPts === 1
                    ? ((plotLeft + plotRight) / 2).toFixed(1)
                    : (plotLeft + (idx / (totalPts - 1)) * plotWidth).toFixed(1);

            balPts.push(`${x},${toY(row.closingBalance)}`);
            invPts.push(`${x},${toY(row.cumulativeInvested)}`);
            intPts.push(`${x},${toY(row.interestEarned)}`);
        });

        balanceLine.setAttribute("points", balPts.join(" "));
        investedLine.setAttribute("points", invPts.join(" "));
        interestLine.setAttribute("points", intPts.join(" "));

        if (graphMaxLabel) graphMaxLabel.textContent = `Peak: ${formatINR(maxVal)}`;
        if (graphEndLabel) graphEndLabel.textContent = `Year ${schedule.length} (Time)`;
    }

    function renderSchedule(schedule) {
        scheduleBody.innerHTML = schedule
            .map(
                (row) => `
        <tr>
          <td>Year ${row.year}</td>
          <td>${formatINR(row.openingBalance)}</td>
          <td>${formatINR(row.deposit)}</td>
          <td>${formatINR(row.interestEarned)}</td>
          <td>${formatINR(row.closingBalance)}</td>
        </tr>`
            )
            .join("");
    }

    function recalculate() {
        const monthly = Math.min(12500, Math.max(0, parseAmount(monthlyInput.value)));
        const years = Math.max(15, Math.min(50, parseInt(tenureInput.value, 10) || 15));
        const rate = Math.max(0, parseFloat(rateInput.value) || 0);

        const result = calculatePpfSchedule(monthly, years, rate);
        currentSchedule = result.schedule;

        maturityValueEl.textContent = formatINR(result.maturity);
        tenureSummaryEl.textContent = `${years} ${years === 1 ? "year" : "years"}`;
        summaryInvestedEl.textContent = formatINR(result.invested);
        summaryInterestEl.textContent = formatINR(result.interest);
        summaryMaturityEl.textContent = formatINR(result.maturity);

        updateVisuals(result);
        renderSchedule(result.schedule);
    }

    // Monthly Investment with Indian Comma Formatting & ₹12,500/mo Cap
    monthlyInput.addEventListener("input", () => {
        const val = Math.min(12500, parseAmount(monthlyInput.value));
        monthlyInput.value = val > 0 ? formatCommas(val) : "";
        monthlyRange.value = Math.min(12500, Math.max(500, val));
        recalculate();
    });

    monthlyInput.addEventListener("blur", () => {
        const val = Math.min(12500, Math.max(500, parseAmount(monthlyInput.value)));
        monthlyInput.value = formatCommas(val);
        monthlyRange.value = val;
        recalculate();
    });

    monthlyRange.addEventListener("input", () => {
        monthlyInput.value = formatCommas(Number(monthlyRange.value));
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

    // Reset Button
    resetBtn.addEventListener("click", () => {
        monthlyInput.value = "12,500";
        monthlyRange.value = "12500";
        rateInput.value = "7.1";
        rateRange.value = "7.1";
        tenureInput.value = "15";
        tenureRange.value = "15";
        recalculate();
    });

    // Download CSV
    downloadCsvBtn.addEventListener("click", () => {
        if (!currentSchedule.length) return;

        const headers = ["Year", "Opening Balance (INR)", "Yearly Deposit (INR)", "Interest Earned (INR)", "Closing Balance (INR)"];
        const rows = currentSchedule.map((r) => [
            r.year,
            Math.round(r.openingBalance),
            Math.round(r.deposit),
            Math.round(r.interestEarned),
            Math.round(r.closingBalance),
        ]);

        const csvContent = [headers, ...rows].map((row) => row.join(",")).join("\n");
        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "FinanceCalc-PPF-Schedule.csv";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    });

    recalculate();
});
//  =============== ID-GEM : 14-12-33  ===============
