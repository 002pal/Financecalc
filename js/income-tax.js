//  =============== ID-GEM : 04-12-13  ===============
// India Income Tax Calculation Engine (Tax Year 2026-27)
function calculateIncomeTax({ grossIncome, regime, deductions, ageGroup }) {
    const income = Math.max(0, Number(grossIncome) || 0);
    const extraDeductions = Math.max(0, Number(deductions) || 0);
    const isOld = regime === "old";

    const standardDeduction = isOld ? 50000 : 75000;
    const appliedDeductions = isOld
        ? Math.min(income, standardDeduction + extraDeductions)
        : Math.min(income, standardDeduction);

    const taxableIncome = Math.max(0, income - appliedDeductions);

    let slabs = [];
    if (!isOld) {
        slabs = [
            { label: "Up to ₹4,00,000", min: 0, max: 400000, rate: 0 },
            { label: "₹4,00,001 – ₹8,00,000", min: 400000, max: 800000, rate: 0.05 },
            { label: "₹8,00,001 – ₹12,00,000", min: 800000, max: 1200000, rate: 0.10 },
            { label: "₹12,00,001 – ₹16,00,000", min: 1200000, max: 1600000, rate: 0.15 },
            { label: "₹16,00,001 – ₹20,00,000", min: 1600000, max: 2000000, rate: 0.20 },
            { label: "₹20,00,001 – ₹24,00,000", min: 2000000, max: 2400000, rate: 0.25 },
            { label: "Above ₹24,00,000", min: 2400000, max: Infinity, rate: 0.30 },
        ];
    } else {
        const exemptionLimit =
            ageGroup === "supersenior" ? 500000 : ageGroup === "senior" ? 300000 : 250000;
        slabs = [
            { label: `Up to ₹${formatCommas(exemptionLimit)}`, min: 0, max: exemptionLimit, rate: 0 },
            {
                label: `₹${formatCommas(exemptionLimit + 1)} – ₹5,00,000`,
                min: exemptionLimit,
                max: 500000,
                rate: 0.05,
            },
            { label: "₹5,00,001 – ₹10,00,000", min: 500000, max: 1000000, rate: 0.20 },
            { label: "Above ₹10,00,000", min: 1000000, max: Infinity, rate: 0.30 },
        ];
    }

    let rawSlabTax = 0;
    let runningTax = 0;
    const schedule = slabs.map((slab) => {
        const slabWidth = slab.max === Infinity ? Math.max(0, taxableIncome - slab.min) : Math.max(0, Math.min(taxableIncome, slab.max) - slab.min);
        const slabTax = slabWidth * slab.rate;
        rawSlabTax += slabTax;
        runningTax += slabTax;

        return {
            label: slab.label,
            ratePct: `${Math.round(slab.rate * 100)}%`,
            taxableInSlab: slabWidth,
            slabTax,
            cumulativeTax: runningTax,
        };
    });

    // Rebate & Marginal Relief
    let rebate = 0;
    let taxAfterRebate = rawSlabTax;

    if (!isOld) {
        if (taxableIncome <= 1200000) {
            rebate = Math.min(60000, rawSlabTax);
            taxAfterRebate = Math.max(0, rawSlabTax - rebate);
        } else {
            // Marginal relief near ₹12,00,000 threshold
            const excessOver12L = taxableIncome - 1200000;
            if (rawSlabTax > excessOver12L) {
                rebate = rawSlabTax - excessOver12L;
                taxAfterRebate = excessOver12L;
            }
        }
    } else {
        if (taxableIncome <= 500000) {
            rebate = Math.min(12500, rawSlabTax);
            taxAfterRebate = Math.max(0, rawSlabTax - rebate);
        }
    }

    // Surcharge
    let surchargeRate = 0;
    if (taxableIncome > 50000000) surchargeRate = isOld ? 0.37 : 0.25;
    else if (taxableIncome > 20000000) surchargeRate = 0.25;
    else if (taxableIncome > 10000000) surchargeRate = 0.15;
    else if (taxableIncome > 5000000) surchargeRate = 0.10;

    const surcharge = taxAfterRebate * surchargeRate;
    const cess = (taxAfterRebate + surcharge) * 0.04;
    const totalTax = taxAfterRebate + surcharge + cess;
    const netTakeHome = Math.max(0, income - totalTax);
    const effectiveRate = income > 0 ? (totalTax / income) * 100 : 0;

    // Adjust final cumulative row to reflect net tax after rebate & cess
    if (schedule.length) {
        schedule[schedule.length - 1].cumulativeTax = totalTax;
    }

    return {
        grossIncome: income,
        appliedDeductions,
        taxableIncome,
        rebate,
        surcharge,
        cess,
        totalTax,
        monthlyTax: totalTax / 12,
        netTakeHome,
        effectiveRate,
        schedule,
    };
}

const inrFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
});

const numFormatter = new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
});

function formatINR(val) {
    return inrFormatter.format(Math.round(val || 0));
}

function formatCommas(val) {
    return numFormatter.format(Math.round(val || 0));
}

function parseAmount(str) {
    return Number(String(str).replace(/[^0-9]/g, "")) || 0;
}

document.addEventListener("DOMContentLoaded", () => {
    const regimeSelect = document.getElementById("taxRegime");
    const ageSelect = document.getElementById("ageGroup");
    const incomeInput = document.getElementById("annualIncome");
    const incomeRange = document.getElementById("annualIncomeRange");
    const deductionsInput = document.getElementById("deductionsInput");
    const deductionsRange = document.getElementById("deductionsRange");
    const deductionHint = document.getElementById("deductionHint");

    const totalTaxValueEl = document.getElementById("totalTaxValue");
    const monthlyTaxValueEl = document.getElementById("monthlyTaxValue");
    const effectiveRateEl = document.getElementById("effectiveRate");

    const summaryTaxableEl = document.getElementById("summaryTaxable");
    const summaryTaxEl = document.getElementById("summaryTax");
    const summaryTakeHomeEl = document.getElementById("summaryTakeHome");

    const principalPctEl = document.getElementById("principalPct");
    const interestPctEl = document.getElementById("interestPct");
    const chartLegend = document.getElementById("chartLegend");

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

    const cumTaxLine = document.getElementById("cumTaxLine");
    const slabIncomeLine = document.getElementById("slabIncomeLine");
    const slabTaxLine = document.getElementById("slabTaxLine");
    const graphMaxLabel = document.getElementById("graphMaxLabel");
    const graphEndLabel = document.getElementById("graphEndLabel");

    const scheduleBody = document.getElementById("scheduleBody");
    const resetBtn = document.getElementById("resetBtn");
    const downloadCsvBtn = document.getElementById("downloadCsvBtn");

    let activeChart = "donut";
    let currentSchedule = [];
    const CIRCUMFERENCE = 2 * Math.PI * 54;

    function updateRegimeHint() {
        const isOld = regimeSelect.value === "old";
        deductionsInput.disabled = !isOld;
        deductionsRange.disabled = !isOld;
        deductionHint.textContent = isOld
            ? "Old regime: ₹50,000 std. deduction + your 80C/80D/HRA deductions"
            : "New regime: ₹75,000 std. deduction only (80C/80D/HRA not applied)";
    }

    function updateVisuals(result) {
        const { grossIncome, netTakeHome, totalTax, schedule } = result;
        const takeHomeRatio = grossIncome > 0 ? Math.max(0, Math.min(1, netTakeHome / grossIncome)) : 1;
        const taxPct = Math.round((1 - takeHomeRatio) * 100);
        const homePct = 100 - taxPct;

        // 1. Donut (Net Take-Home vs Total Tax)
        const homeDash = takeHomeRatio * CIRCUMFERENCE;
        const taxDash = (1 - takeHomeRatio) * CIRCUMFERENCE;
        principalArc.style.strokeDasharray = `${homeDash} ${CIRCUMFERENCE}`;
        principalArc.style.strokeDashoffset = "0";
        interestArc.style.strokeDasharray = `${taxDash} ${CIRCUMFERENCE}`;
        interestArc.style.strokeDashoffset = `${-homeDash}`;

        principalPctEl.textContent = `${homePct}%`;
        interestPctEl.textContent = `${taxPct}%`;

        // 2. Stacked Bar
        barPrincipalPct.textContent = `${homePct}%`;
        barInterestPct.textContent = `${taxPct}%`;
        barPrincipalSeg.style.width = `${homePct}%`;
        barInterestSeg.style.width = `${taxPct}%`;
        barPrincipalVal.textContent = formatINR(netTakeHome);
        barInterestVal.textContent = formatINR(totalTax);

        // 3. Combined Graph across Slabs (X = Slab Progression, Y = Amount)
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
                Math.max(row.cumulativeTax, row.taxableInSlab, row.slabTax)
            )
        );

        const toY = (val) => {
            const ratio = Math.max(0, Math.min(1, val / maxVal));
            return (plotBottom - ratio * plotHeight).toFixed(1);
        };

        const cTaxPts = [];
        const sIncPts = [];
        const sTaxPts = [];

        schedule.forEach((row, idx) => {
            const x =
                totalPts === 1
                    ? ((plotLeft + plotRight) / 2).toFixed(1)
                    : (plotLeft + (idx / (totalPts - 1)) * plotWidth).toFixed(1);

            cTaxPts.push(`${x},${toY(row.cumulativeTax)}`);
            sIncPts.push(`${x},${toY(row.taxableInSlab)}`);
            sTaxPts.push(`${x},${toY(row.slabTax)}`);
        });

        cumTaxLine.setAttribute("points", cTaxPts.join(" "));
        slabIncomeLine.setAttribute("points", sIncPts.join(" "));
        slabTaxLine.setAttribute("points", sTaxPts.join(" "));

        if (graphMaxLabel) graphMaxLabel.textContent = `Peak: ${formatINR(maxVal)}`;
        if (graphEndLabel) graphEndLabel.textContent = `Slab ${schedule.length}`;
    }

    function renderSchedule(schedule) {
        scheduleBody.innerHTML = schedule
            .map(
                (row) => `
        <tr>
          <td>${row.label}</td>
          <td>${row.ratePct}</td>
          <td>${formatINR(row.taxableInSlab)}</td>
          <td>${formatINR(row.slabTax)}</td>
          <td>${formatINR(row.cumulativeTax)}</td>
        </tr>`
            )
            .join("");
    }

    function recalculate() {
        const grossIncome = parseAmount(incomeInput.value);
        const deductions = parseAmount(deductionsInput.value);
        const regime = regimeSelect.value;
        const ageGroup = ageSelect.value;

        updateRegimeHint();

        const result = calculateIncomeTax({
            grossIncome,
            regime,
            deductions,
            ageGroup,
        });

        currentSchedule = result.schedule;

        totalTaxValueEl.textContent = formatINR(result.totalTax);
        monthlyTaxValueEl.textContent = formatINR(result.monthlyTax);
        effectiveRateEl.textContent = `${result.effectiveRate.toFixed(1)}%`;

        summaryTaxableEl.textContent = formatINR(result.taxableIncome);
        summaryTaxEl.textContent = formatINR(result.totalTax);
        summaryTakeHomeEl.textContent = formatINR(result.netTakeHome);

        updateVisuals(result);
        renderSchedule(result.schedule);
    }

    // Gross Income Input & Slider with Indian Commas
    incomeInput.addEventListener("input", () => {
        const val = Math.min(500000000, parseAmount(incomeInput.value));
        incomeInput.value = val > 0 ? formatCommas(val) : "";
        incomeRange.value = Math.min(10000000, Math.max(100000, val));
        recalculate();
    });

    incomeInput.addEventListener("blur", () => {
        const val = parseAmount(incomeInput.value);
        incomeInput.value = formatCommas(val);
        recalculate();
    });

    incomeRange.addEventListener("input", () => {
        const val = Number(incomeRange.value);
        incomeInput.value = formatCommas(val);
        recalculate();
    });

    // Deductions Input & Slider with Indian Commas
    deductionsInput.addEventListener("input", () => {
        const val = Math.min(10000000, parseAmount(deductionsInput.value));
        deductionsInput.value = val > 0 ? formatCommas(val) : "0";
        deductionsRange.value = Math.min(1000000, Math.max(0, val));
        recalculate();
    });

    deductionsInput.addEventListener("blur", () => {
        const val = parseAmount(deductionsInput.value);
        deductionsInput.value = formatCommas(val);
        recalculate();
    });

    deductionsRange.addEventListener("input", () => {
        const val = Number(deductionsRange.value);
        deductionsInput.value = formatCommas(val);
        recalculate();
    });

    regimeSelect.addEventListener("change", recalculate);
    ageSelect.addEventListener("change", recalculate);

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
        regimeSelect.value = "new";
        ageSelect.value = "below60";
        incomeInput.value = "15,00,000";
        incomeRange.value = "1500000";
        deductionsInput.value = "1,50,000";
        deductionsRange.value = "150000";
        recalculate();
    });

    // Download CSV
    downloadCsvBtn.addEventListener("click", () => {
        if (!currentSchedule.length) return;

        const headers = ["Tax Slab", "Rate", "Taxable in Slab (INR)", "Slab Tax (INR)", "Cumulative Tax (INR)"];
        const rows = currentSchedule.map((r) => [
            `"${r.label.replace(/"/g, '""')}"`,
            r.ratePct,
            Math.round(r.taxableInSlab),
            Math.round(r.slabTax),
            Math.round(r.cumulativeTax),
        ]);

        const csvContent = [headers, ...rows].map((row) => row.join(",")).join("\n");
        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "FinanceCalc-Income-Tax-Schedule.csv";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    });

    recalculate();
});
//  =============== ID-GEM : 04-12-13  ===============