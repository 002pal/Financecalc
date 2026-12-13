//  =============== ID-GEM : 04-12-07 ===============

//  =============== ID-GEM : 05-12-22 ===============
// Editable Indian Bank RD Interest Rates (General & Senior Citizen)
// Update slab numbers below anytime from official bank rate cards.
const INDIAN_BANK_RD_RATES = [
    {
        id: "sbi",
        name: "State Bank of India (SBI)",
        note: "Indicative RD slabs for General & Senior Citizens. Edit exact published slab rates anytime.",
        slabs: [
            { tenure: "1 year", general: 6.80, senior: 7.30, applyYears: 1 },
            { tenure: "2 years", general: 7.00, senior: 7.50, applyYears: 2 },
            { tenure: "3 years", general: 6.75, senior: 7.25, applyYears: 3 },
            { tenure: "5 years", general: 6.50, senior: 7.00, applyYears: 5 },
        ],
    },
    {
        id: "hdfc",
        name: "HDFC Bank",
        note: "Indicative RD slabs for General & Senior Citizens. Edit exact published slab rates anytime.",
        slabs: [
            { tenure: "1 year", general: 6.60, senior: 7.10, applyYears: 1 },
            { tenure: "2 years", general: 7.00, senior: 7.50, applyYears: 2 },
            { tenure: "3 years", general: 7.00, senior: 7.50, applyYears: 3 },
            { tenure: "5 years", general: 7.00, senior: 7.50, applyYears: 5 },
        ],
    },
    {
        id: "icici",
        name: "ICICI Bank",
        note: "Indicative RD slabs for General & Senior Citizens. Edit exact published slab rates anytime.",
        slabs: [
            { tenure: "6 months", general: 4.50, senior: 5.00, applyYears: 1 },
            { tenure: "1 year", general: 6.25, senior: 6.75, applyYears: 1 },
            { tenure: "2 years", general: 6.30, senior: 6.80, applyYears: 2 },
            { tenure: "3 years", general: 6.55, senior: 7.05, applyYears: 3 },
            { tenure: "5 years", general: 6.60, senior: 7.20, applyYears: 5 },
        ],
    },
    {
        id: "axis",
        name: "Axis Bank",
        note: "Indicative RD slabs for General & Senior Citizens. Edit exact published slab rates anytime.",
        slabs: [
            { tenure: "1 year", general: 6.70, senior: 7.20, applyYears: 1 },
            { tenure: "3 years", general: 7.10, senior: 7.85, applyYears: 3 },
            { tenure: "5 years", general: 7.00, senior: 7.75, applyYears: 5 },
        ],
    },
    {
        id: "pnb",
        name: "Punjab National Bank (PNB)",
        note: "Indicative RD slabs for General & Senior Citizens. Edit exact published slab rates anytime.",
        slabs: [
            { tenure: "1 year", general: 6.80, senior: 7.30, applyYears: 1 },
            { tenure: "3 years", general: 7.05, senior: 7.55, applyYears: 3 },
            { tenure: "5 years", general: 6.55, senior: 7.05, applyYears: 5 },
        ],
    },
    {
        id: "bob",
        name: "Bank of Baroda",
        note: "Indicative RD slabs for General & Senior Citizens. Edit exact published slab rates anytime.",
        slabs: [
            { tenure: "1 year", general: 6.85, senior: 7.35, applyYears: 1 },
            { tenure: "3 years", general: 7.25, senior: 7.75, applyYears: 3 },
            { tenure: "5 years", general: 6.50, senior: 7.00, applyYears: 5 },
        ],
    },
    {
        id: "canara",
        name: "Canara Bank",
        note: "Indicative RD slabs for General & Senior Citizens. Edit exact published slab rates anytime.",
        slabs: [
            { tenure: "1 year", general: 6.85, senior: 7.35, applyYears: 1 },
            { tenure: "3 years", general: 6.80, senior: 7.30, applyYears: 3 },
            { tenure: "5 years", general: 6.70, senior: 7.20, applyYears: 5 },
        ],
    },
    {
        id: "kotak",
        name: "Kotak Mahindra Bank",
        note: "Indicative RD slabs for General & Senior Citizens. Edit exact published slab rates anytime.",
        slabs: [
            { tenure: "1 year", general: 7.10, senior: 7.60, applyYears: 1 },
            { tenure: "3 years", general: 7.00, senior: 7.50, applyYears: 3 },
            { tenure: "5 years", general: 6.20, senior: 6.70, applyYears: 5 },
        ],
    },
    {
        id: "union",
        name: "Union Bank of India",
        note: "Indicative RD slabs for General & Senior Citizens. Edit exact published slab rates anytime.",
        slabs: [
            { tenure: "1 year", general: 6.75, senior: 7.25, applyYears: 1 },
            { tenure: "3 years", general: 6.50, senior: 7.00, applyYears: 3 },
            { tenure: "5 years", general: 6.50, senior: 7.00, applyYears: 5 },
        ],
    },
    {
        id: "idfc",
        name: "IDFC FIRST Bank",
        note: "Indicative RD slabs for General & Senior Citizens. Edit exact published slab rates anytime.",
        slabs: [
            { tenure: "1 year", general: 7.00, senior: 7.50, applyYears: 1 },
            { tenure: "3 years", general: 6.75, senior: 7.25, applyYears: 3 },
            { tenure: "5 years", general: 6.75, senior: 7.25, applyYears: 5 },
        ],
    },
];
//  =============== ID-GEM : 05-12-22 ===============

// Core RD Schedule Engine (Compounded installments over tenureMonths)
function calculateRdSchedule({ monthlyDeposit, annualRate, tenureMonths, compoundsPerYear }) {
    const deposit = Math.max(0, Number(monthlyDeposit) || 0);
    const rate = Math.max(0, Number(annualRate) || 0) / 100;
    const months = Math.max(1, Math.min(120, Math.round(Number(tenureMonths) || 1)));
    const freq = Math.max(1, Number(compoundsPerYear) || 4);

    const schedule = [];

    for (let m = 1; m <= months; m++) {
        const cumulativeInvested = deposit * m;
        let maturityAtM = 0;

        if (rate === 0) {
            maturityAtM = cumulativeInvested;
        } else {
            // Installment k (1..m) stays invested for (m - k + 1) / 12 years
            for (let k = 1; k <= m; k++) {
                const yearsLeft = (m - k + 1) / 12;
                maturityAtM += deposit * Math.pow(1 + rate / freq, freq * yearsLeft);
            }
        }

        const cumulativeInterest = Math.max(0, maturityAtM - cumulativeInvested);

        schedule.push({
            month: m,
            deposit,
            cumulativeInvested,
            cumulativeInterest,
            maturityValue: maturityAtM,
        });
    }

    const finalRow = schedule[schedule.length - 1] || {
        cumulativeInvested: 0,
        cumulativeInterest: 0,
        maturityValue: 0,
    };

    return {
        invested: finalRow.cumulativeInvested,
        interest: finalRow.cumulativeInterest,
        maturity: finalRow.maturityValue,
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

    // Bank Dropdown / Rate Panel Elements
    const bankButtonsWrap = document.getElementById("bankButtonsWrap");
    const bankRateDropdown = document.getElementById("bankRateDropdown");
    const selectedBankTitle = document.getElementById("selectedBankTitle");
    const selectedBankNote = document.getElementById("selectedBankNote");
    const bankRatesBody = document.getElementById("bankRatesBody");
    const closeBankDropdownBtn = document.getElementById("closeBankDropdownBtn");
    const applyGeneralRateBtn = document.getElementById("applyGeneralRateBtn");
    const applySeniorRateBtn = document.getElementById("applySeniorRateBtn");

    // Inputs & Sliders (matched to rd.html IDs)
    const monthlyInput = document.getElementById("monthlyDeposit");
    const monthlyRange = document.getElementById("monthlyDepositRange");
    const rateInput = document.getElementById("rdRate");
    const rateRange = document.getElementById("rdRateRange");
    const tenureInput = document.getElementById("rdTenure");
    const tenureRange = document.getElementById("rdTenureRange");
    const freqSelect = document.getElementById("rdCompounding");
    const unitButtons = document.querySelectorAll(".unit-btn");
    const tenureMinLabel = document.getElementById("tenureMinLabel");
    const tenureMaxLabel = document.getElementById("tenureMaxLabel");

    // Outputs
    const maturityValueEl = document.getElementById("maturityValue");
    const tenureSummaryEl = document.getElementById("tenureSummary");
    const freqSummaryEl = document.getElementById("freqSummary");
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
    const investedLine = document.getElementById("investedLine") || document.getElementById("principalLine");
    const interestLine = document.getElementById("interestLine");
    const graphStartLabel = document.getElementById("graphStartLabel");
    const graphMaxLabel = document.getElementById("graphMaxLabel");
    const graphEndLabel = document.getElementById("graphEndLabel");

    const scheduleBody = document.getElementById("scheduleBody");
    const resetBtn = document.getElementById("resetBtn");
    const downloadCsvBtn = document.getElementById("downloadCsvBtn");

    if (!monthlyInput || !monthlyRange || !rateInput || !rateRange || !tenureInput || !tenureRange) {
        return;
    }

    let tenureUnit = "years";
    let activeChart = "donut";
    let currentSchedule = [];
    let activeBankId = null;
    const CIRCUMFERENCE = 2 * Math.PI * 54;

    const freqLabels = {
        4: "Quarterly",
        12: "Monthly",
        2: "Half-Yearly",
        1: "Yearly",
    };

    function applyRateToCalculator(rate, years) {
        const cleanRate = Number(rate) || 0;
        rateInput.value = cleanRate.toFixed(1);
        rateRange.value = Math.min(15, Math.max(1, cleanRate));

        if (years) {
            tenureUnit = "years";
            unitButtons.forEach((b) => b.classList.toggle("active", b.dataset.unit === "years"));
            tenureInput.max = "10";
            tenureRange.max = "10";
            tenureInput.value = Math.min(10, years);
            tenureRange.value = Math.min(10, years);
            if (tenureMinLabel) tenureMinLabel.textContent = "1 Yr";
            if (tenureMaxLabel) tenureMaxLabel.textContent = "10 Yrs";
        }
        recalculate();
    }

    function renderBankDropdown(bank) {
        if (!bankRateDropdown || !selectedBankTitle || !selectedBankNote || !bankRatesBody) return;
        if (!bank) {
            bankRateDropdown.hidden = true;
            return;
        }

        selectedBankTitle.textContent = `${bank.name} — RD Interest Rates`;
        selectedBankNote.textContent = bank.note;

        const topSlab = bank.slabs[bank.slabs.length - 1] || bank.slabs[0];
        if (topSlab && applyGeneralRateBtn && applySeniorRateBtn) {
            applyGeneralRateBtn.textContent = `Use General (${topSlab.general.toFixed(2)}%)`;
            applyGeneralRateBtn.onclick = () => applyRateToCalculator(topSlab.general, topSlab.applyYears);

            applySeniorRateBtn.textContent = `Use Senior (${topSlab.senior.toFixed(2)}%)`;
            applySeniorRateBtn.onclick = () => applyRateToCalculator(topSlab.senior, topSlab.applyYears);
        }

        bankRatesBody.innerHTML = bank.slabs
            .map(
                (slab) => `
        <tr>
          <td>${slab.tenure}</td>
          <td><strong>${slab.general.toFixed(2)}%</strong></td>
          <td><strong>${slab.senior.toFixed(2)}%</strong></td>
          <td>
            <button type="button" class="btn-reset apply-slab-btn" data-rate="${slab.general}" data-years="${slab.applyYears}">General</button>
            <button type="button" class="btn-reset apply-slab-btn" data-rate="${slab.senior}" data-years="${slab.applyYears}">Senior</button>
          </td>
        </tr>`
            )
            .join("");

        bankRateDropdown.hidden = false;
    }

    function initBankSelector() {
        if (!bankButtonsWrap || !bankRateDropdown) return;

        bankButtonsWrap.innerHTML = INDIAN_BANK_RD_RATES.map(
            (bank) => `<button type="button" class="unit-btn bank-pill-btn" data-bank-id="${bank.id}">${bank.name}</button>`
        ).join("");

        bankButtonsWrap.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-bank-id]");
            if (!btn) return;

            const id = btn.dataset.bankId;
            if (activeBankId === id && !bankRateDropdown.hidden) {
                activeBankId = null;
                bankButtonsWrap.querySelectorAll(".bank-pill-btn").forEach((b) => b.classList.remove("active"));
                bankRateDropdown.hidden = true;
                return;
            }

            activeBankId = id;
            bankButtonsWrap.querySelectorAll(".bank-pill-btn").forEach((b) => {
                b.classList.toggle("active", b.dataset.bankId === id);
            });

            const bank = INDIAN_BANK_RD_RATES.find((item) => item.id === id);
            renderBankDropdown(bank);
        });

        if (bankRatesBody) {
            bankRatesBody.addEventListener("click", (e) => {
                const btn = e.target.closest(".apply-slab-btn");
                if (!btn) return;
                applyRateToCalculator(btn.dataset.rate, Number(btn.dataset.years) || 1);
            });
        }

        if (closeBankDropdownBtn) {
            closeBankDropdownBtn.addEventListener("click", () => {
                activeBankId = null;
                bankButtonsWrap.querySelectorAll(".bank-pill-btn").forEach((b) => b.classList.remove("active"));
                bankRateDropdown.hidden = true;
            });
        }
    }

    function updateVisuals(result) {
        const { invested, interest, maturity, schedule } = result;
        const investedRatio = maturity > 0 ? Math.min(1, invested / maturity) : 1;
        const iPct = Math.round((1 - investedRatio) * 100);
        const pPct = 100 - iPct;

        // 1. Donut
        const principalDash = investedRatio * CIRCUMFERENCE;
        const interestDash = (1 - investedRatio) * CIRCUMFERENCE;
        if (principalArc) {
            principalArc.style.strokeDasharray = `${principalDash} ${CIRCUMFERENCE}`;
            principalArc.style.strokeDashoffset = "0";
        }
        if (interestArc) {
            interestArc.style.strokeDasharray = `${interestDash} ${CIRCUMFERENCE}`;
            interestArc.style.strokeDashoffset = `${-principalDash}`;
        }

        if (principalPctEl) principalPctEl.textContent = `${pPct}%`;
        if (interestPctEl) interestPctEl.textContent = `${iPct}%`;

        // 2. Stacked Bar
        if (barPrincipalPct) barPrincipalPct.textContent = `${pPct}%`;
        if (barInterestPct) barInterestPct.textContent = `${iPct}%`;
        if (barPrincipalSeg) barPrincipalSeg.style.width = `${pPct}%`;
        if (barInterestSeg) barInterestSeg.style.width = `${iPct}%`;
        if (barPrincipalVal) barPrincipalVal.textContent = formatINR(invested);
        if (barInterestVal) barInterestVal.textContent = formatINR(interest);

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
                Math.max(row.maturityValue, row.cumulativeInvested, row.cumulativeInterest)
            )
        );

        const toY = (val) => {
            const ratio = Math.max(0, Math.min(1, val / maxVal));
            return (plotBottom - ratio * plotHeight).toFixed(1);
        };

        const matPts = [];
        const priPts = [];
        const intPts = [];

        schedule.forEach((row, idx) => {
            const x =
                totalPts === 1
                    ? ((plotLeft + plotRight) / 2).toFixed(1)
                    : (plotLeft + (idx / (totalPts - 1)) * plotWidth).toFixed(1);

            matPts.push(`${x},${toY(row.maturityValue)}`);
            priPts.push(`${x},${toY(row.cumulativeInvested)}`);
            intPts.push(`${x},${toY(row.cumulativeInterest)}`);
        });

        if (maturityLine) maturityLine.setAttribute("points", matPts.join(" "));
        if (investedLine) investedLine.setAttribute("points", priPts.join(" "));
        if (interestLine) interestLine.setAttribute("points", intPts.join(" "));

        if (graphStartLabel) graphStartLabel.textContent = "Month 1 (Time)";
        if (graphMaxLabel) graphMaxLabel.textContent = `Peak: ${formatINR(maxVal)}`;
        if (graphEndLabel) graphEndLabel.textContent = `Month ${schedule.length} (Time)`;
    }

    function renderSchedule(schedule) {
        if (!scheduleBody) return;
        scheduleBody.innerHTML = schedule
            .map(
                (row) => `
        <tr>
          <td>Month ${row.month}</td>
          <td>${formatINR(row.deposit)}</td>
          <td>${formatINR(row.cumulativeInvested)}</td>
          <td>${formatINR(row.cumulativeInterest)}</td>
          <td>${formatINR(row.maturityValue)}</td>
        </tr>`
            )
            .join("");
    }

    function recalculate() {
        const monthlyDeposit = parseAmount(monthlyInput.value);
        const annualRate = parseFloat(rateInput.value) || 0;
        const rawTenure = parseFloat(tenureInput.value) || 1;
        const tenureMonths =
            tenureUnit === "years"
                ? Math.min(120, Math.max(1, Math.round(rawTenure * 12)))
                : Math.min(120, Math.max(1, Math.round(rawTenure)));
        const compoundsPerYear = freqSelect ? Number(freqSelect.value) || 4 : 4;

        const result = calculateRdSchedule({
            monthlyDeposit,
            annualRate,
            tenureMonths,
            compoundsPerYear,
        });

        currentSchedule = result.schedule;

        if (maturityValueEl) maturityValueEl.textContent = formatINR(result.maturity);
        if (tenureSummaryEl) {
            tenureSummaryEl.textContent = `${tenureMonths} ${tenureMonths === 1 ? "month" : "months"}`;
        }
        if (freqSummaryEl) freqSummaryEl.textContent = freqLabels[compoundsPerYear] || "Quarterly";
        if (summaryInvestedEl) summaryInvestedEl.textContent = formatINR(result.invested);
        if (summaryInterestEl) summaryInterestEl.textContent = formatINR(result.interest);
        if (summaryMaturityEl) summaryMaturityEl.textContent = formatINR(result.maturity);

        updateVisuals(result);
        renderSchedule(result.schedule);
    }

    // Monthly Deposit with Indian Comma Formatting
    monthlyInput.addEventListener("input", () => {
        const val = Math.min(100000000, parseAmount(monthlyInput.value));
        monthlyInput.value = val > 0 ? formatCommas(val) : "";
        monthlyRange.value = Math.min(1000000, Math.max(500, val));
        recalculate();
    });

    monthlyInput.addEventListener("blur", () => {
        const val = Math.max(500, parseAmount(monthlyInput.value));
        monthlyInput.value = formatCommas(val);
        recalculate();
    });

    monthlyRange.addEventListener("input", () => {
        const val = Number(monthlyRange.value);
        monthlyInput.value = formatCommas(val);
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
    if (freqSelect) freqSelect.addEventListener("change", recalculate);

    // Chart Switcher
    chartButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            activeChart = btn.dataset.chart;
            chartButtons.forEach((b) => b.classList.toggle("active", b === btn));

            if (viewDonut) viewDonut.hidden = activeChart !== "donut";
            if (viewBar) viewBar.hidden = activeChart !== "bar";
            if (viewGraph) viewGraph.hidden = activeChart !== "graph";
            if (chartLegend) chartLegend.style.display = activeChart === "donut" ? "grid" : "none";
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
                if (tenureMinLabel) tenureMinLabel.textContent = "1 Mo";
                if (tenureMaxLabel) tenureMaxLabel.textContent = "120 Mos";
            } else {
                const converted = Math.min(10, Math.max(1, Math.round(currentVal / 12)));
                tenureInput.max = "10";
                tenureRange.max = "10";
                tenureInput.value = converted;
                tenureRange.value = converted;
                if (tenureMinLabel) tenureMinLabel.textContent = "1 Yr";
                if (tenureMaxLabel) tenureMaxLabel.textContent = "10 Yrs";
            }

            tenureUnit = nextUnit;
            recalculate();
        });
    });

    // Reset Button
    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            tenureUnit = "years";
            unitButtons.forEach((b) => b.classList.toggle("active", b.dataset.unit === "years"));

            monthlyInput.value = "5,000";
            monthlyRange.value = "5000";
            rateInput.value = "6.8";
            rateRange.value = "6.8";
            tenureInput.max = "10";
            tenureRange.max = "10";
            tenureInput.value = "3";
            tenureRange.value = "3";
            if (freqSelect) freqSelect.value = "4";
            if (tenureMinLabel) tenureMinLabel.textContent = "1 Yr";
            if (tenureMaxLabel) tenureMaxLabel.textContent = "10 Yrs";

            recalculate();
        });
    }

    // Download CSV
    if (downloadCsvBtn) {
        downloadCsvBtn.addEventListener("click", () => {
            if (!currentSchedule.length) return;

            const headers = ["Month", "Monthly Deposit (INR)", "Cumulative Invested (INR)", "Cumulative Interest (INR)", "Maturity Value (INR)"];
            const rows = currentSchedule.map((r) => [
                r.month,
                Math.round(r.deposit),
                Math.round(r.cumulativeInvested),
                Math.round(r.cumulativeInterest),
                Math.round(r.maturityValue),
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
    }

    //  =============== ID-GEM : 05-12-22 ===============
    initBankSelector();
    recalculate();
});
//  =============== ID-GEM : 04-12-07 ===============

//  =============== ID-GEM : 13-12-31 ===============
async function loadDynamicBankRates(fallbackRates) {
  let rates = fallbackRates;
  try {
    const res = await fetch(`../data/bank-rates.json?t=${Date.now()}`);
    if (res.ok) {
      const serverData = await res.json();
      if (Array.isArray(serverData) && serverData.length) rates = serverData;
    }
  } catch (e) {}

  const localRaw = localStorage.getItem("financecalc_bank_rates_v1");
  if (localRaw) {
    try {
      const localData = JSON.parse(localRaw);
      if (Array.isArray(localData) && localData.length) rates = localData;
    } catch (e) {}
  }
  return rates;
}
//  =============== ID-GEM : 13-12-31 ===============
