//  =============== ID-GEM : 05-12-26   =============== 
// Editable Indian Bank Loan Rates (Home Loan, Car Loan & General Loan)
// Update rates below anytime from official bank rate cards.
const INDIAN_BANK_LOAN_RATES = [
    {
        id: "sbi",
        name: "State Bank of India (SBI)",
        note: "Indicative loan slabs. Edit exact published rates anytime.",
        slabs: {
            general: [
                { label: "Personal / General Loan", standard: 11.15, special: 10.65, years: 5 },
                { label: "Home Loan (Standard)", standard: 8.50, special: 8.40, years: 20 },
                { label: "Car Loan (New Car)", standard: 8.85, special: 8.75, years: 5 },
            ],
            home: [
                { label: "Regular Home Loan (Up to ₹30L)", standard: 8.50, special: 8.40, years: 20 },
                { label: "Home Loan (₹30L – ₹75L)", standard: 8.60, special: 8.50, years: 20 },
                { label: "Home Loan (Above ₹75L)", standard: 8.75, special: 8.65, years: 20 },
            ],
            car: [
                { label: "New Car Loan (3–5 Years)", standard: 8.85, special: 8.75, years: 5 },
                { label: "New Car Loan (Above 5 Years)", standard: 9.10, special: 8.95, years: 7 },
                { label: "Green / Electric Car Loan", standard: 8.65, special: 8.55, years: 5 },
            ],
        },
    },
    {
        id: "hdfc",
        name: "HDFC Bank",
        note: "Indicative loan slabs. Edit exact published rates anytime.",
        slabs: {
            general: [
                { label: "Personal / General Loan", standard: 10.90, special: 10.50, years: 5 },
                { label: "Home Loan", standard: 8.75, special: 8.65, years: 20 },
                { label: "New Car Loan", standard: 9.20, special: 9.00, years: 5 },
            ],
            home: [
                { label: "Salaried Home Loan (Up to ₹35L)", standard: 8.75, special: 8.65, years: 20 },
                { label: "Salaried Home Loan (Above ₹35L)", standard: 8.85, special: 8.75, years: 20 },
                { label: "Self-Employed Home Loan", standard: 9.00, special: 8.90, years: 20 },
            ],
            car: [
                { label: "New Car Loan (Up to 5 Years)", standard: 9.20, special: 9.00, years: 5 },
                { label: "New Car Loan (6–7 Years)", standard: 9.40, special: 9.20, years: 7 },
                { label: "Electric Vehicle (EV) Loan", standard: 8.95, special: 8.80, years: 5 },
            ],
        },
    },
    {
        id: "icici",
        name: "ICICI Bank",
        note: "Indicative loan slabs. Edit exact published rates anytime.",
        slabs: {
            general: [
                { label: "Personal / General Loan", standard: 10.85, special: 10.50, years: 5 },
                { label: "Home Loan", standard: 8.75, special: 8.65, years: 20 },
                { label: "Auto / Car Loan", standard: 9.10, special: 8.95, years: 5 },
            ],
            home: [
                { label: "Home Loan (Up to ₹35L)", standard: 8.75, special: 8.65, years: 20 },
                { label: "Home Loan (₹35L – ₹75L)", standard: 8.85, special: 8.75, years: 20 },
                { label: "Home Loan (Above ₹75L)", standard: 8.95, special: 8.85, years: 20 },
            ],
            car: [
                { label: "New Car Loan (Up to 5 Years)", standard: 9.10, special: 8.95, years: 5 },
                { label: "New Car Loan (6–7 Years)", standard: 9.30, special: 9.15, years: 7 },
                { label: "EV Car Loan", standard: 8.90, special: 8.75, years: 5 },
            ],
        },
    },
    {
        id: "axis",
        name: "Axis Bank",
        note: "Indicative loan slabs. Edit exact published rates anytime.",
        slabs: {
            general: [
                { label: "Personal / General Loan", standard: 11.25, special: 10.75, years: 5 },
                { label: "Home Loan", standard: 8.75, special: 8.65, years: 20 },
                { label: "Car Loan", standard: 9.15, special: 8.95, years: 5 },
            ],
            home: [
                { label: "Axis Home Loan (Salaried)", standard: 8.75, special: 8.65, years: 20 },
                { label: "Axis Home Loan (Self-Employed)", standard: 8.90, special: 8.80, years: 20 },
            ],
            car: [
                { label: "New Car Loan (Up to 5 Years)", standard: 9.15, special: 8.95, years: 5 },
                { label: "New Car Loan (6–7 Years)", standard: 9.35, special: 9.15, years: 7 },
            ],
        },
    },
    {
        id: "bob",
        name: "Bank of Baroda",
        note: "Indicative loan slabs. Edit exact published rates anytime.",
        slabs: {
            general: [
                { label: "Personal / General Loan", standard: 11.40, special: 10.90, years: 5 },
                { label: "Baroda Home Loan", standard: 8.40, special: 8.30, years: 20 },
                { label: "Baroda Car Loan", standard: 8.80, special: 8.65, years: 5 },
            ],
            home: [
                { label: "Baroda Home Loan (Salaried)", standard: 8.40, special: 8.30, years: 20 },
                { label: "Baroda Home Loan (Non-Salaried)", standard: 8.50, special: 8.40, years: 20 },
            ],
            car: [
                { label: "Baroda Car Loan (Up to 5 Years)", standard: 8.80, special: 8.65, years: 5 },
                { label: "Baroda Car Loan (6–7 Years)", standard: 9.00, special: 8.85, years: 7 },
            ],
        },
    },
    {
        id: "pnb",
        name: "Punjab National Bank (PNB)",
        note: "Indicative loan slabs. Edit exact published rates anytime.",
        slabs: {
            general: [
                { label: "Personal / General Loan", standard: 11.25, special: 10.85, years: 5 },
                { label: "PNB Home Loan", standard: 8.45, special: 8.35, years: 20 },
                { label: "PNB Car Loan", standard: 8.90, special: 8.75, years: 5 },
            ],
            home: [
                { label: "PNB Housing Loan (Standard)", standard: 8.45, special: 8.35, years: 20 },
                { label: "PNB Max-Saver Home Loan", standard: 8.60, special: 8.50, years: 20 },
            ],
            car: [
                { label: "PNB Car Loan (Up to 5 Years)", standard: 8.90, special: 8.75, years: 5 },
                { label: "PNB Green Car (EV) Loan", standard: 8.70, special: 8.60, years: 5 },
            ],
        },
    },
    {
        id: "kotak",
        name: "Kotak Mahindra Bank",
        note: "Indicative loan slabs. Edit exact published rates anytime.",
        slabs: {
            general: [
                { label: "Personal / General Loan", standard: 10.99, special: 10.65, years: 5 },
                { label: "Kotak Home Loan", standard: 8.75, special: 8.65, years: 20 },
                { label: "Kotak Car Loan", standard: 9.00, special: 8.85, years: 5 },
            ],
            home: [
                { label: "Kotak Home Loan (Salaried)", standard: 8.75, special: 8.65, years: 20 },
                { label: "Kotak Home Loan (Self-Employed)", standard: 8.85, special: 8.75, years: 20 },
            ],
            car: [
                { label: "Kotak Car Loan (Up to 5 Years)", standard: 9.00, special: 8.85, years: 5 },
                { label: "Kotak Car Loan (6–7 Years)", standard: 9.25, special: 9.10, years: 7 },
            ],
        },
    },
    {
        id: "idfc",
        name: "IDFC FIRST Bank",
        note: "Indicative loan slabs. Edit exact published rates anytime.",
        slabs: {
            general: [
                { label: "Personal / General Loan", standard: 11.25, special: 10.75, years: 5 },
                { label: "Home Loan", standard: 8.85, special: 8.70, years: 20 },
                { label: "Car Loan", standard: 9.25, special: 9.05, years: 5 },
            ],
            home: [
                { label: "IDFC FIRST Home Loan (Salaried)", standard: 8.85, special: 8.70, years: 20 },
                { label: "IDFC FIRST Home Loan (Self-Employed)", standard: 9.05, special: 8.90, years: 20 },
            ],
            car: [
                { label: "New Car Loan (Up to 5 Years)", standard: 9.25, special: 9.05, years: 5 },
                { label: "New Car Loan (6–7 Years)", standard: 9.45, special: 9.25, years: 7 },
            ],
        },
    },
];

const PAGE_LOAN_DEFAULTS = {
    general: {
        amount: "10,000",
        rangeAmount: "10000",
        minAmount: 10000,
        maxAmount: 10000000,
        rate: "8.5",
        minRate: 1,
        maxRate: 25,
        years: "5",
        maxYears: 30,
        csvName: "FinanceCalc-EMI-Schedule.csv",
    },
    home: {
        amount: "50,00,000",
        rangeAmount: "5000000",
        minAmount: 100000,
        maxAmount: 50000000,
        rate: "8.50",
        minRate: 6,
        maxRate: 16,
        years: "20",
        maxYears: 30,
        csvName: "FinanceCalc-Home-Loan-Schedule.csv",
    },
    car: {
        amount: "8,00,000",
        rangeAmount: "800000",
        minAmount: 50000,
        maxAmount: 10000000,
        rate: "9.00",
        minRate: 6,
        maxRate: 18,
        years: "5",
        maxYears: 7,
        csvName: "FinanceCalc-Car-Loan-Schedule.csv",
    },
};

// Core EMI & Reducing-Balance Amortization Engine
function calculateEmiSchedule({ principal, annualRate, tenureMonths }) {
    const safePrincipal = Math.max(0, Number(principal) || 0);
    const safeRate = Math.max(0, Number(annualRate) || 0);
    const months = Math.max(1, Math.min(360, Math.round(Number(tenureMonths) || 1)));

    const monthlyRate = safeRate / 12 / 100;
    let emi = 0;

    if (monthlyRate === 0) {
        emi = safePrincipal / months;
    } else {
        const factor = Math.pow(1 + monthlyRate, months);
        emi = (safePrincipal * monthlyRate * factor) / (factor - 1);
    }

    let balance = safePrincipal;
    let cumPrincipal = 0;
    let cumInterest = 0;
    const schedule = [];

    for (let m = 1; m <= months; m++) {
        const interestPaid = balance * monthlyRate;
        let principalPaid = emi - interestPaid;

        if (m === months || principalPaid > balance) {
            principalPaid = balance;
        }

        balance = Math.max(0, balance - principalPaid);
        cumPrincipal += principalPaid;
        cumInterest += interestPaid;

        schedule.push({
            month: m,
            emi: principalPaid + interestPaid,
            principalPaid,
            interestPaid,
            balance,
            cumPrincipal,
            cumInterest,
        });
    }

    return {
        emi,
        principal: safePrincipal,
        totalInterest: cumInterest,
        totalPayment: cumPrincipal + cumInterest,
        schedule,
    };
}

document.addEventListener("DOMContentLoaded", () => {
    const pageCategory = PAGE_LOAN_DEFAULTS[document.body.dataset.loanCategory]
        ? document.body.dataset.loanCategory
        : "general";
    const defaults = PAGE_LOAN_DEFAULTS[pageCategory];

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

    // Bank Dropdown Elements
    const bankButtonsWrap = document.getElementById("bankButtonsWrap");
    const bankRateDropdown = document.getElementById("bankRateDropdown");
    const selectedBankTitle = document.getElementById("selectedBankTitle");
    const selectedBankNote = document.getElementById("selectedBankNote");
    const bankRatesBody = document.getElementById("bankRatesBody");
    const closeBankDropdownBtn = document.getElementById("closeBankDropdownBtn");

    // Inputs & Sliders
    const amountInput = document.getElementById("loanAmount");
    const amountRange = document.getElementById("loanAmountRange");
    const rateInput = document.getElementById("interestRate");
    const rateRange = document.getElementById("interestRateRange");
    const tenureInput = document.getElementById("loanTenure");
    const tenureRange = document.getElementById("loanTenureRange");
    const unitButtons = document.querySelectorAll(".unit-btn");
    const tenureMinLabel = document.getElementById("tenureMinLabel");
    const tenureMaxLabel = document.getElementById("tenureMaxLabel");

    // Outputs (supports both #monthlyEmi and #monthlyEmiValue)
    const monthlyEmiValueEl =
        document.getElementById("monthlyEmi") || document.getElementById("monthlyEmiValue");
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

    const balanceLine =
        document.getElementById("emiLine") || document.getElementById("balanceLine");
    const cumPrincipalLine =
        document.getElementById("principalLine") || document.getElementById("cumPrincipalLine");
    const cumInterestLine =
        document.getElementById("interestLine") || document.getElementById("cumInterestLine");
    const graphMaxLabel = document.getElementById("graphMaxLabel");
    const graphEndLabel = document.getElementById("graphEndLabel");

    const scheduleBody = document.getElementById("scheduleBody");
    const resetBtn = document.getElementById("resetBtn");
    const downloadCsvBtn = document.getElementById("downloadCsvBtn");

    if (!amountInput || !amountRange || !rateInput || !rateRange || !tenureInput || !tenureRange) {
        return;
    }

    let tenureUnit = "years";
    let activeChart = "donut";
    let currentSchedule = [];
    let activeBankId = null;
    const CIRCUMFERENCE = 2 * Math.PI * 54;

    function applyLoanRate(rate, years) {
        const cleanRate = Number(rate) || 0;
        rateInput.value = cleanRate.toFixed(2);
        rateRange.value = Math.min(defaults.maxRate, Math.max(defaults.minRate, cleanRate));

        if (years) {
            tenureUnit = "years";
            unitButtons.forEach((b) => b.classList.toggle("active", b.dataset.unit === "years"));
            const clampedYrs = Math.min(defaults.maxYears, Math.max(1, years));
            tenureInput.max = String(defaults.maxYears * 12);
            tenureRange.max = String(defaults.maxYears);
            tenureInput.value = String(clampedYrs);
            tenureRange.value = String(clampedYrs);
            if (tenureMinLabel) tenureMinLabel.textContent = "1 Yr";
            if (tenureMaxLabel) tenureMaxLabel.textContent = `${defaults.maxYears} Yrs`;
        }

        recalculate();
    }

    function renderBankDropdown(bank) {
        if (!bankRateDropdown || !selectedBankTitle || !selectedBankNote || !bankRatesBody) return;
        if (!bank) {
            bankRateDropdown.hidden = true;
            return;
        }

        const titleLabel =
            pageCategory === "home"
                ? "Home Loan Interest Rates"
                : pageCategory === "car"
                    ? "Car Loan Interest Rates"
                    : "Loan Interest Rates";

        selectedBankTitle.textContent = `${bank.name} — ${titleLabel}`;
        selectedBankNote.textContent = bank.note;

        const slabs = bank.slabs[pageCategory] || bank.slabs.general || [];
        bankRatesBody.innerHTML = slabs
            .map(
                (slab) => `
        <tr>
          <td>${slab.label}</td>
          <td><strong>${slab.standard.toFixed(2)}%</strong></td>
          <td><strong>${slab.special.toFixed(2)}%</strong></td>
          <td>
            <button type="button" class="btn-reset apply-loan-rate-btn" data-rate="${slab.standard}" data-years="${slab.years}">Standard</button>
            <button type="button" class="btn-reset apply-loan-rate-btn" data-rate="${slab.special}" data-years="${slab.years}">Special</button>
          </td>
        </tr>`
            )
            .join("");

        bankRateDropdown.hidden = false;
    }

    function initBankSelector() {
        if (!bankButtonsWrap || !bankRateDropdown) return;

        bankButtonsWrap.innerHTML = INDIAN_BANK_LOAN_RATES.map(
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

            const bank = INDIAN_BANK_LOAN_RATES.find((item) => item.id === id);
            renderBankDropdown(bank);
        });

        if (bankRatesBody) {
            bankRatesBody.addEventListener("click", (e) => {
                const btn = e.target.closest(".apply-loan-rate-btn");
                if (!btn) return;
                applyLoanRate(btn.dataset.rate, Number(btn.dataset.years) || 5);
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
        const { principal, totalInterest, totalPayment, schedule } = result;
        const principalRatio = totalPayment > 0 ? Math.min(1, principal / totalPayment) : 1;
        const iPct = Math.round((1 - principalRatio) * 100);
        const pPct = 100 - iPct;

        // 1. Donut
        const principalDash = principalRatio * CIRCUMFERENCE;
        const interestDash = (1 - principalRatio) * CIRCUMFERENCE;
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
        if (barPrincipalVal) barPrincipalVal.textContent = formatINR(principal);
        if (barInterestVal) barInterestVal.textContent = formatINR(totalInterest);

        // 3. Combined Graph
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
                Math.max(row.balance, row.cumPrincipal, row.cumInterest)
            )
        );

        const toY = (val) => {
            const ratio = Math.max(0, Math.min(1, val / maxVal));
            return (plotBottom - ratio * plotHeight).toFixed(1);
        };

        const balPts = [];
        const priPts = [];
        const intPts = [];

        schedule.forEach((row, idx) => {
            const x =
                totalPts === 1
                    ? ((plotLeft + plotRight) / 2).toFixed(1)
                    : (plotLeft + (idx / (totalPts - 1)) * plotWidth).toFixed(1);

            balPts.push(`${x},${toY(row.balance)}`);
            priPts.push(`${x},${toY(row.cumPrincipal)}`);
            intPts.push(`${x},${toY(row.cumInterest)}`);
        });

        if (balanceLine) balanceLine.setAttribute("points", balPts.join(" "));
        if (cumPrincipalLine) cumPrincipalLine.setAttribute("points", priPts.join(" "));
        if (cumInterestLine) cumInterestLine.setAttribute("points", intPts.join(" "));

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
          <td>${formatINR(row.emi)}</td>
          <td>${formatINR(row.principalPaid)}</td>
          <td>${formatINR(row.interestPaid)}</td>
          <td>${formatINR(row.balance)}</td>
        </tr>`
            )
            .join("");
    }

    function recalculate() {
        const principal = parseAmount(amountInput.value);
        const annualRate = parseFloat(rateInput.value) || 0;
        const rawTenure = parseFloat(tenureInput.value) || 1;
        const tenureMonths =
            tenureUnit === "years"
                ? Math.min(defaults.maxYears * 12, Math.max(1, Math.round(rawTenure * 12)))
                : Math.min(defaults.maxYears * 12, Math.max(1, Math.round(rawTenure)));

        const result = calculateEmiSchedule({
            principal,
            annualRate,
            tenureMonths,
        });

        currentSchedule = result.schedule;

        if (monthlyEmiValueEl) monthlyEmiValueEl.textContent = formatINR(result.emi);
        if (tenureSummaryEl) {
            tenureSummaryEl.textContent = `${tenureMonths} ${tenureMonths === 1 ? "month" : "months"}`;
        }
        if (summaryPrincipalEl) summaryPrincipalEl.textContent = formatINR(result.principal);
        if (summaryInterestEl) summaryInterestEl.textContent = formatINR(result.totalInterest);
        if (summaryTotalEl) summaryTotalEl.textContent = formatINR(result.totalPayment);

        updateVisuals(result);
        renderSchedule(result.schedule);
    }

    amountInput.addEventListener("input", () => {
        const val = Math.min(200000000, parseAmount(amountInput.value));
        amountInput.value = val > 0 ? formatCommas(val) : "";
        amountRange.value = Math.min(defaults.maxAmount, Math.max(defaults.minAmount, val));
        recalculate();
    });

    amountInput.addEventListener("blur", () => {
        const val = Math.max(defaults.minAmount, parseAmount(amountInput.value));
        amountInput.value = formatCommas(val);
        recalculate();
    });

    amountRange.addEventListener("input", () => {
        const val = Number(amountRange.value);
        amountInput.value = formatCommas(val);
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

    unitButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const nextUnit = btn.dataset.unit;
            if (nextUnit === tenureUnit) return;

            unitButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const currentVal = parseFloat(tenureInput.value) || 1;
            if (nextUnit === "months") {
                const converted = Math.min(defaults.maxYears * 12, Math.max(1, Math.round(currentVal * 12)));
                tenureInput.max = String(defaults.maxYears * 12);
                tenureRange.max = String(defaults.maxYears * 12);
                tenureInput.value = String(converted);
                tenureRange.value = String(converted);
                if (tenureMinLabel) tenureMinLabel.textContent = "1 Mo";
                if (tenureMaxLabel) tenureMaxLabel.textContent = `${defaults.maxYears * 12} Mos`;
            } else {
                const converted = Math.min(defaults.maxYears, Math.max(1, Math.round(currentVal / 12)));
                tenureInput.max = String(defaults.maxYears);
                tenureRange.max = String(defaults.maxYears);
                tenureInput.value = String(converted);
                tenureRange.value = String(converted);
                if (tenureMinLabel) tenureMinLabel.textContent = "1 Yr";
                if (tenureMaxLabel) tenureMaxLabel.textContent = `${defaults.maxYears} Yrs`;
            }

            tenureUnit = nextUnit;
            recalculate();
        });
    });

    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            tenureUnit = "years";
            unitButtons.forEach((b) => b.classList.toggle("active", b.dataset.unit === "years"));

            amountInput.value = defaults.amount;
            amountRange.value = defaults.rangeAmount;
            rateInput.value = defaults.rate;
            rateRange.value = defaults.rate;
            tenureInput.max = String(defaults.maxYears * 12);
            tenureRange.max = String(defaults.maxYears);
            tenureInput.value = defaults.years;
            tenureRange.value = defaults.years;
            if (tenureMinLabel) tenureMinLabel.textContent = "1 Yr";
            if (tenureMaxLabel) tenureMaxLabel.textContent = `${defaults.maxYears} Yrs`;

            recalculate();
        });
    }

    if (downloadCsvBtn) {
        downloadCsvBtn.addEventListener("click", () => {
            if (!currentSchedule.length) return;

            const headers = ["Month", "Monthly EMI (INR)", "Principal Paid (INR)", "Interest Paid (INR)", "Remaining Balance (INR)"];
            const rows = currentSchedule.map((r) => [
                r.month,
                Math.round(r.emi),
                Math.round(r.principalPaid),
                Math.round(r.interestPaid),
                Math.round(r.balance),
            ]);

            const csvContent = [headers, ...rows].map((row) => row.join(",")).join("\n");
            const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = defaults.csvName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        });
    }

    initBankSelector();
    recalculate();
});
//  =============== ID-GEM : 05-12-26   =============== 