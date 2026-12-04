//  =============== ID-GEM : 04-12-14  ===============
// Core GST Calculation Engine (Exclusive, Inclusive & Slab Comparison)
function computeGstForRate({ amount, ratePct, mode, supplyType }) {
    const safeAmt = Math.max(0, Number(amount) || 0);
    const rate = Math.max(0, Number(ratePct) || 0);
    const rateFactor = rate / 100;

    let netAmount = 0;
    let gstAmount = 0;
    let grossAmount = 0;

    if (mode === "inclusive") {
        netAmount = rateFactor > 0 ? safeAmt / (1 + rateFactor) : safeAmt;
        gstAmount = Math.max(0, safeAmt - netAmount);
        grossAmount = safeAmt;
    } else {
        netAmount = safeAmt;
        gstAmount = safeAmt * rateFactor;
        grossAmount = netAmount + gstAmount;
    }

    const isInterstate = supplyType === "interstate";
    const cgst = isInterstate ? 0 : gstAmount / 2;
    const sgst = isInterstate ? 0 : gstAmount / 2;
    const igst = isInterstate ? gstAmount : 0;

    return {
        rate,
        netAmount,
        gstAmount,
        grossAmount,
        cgst,
        sgst,
        igst,
        isInterstate,
    };
}

function calculateGstSuite({ amount, ratePct, mode, supplyType }) {
    const main = computeGstForRate({ amount, ratePct, mode, supplyType });
    const comparisonRates = [0, 3, 5, 18, 40];
    if (!comparisonRates.includes(main.rate)) {
        comparisonRates.push(main.rate);
        comparisonRates.sort((a, b) => a - b);
    }

    const schedule = comparisonRates.map((r) => ({
        ...computeGstForRate({ amount, ratePct: r, mode, supplyType }),
        isSelected: r === main.rate,
    }));

    return {
        ...main,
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

    // Inputs
    const modeButtons = document.querySelectorAll(".gst-mode-btn");
    const slabButtons = document.querySelectorAll(".slab-btn");
    const amountInput = document.getElementById("gstAmount");
    const amountRange = document.getElementById("gstAmountRange");
    const amountLabel = document.getElementById("amountLabel");
    const rateInput = document.getElementById("gstRate");
    const supplySelect = document.getElementById("supplyType");

    // Outputs
    const totalEyebrow = document.getElementById("totalEyebrow");
    const totalAmountValue = document.getElementById("totalAmountValue");
    const rateSummary = document.getElementById("rateSummary");
    const splitSummary = document.getElementById("splitSummary");

    const summaryNet = document.getElementById("summaryNet");
    const taxBreakdownLabel = document.getElementById("taxBreakdownLabel");
    const summaryGst = document.getElementById("summaryGst");
    const summaryGross = document.getElementById("summaryGross");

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

    const totalLine = document.getElementById("totalLine");
    const netLine = document.getElementById("netLine");
    const taxLine = document.getElementById("taxLine");
    const graphMaxLabel = document.getElementById("graphMaxLabel");

    const scheduleBody = document.getElementById("scheduleBody");
    const resetBtn = document.getElementById("resetBtn");
    const downloadCsvBtn = document.getElementById("downloadCsvBtn");

    let gstMode = "exclusive";
    let activeChart = "donut";
    let currentSchedule = [];
    const CIRCUMFERENCE = 2 * Math.PI * 54;

    function syncSlabButtons(rate) {
        slabButtons.forEach((btn) => {
            btn.classList.toggle("active", Number(btn.dataset.rate) === Number(rate));
        });
    }

    function updateVisuals(result) {
        const { netAmount, gstAmount, grossAmount, schedule } = result;
        const netRatio = grossAmount > 0 ? Math.max(0, Math.min(1, netAmount / grossAmount)) : 1;
        const gstPct = Math.round((1 - netRatio) * 100);
        const netPct = 100 - gstPct;

        // 1. Donut
        const netDash = netRatio * CIRCUMFERENCE;
        const gstDash = (1 - netRatio) * CIRCUMFERENCE;
        principalArc.style.strokeDasharray = `${netDash} ${CIRCUMFERENCE}`;
        principalArc.style.strokeDashoffset = "0";
        interestArc.style.strokeDasharray = `${gstDash} ${CIRCUMFERENCE}`;
        interestArc.style.strokeDashoffset = `${-netDash}`;

        principalPctEl.textContent = `${netPct}%`;
        interestPctEl.textContent = `${gstPct}%`;

        // 2. Stacked Bar
        barPrincipalPct.textContent = `${netPct}%`;
        barInterestPct.textContent = `${gstPct}%`;
        barPrincipalSeg.style.width = `${netPct}%`;
        barInterestSeg.style.width = `${gstPct}%`;
        barPrincipalVal.textContent = formatINR(netAmount);
        barInterestVal.textContent = formatINR(gstAmount);

        // 3. Combined Slab Graph with X (Slab Progression) and Y (Amount) bounds
        const plotLeft = 26;
        const plotRight = 254;
        const plotTop = 10;
        const plotBottom = 95;
        const plotWidth = plotRight - plotLeft;
        const plotHeight = plotBottom - plotTop;
        const totalPts = Math.max(1, schedule.length);

        const maxVal = Math.max(
            1,
            ...schedule.map((row) => Math.max(row.grossAmount, row.netAmount, row.gstAmount))
        );

        const toY = (val) => {
            const ratio = Math.max(0, Math.min(1, val / maxVal));
            return (plotBottom - ratio * plotHeight).toFixed(1);
        };

        const totPts = [];
        const nPts = [];
        const tPts = [];

        schedule.forEach((row, idx) => {
            const x =
                totalPts === 1
                    ? ((plotLeft + plotRight) / 2).toFixed(1)
                    : (plotLeft + (idx / (totalPts - 1)) * plotWidth).toFixed(1);

            totPts.push(`${x},${toY(row.grossAmount)}`);
            nPts.push(`${x},${toY(row.netAmount)}`);
            tPts.push(`${x},${toY(row.gstAmount)}`);
        });

        totalLine.setAttribute("points", totPts.join(" "));
        netLine.setAttribute("points", nPts.join(" "));
        taxLine.setAttribute("points", tPts.join(" "));

        if (graphMaxLabel) graphMaxLabel.textContent = `Peak: ${formatINR(maxVal)}`;
    }

    function renderSchedule(schedule) {
        scheduleBody.innerHTML = schedule
            .map((row) => {
                const splitText = row.isInterstate
                    ? `IGST: ${formatINR(row.igst)}`
                    : `CGST: ${formatINR(row.cgst)} / SGST: ${formatINR(row.sgst)}`;

                return `
          <tr>
            <td>${row.rate}%${row.isSelected ? " ★" : ""}</td>
            <td>${formatINR(row.netAmount)}</td>
            <td>${splitText}</td>
            <td>${formatINR(row.gstAmount)}</td>
            <td>${formatINR(row.grossAmount)}</td>
          </tr>`;
            })
            .join("");
    }

    function recalculate() {
        const amount = parseAmount(amountInput.value);
        const ratePct = Math.max(0, parseFloat(rateInput.value) || 0);
        const supplyType = supplySelect.value;

        const result = calculateGstSuite({
            amount,
            ratePct,
            mode: gstMode,
            supplyType,
        });

        currentSchedule = result.schedule;

        amountLabel.textContent = gstMode === "inclusive" ? "Gross amount (incl. GST)" : "Net / Base amount";
        totalEyebrow.textContent = gstMode === "inclusive" ? "NET AMOUNT (EXCL. GST)" : "TOTAL AMOUNT (INCL. GST)";
        totalAmountValue.textContent = formatINR(gstMode === "inclusive" ? result.netAmount : result.grossAmount);

        rateSummary.textContent = `${result.rate}%`;
        const halfRate = (result.rate / 2).toFixed(2).replace(/\.?0+$/, "");
        if (result.isInterstate) {
            splitSummary.textContent = `IGST ${result.rate}%`;
            taxBreakdownLabel.textContent = `IGST (${result.rate}%)`;
        } else {
            splitSummary.textContent = `CGST ${halfRate}% + SGST ${halfRate}%`;
            taxBreakdownLabel.textContent = `CGST (${halfRate}%) + SGST (${halfRate}%)`;
        }

        summaryNet.textContent = formatINR(result.netAmount);
        summaryGst.textContent = formatINR(result.gstAmount);
        summaryGross.textContent = formatINR(result.grossAmount);

        updateVisuals(result);
        renderSchedule(result.schedule);
    }

    modeButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            gstMode = btn.dataset.mode;
            modeButtons.forEach((b) => b.classList.toggle("active", b === btn));
            recalculate();
        });
    });

    slabButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const r = btn.dataset.rate;
            rateInput.value = r;
            syncSlabButtons(r);
            recalculate();
        });
    });

    rateInput.addEventListener("input", () => {
        syncSlabButtons(rateInput.value);
        recalculate();
    });

    amountInput.addEventListener("input", () => {
        const val = Math.min(100000000, parseAmount(amountInput.value));
        amountInput.value = val > 0 ? formatCommas(val) : "";
        amountRange.value = Math.min(5000000, Math.max(100, val));
        recalculate();
    });

    amountInput.addEventListener("blur", () => {
        const val = parseAmount(amountInput.value);
        amountInput.value = formatCommas(val);
        recalculate();
    });

    amountRange.addEventListener("input", () => {
        const val = Number(amountRange.value);
        amountInput.value = formatCommas(val);
        recalculate();
    });

    supplySelect.addEventListener("change", recalculate);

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
        gstMode = "exclusive";
        modeButtons.forEach((b) => b.classList.toggle("active", b.dataset.mode === "exclusive"));
        amountInput.value = "10,000";
        amountRange.value = "10000";
        rateInput.value = "18";
        syncSlabButtons(18);
        supplySelect.value = "intrastate";
        recalculate();
    });

    downloadCsvBtn.addEventListener("click", () => {
        if (!currentSchedule.length) return;

        const headers = ["GST Rate (%)", "Net Amount (INR)", "CGST (INR)", "SGST (INR)", "IGST (INR)", "Total GST (INR)", "Gross Amount (INR)"];
        const rows = currentSchedule.map((r) => [
            r.rate,
            Math.round(r.netAmount),
            Math.round(r.cgst),
            Math.round(r.sgst),
            Math.round(r.igst),
            Math.round(r.gstAmount),
            Math.round(r.grossAmount),
        ]);

        const csvContent = [headers, ...rows].map((row) => row.join(",")).join("\n");
        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "FinanceCalc-GST-Comparison.csv";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    });

    recalculate();
});
//  =============== ID-GEM : 04-12-14  ===============