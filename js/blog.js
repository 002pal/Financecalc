// Blog posts for FinanceCalc calculators.
// Add or edit items in BLOG_POSTS anytime to publish or expand your articles.
const BLOG_POSTS = [
  {
    id: "emi-calculator-guide",
    category: "Loans",
    calculator: "EMI Calculator",
    title: "How to Use the EMI Calculator & Plan Comfortable Loan Repayments",
    date: "Draft Ready",
    readTime: "4 min read",
    calcLink: "calculators/emi.html",
    summary: "Write your guide on balancing loan amount, interest rate, and tenure so monthly EMIs fit comfortably inside your household budget.",
    howToUse: [
      "Enter your total loan amount in rupees (or drag the slider).",
      "Set the annual interest rate and choose tenure in Years or Months.",
      "Switch between Donut, Bar, and Graph views and download the amortization CSV."
    ],
    lifeBenefits: [
      "Prevents over-borrowing before taking a home, car, or personal loan.",
      "Shows how a slightly shorter tenure or lower rate reduces total interest outgo."
    ]
  },
  {
    id: "fd-calculator-guide",
    category: "Savings",
    calculator: "FD Calculator",
    title: "Fixed Deposit (FD) Calculator: How to Use It & Lock In Predictable Goals",
    date: "Draft Ready",
    readTime: "4 min read",
    calcLink: "calculators/fd.html",
    summary: "Explain how lump-sum FD deposits grow with quarterly or custom compounding and help with short-to-medium term goals.",
    howToUse: [
      "Enter your lump-sum deposit amount and annual FD interest rate.",
      "Select tenure in Years or Months and pick the compounding frequency.",
      "Inspect the maturity amount, interest earned, and periodic schedule."
    ],
    lifeBenefits: [
      "Helps park emergency funds or upcoming expenses with predictable returns.",
      "Lets you compare how compounding frequency changes final maturity."
    ]
  },
  {
    id: "rd-calculator-guide",
    category: "Savings",
    calculator: "RD Calculator",
    title: "Recurring Deposit (RD) Calculator: Building a Monthly Savings Habit",
    date: "Draft Ready",
    readTime: "4 min read",
    calcLink: "calculators/rd.html",
    summary: "Share how fixed monthly RD deposits compound quarterly and help turn regular salary savings into a target corpus.",
    howToUse: [
      "Enter your monthly deposit amount and annual RD interest rate.",
      "Choose your tenure in Years or Months.",
      "Review total invested vs. interest earned and export the monthly table."
    ],
    lifeBenefits: [
      "Builds disciplined monthly saving without needing a large lump sum upfront.",
      "Useful for annual insurance renewals, travel funds, or upcoming milestones."
    ]
  },
  {
    id: "ppf-calculator-guide",
    category: "Savings",
    calculator: "PPF Calculator",
    title: "PPF Calculator: Long-Term Compounding Guide & Everyday Life Benefits",
    date: "Draft Ready",
    readTime: "5 min read",
    calcLink: "calculators/ppf.html",
    summary: "Write how annual PPF contributions compound over a 15-year lock-in (and extensions) for long-term stability.",
    howToUse: [
      "Enter your yearly PPF investment (up to ₹1,50,000) and interest rate.",
      "Adjust tenure to see the standard 15-year cycle or extension periods.",
      "Compare principal vs. interest across the year-by-year schedule."
    ],
    lifeBenefits: [
      "Encourages steady long-term wealth building for retirement or major life goals.",
      "Visualizes how compounding accelerates in later years."
    ]
  },
  {
    id: "sip-calculator-guide",
    category: "Investments",
    calculator: "SIP Calculator",
    title: "SIP Calculator: How Monthly Investing Works & Why Time Matters",
    date: "Draft Ready",
    readTime: "5 min read",
    calcLink: "calculators/sip.html",
    summary: "Explain how consistent monthly SIPs average market timing and harness compounding over multi-year horizons.",
    howToUse: [
      "Enter your planned monthly SIP amount and expected annual return rate.",
      "Set your investment horizon in Years or Months.",
      "Use the Graph tab and monthly schedule to track invested capital vs. returns."
    ],
    lifeBenefits: [
      "Makes wealth creation approachable through manageable monthly amounts.",
      "Helps map investments to future goals like education, home down payments, or retirement."
    ]
  },
  {
    id: "compound-interest-guide",
    category: "Investments",
    calculator: "Compound Interest Calculator",
    title: "Compound Interest Calculator: Seeing 'Interest on Interest' in Action",
    date: "Draft Ready",
    readTime: "4 min read",
    calcLink: "calculators/compound-interest.html",
    summary: "Show how compounding frequency and time period multiply growth compared to non-compounding figures.",
    howToUse: [
      "Input your principal amount, annual rate, and time period.",
      "Select Yearly, Half-Yearly, Quarterly, or Monthly compounding.",
      "Check the month-by-month growth schedule and download CSV data."
    ],
    lifeBenefits: [
      "Clarifies why starting earlier and keeping money invested longer makes a big difference.",
      "Helps evaluate compounding across different financial products."
    ]
  },
  {
    id: "gst-calculator-guide",
    category: "Tax",
    calculator: "GST Calculator",
    title: "GST Calculator: Exclusive vs. Inclusive GST & CGST/SGST Breakdown",
    date: "Draft Ready",
    readTime: "4 min read",
    calcLink: "calculators/gst.html",
    summary: "Guide users on adding GST to a base price, extracting base price from a MRP/gross bill, and reading CGST/SGST vs. IGST.",
    howToUse: [
      "Choose GST Exclusive (+) to add tax or GST Inclusive (−) to extract base value.",
      "Enter the amount, select a GST slab (0%, 3%, 5%, 18%, 40%) or custom rate, and pick supply type.",
      "Compare slab numbers in the table or export the breakdown as CSV."
    ],
    lifeBenefits: [
      "Saves time during billing, invoicing, budgeting, and expense checks.",
      "Clearly separates net value from tax so you know exact prices."
    ]
  },
  {
    id: "income-tax-calculator-guide",
    category: "Tax",
    calculator: "Income Tax Calculator",
    title: "Income Tax Calculator: New vs. Old Regime & Deductions Explained",
    date: "Draft Ready",
    readTime: "6 min read",
    calcLink: "calculators/income-tax.html",
    summary: "Walk through New vs. Old tax regimes, standard deduction, slabs, and deductions like 80C, 80D, and HRA.",
    howToUse: [
      "Select New Regime or Old Regime and enter your annual gross income.",
      "For Old Regime, enter eligible deductions (such as 80C, 80D, and HRA) and age group.",
      "Review estimated annual/monthly tax, net take-home, and slab-by-slab figures."
    ],
    lifeBenefits: [
      "Helps estimate annual tax and monthly take-home pay ahead of time.",
      "Makes it easier to see whether deductions under the Old Regime benefit your situation."
    ]
  },
  {
    id: "simple-interest-guide",
    category: "General",
    calculator: "Simple Interest Calculator",
    title: "Simple Interest Calculator: Quick Math for Short-Term Borrowing & Lending",
    date: "Draft Ready",
    readTime: "3 min read",
    calcLink: "calculators/simple-interest.html",
    summary: "Explain how linear simple interest works on principal and why it differs from compounding.",
    howToUse: [
      "Enter the principal amount, annual interest rate, and time period (Years or Months).",
      "View total simple interest, total amount, and the month-by-month breakdown.",
      "Export the schedule to CSV if needed."
    ],
    lifeBenefits: [
      "Great for quick checks on short-term loans, informal lending, or basic interest estimates.",
      "Provides a clear baseline when comparing against compound interest."
    ]
  },
  {
    id: "percentage-calculator-guide",
    category: "General",
    calculator: "Percentage Calculator",
    title: "Percentage Calculator: Discounts, Shares, and Percentage Changes Made Easy",
    date: "Draft Ready",
    readTime: "3 min read",
    calcLink: "calculators/percentage.html",
    summary: "Show how to calculate X% of a value, find what % X is of Y, and measure percentage increases or decreases.",
    howToUse: [
      "Pick the calculation mode: X% of Value, X is what % of Y, or Percentage Change.",
      "Enter your two numbers or adjust the sliders.",
      "Check quick add/subtract/difference figures and download the summary CSV."
    ],
    lifeBenefits: [
      "Handy for shopping discounts, bill splits, expense shares, and salary or price changes.",
      "Eliminates mental math mistakes in everyday decisions."
    ]
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const blogGrid = document.getElementById("blogGrid");
  const filterGroup = document.getElementById("blogFilterGroup");
  const searchInput = document.getElementById("blogSearch");
  const emptyState = document.getElementById("blogEmptyState");

  const readerSection = document.getElementById("articleReaderSection");
  const closeArticleBtn = document.getElementById("closeArticleBtn");
  const readerBadge = document.getElementById("readerBadge");
  const readerTitle = document.getElementById("readerTitle");
  const readerMeta = document.getElementById("readerMeta");
  const readerSummary = document.getElementById("readerSummary");
  const readerHowToUse = document.getElementById("readerHowToUse");
  const readerLifeBenefits = document.getElementById("readerLifeBenefits");
  const readerCalcLink = document.getElementById("readerCalcLink");

  if (!blogGrid) return;

  let activeCategory = "all";
  let searchQuery = "";

  function openPost(postId) {
    const post = BLOG_POSTS.find((item) => item.id === postId);
    if (!post) return;

    readerBadge.textContent = `${post.category.toUpperCase()} · ${post.calculator.toUpperCase()}`;
    readerTitle.textContent = post.title;
    readerMeta.textContent = `${post.date} · ${post.readTime}`;
    readerSummary.textContent = post.summary;

    readerHowToUse.innerHTML = post.howToUse.map((step) => `<li>${step}</li>`).join("");
    readerLifeBenefits.innerHTML = post.lifeBenefits.map((benefit) => `<li>${benefit}</li>`).join("");
    readerCalcLink.href = post.calcLink;
    readerCalcLink.textContent = `Open ${post.calculator} →`;

    readerSection.hidden = false;
    readerSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderPosts() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = BLOG_POSTS.filter((post) => {
      const matchesCat = activeCategory === "all" || post.category === activeCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.calculator.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    emptyState.hidden = filtered.length > 0;

    blogGrid.innerHTML = filtered
      .map(
        (post) => `
        <article class="calc-panel" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px;">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
              <span class="badge-pill">${post.category.toUpperCase()}</span>
              <small style="color:var(--muted);font-weight:600;">${post.date} · ${post.readTime}</small>
            </div>
            <h3 style="font:700 17px/1.35 Manrope,sans-serif;color:var(--navy);margin:0 0 8px;">${post.title}</h3>
            <p class="sub" style="margin:0;font-size:13px;">${post.summary}</p>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding-top:8px;border-top:1px solid var(--border);">
            <button type="button" class="btn-reset read-post-btn" data-post-id="${post.id}">Read guide</button>
            <a href="${post.calcLink}" class="plain-link" style="font-size:12.5px;">Try ${post.calculator} →</a>
          </div>
        </article>`
      )
      .join("");
  }

  if (filterGroup) {
    filterGroup.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      activeCategory = btn.dataset.filter;
      filterGroup.querySelectorAll("[data-filter]").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      renderPosts();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      searchQuery = searchInput.value;
      renderPosts();
    });
  }

  blogGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".read-post-btn");
    if (!btn) return;
    openPost(btn.dataset.postId);
  });

  if (closeArticleBtn) {
    closeArticleBtn.addEventListener("click", () => {
      readerSection.hidden = true;
    });
  }

  renderPosts();
});
