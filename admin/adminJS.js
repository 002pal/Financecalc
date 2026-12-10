// Change this passcode before deploying to production
const ADMIN_PASSCODE = "admin1234";
const STORAGE_KEY = "financecalc_blogs_v1";
const SESSION_KEY = "financecalc_admin_unlocked";

// Available Calculators -> Automatically maps selection to name, link & default category
const CALCULATOR_OPTIONS = [
    { key: "emi", name: "EMI Calculator", link: "calculators/emi.html", category: "Loans" },
    { key: "home-loan", name: "Home Loan Calculator", link: "calculators/home-loan.html", category: "Loans" },
    { key: "car-loan", name: "Car Loan Calculator", link: "calculators/car-loan.html", category: "Loans" },
    { key: "fd", name: "FD Calculator", link: "calculators/fd.html", category: "Savings" },
    { key: "rd", name: "RD Calculator", link: "calculators/rd.html", category: "Savings" },
    { key: "ppf", name: "PPF Calculator", link: "calculators/ppf.html", category: "Savings" },
    { key: "epf", name: "EPF Calculator", link: "calculators/epf.html", category: "Savings" },
    { key: "sip", name: "SIP Calculator", link: "calculators/sip.html", category: "Investments" },
    { key: "compound-interest", name: "Compound Interest Calculator", link: "calculators/compound-interest.html", category: "Investments" },
    { key: "income-tax", name: "Income Tax Calculator", link: "calculators/income-tax.html", category: "Tax" },
    { key: "gst", name: "GST Calculator", link: "calculators/gst.html", category: "Tax" },
    { key: "simple-interest", name: "Simple Interest Calculator", link: "calculators/simple-interest.html", category: "General" },
    { key: "percentage", name: "Percentage Calculator", link: "calculators/percentage.html", category: "General" },
    { key: "all", name: "All Calculators", link: "index.html#calculators", category: "Personal Finance" },
];

const loginView = document.getElementById("loginView");
const adminApp = document.getElementById("adminApp");
const loginForm = document.getElementById("loginForm");
const adminPassInput = document.getElementById("adminPassInput");
const loginError = document.getElementById("loginError");
const logoutBtn = document.getElementById("logoutBtn");

const blogForm = document.getElementById("blogForm");
const editorHeading = document.getElementById("editorHeading");
const blogIdInput = document.getElementById("blogId");
const blogTitleInput = document.getElementById("blogTitle");
const blogCalculatorSelect = document.getElementById("blogCalculator");
const selectedCalcPreview = document.getElementById("selectedCalcPreview");
const blogSlugInput = document.getElementById("blogSlug");
const blogCategoryInput = document.getElementById("blogCategory");
const blogAuthorInput = document.getElementById("blogAuthor");
const blogDateInput = document.getElementById("blogDate");
const blogStatusInput = document.getElementById("blogStatus");
const blogExcerptInput = document.getElementById("blogExcerpt");
const blogContentInput = document.getElementById("blogContent");
const saveBlogBtn = document.getElementById("saveBlogBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");
const newBlogBtn = document.getElementById("newBlogBtn");
const statusBanner = document.getElementById("statusBanner");

const blogListEl = document.getElementById("blogList");
const blogCountEl = document.getElementById("blogCount");
const searchBlogsInput = document.getElementById("searchBlogsInput");
const filterStatusSelect = document.getElementById("filterStatusSelect");
const exportJsonBtn = document.getElementById("exportJsonBtn");
const reloadJsonBtn = document.getElementById("reloadJsonBtn");

let blogs = [];
let editingId = null;

function initCalculatorDropdown() {
    blogCalculatorSelect.innerHTML = CALCULATOR_OPTIONS.map(
        (opt) => `<option value="${opt.key}">${opt.name}</option>`
    ).join("");
    updateCalcPreview(false);
}

function getSelectedCalculator() {
    return (
        CALCULATOR_OPTIONS.find((opt) => opt.key === blogCalculatorSelect.value) ||
        CALCULATOR_OPTIONS[0]
    );
}

function updateCalcPreview(syncCategory = true) {
    const selected = getSelectedCalculator();
    selectedCalcPreview.textContent = `Button: "Open ${selected.name} →" (${selected.link})`;
    if (syncCategory && selected.category) {
        blogCategoryInput.value = selected.category;
    }
}

blogCalculatorSelect.addEventListener("change", () => {
    updateCalcPreview(true);
});

function showNotice(msg, type = "ok") {
    statusBanner.textContent = msg;
    statusBanner.className = `status-banner show ${type}`;
    clearTimeout(showNotice._t);
    showNotice._t = setTimeout(() => {
        statusBanner.classList.remove("show");
    }, 4500);
}

function slugify(text) {
    return String(text || "")
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");
}

function setTodayDate() {
    blogDateInput.value = new Date().toISOString().slice(0, 10);
}

function resetEditor() {
    editingId = null;
    blogForm.reset();
    blogIdInput.value = "";
    blogCalculatorSelect.value = "emi";
    updateCalcPreview(true);
    blogAuthorInput.value = "FinanceCalc Editorial";
    blogStatusInput.value = "published";
    setTodayDate();
    editorHeading.textContent = "Create New Blog";
    saveBlogBtn.textContent = "Save & Publish Blog";
    cancelEditBtn.hidden = true;
    renderBlogList();
}

async function loadBlogs(forceServer = false) {
    const cached = localStorage.getItem(STORAGE_KEY);
    if (!forceServer && cached) {
        try {
            blogs = JSON.parse(cached);
            renderBlogList();
            return;
        } catch (e) { }
    }

    try {
        const res = await fetch(`../data/blogs.json?t=${Date.now()}`);
        if (res.ok) {
            blogs = await res.json();
            localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
            if (forceServer) showNotice("Synced latest posts from data/blogs.json.");
        }
    } catch (err) {
        blogs = [];
    }
    renderBlogList();
}

async function persistBlogs(actionLabel) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));

    // Attempt automatic PHP save if hosted on Hostinger / PHP server
    try {
        const res = await fetch("save-blogs.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ passcode: ADMIN_PASSCODE, blogs }),
        });
        if (res.ok) {
            const data = await res.json();
            if (data.ok) {
                showNotice(`${actionLabel} & saved directly to data/blogs.json on server.`, "ok");
                return;
            }
        }
    } catch (e) {
        // Static hosting fallback (GitHub Pages / local)
    }

    showNotice(
        `${actionLabel} in browser storage. Click "Download blogs.json" to update data/blogs.json on GitHub.`,
        "warn"
    );
}

function renderBlogList() {
    const q = searchBlogsInput.value.trim().toLowerCase();
    const statusFilter = filterStatusSelect.value;

    const filtered = blogs.filter((b) => {
        const matchesStatus = statusFilter === "all" || b.status === statusFilter;
        const matchesQuery =
            !q ||
            b.title.toLowerCase().includes(q) ||
            (b.calculator || "").toLowerCase().includes(q) ||
            (b.category || "").toLowerCase().includes(q);
        return matchesStatus && matchesQuery;
    });

    blogCountEl.textContent = String(filtered.length);

    if (!filtered.length) {
        blogListEl.innerHTML = `<p style="color:var(--muted);font-size:13px;margin:8px 0;">No blog posts match your filter.</p>`;
        return;
    }

    blogListEl.innerHTML = filtered
        .map(
            (blog) => `
          <article class="blog-item ${editingId === blog.id ? "editing" : ""}">
            <div class="blog-item-top">
              <h3 class="blog-item-title">${escapeHtml(blog.title)}</h3>
              <span class="pill ${blog.status === "published" ? "published" : "draft"}">${escapeHtml(blog.status)}</span>
            </div>
            <div class="blog-meta">
              <span class="pill cat">${escapeHtml(blog.category || "General")}</span>
              ${blog.calculator ? `<span class="pill calc">${escapeHtml(blog.calculator)}</span>` : ""}
              <span>${escapeHtml(blog.date || "")}</span>
              <span>· ${escapeHtml(blog.author || "")}</span>
            </div>
            <div style="font-size:13px;color:var(--muted);">${escapeHtml(blog.excerpt || blog.summary || "")}</div>
            <div class="blog-actions">
              <button type="button" class="btn btn-outline btn-sm" data-action="edit" data-id="${blog.id}">Edit</button>
              <button type="button" class="btn btn-outline btn-sm" data-action="toggle" data-id="${blog.id}">
                ${blog.status === "published" ? "Move to Draft" : "Publish"}
              </button>
              <button type="button" class="btn btn-danger btn-sm" data-action="delete" data-id="${blog.id}">Delete</button>
            </div>
          </article>`
        )
        .join("");
}

function escapeHtml(str) {
    return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

// Auto-generate slug while creating a new post
blogTitleInput.addEventListener("input", () => {
    if (!editingId) {
        blogSlugInput.value = slugify(blogTitleInput.value);
    }
});

// Save (Create or Update)
blogForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const title = blogTitleInput.value.trim();
    const slug = slugify(blogSlugInput.value || title);
    const selectedCalc = getSelectedCalculator();
    const existing = editingId ? blogs.find((b) => b.id === editingId) : null;

    const postObj = {
        ...(existing || {}),
        id: editingId || `blog-${Date.now()}`,
        title,
        slug,
        calculator: selectedCalc.name,
        calcLink: selectedCalc.link,
        category: blogCategoryInput.value,
        author: blogAuthorInput.value.trim() || "FinanceCalc Editorial",
        date: blogDateInput.value,
        status: blogStatusInput.value,
        excerpt: blogExcerptInput.value.trim(),
        summary: blogExcerptInput.value.trim(),
        content: blogContentInput.value.trim(),
    };

    if (editingId) {
        const idx = blogs.findIndex((b) => b.id === editingId);
        if (idx !== -1) blogs[idx] = postObj;
        await persistBlogs("Blog updated");
    } else {
        blogs.unshift(postObj);
        await persistBlogs("New blog created");
    }

    resetEditor();
});

// Edit / Toggle Status / Delete actions
blogListEl.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;

    const id = btn.dataset.id;
    const action = btn.dataset.action;
    const idx = blogs.findIndex((b) => b.id === id);
    if (idx === -1) return;

    if (action === "edit") {
        const b = blogs[idx];
        editingId = b.id;
        blogIdInput.value = b.id;
        blogTitleInput.value = b.title;
        blogSlugInput.value = b.slug || slugify(b.title);

        const matchedCalc = CALCULATOR_OPTIONS.find(
            (opt) => opt.link === b.calcLink || opt.name === b.calculator
        );
        blogCalculatorSelect.value = matchedCalc ? matchedCalc.key : "all";
        updateCalcPreview(false);

        blogCategoryInput.value = b.category || "Loans";
        blogAuthorInput.value = b.author || "FinanceCalc Editorial";
        blogDateInput.value = b.date || new Date().toISOString().slice(0, 10);
        blogStatusInput.value = b.status || "published";
        blogExcerptInput.value = b.excerpt || b.summary || "";
        blogContentInput.value = b.content || "";

        editorHeading.textContent = "Edit Blog Post";
        saveBlogBtn.textContent = "Update Blog";
        cancelEditBtn.hidden = false;
        renderBlogList();
        window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (action === "toggle") {
        blogs[idx].status = blogs[idx].status === "published" ? "draft" : "published";
        await persistBlogs(`Post marked as ${blogs[idx].status}`);
        renderBlogList();
    } else if (action === "delete") {
        const confirmed = confirm(`Delete "${blogs[idx].title}" permanently?`);
        if (!confirmed) return;
        blogs.splice(idx, 1);
        if (editingId === id) resetEditor();
        await persistBlogs("Blog deleted");
        renderBlogList();
    }
});

cancelEditBtn.addEventListener("click", resetEditor);
newBlogBtn.addEventListener("click", resetEditor);
searchBlogsInput.addEventListener("input", renderBlogList);
filterStatusSelect.addEventListener("change", renderBlogList);
reloadJsonBtn.addEventListener("click", () => loadBlogs(true));

// Export blogs.json for GitHub / static upload
exportJsonBtn.addEventListener("click", () => {
    const jsonStr = JSON.stringify(blogs, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "blogs.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});

// Passcode Authentication
function unlockApp() {
    sessionStorage.setItem(SESSION_KEY, "1");
    loginView.hidden = true;
    adminApp.hidden = false;
    initCalculatorDropdown();
    setTodayDate();
    loadBlogs(false);
}

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (adminPassInput.value === ADMIN_PASSCODE) {
        loginError.style.display = "none";
        unlockApp();
    } else {
        loginError.style.display = "block";
    }
});

logoutBtn.addEventListener("click", () => {
    sessionStorage.removeItem(SESSION_KEY);
    adminApp.hidden = true;
    loginView.hidden = false;
    adminPassInput.value = "";
});

if (sessionStorage.getItem(SESSION_KEY) === "1") {
    unlockApp();
}
