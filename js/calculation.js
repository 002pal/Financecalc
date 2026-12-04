//  =============== ID-GEM : 03-12-01  =============== 
// Core EMI & Reducing-Balance Amortization Engine
function calculateEmiSchedule({ principal, annualRate, tenureMonths }) {
    const safePrincipal = Math.max(0, Number(principal) || 0);
    const safeRate = Math.max(0, Number(annualRate) || 0);
    const months = Math.max(1, Math.round(Number(tenureMonths) || 1));
    const graphMaxLabel = document.getElementById("graphMaxLabel");

    const monthlyRate = safeRate / 12 / 100;

    let emi = 0;
    if (monthlyRate === 0) {
        emi = safePrincipal / months;
    } else {
        const factor = Math.pow(1 + monthlyRate, months);
        emi = (safePrincipal * monthlyRate * factor) / (factor - 1);
    }

    let balance = safePrincipal;
    let totalInterest = 0;
    let totalPayment = 0;
    const schedule = [];

    for (let month = 1; month <= months; month++) {
        const openingBalance = balance;
        const interestForMonth = openingBalance * monthlyRate;
        let principalForMonth = emi - interestForMonth;
        let actualEmi = emi;

        if (month === months || principalForMonth > openingBalance) {
            principalForMonth = openingBalance;
            actualEmi = principalForMonth + interestForMonth;
            balance = 0;
        } else {
            balance = openingBalance - principalForMonth;
        }

        totalInterest += interestForMonth;
        totalPayment += actualEmi;

        schedule.push({
            month,
            openingBalance,
            emi: actualEmi,
            principalPaid: principalForMonth,
            interestPaid: interestForMonth,
            closingBalance: balance,
        });
    }

    return {
        emi: schedule.length ? schedule[0].emi : emi,
        principal: safePrincipal,
        totalInterest,
        totalPayment,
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
    const loanAmountInput = document.getElementById("loanAmount");
    const loanAmountRange = document.getElementById("loanAmountRange");
    const interestRateInput = document.getElementById("interestRate");
    const interestRateRange = document.getElementById("interestRateRange");
    const loanTenureInput = document.getElementById("loanTenure");
    const loanTenureRange = document.getElementById("loanTenureRange");
    const unitButtons = document.querySelectorAll(".unit-btn");
    const tenureMinLabel = document.getElementById("tenureMinLabel");
    const tenureMaxLabel = document.getElementById("tenureMaxLabel");

    // Outputs
    const monthlyEmiEl = document.getElementById("monthlyEmi");
    const tenureSummaryEl = document.getElementById("tenureSummary");
    const summaryPrincipalEl = document.getElementById("summaryPrincipal");
    const summaryInterestEl = document.getElementById("summaryInterest");
    const summaryTotalEl = document.getElementById("summaryTotal");
    const principalPctEl = document.getElementById("principalPct");
    const interestPctEl = document.getElementById("interestPct");
    const chartLegend = document.getElementById("chartLegend");

    // Chart Switcher & Visual Elements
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

    //  =============== ID-GEM : 03-12-02  =============== 
    // Select the three graph polylines inside DOMContentLoaded
    const emiLine = document.getElementById("emiLine");
    const principalLine = document.getElementById("principalLine");
    const interestLine = document.getElementById("interestLine");
    const graphEndLabel = document.getElementById("graphEndLabel");

    const scheduleBody = document.getElementById("scheduleBody");
    const resetBtn = document.getElementById("resetBtn");
    const downloadCsvBtn = document.getElementById("downloadCsvBtn");

    let tenureUnit = "years";
    let activeChart = "donut";
    let currentSchedule = [];
    const CIRCUMFERENCE = 2 * Math.PI * 54;

    function updateVisuals(result) {
        const { principal, totalInterest, totalPayment, schedule } = result;
        const principalRatio = totalPayment > 0 ? Math.min(1, principal / totalPayment) : 1;
        const interestRatio = 1 - principalRatio;

        const pPct = Math.round(principalRatio * 100);
        const iPct = 100 - pPct;

        // 1. Update Donut
        const principalDash = principalRatio * CIRCUMFERENCE;
        const interestDash = interestRatio * CIRCUMFERENCE;
        principalArc.style.strokeDasharray = `${principalDash} ${CIRCUMFERENCE}`;
        principalArc.style.strokeDashoffset = "0";
        interestArc.style.strokeDasharray = `${interestDash} ${CIRCUMFERENCE}`;
        interestArc.style.strokeDashoffset = `${-principalDash}`;

        principalPctEl.textContent = `${pPct}%`;
        interestPctEl.textContent = `${iPct}%`;

        // 2. Update Stacked Bar
        barPrincipalPct.textContent = `${pPct}%`;
        barInterestPct.textContent = `${iPct}%`;
        barPrincipalSeg.style.width = `${pPct}%`;
        barInterestSeg.style.width = `${iPct}%`;
        barPrincipalVal.textContent = formatINR(principal);
        barInterestVal.textContent = formatINR(totalInterest);

        //  =============== ID-GEM : 04-12-06  =============== 
        // 3. Update Combined Graph (EMI, Principal & Interest per month) with X & Y axis bounds
        const plotLeft = 26;
        const plotRight = 254;
        const plotTop = 10;
        const plotBottom = 95;
        const plotWidth = plotRight - plotLeft;
        const plotHeight = plotBottom - plotTop;
        const totalPts = Math.max(1, schedule.length);

        // Scale all three series against the highest monthly value so proportions stay accurate
        const maxMonthlyVal = Math.max(
            1,
            ...schedule.map((row) => Math.max(row.emi, row.principalPaid, row.interestPaid))
        );

        const toY = (val) => {
            const ratio = Math.max(0, Math.min(1, val / maxMonthlyVal));
            return (plotBottom - ratio * plotHeight).toFixed(1);
        };

        const emiPoints = [];
        const principalPoints = [];
        const interestPoints = [];

        schedule.forEach((row, idx) => {
            const x =
                totalPts === 1
                    ? ((plotLeft + plotRight) / 2).toFixed(1)
                    : (plotLeft + (idx / (totalPts - 1)) * plotWidth).toFixed(1);

            emiPoints.push(`${x},${toY(row.emi)}`);
            principalPoints.push(`${x},${toY(row.principalPaid)}`);
            interestPoints.push(`${x},${toY(row.interestPaid)}`);
        });

        emiLine.setAttribute("points", emiPoints.join(" "));
        principalLine.setAttribute("points", principalPoints.join(" "));
        interestLine.setAttribute("points", interestPoints.join(" "));

        if (graphMaxLabel) graphMaxLabel.textContent = `Peak: ${formatINR(maxMonthlyVal)}`;
        graphEndLabel.textContent = `Month ${schedule.length} (Time)`;
        //  =============== ID-GEM : 04-12-06  =============== 
    }

    function renderSchedule(schedule) {
        scheduleBody.innerHTML = schedule
            .map(
                (row) => `
        <tr>
          <td>Month ${row.month}</td>
          <td>${formatINR(row.openingBalance)}</td>
          <td>${formatINR(row.emi)}</td>
          <td>${formatINR(row.principalPaid)}</td>
          <td>${formatINR(row.interestPaid)}</td>
          <td>${formatINR(row.closingBalance)}</td>
        </tr>`
            )
            .join("");
    }

    function recalculate() {
        const principal = parseAmount(loanAmountInput.value);
        const annualRate = parseFloat(interestRateInput.value) || 0;
        const rawTenure = parseFloat(loanTenureInput.value) || 1;
        const tenureMonths = tenureUnit === "years" ? Math.round(rawTenure * 12) : Math.round(rawTenure);

        const result = calculateEmiSchedule({
            principal,
            annualRate,
            tenureMonths,
        });

        currentSchedule = result.schedule;

        monthlyEmiEl.textContent = formatINR(result.emi);
        tenureSummaryEl.textContent = `${tenureMonths} ${tenureMonths === 1 ? "month" : "months"}`;
        summaryPrincipalEl.textContent = formatINR(result.principal);
        summaryInterestEl.textContent = formatINR(result.totalInterest);
        summaryTotalEl.textContent = formatINR(result.totalPayment);

        updateVisuals(result);
        renderSchedule(result.schedule);
    }

    // Loan Amount Input with live Indian Comma Formatting
    loanAmountInput.addEventListener("input", () => {
        const numericVal = Math.min(100000000, parseAmount(loanAmountInput.value));
        loanAmountInput.value = numericVal > 0 ? formatCommas(numericVal) : "";
        loanAmountRange.value = Math.min(10000000, Math.max(10000, numericVal));
        recalculate();
    });

    loanAmountInput.addEventListener("blur", () => {
        const numericVal = Math.max(1000, parseAmount(loanAmountInput.value));
        loanAmountInput.value = formatCommas(numericVal);
        recalculate();
    });

    loanAmountRange.addEventListener("input", () => {
        const val = Number(loanAmountRange.value);
        loanAmountInput.value = formatCommas(val);
        recalculate();
    });

    // Sync Rate & Tenure Pairs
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

    bindPair(interestRateInput, interestRateRange);
    bindPair(loanTenureInput, loanTenureRange);

    // Chart View Toggle (Donut / Bar / Graph)
    chartButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            activeChart = btn.dataset.chart;
            chartButtons.forEach((b) => b.classList.toggle("active", b === btn));

            viewDonut.hidden = activeChart !== "donut";
            viewBar.hidden = activeChart !== "bar";
            viewGraph.hidden = activeChart !== "graph";

            // Show side legend only for Donut view (Bar and Graph carry inline labels)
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

            const currentVal = parseFloat(loanTenureInput.value) || 1;
            if (nextUnit === "months") {
                const converted = Math.min(360, Math.max(1, Math.round(currentVal * 12)));
                loanTenureInput.max = "360";
                loanTenureRange.max = "360";
                loanTenureInput.value = converted;
                loanTenureRange.value = converted;
                tenureMinLabel.textContent = "1 Mo";
                tenureMaxLabel.textContent = "360 Mos";
            } else {
                const converted = Math.min(30, Math.max(1, Math.round(currentVal / 12)));
                loanTenureInput.max = "30";
                loanTenureRange.max = "30";
                loanTenureInput.value = converted;
                loanTenureRange.value = converted;
                tenureMinLabel.textContent = "1 Yr";
                tenureMaxLabel.textContent = "30 Yrs";
            }

            tenureUnit = nextUnit;
            recalculate();
        });
    });

    // Reset Button (Resets to ₹10,000 default)
    resetBtn.addEventListener("click", () => {
        tenureUnit = "years";
        unitButtons.forEach((b) => b.classList.toggle("active", b.dataset.unit === "years"));

        loanAmountInput.value = "10,000";
        loanAmountRange.value = "10000";
        interestRateInput.value = "8.5";
        interestRateRange.value = "8.5";
        loanTenureInput.max = "30";
        loanTenureRange.max = "30";
        loanTenureInput.value = "5";
        loanTenureRange.value = "5";
        tenureMinLabel.textContent = "1 Yr";
        tenureMaxLabel.textContent = "30 Yrs";

        recalculate();
    });

    // Download CSV
    downloadCsvBtn.addEventListener("click", () => {
        if (!currentSchedule.length) return;

        const headers = ["Month", "Opening Balance (INR)", "EMI (INR)", "Principal Paid (INR)", "Interest Paid (INR)", "Closing Balance (INR)"];
        const rows = currentSchedule.map((r) => [
            r.month,
            Math.round(r.openingBalance),
            Math.round(r.emi),
            Math.round(r.principalPaid),
            Math.round(r.interestPaid),
            Math.round(r.closingBalance),
        ]);

        const csvContent = [headers, ...rows].map((row) => row.join(",")).join("\n");
        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "FinanceCalc-EMI-Schedule.csv";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    });

    // Run once on load
    recalculate();
});
//  =============== ID-GEM : 03-12-01  =============== 