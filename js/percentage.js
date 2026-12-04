//  =============== ID-GEM : 04-12-11  ===============
// Core Percentage Calculation Engine (3 Modes)
function calculatePercentage({ mode, valOne, valTwo }) {
    const a = Number(valOne) || 0;
    const b = Number(valTwo) || 0;

    if (mode === "whatPct") {
        // a is what % of b
        const pct = b !== 0 ? (a / b) * 100 : 0;
        const diff = b - a;
        return {
            mode,
            primaryText: `${pct.toFixed(2).replace(/\.?0+$/, "")}%`,
            noteHtml: `<strong>${formatNum(a)}</strong> is <strong>${pct.toFixed(2).replace(/\.?0+$/, "")}%</strong> of <strong>${formatNum(b)}</strong>`,
            leftShare: Math.max(0, Math.min(100, pct)),
            rightShare: Math.max(0, Math.min(100, 100 - pct)),
            leftLabel: "Part (X)",
            rightLabel: "Remaining (Y - X)",
            leftAmount: a,
            rightAmount: diff,
            rowOne: ["Part value (X)", formatCurrency(a)],
            rowTwo: ["Total / Whole value (Y)", formatCurrency(b)],
            rowThree: ["Difference (Y − X)", formatCurrency(diff)],
            series: [
                { ref: b, calc: a, rem: Math.max(0, diff) },
                { ref: b, calc: a, rem: Math.max(0, diff) },
            ],
            rows: [
                ["Part Value (X)", "Entered part amount", formatCurrency(a), `${pct.toFixed(2)}%`],
                ["Whole Value (Y)", "Entered base amount", formatCurrency(b), "100.00%"],
                ["Difference (Y − X)", "Remaining value after part", formatCurrency(diff), `${(100 - pct).toFixed(2)}%`],
            ],
        };
    }

    if (mode === "pctChange") {
        // Change from a (old) to b (new)
        const changeAmt = b - a;
        const pctChange = a !== 0 ? (changeAmt / Math.abs(a)) * 100 : 0;
        const sign = pctChange > 0 ? "+" : "";
        const absPct = Math.abs(pctChange);
        const totalMag = Math.abs(a) + Math.abs(b) || 1;
        const aShare = (Math.abs(a) / totalMag) * 100;
        const bShare = (Math.abs(b) / totalMag) * 100;

        return {
            mode,
            primaryText: `${sign}${pctChange.toFixed(2).replace(/\.?0+$/, "")}%`,
            noteHtml: `Change from <strong>${formatCurrency(a)}</strong> to <strong>${formatCurrency(b)}</strong> (${changeAmt >= 0 ? "+" : ""}${formatCurrency(changeAmt)})`,
            leftShare: aShare,
            rightShare: bShare,
            leftLabel: "Initial (X)",
            rightLabel: "Final (Y)",
            leftAmount: a,
            rightAmount: b,
            rowOne: ["Initial value (X)", formatCurrency(a)],
            rowTwo: ["Final value (Y)", formatCurrency(b)],
            rowThree: ["Net difference (Y − X)", `${changeAmt >= 0 ? "+" : ""}${formatCurrency(changeAmt)}`],
            series: [
                { ref: Math.max(a, b), calc: a, rem: Math.abs(changeAmt) },
                { ref: Math.max(a, b), calc: b, rem: Math.abs(changeAmt) },
            ],
            rows: [
                ["Initial Value (X)", "Starting value", formatCurrency(a), "Baseline"],
                ["Final Value (Y)", "Ending value", formatCurrency(b), `${sign}${pctChange.toFixed(2)}%`],
                ["Absolute Change", "Net increase or decrease", `${changeAmt >= 0 ? "+" : ""}${formatCurrency(changeAmt)}`, `${absPct.toFixed(2)}%`],
            ],
        };
    }

    // Default: "pctOf" -> a% of b
    const pctVal = (a / 100) * b;
    const afterSub = b - pctVal;
    const afterAdd = b + pctVal;
    const shareA = Math.max(0, Math.min(100, a));
    const shareB = Math.max(0, Math.min(100, 100 - shareA));

    return {
        mode: "pctOf",
        primaryText: formatCurrency(pctVal),
        noteHtml: `<strong>${a}%</strong> of <strong>${formatCurrency(b)}</strong>`,
        leftShare: shareA,
        rightShare: shareB,
        leftLabel: `${a}% Share`,
        rightLabel: `${Math.max(0, 100 - a)}% Share`,
        leftAmount: pctVal,
        rightAmount: afterSub,
        rowOne: ["Percentage value", formatCurrency(pctVal)],
        rowTwo: ["After subtracting (%)", formatCurrency(afterSub)],
        rowThree: ["After adding (%)", formatCurrency(afterAdd)],
        series: [
            { ref: b, calc: 0, rem: b },
            { ref: b, calc: pctVal, rem: Math.max(0, afterSub) },
        ],
        rows: [
            ["Base Amount", "Original reference value", formatCurrency(b), "100%"],
            ["Percentage Amount", `${a}% of base amount`, formatCurrency(pctVal), `${a}%`],
            ["After Subtracting", "Base minus percentage amount", formatCurrency(afterSub), `${Math.max(0, 100 - a)}%`],
            ["After Adding", "Base plus percentage amount", formatCurrency(afterAdd), `${100 + a}%`],
        ],
    };
}

const inrFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
});

const numFormatter = new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 2,
});

function formatCurrency(val) {
    return inrFormatter.format(Math.round(val || 0));
}

function formatNum(val) {
    return numFormatter.format(Number(val) || 0);
}

function parsePlainNumber(str) {
    const cleaned = String(str).replace(/[^0-9.-]/g, "");
    const parsed = parseFloat(cleaned);
    return Number.isFinite(parsed) ? parsed : 0;
}

document.addEventListener("DOMContentLoaded", () => {
    const modeSelect = document.getElementById("calcMode");
    const inputOne = document.getElementById("inputOne");
    const rangeOne = document.getElementById("rangeOne");
    const inputTwo = document.getElementById("inputTwo");
    const rangeTwo = document.getElementById("rangeTwo");

    const labelOne = document.getElementById("labelOne");
    const prefixOne = document.getElementById("prefixOne");
    const suffixOne = document.getElementById("suffixOne");
    const minOne = document.getElementById("minOne");
    const maxOne = document.getElementById("maxOne");

    const labelTwo = document.getElementById("labelTwo");
    const prefixTwo = document.getElementById("prefixTwo");
    const suffixTwo = document.getElementById("suffixTwo");
    const minTwo = document.getElementById("minTwo");
    const maxTwo = document.getElementById("maxTwo");

    const resultEyebrow = document.getElementById("resultEyebrow");
    const primaryResultEl = document.getElementById("primaryResult");
    const resultNoteEl = document.getElementById("resultNote");

    const principalPctEl = document.getElementById("principalPct");
    const interestPctEl = document.getElementById("interestPct");
    const legendLeftTitle = document.getElementById("legendLeftTitle");
    const legendRightTitle = document.getElementById("legendRightTitle");
    const chartLegend = document.getElementById("chartLegend");

    const chartButtons = document.querySelectorAll(".chart-btn");
    const viewDonut = document.getElementById("viewDonut");
    const viewBar = document.getElementById("viewBar");
    const viewGraph = document.getElementById("viewGraph");

    const principalArc = document.getElementById("principalArc");
    const interestArc = document.getElementById("interestArc");

    const barLeftLabel = document.getElementById("barLeftLabel");
    const barRightLabel = document.getElementById("barRightLabel");
    const barPrincipalPct = document.getElementById("barPrincipalPct");
    const barInterestPct = document.getElementById("barInterestPct");
    const barPrincipalSeg = document.getElementById("barPrincipalSeg");
    const barInterestSeg = document.getElementById("barInterestSeg");
    const barPrincipalVal = document.getElementById("barPrincipalVal");
    const barInterestVal = document.getElementById("barInterestVal");

    const refLine = document.getElementById("refLine");
    const calcLine = document.getElementById("calcLine");
    const remLine = document.getElementById("remLine");
    const graphMaxLabel = document.getElementById("graphMaxLabel");

    const rowOneLabel = document.getElementById("rowOneLabel");
    const rowTwoLabel = document.getElementById("rowTwoLabel");
    const rowThreeLabel = document.getElementById("rowThreeLabel");
    const summaryRowOne = document.getElementById("summaryRowOne");
    const summaryRowTwo = document.getElementById("summaryRowTwo");
    const summaryRowThree = document.getElementById("summaryRowThree");

    const scheduleBody = document.getElementById("scheduleBody");
    const resetBtn = document.getElementById("resetBtn");
    const downloadCsvBtn = document.getElementById("downloadCsvBtn");

    let activeChart = "donut";
    let currentRows = [];
    const CIRCUMFERENCE = 2 * Math.PI * 54;

    function configureInputsForMode(mode) {
        if (mode === "whatPct") {
            resultEyebrow.textContent = "PERCENTAGE SHARE";
            labelOne.textContent = "Part value (₹)";
            prefixOne.hidden = false;
            suffixOne.hidden = true;
            inputOne.value = formatNum(4500);
            rangeOne.min = "0";
            rangeOne.max = "1000000";
            rangeOne.step = "500";
            rangeOne.value = "4500";
            minOne.textContent = "₹0";
            maxOne.textContent = "₹10,00,000";

            labelTwo.textContent = "Total / Whole value (₹)";
            prefixTwo.hidden = false;
            suffixTwo.hidden = true;
            inputTwo.value = formatNum(25000);
            rangeTwo.min = "100";
            rangeTwo.max = "1000000";
            rangeTwo.step = "500";
            rangeTwo.value = "25000";
            minTwo.textContent = "₹100";
            maxTwo.textContent = "₹10,00,000";
        } else if (mode === "pctChange") {
            resultEyebrow.textContent = "PERCENTAGE CHANGE";
            labelOne.textContent = "Initial value (₹)";
            prefixOne.hidden = false;
            suffixOne.hidden = true;
            inputOne.value = formatNum(20000);
            rangeOne.min = "100";
            rangeOne.max = "1000000";
            rangeOne.step = "500";
            rangeOne.value = "20000";
            minOne.textContent = "₹100";
            maxOne.textContent = "₹10,00,000";

            labelTwo.textContent = "Final value (₹)";
            prefixTwo.hidden = false;
            suffixTwo.hidden = true;
            inputTwo.value = formatNum(25000);
            rangeTwo.min = "0";
            rangeTwo.max = "1000000";
            rangeTwo.step = "500";
            rangeTwo.value = "25000";
            minTwo.textContent = "₹0";
            maxTwo.textContent = "₹10,00,000";
        } else {
            resultEyebrow.textContent = "CALCULATED PERCENTAGE VALUE";
            labelOne.textContent = "Percentage (%)";
            prefixOne.hidden = true;
            suffixOne.hidden = false;
            inputOne.value = "18";
            rangeOne.min = "0";
            rangeOne.max = "100";
            rangeOne.step = "0.5";
            rangeOne.value = "18";
            minOne.textContent = "0%";
            maxOne.textContent = "100%";

            labelTwo.textContent = "Base amount (₹)";
            prefixTwo.hidden = false;
            suffixTwo.hidden = true;
            inputTwo.value = formatNum(25000);
            rangeTwo.min = "100";
            rangeTwo.max = "1000000";
            rangeTwo.step = "500";
            rangeTwo.value = "25000";
            minTwo.textContent = "₹100";
            maxTwo.textContent = "₹10,00,000";
        }
    }

    function updateVisuals(res) {
        const leftRatio = Math.max(0, Math.min(1, res.leftShare / 100));
        const rightRatio = Math.max(0, Math.min(1, res.rightShare / 100));
        const lPct = Math.round(leftRatio * 100);
        const rPct = Math.round(rightRatio * 100);

        // 1. Donut
        const pDash = leftRatio * CIRCUMFERENCE;
        const iDash = rightRatio * CIRCUMFERENCE;
        principalArc.style.strokeDasharray = `${pDash} ${CIRCUMFERENCE}`;
        principalArc.style.strokeDashoffset = "0";
        interestArc.style.strokeDasharray = `${iDash} ${CIRCUMFERENCE}`;
        interestArc.style.strokeDashoffset = `${-pDash}`;

        legendLeftTitle.textContent = res.leftLabel;
        legendRightTitle.textContent = res.rightLabel;
        principalPctEl.textContent = `${lPct}%`;
        interestPctEl.textContent = `${rPct}%`;

        // 2. Bar
        barLeftLabel.textContent = res.leftLabel;
        barRightLabel.textContent = res.rightLabel;
        barPrincipalPct.textContent = `${lPct}%`;
        barInterestPct.textContent = `${rPct}%`;
        barPrincipalSeg.style.width = `${lPct}%`;
        barInterestSeg.style.width = `${rPct}%`;
        barPrincipalVal.textContent = formatCurrency(res.leftAmount);
        barInterestVal.textContent = formatCurrency(res.rightAmount);

        // 3. Graph with X (Time/Step) and Y (Amount) bounds
        const plotLeft = 26;
        const plotRight = 254;
        const plotTop = 10;
        const plotBottom = 95;
        const plotHeight = plotBottom - plotTop;
        const maxVal = Math.max(
            1,
            ...res.series.map((pt) => Math.max(pt.ref, pt.calc, pt.rem))
        );

        const toY = (val) => {
            const ratio = Math.max(0, Math.min(1, val / maxVal));
            return (plotBottom - ratio * plotHeight).toFixed(1);
        };

        const xs = [plotLeft, plotRight];
        refLine.setAttribute("points", res.series.map((pt, i) => `${xs[i]},${toY(pt.ref)}`).join(" "));
        calcLine.setAttribute("points", res.series.map((pt, i) => `${xs[i]},${toY(pt.calc)}`).join(" "));
        remLine.setAttribute("points", res.series.map((pt, i) => `${xs[i]},${toY(pt.rem)}`).join(" "));

        if (graphMaxLabel) graphMaxLabel.textContent = `Peak: ${formatCurrency(maxVal)}`;
    }

    function renderSchedule(rows) {
        scheduleBody.innerHTML = rows
            .map(
                ([item, desc, amt, rate]) => `
        <tr>
          <td>${item}</td>
          <td>${desc}</td>
          <td>${amt}</td>
          <td>${rate}</td>
        </tr>`
            )
            .join("");
    }

    function recalculate() {
        const mode = modeSelect.value;
        const valOne = parsePlainNumber(inputOne.value);
        const valTwo = parsePlainNumber(inputTwo.value);

        const res = calculatePercentage({ mode, valOne, valTwo });
        currentRows = res.rows;

        primaryResultEl.textContent = res.primaryText;
        resultNoteEl.innerHTML = res.noteHtml;

        rowOneLabel.textContent = res.rowOne[0];
        summaryRowOne.textContent = res.rowOne[1];
        rowTwoLabel.textContent = res.rowTwo[0];
        summaryRowTwo.textContent = res.rowTwo[1];
        rowThreeLabel.textContent = res.rowThree[0];
        summaryRowThree.textContent = res.rowThree[1];

        updateVisuals(res);
        renderSchedule(res.rows);
    }

    modeSelect.addEventListener("change", () => {
        configureInputsForMode(modeSelect.value);
        recalculate();
    });

    inputOne.addEventListener("input", () => {
        const v = parsePlainNumber(inputOne.value);
        rangeOne.value = v;
        recalculate();
    });

    inputOne.addEventListener("blur", () => {
        const v = parsePlainNumber(inputOne.value);
        inputOne.value = modeSelect.value === "pctOf" ? String(v) : formatNum(v);
        recalculate();
    });

    rangeOne.addEventListener("input", () => {
        const v = Number(rangeOne.value);
        inputOne.value = modeSelect.value === "pctOf" ? String(v) : formatNum(v);
        recalculate();
    });

    inputTwo.addEventListener("input", () => {
        const v = parsePlainNumber(inputTwo.value);
        rangeTwo.value = v;
        recalculate();
    });

    inputTwo.addEventListener("blur", () => {
        const v = parsePlainNumber(inputTwo.value);
        inputTwo.value = formatNum(v);
        recalculate();
    });

    rangeTwo.addEventListener("input", () => {
        const v = Number(rangeTwo.value);
        inputTwo.value = formatNum(v);
        recalculate();
    });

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

    resetBtn.addEventListener("click", () => {
        modeSelect.value = "pctOf";
        configureInputsForMode("pctOf");
        recalculate();
    });

    downloadCsvBtn.addEventListener("click", () => {
        if (!currentRows.length) return;
        const headers = ["Item", "Description", "Amount", "Share / Rate"];
        const csvContent = [headers, ...currentRows]
            .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
            .join("\n");

        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "FinanceCalc-Percentage-Breakdown.csv";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    });

    recalculate();
});
//  =============== ID-GEM : 04-12-11  ===============