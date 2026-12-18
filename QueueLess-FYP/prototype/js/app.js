/* QueueLess - Frontend UI Prototype Logic
   Note: Pure client-side demonstration using simulated sample data and localStorage.
   No real authentication, MySQL database, Socket.IO server, or trained ML model is connected. */

(function () {
  "use strict";

  const STORAGE_KEY = "queueless_prototype_state_v1";

  function createInitialState() {
    return {
      currentUser: {
        name: "Amina Rahman",
        universityId: "STU-2026-0412",
        email: "a.rahman@university-demo.ac.uk",
        role: "student"
      },
      departments: [
        {
          id: "FEE",
          name: "Fee Department",
          shortCode: "FEE",
          status: "Open",
          activeCounters: 2,
          avgServiceMins: 5,
          nextSeq: 15,
          description: "Tuition fee payments, instalment plans, bursary queries, and financial statements."
        },
        {
          id: "ADM",
          name: "Admissions",
          shortCode: "ADM",
          status: "Open",
          activeCounters: 2,
          avgServiceMins: 6,
          nextSeq: 10,
          description: "Enrolment verification, academic document checks, offers, and programme transfers."
        },
        {
          id: "AFF",
          name: "Student Affairs",
          shortCode: "AFF",
          status: "Open",
          activeCounters: 1,
          avgServiceMins: 7,
          nextSeq: 23,
          description: "Campus ID replacement, accommodation support, student wellbeing, and societies."
        },
        {
          id: "ITD",
          name: "IT Help Desk",
          shortCode: "ITD",
          status: "Open",
          activeCounters: 2,
          avgServiceMins: 4,
          nextSeq: 6,
          description: "Campus Wi-Fi setup, institutional email recovery, MFA resets, and lab software access."
        }
      ],
      tokens: [
        {
          id: "t-fee-011",
          code: "FEE-011",
          departmentId: "FEE",
          studentName: "Daniel Okafor",
          studentId: "STU-2026-0198",
          status: "Serving",
          counter: "Counter 2",
          issuedAt: "09:40",
          isCurrentUser: false,
          recoveryCount: 0
        },
        {
          id: "t-fee-012",
          code: "FEE-012",
          departmentId: "FEE",
          studentName: "Priya Patel",
          studentId: "STU-2026-0244",
          status: "Waiting",
          counter: null,
          issuedAt: "09:46",
          isCurrentUser: false,
          recoveryCount: 0
        },
        {
          id: "t-fee-013",
          code: "FEE-013",
          departmentId: "FEE",
          studentName: "Liam Murphy",
          studentId: "STU-2026-0301",
          status: "Waiting",
          counter: null,
          issuedAt: "09:51",
          isCurrentUser: false,
          recoveryCount: 0
        },
        {
          id: "t-fee-014",
          code: "FEE-014",
          departmentId: "FEE",
          studentName: "Amina Rahman",
          studentId: "STU-2026-0412",
          status: "Waiting",
          counter: null,
          issuedAt: "09:55",
          isCurrentUser: true,
          recoveryCount: 0
        },
        {
          id: "t-adm-007",
          code: "ADM-007",
          departmentId: "ADM",
          studentName: "Sofia Chen",
          studentId: "STU-2026-0115",
          status: "Serving",
          counter: "Counter 1",
          issuedAt: "09:38",
          isCurrentUser: false,
          recoveryCount: 0
        },
        {
          id: "t-adm-008",
          code: "ADM-008",
          departmentId: "ADM",
          studentName: "Noah Bennett",
          studentId: "STU-2026-0332",
          status: "Waiting",
          counter: null,
          issuedAt: "09:49",
          isCurrentUser: false,
          recoveryCount: 0
        },
        {
          id: "t-adm-009",
          code: "ADM-009",
          departmentId: "ADM",
          studentName: "Hana Al-Mansoor",
          studentId: "STU-2026-0388",
          status: "Waiting",
          counter: null,
          issuedAt: "09:54",
          isCurrentUser: false,
          recoveryCount: 0
        },
        {
          id: "t-aff-020",
          code: "AFF-020",
          departmentId: "AFF",
          studentName: "Ethan Brooks",
          studentId: "STU-2026-0150",
          status: "Serving",
          counter: "Counter 1",
          issuedAt: "09:35",
          isCurrentUser: false,
          recoveryCount: 0
        },
        {
          id: "t-aff-021",
          code: "AFF-021",
          departmentId: "AFF",
          studentName: "Chloe Davies",
          studentId: "STU-2026-0289",
          status: "Waiting",
          counter: null,
          issuedAt: "09:47",
          isCurrentUser: false,
          recoveryCount: 0
        },
        {
          id: "t-aff-022",
          code: "AFF-022",
          departmentId: "AFF",
          studentName: "Zainab Malik",
          studentId: "STU-2026-0399",
          status: "Waiting",
          counter: null,
          issuedAt: "09:56",
          isCurrentUser: false,
          recoveryCount: 0
        },
        {
          id: "t-itd-004",
          code: "ITD-004",
          departmentId: "ITD",
          studentName: "Oliver Wright",
          studentId: "STU-2026-0205",
          status: "Serving",
          counter: "Counter 1",
          issuedAt: "09:44",
          isCurrentUser: false,
          recoveryCount: 0
        },
        {
          id: "t-itd-005",
          code: "ITD-005",
          departmentId: "ITD",
          studentName: "Maya Lin",
          studentId: "STU-2026-0367",
          status: "Waiting",
          counter: null,
          issuedAt: "09:53",
          isCurrentUser: false,
          recoveryCount: 0
        }
      ],
      completedCounts: {
        FEE: 10,
        ADM: 6,
        AFF: 19,
        ITD: 3
      },
      missedRecoveredCount: 2,
      activeStudentTokenId: "t-fee-014",
      adminFilterDeptId: "ALL",
      notifications: [
        {
          id: "n-1",
          message: "Sample token FEE-014 generated for Fee Department (Demo Queue).",
          time: "09:55"
        },
        {
          id: "n-2",
          message: "Counter 2 is currently serving FEE-011.",
          time: "09:52"
        }
      ],
      sampleVisitHistory: [
        {
          code: "ITD-002",
          department: "IT Help Desk",
          date: "14 Dec 2026",
          waitTime: "6 mins (Demo)",
          status: "Completed"
        },
        {
          code: "ADM-004",
          department: "Admissions",
          date: "09 Dec 2026",
          waitTime: "11 mins (Demo)",
          status: "Completed"
        }
      ]
    };
  }

  let memoryFallbackState = null;

  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const fresh = createInitialState();
        saveState(fresh);
        return fresh;
      }
      return JSON.parse(raw);
    } catch (err) {
      if (!memoryFallbackState) {
        memoryFallbackState = createInitialState();
      }
      return memoryFallbackState;
    }
  }

  function saveState(state) {
    memoryFallbackState = state;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      // Ignore storage quota / strict file:// restrictions
    }
  }

  function resetDemoState() {
    const fresh = createInitialState();
    saveState(fresh);
    return fresh;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getCurrentTimeHHMM() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    return hh + ":" + mm;
  }

  function pushNotification(state, message) {
    state.notifications.unshift({
      id: "n-" + Date.now(),
      message: message,
      time: getCurrentTimeHHMM()
    });
    if (state.notifications.length > 8) {
      state.notifications = state.notifications.slice(0, 8);
    }
  }

  function getDepartmentById(state, deptId) {
    return state.departments.find((d) => d.id === deptId) || state.departments[0];
  }

  function getEligibleQueueTokens(state, deptId) {
    return state.tokens.filter(
      (t) => t.departmentId === deptId && (t.status === "Reinstated" || t.status === "Waiting")
    );
  }

  function getSortedEligibleQueue(state, deptId) {
    const eligible = getEligibleQueueTokens(state, deptId);
    const reinstated = eligible.filter((t) => t.status === "Reinstated");
    const waiting = eligible.filter((t) => t.status === "Waiting");
    return reinstated.concat(waiting);
  }

  function getDepartmentWaitEstimate(state, deptId) {
    const dept = getDepartmentById(state, deptId);
    const waitingCount = getEligibleQueueTokens(state, deptId).length;
    const counters = Math.max(1, dept.activeCounters);
    const raw = Math.round(((waitingCount + 1) * dept.avgServiceMins) / counters);
    return Math.max(3, raw);
  }

  function getTokenQueueMetrics(state, token) {
    const dept = getDepartmentById(state, token.departmentId);
    const servingToken =
      state.tokens.find(
        (t) =>
          t.departmentId === token.departmentId &&
          (t.status === "Serving" || t.status === "Called")
      ) || null;

    const orderedQueue = getSortedEligibleQueue(state, token.departmentId);
    const indexInQueue = orderedQueue.findIndex((t) => t.id === token.id);
    const peopleAhead = indexInQueue >= 0 ? indexInQueue : 0;
    const queuePosition = indexInQueue >= 0 ? indexInQueue + 1 : 0;

    let estMins = 0;
    if (token.status === "Waiting" || token.status === "Reinstated") {
      const counters = Math.max(1, dept.activeCounters);
      estMins = Math.max(3, Math.round(((peopleAhead + 1) * dept.avgServiceMins) / counters));
    } else if (token.status === "Called") {
      estMins = 1;
    } else {
      estMins = 0;
    }

    return {
      department: dept,
      servingToken: servingToken,
      peopleAhead: peopleAhead,
      queuePosition: queuePosition,
      estimatedWaitMins: estMins
    };
  }

  function getStatusBadgeClass(status) {
    const lower = String(status).toLowerCase();
    if (lower === "called") return "badge-called";
    if (lower === "serving") return "badge-serving";
    if (lower === "completed") return "badge-completed";
    if (lower === "missed") return "badge-missed";
    if (lower === "reinstated") return "badge-reinstated";
    return "badge-waiting";
  }

  function generateTokenForDepartment(deptId) {
    const state = loadState();
    const dept = getDepartmentById(state, deptId);

    // Replace previous active token for current demo student cleanly
    state.tokens.forEach((t) => {
      if (t.isCurrentUser && (t.status === "Waiting" || t.status === "Reinstated" || t.status === "Called")) {
        t.status = "Cancelled";
        t.isCurrentUser = false;
      }
    });

    const seqNum = String(dept.nextSeq).padStart(3, "0");
    const newCode = dept.shortCode + "-" + seqNum;
    dept.nextSeq += 1;

    const newToken = {
      id: "t-" + dept.shortCode.toLowerCase() + "-" + seqNum + "-" + Date.now(),
      code: newCode,
      departmentId: dept.id,
      studentName: state.currentUser.name,
      studentId: state.currentUser.universityId,
      status: "Waiting",
      counter: null,
      issuedAt: getCurrentTimeHHMM(),
      isCurrentUser: true,
      recoveryCount: 0
    };

    state.tokens.push(newToken);
    state.activeStudentTokenId = newToken.id;
    pushNotification(
      state,
      "Generated demo token " + newCode + " for " + dept.name + "."
    );
    saveState(state);
    return newToken;
  }

  function advanceDepartmentQueue(deptId) {
    const state = loadState();
    const dept = getDepartmentById(state, deptId);

    // Complete any currently serving or called token in this department
    const currentActive = state.tokens.find(
      (t) =>
        t.departmentId === dept.id &&
        (t.status === "Serving" || t.status === "Called")
    );
    if (currentActive) {
      currentActive.status = "Completed";
      state.completedCounts[dept.id] = (state.completedCounts[dept.id] || 0) + 1;
    }

    const nextQueue = getSortedEligibleQueue(state, dept.id);
    if (nextQueue.length === 0) {
      saveState(state);
      return { calledToken: null, department: dept };
    }

    const nextToken = nextQueue[0];
    const counterNum = "Counter " + (((state.completedCounts[dept.id] || 0) % dept.activeCounters) + 1);
    nextToken.status = nextToken.isCurrentUser ? "Called" : "Serving";
    nextToken.counter = counterNum;

    pushNotification(
      state,
      "Token " + nextToken.code + " called to " + counterNum + " (" + dept.name + ")."
    );
    saveState(state);
    return { calledToken: nextToken, department: dept };
  }

  function initNavigation(pageKey) {
    const state = loadState();
    const navUserPill = document.getElementById("navUserPill");
    if (navUserPill) {
      const roleLabel = state.currentUser.role === "admin" ? "Admin/Staff Demo" : "Student Demo";
      navUserPill.textContent = state.currentUser.name + " (" + roleLabel + ")";
    }

    const navToggle = document.getElementById("navToggle");
    const navLinks = document.getElementById("navLinks");
    if (navToggle && navLinks) {
      navToggle.addEventListener("click", function () {
        const expanded = navLinks.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", String(expanded));
      });
    }

    document.querySelectorAll(".nav-link[data-nav]").forEach((link) => {
      if (link.getAttribute("data-nav") === pageKey) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    });

    const resetBtn = document.getElementById("resetDemoBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        resetDemoState();
        window.location.reload();
      });
    }
  }

  /* =========================================================
     PAGE 1: LOGIN & REGISTRATION (index.html)
     ========================================================= */
  function initLoginPage() {
    const tabSignIn = document.getElementById("tabSignIn");
    const tabRegister = document.getElementById("tabRegister");
    const loginPanel = document.getElementById("loginPanel");
    const registerPanel = document.getElementById("registerPanel");
    const authFeedback = document.getElementById("authFeedback");

    function showTab(mode) {
      const isLogin = mode === "login";
      tabSignIn.classList.toggle("active", isLogin);
      tabRegister.classList.toggle("active", !isLogin);
      tabSignIn.setAttribute("aria-selected", String(isLogin));
      tabRegister.setAttribute("aria-selected", String(!isLogin));
      loginPanel.classList.toggle("hidden", !isLogin);
      registerPanel.classList.toggle("hidden", isLogin);
      authFeedback.classList.add("hidden");
    }

    tabSignIn.addEventListener("click", function () {
      showTab("login");
    });
    tabRegister.addEventListener("click", function () {
      showTab("register");
    });

    const loginForm = document.getElementById("loginForm");
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value.trim();
      const role = document.getElementById("loginRole").value;
      const password = document.getElementById("loginPassword").value.trim();

      if (!email || !password) {
        authFeedback.textContent = "Please enter a sample email and password to preview the demo flow.";
        authFeedback.classList.remove("hidden");
        return;
      }

      const state = loadState();
      state.currentUser.email = email;
      state.currentUser.role = role;
      state.currentUser.name =
        role === "admin" ? "Dr. Tariq Mahmood (Staff)" : "Amina Rahman";
      state.currentUser.universityId =
        role === "admin" ? "STF-2026-0084" : "STU-2026-0412";
      saveState(state);

      window.location.href =
        role === "admin" ? "admin-dashboard.html" : "student-dashboard.html";
    });

    const registerForm = document.getElementById("registerForm");
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const fullName = document.getElementById("regName").value.trim();
      const uniId = document.getElementById("regUniId").value.trim();
      const email = document.getElementById("regEmail").value.trim();
      const role = document.getElementById("regRole").value;
      const password = document.getElementById("regPassword").value.trim();

      if (!fullName || !uniId || !email || password.length < 6) {
        authFeedback.textContent =
          "Please fill in all sample fields (minimum 6-character demo password).";
        authFeedback.classList.remove("hidden");
        return;
      }

      const state = loadState();
      state.currentUser = {
        name: fullName,
        universityId: uniId,
        email: email,
        role: role
      };

      const activeToken = state.tokens.find((t) => t.id === state.activeStudentTokenId);
      if (activeToken) {
        activeToken.studentName = fullName;
        activeToken.studentId = uniId;
      }

      pushNotification(state, "Demo profile created locally for " + fullName + ".");
      saveState(state);

      window.location.href =
        role === "admin" ? "admin-dashboard.html" : "student-dashboard.html";
    });

    document.getElementById("quickStudentBtn").addEventListener("click", function () {
      const state = loadState();
      state.currentUser = {
        name: "Amina Rahman",
        universityId: "STU-2026-0412",
        email: "a.rahman@university-demo.ac.uk",
        role: "student"
      };
      saveState(state);
      window.location.href = "student-dashboard.html";
    });

    document.getElementById("quickAdminBtn").addEventListener("click", function () {
      const state = loadState();
      state.currentUser = {
        name: "Service Counter Advisor",
        universityId: "STF-2026-0084",
        email: "staff.services@university-demo.ac.uk",
        role: "admin"
      };
      saveState(state);
      window.location.href = "admin-dashboard.html";
    });
  }

  /* =========================================================
     PAGE 2: STUDENT DASHBOARD (student-dashboard.html)
     ========================================================= */
  function initStudentDashboard() {
    const state = loadState();

    document.getElementById("studentWelcomeName").textContent = state.currentUser.name;
    document.getElementById("studentIdMeta").textContent =
      state.currentUser.universityId + " • " + state.currentUser.email;

    const activeToken = state.tokens.find((t) => t.id === state.activeStudentTokenId);
    const activeCardBody = document.getElementById("activeTokenSummary");

    if (activeToken && activeToken.status !== "Cancelled") {
      const metrics = getTokenQueueMetrics(state, activeToken);
      const badgeClass = getStatusBadgeClass(activeToken.status);
      activeCardBody.innerHTML =
        '<div class="card-header">' +
        '<div><span class="stat-label">Active Demo Token</span>' +
        '<div class="ticket-number-lg" style="font-size:2.1rem;">' + escapeHtml(activeToken.code) + "</div></div>" +
        '<span class="badge ' + badgeClass + '">' + escapeHtml(activeToken.status) + "</span>" +
        "</div>" +
        '<p style="margin:0 0 0.85rem;color:var(--text-light-muted);">Department: <strong style="color:var(--text-light);">' +
        escapeHtml(metrics.department.name) +
        "</strong></p>" +
        '<div class="grid-3" style="margin-bottom:1.1rem;">' +
        '<div><div class="stat-label">Queue Position</div><div style="font-size:1.35rem;font-weight:700;">' +
        (metrics.queuePosition > 0 ? "#" + metrics.queuePosition : activeToken.status) +
        "</div></div>" +
        '<div><div class="stat-label">People Ahead</div><div style="font-size:1.35rem;font-weight:700;">' +
        metrics.peopleAhead +
        "</div></div>" +
        '<div><div class="stat-label">Est. Wait (Demo)</div><div style="font-size:1.35rem;font-weight:700;">~' +
        metrics.estimatedWaitMins +
        " mins</div></div>" +
        "</div>" +
        '<div class="btn-row">' +
        '<a class="btn btn-beige" href="live-tracking.html">Track Live Queue</a>' +
        '<a class="btn btn-outline-light" href="token.html">View Digital Token</a>' +
        "</div>";
    } else {
      activeCardBody.innerHTML =
        '<div class="stat-label">No Active Token Selected</div>' +
        '<h3 style="margin:0.5rem 0;">Ready to join a university service queue?</h3>' +
        '<p style="color:var(--text-light-muted);margin:0 0 1.1rem;">Select one of the four campus service departments to generate a demonstration digital token.</p>' +
        '<a class="btn btn-beige" href="departments.html">Select Department</a>';
    }

    // Department snapshot grid
    const deptGrid = document.getElementById("dashboardDeptSnapshot");
    deptGrid.innerHTML = state.departments
      .map(function (dept) {
        const waitingCount = getEligibleQueueTokens(state, dept.id).length;
        const estWait = getDepartmentWaitEstimate(state, dept.id);
        return (
          '<article class="card">' +
          '<div class="card-header">' +
          '<span class="dept-code-box">' + escapeHtml(dept.shortCode) + "</span>" +
          '<span class="badge badge-open">' + escapeHtml(dept.status) + "</span>" +
          "</div>" +
          '<h3 style="margin:0 0 0.35rem;font-size:1rem;">' + escapeHtml(dept.name) + "</h3>" +
          '<p style="margin:0 0 0.75rem;font-size:0.84rem;color:var(--text-muted);">Waiting: <strong>' +
          waitingCount +
          "</strong> • Active Counters: <strong>" +
          dept.activeCounters +
          "</strong></p>" +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">' +
          '<span class="badge badge-estimate">Demo Est: ~' + estWait + " mins</span>" +
          '<a class="btn btn-sm btn-primary" href="departments.html">Join Queue</a>' +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    // Notifications list
    const feedEl = document.getElementById("studentNotificationsList");
    feedEl.innerHTML = state.notifications
      .slice(0, 4)
      .map(function (item) {
        return (
          '<li class="feed-item">' +
          escapeHtml(item.message) +
          '<span class="feed-time">Simulated Alert • ' + escapeHtml(item.time) + "</span>" +
          "</li>"
        );
      })
      .join("");

    // History table
    const historyBody = document.getElementById("studentHistoryBody");
    historyBody.innerHTML = state.sampleVisitHistory
      .map(function (row) {
        return (
          "<tr>" +
          '<td class="token-code">' + escapeHtml(row.code) + "</td>" +
          "<td>" + escapeHtml(row.department) + "</td>" +
          "<td>" + escapeHtml(row.date) + "</td>" +
          "<td>" + escapeHtml(row.waitTime) + "</td>" +
          '<td><span class="badge badge-completed">' + escapeHtml(row.status) + "</span></td>" +
          "</tr>"
        );
      })
      .join("");
  }

  /* =========================================================
     PAGE 3: DEPARTMENT SELECTION (departments.html)
     ========================================================= */
  function initDepartmentsPage() {
    const grid = document.getElementById("departmentsGrid");
    const feedback = document.getElementById("deptSelectionFeedback");

    function render() {
      const state = loadState();
      grid.innerHTML = state.departments
        .map(function (dept) {
          const waitingCount = getEligibleQueueTokens(state, dept.id).length;
          const estWait = getDepartmentWaitEstimate(state, dept.id);
          return (
            '<article class="card dept-card">' +
            "<div>" +
            '<div class="card-header">' +
            '<span class="dept-code-box">' + escapeHtml(dept.shortCode) + "</span>" +
            '<span class="badge badge-open">' + escapeHtml(dept.status) + "</span>" +
            "</div>" +
            '<h2 style="margin:0 0 0.4rem;font-size:1.25rem;">' + escapeHtml(dept.name) + "</h2>" +
            '<p style="margin:0 0 1rem;color:var(--text-muted);font-size:0.9rem;">' +
            escapeHtml(dept.description) +
            "</p>" +
            '<div class="dept-metrics">' +
            '<div class="dept-metric-item"><strong>' + waitingCount + "</strong><span>Waiting</span></div>" +
            '<div class="dept-metric-item"><strong>' + dept.activeCounters + "</strong><span>Counters</span></div>" +
            '<div class="dept-metric-item"><strong>~' + estWait + "m</strong><span>Demo Wait</span></div>" +
            "</div>" +
            "</div>" +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;">' +
            '<span class="badge badge-estimate">Demonstration Estimate</span>' +
            '<button type="button" class="btn btn-primary generate-token-btn" data-dept-id="' +
            escapeHtml(dept.id) +
            '">Select &amp; Generate Token</button>' +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }

    grid.addEventListener("click", function (e) {
      const btn = e.target.closest(".generate-token-btn");
      if (!btn) return;
      const deptId = btn.getAttribute("data-dept-id");
      const token = generateTokenForDepartment(deptId);
      feedback.textContent =
        "Generated demonstration token " + token.code + ". Opening Digital Token screen...";
      feedback.classList.remove("hidden");
      setTimeout(function () {
        window.location.href = "token.html";
      }, 280);
    });

    render();
  }

  /* =========================================================
     PAGE 4: DIGITAL TOKEN PAGE (token.html)
     ========================================================= */
  function initTokenPage() {
    const container = document.getElementById("tokenContainer");

    function render() {
      const state = loadState();
      const token = state.tokens.find((t) => t.id === state.activeStudentTokenId);

      if (!token || token.status === "Cancelled") {
        container.innerHTML =
          '<div class="card" style="text-align:center;padding:2.2rem;">' +
          '<p class="page-eyebrow">Digital Token</p>' +
          '<h2 style="margin:0 0 0.5rem;">No Active Demonstration Token</h2>' +
          '<p style="color:var(--text-muted);max-width:46ch;margin:0 auto 1.25rem;">' +
          "Select a university department to generate a new sample token, or restore the default sample data." +
          "</p>" +
          '<div class="btn-row" style="justify-content:center;">' +
          '<a class="btn btn-primary" href="departments.html">Select Department</a>' +
          '<button type="button" id="restoreSampleTokenBtn" class="btn btn-outline">Restore Sample Token (FEE-014)</button>' +
          "</div>" +
          "</div>";

        const restoreBtn = document.getElementById("restoreSampleTokenBtn");
        if (restoreBtn) {
          restoreBtn.addEventListener("click", function () {
            resetDemoState();
            render();
          });
        }
        return;
      }

      const metrics = getTokenQueueMetrics(state, token);
      const badgeClass = getStatusBadgeClass(token.status);
      const positionDisplay =
        metrics.queuePosition > 0 ? "#" + metrics.queuePosition : token.status;
      const waitDisplay =
        token.status === "Completed"
          ? "0 mins"
          : "~" + metrics.estimatedWaitMins + " mins";

      container.innerHTML =
        '<div class="ticket-card">' +
        '<div class="ticket-top">' +
        "<div>" +
        '<span class="stat-label" style="color:var(--text-light-muted);">Sample Digital Token</span>' +
        '<div class="ticket-number-lg">' + escapeHtml(token.code) + "</div>" +
        '<div style="margin-top:0.4rem;font-size:0.86rem;color:var(--text-light-muted);">' +
        "Issued for " + escapeHtml(token.studentName) + " (" + escapeHtml(token.studentId) + ") at " + escapeHtml(token.issuedAt) +
        "</div>" +
        "</div>" +
        '<div style="text-align:right;">' +
        '<span class="badge ' + badgeClass + '">' + escapeHtml(token.status) + "</span>" +
        '<div style="margin-top:0.55rem;font-size:0.78rem;color:var(--accent-beige);">Prototype Pass • Non-Production</div>' +
        "</div>" +
        "</div>" +
        '<div class="ticket-body">' +
        '<div class="ticket-meta-grid">' +
        '<div class="ticket-meta-box">' +
        '<span class="stat-label">Department Name</span>' +
        '<div style="font-size:1.1rem;font-weight:700;margin-top:0.35rem;">' + escapeHtml(metrics.department.name) + "</div>" +
        "</div>" +
        '<div class="ticket-meta-box">' +
        '<span class="stat-label">Queue Position</span>' +
        '<div style="font-size:1.35rem;font-weight:800;margin-top:0.25rem;">' + escapeHtml(positionDisplay) + "</div>" +
        '<div class="stat-note">' + metrics.peopleAhead + " ahead in queue</div>" +
        "</div>" +
        '<div class="ticket-meta-box">' +
        '<span class="stat-label">Estimated Waiting Time</span>' +
        '<div style="font-size:1.35rem;font-weight:800;margin-top:0.25rem;">' + escapeHtml(waitDisplay) + "</div>" +
        '<span class="badge badge-estimate" style="margin-top:0.35rem;">Demonstration Estimate (Not ML)</span>' +
        "</div>" +
        "</div>" +
        '<div class="alert-banner">' +
        "<strong>Prototype Notice:</strong> This estimated waiting time is a simulated demonstration calculation for UI preview purposes. " +
        "In the proposed full system, predictions will be generated by a trained Python Scikit-learn model." +
        "</div>" +
        '<div class="ticket-barcode" aria-hidden="true"></div>' +
        '<div class="btn-row" style="margin-top:1.35rem;justify-content:space-between;">' +
        '<div class="btn-row">' +
        '<a class="btn btn-primary" href="live-tracking.html">Open Live Queue Tracking</a>' +
        '<a class="btn btn-outline" href="departments.html">Switch Department</a>' +
        "</div>" +
        '<button type="button" id="cancelDemoTokenBtn" class="btn btn-danger-soft">Cancel Demo Token</button>' +
        "</div>" +
        "</div>" +
        "</div>";

      document.getElementById("cancelDemoTokenBtn").addEventListener("click", function () {
        const current = loadState();
        const target = current.tokens.find((t) => t.id === current.activeStudentTokenId);
        if (target) {
          target.status = "Cancelled";
          target.isCurrentUser = false;
          pushNotification(current, "Demo token " + target.code + " was cancelled by the student.");
          saveState(current);
        }
        render();
      });
    }

    render();
  }

  /* =========================================================
     PAGE 5: LIVE QUEUE TRACKING (live-tracking.html)
     ========================================================= */
  function initLiveTrackingPage() {
    let autoTimer = null;

    function render() {
      const state = loadState();
      const token =
        state.tokens.find((t) => t.id === state.activeStudentTokenId) ||
        state.tokens.find((t) => t.isCurrentUser);

      const contentEl = document.getElementById("liveTrackingBoard");

      if (!token || token.status === "Cancelled") {
        contentEl.innerHTML =
          '<div class="card" style="text-align:center;padding:2rem;">' +
          '<h2 style="margin:0 0 0.5rem;">No Active Token to Track</h2>' +
          '<p style="color:var(--text-muted);margin:0 0 1.2rem;">Generate a sample digital token first to watch simulated queue progression.</p>' +
          '<a class="btn btn-primary" href="departments.html">Select Department</a>' +
          "</div>";
        return;
      }

      const metrics = getTokenQueueMetrics(state, token);
      const servingCode = metrics.servingToken
        ? metrics.servingToken.code + " (" + (metrics.servingToken.counter || "Counter 1") + ")"
        : "Standby";
      const badgeClass = getStatusBadgeClass(token.status);

      const step1Done = true;
      const step2Current = token.status === "Waiting" || token.status === "Reinstated";
      const step2Done = token.status === "Called" || token.status === "Serving" || token.status === "Completed";
      const step3Current = token.status === "Called" || token.status === "Serving";
      const step3Done = token.status === "Completed";
      const step4Current = token.status === "Completed";

      const isMissed = token.status === "Missed";

      contentEl.innerHTML =
        '<div class="grid-4" style="margin-bottom:1.25rem;">' +
        '<div class="card-dark">' +
        '<div class="stat-label">Currently Serving Token</div>' +
        '<div class="stat-value token-code" style="color:var(--accent-beige);">' +
        escapeHtml(metrics.servingToken ? metrics.servingToken.code : "None") +
        "</div>" +
        '<div class="stat-note">' + escapeHtml(servingCode) + "</div>" +
        "</div>" +
        '<div class="card">' +
        '<div class="stat-label">People Ahead</div>' +
        '<div class="stat-value">' + metrics.peopleAhead + "</div>" +
        '<div class="stat-note">Department: ' + escapeHtml(metrics.department.name) + "</div>" +
        "</div>" +
        '<div class="card">' +
        '<div class="stat-label">Estimated Waiting Time</div>' +
        '<div class="stat-value">~' + metrics.estimatedWaitMins + " mins</div>" +
        '<span class="badge badge-estimate">Demonstration Estimate</span>' +
        "</div>" +
        '<div class="card">' +
        '<div class="stat-label">Queue Status</div>' +
        '<div style="margin:0.65rem 0 0.4rem;"><span class="badge ' + badgeClass + '">' +
        escapeHtml(token.status) +
        "</span></div>" +
        '<div class="stat-note">Your Token: <strong class="token-code">' + escapeHtml(token.code) + "</strong>" +
        (token.counter ? " • " + escapeHtml(token.counter) : "") +
        "</div>" +
        "</div>" +
        "</div>" +
        (isMissed
          ? '<div class="alert-banner" style="background-color:var(--status-missed-bg);border-color:#dfbbb6;color:var(--status-missed-fg);">' +
            "<strong>Missed Token Recovery Demo:</strong> Token <strong class=\"token-code\">" +
            escapeHtml(token.code) +
            "</strong> was marked Missed. In the proposed system, students can reinstate their token once within the grace period. " +
            '<div class="btn-row" style="margin-top:0.75rem;">' +
            '<button type="button" id="recoverMissedBtn" class="btn btn-primary btn-sm">Recover Missed Token (Demo)</button>' +
            "</div>" +
            "</div>"
          : "") +
        '<div class="card" style="margin-bottom:1.25rem;">' +
        '<div class="card-header"><h2 class="card-title">Live Token Lifecycle Progress (Simulated)</h2>' +
        '<span class="badge badge-estimate">Client-Side Demo Simulation</span></div>' +
        '<div class="stepper">' +
        '<div class="step-item ' + (step1Done ? "done" : "") + '"><strong>1. Token Issued</strong>' + escapeHtml(token.code) + " created</div>" +
        '<div class="step-item ' + (step2Done ? "done" : step2Current ? "current" : "") + '"><strong>2. Waiting in Queue</strong>' + metrics.peopleAhead + " ahead</div>" +
        '<div class="step-item ' + (step3Done ? "done" : step3Current ? "current" : "") + '"><strong>3. Called / Serving</strong>' + escapeHtml(token.counter || "Awaiting counter") + "</div>" +
        '<div class="step-item ' + (step4Current ? "done" : "") + '"><strong>4. Completed</strong>Service finished</div>' +
        "</div>" +
        "</div>" +
        '<div class="split-layout">' +
        '<section class="card">' +
        '<div class="card-header"><h2 class="card-title">Interactive Queue Simulation Controls</h2></div>' +
        '<p style="margin:0 0 1rem;color:var(--text-muted);font-size:0.9rem;">' +
        "Use these prototype controls to simulate real-time queue movement, or open the Admin Dashboard in another tab to call the next token." +
        "</p>" +
        '<div class="btn-row">' +
        '<button type="button" id="simAdvanceBtn" class="btn btn-primary">Simulate Queue Update</button>' +
        '<button type="button" id="simAutoBtn" class="btn btn-beige">' +
        (autoTimer ? "Stop Auto-Simulation" : "Start Auto-Simulation (3.5s)") +
        "</button>" +
        '<button type="button" id="simMissedBtn" class="btn btn-outline">Demo Missed-Token Recovery</button>' +
        "</div>" +
        "</section>" +
        '<section class="card">' +
        '<div class="card-header"><h2 class="card-title">Simulated Notification Feed</h2></div>' +
        '<ul class="feed-list">' +
        state.notifications
          .slice(0, 5)
          .map(function (n) {
            return (
              '<li class="feed-item">' +
              escapeHtml(n.message) +
              '<span class="feed-time">Simulated Event • ' + escapeHtml(n.time) + "</span>" +
              "</li>"
            );
          })
          .join("") +
        "</ul>" +
        "</section>" +
        "</div>";

      const advanceBtn = document.getElementById("simAdvanceBtn");
      if (advanceBtn) {
        advanceBtn.addEventListener("click", function () {
          advanceDepartmentQueue(token.departmentId);
          render();
        });
      }

      const autoBtn = document.getElementById("simAutoBtn");
      if (autoBtn) {
        autoBtn.addEventListener("click", function () {
          if (autoTimer) {
            clearInterval(autoTimer);
            autoTimer = null;
            render();
            return;
          }
          autoTimer = setInterval(function () {
            const current = loadState();
            const active = current.tokens.find((t) => t.id === current.activeStudentTokenId);
            if (!active || active.status === "Completed" || active.status === "Cancelled") {
              clearInterval(autoTimer);
              autoTimer = null;
              render();
              return;
            }
            advanceDepartmentQueue(active.departmentId);
            render();
          }, 3500);
          render();
        });
      }

      const missedBtn = document.getElementById("simMissedBtn");
      if (missedBtn) {
        missedBtn.addEventListener("click", function () {
          const current = loadState();
          const active = current.tokens.find((t) => t.id === current.activeStudentTokenId);
          if (active) {
            active.status = "Missed";
            pushNotification(
              current,
              "Demo alert: Token " + active.code + " marked Missed. Recovery window opened."
            );
            saveState(current);
          }
          render();
        });
      }

      const recoverBtn = document.getElementById("recoverMissedBtn");
      if (recoverBtn) {
        recoverBtn.addEventListener("click", function () {
          const current = loadState();
          const active = current.tokens.find((t) => t.id === current.activeStudentTokenId);
          if (active) {
            active.status = "Reinstated";
            active.recoveryCount += 1;
            current.missedRecoveredCount += 1;
            pushNotification(
              current,
              "Token " + active.code + " reinstated via Missed-Token Recovery demo."
            );
            saveState(current);
          }
          render();
        });
      }
    }

    window.addEventListener("storage", function (e) {
      if (e.key === STORAGE_KEY) {
        render();
      }
    });

    render();
  }

  /* =========================================================
     PAGE 6: ADMIN DASHBOARD (admin-dashboard.html)
     ========================================================= */
  function initAdminDashboard() {
    const deptFilterEl = document.getElementById("adminDeptFilter");
    const callNextBtn = document.getElementById("callNextTokenBtn");
    const adminBanner = document.getElementById("adminActionFeedback");

    function showBanner(msg) {
      adminBanner.textContent = msg;
      adminBanner.classList.remove("hidden");
    }

    function render() {
      const state = loadState();
      const filterId = state.adminFilterDeptId || "ALL";
      deptFilterEl.value = filterId;

      const filteredTokens =
        filterId === "ALL"
          ? state.tokens
          : state.tokens.filter((t) => t.departmentId === filterId);

      const waitingTokens = filteredTokens.filter(
        (t) => t.status === "Waiting" || t.status === "Reinstated"
      );
      const servingTokens = filteredTokens.filter(
        (t) => t.status === "Serving" || t.status === "Called"
      );

      let completedTotal = 0;
      if (filterId === "ALL") {
        Object.keys(state.completedCounts).forEach((k) => {
          completedTotal += state.completedCounts[k];
        });
      } else {
        completedTotal = state.completedCounts[filterId] || 0;
      }

      document.getElementById("adminTotalWaiting").textContent = String(waitingTokens.length);
      document.getElementById("adminCompletedCount").textContent = String(completedTotal);
      document.getElementById("adminRecoveredCount").textContent = String(
        state.missedRecoveredCount
      );

      const primaryServing = servingTokens[0] || null;
      const servingTokenEl = document.getElementById("adminCurrentlyServing");
      const servingMetaEl = document.getElementById("adminServingMeta");
      const activeControlPanel = document.getElementById("activeTokenControls");

      if (primaryServing) {
        const dept = getDepartmentById(state, primaryServing.departmentId);
        servingTokenEl.textContent = primaryServing.code;
        servingMetaEl.textContent =
          dept.name + " • " + (primaryServing.counter || "Counter 1") + " (" + primaryServing.status + ")";

        activeControlPanel.innerHTML =
          '<span class="badge ' + getStatusBadgeClass(primaryServing.status) + '">' +
          escapeHtml(primaryServing.status) +
          "</span>" +
          '<button type="button" class="btn btn-sm btn-outline quick-status-btn" data-token-id="' +
          escapeHtml(primaryServing.id) +
          '" data-next-status="Serving">Mark Serving</button>' +
          '<button type="button" class="btn btn-sm btn-primary quick-status-btn" data-token-id="' +
          escapeHtml(primaryServing.id) +
          '" data-next-status="Completed">Complete Service</button>' +
          '<button type="button" class="btn btn-sm btn-danger-soft quick-status-btn" data-token-id="' +
          escapeHtml(primaryServing.id) +
          '" data-next-status="Missed">Mark Missed</button>';
      } else {
        servingTokenEl.textContent = "Standby";
        servingMetaEl.textContent = "No active token currently at counter";
        activeControlPanel.innerHTML =
          '<span class="stat-note">Click "Call Next Token" to assign the next waiting student.</span>';
      }

      // Render Queue Table
      const queueBody = document.getElementById("adminQueueTableBody");
      const activeRows = filteredTokens.filter(
        (t) => t.status !== "Completed" && t.status !== "Cancelled"
      );

      if (activeRows.length === 0) {
        queueBody.innerHTML =
          '<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:1.5rem;">No active tokens in this view.</td></tr>';
      } else {
        queueBody.innerHTML = activeRows
          .map(function (t) {
            const dept = getDepartmentById(state, t.departmentId);
            const badgeClass = getStatusBadgeClass(t.status);
            const statuses = ["Waiting", "Called", "Serving", "Completed", "Missed", "Reinstated"];
            const optionsHtml = statuses
              .map(function (st) {
                return (
                  '<option value="' +
                  st +
                  '"' +
                  (t.status === st ? " selected" : "") +
                  ">" +
                  st +
                  "</option>"
                );
              })
              .join("");

            return (
              "<tr>" +
              '<td class="token-code">' + escapeHtml(t.code) + "</td>" +
              "<td>" + escapeHtml(dept.name) + "</td>" +
              "<td>" + escapeHtml(t.studentName) + '<div class="stat-note">' + escapeHtml(t.studentId) + "</div></td>" +
              "<td>" + escapeHtml(t.counter || "—") + "</td>" +
              '<td><span class="badge ' + badgeClass + '">' + escapeHtml(t.status) + "</span></td>" +
              "<td>" +
              '<div style="display:flex;gap:0.4rem;align-items:center;flex-wrap:wrap;">' +
              '<select class="form-control row-status-select" aria-label="Status for ' +
              escapeHtml(t.code) +
              '" style="width:auto;padding:0.35rem 0.55rem;font-size:0.82rem;" data-token-id="' +
              escapeHtml(t.id) +
              '">' +
              optionsHtml +
              "</select>" +
              '<button type="button" class="btn btn-sm btn-outline update-row-status-btn" data-token-id="' +
              escapeHtml(t.id) +
              '">Update</button>' +
              "</div>" +
              "</td>" +
              "</tr>"
            );
          })
          .join("");
      }

      // Render Queue Statistics Bars
      const statsBars = document.getElementById("adminStatsBars");
      const maxTotal = Math.max(
        1,
        ...state.departments.map(function (d) {
          return (state.completedCounts[d.id] || 0) + getEligibleQueueTokens(state, d.id).length;
        })
      );

      statsBars.innerHTML = state.departments
        .map(function (dept) {
          const waiting = getEligibleQueueTokens(state, dept.id).length;
          const served = state.completedCounts[dept.id] || 0;
          const estWait = getDepartmentWaitEstimate(state, dept.id);
          const pct = Math.min(100, Math.round(((served + waiting) / maxTotal) * 100));
          return (
            "<div>" +
            '<div class="bar-row-head">' +
            "<span>" + escapeHtml(dept.name) + " (" + waiting + " waiting • " + served + " served)</span>" +
            "<span>Demo Avg Wait: ~" + estWait + "m</span>" +
            "</div>" +
            '<div class="bar-track"><div class="bar-fill" style="width:' + pct + '%;"></div></div>' +
            "</div>"
          );
        })
        .join("");
    }

    deptFilterEl.addEventListener("change", function () {
      const state = loadState();
      state.adminFilterDeptId = deptFilterEl.value;
      saveState(state);
      render();
    });

    callNextBtn.addEventListener("click", function () {
      const state = loadState();
      let targetDeptId = state.adminFilterDeptId;
      if (!targetDeptId || targetDeptId === "ALL") {
        const deptWithQueue = state.departments.find(
          (d) => getEligibleQueueTokens(state, d.id).length > 0
        );
        targetDeptId = deptWithQueue ? deptWithQueue.id : state.departments[0].id;
      }

      const result = advanceDepartmentQueue(targetDeptId);
      if (result.calledToken) {
        showBanner(
          "Called next token " +
            result.calledToken.code +
            " to " +
            result.calledToken.counter +
            " (" +
            result.department.name +
            ")."
        );
      } else {
        showBanner(
          "No waiting tokens remaining in " +
            result.department.name +
            ". Generate a new token or reset demo data."
        );
      }
      render();
    });

    document.addEventListener("click", function (e) {
      const quickBtn = e.target.closest(".quick-status-btn");
      if (quickBtn) {
        const tokenId = quickBtn.getAttribute("data-token-id");
        const nextStatus = quickBtn.getAttribute("data-next-status");
        updateTokenStatusById(tokenId, nextStatus);
        return;
      }

      const updateRowBtn = e.target.closest(".update-row-status-btn");
      if (updateRowBtn) {
        const tokenId = updateRowBtn.getAttribute("data-token-id");
        const selectEl = document.querySelector(
          '.row-status-select[data-token-id="' + CSS.escape(tokenId) + '"]'
        );
        if (selectEl) {
          updateTokenStatusById(tokenId, selectEl.value);
        }
      }
    });

    function updateTokenStatusById(tokenId, newStatus) {
      const state = loadState();
      const token = state.tokens.find((t) => t.id === tokenId);
      if (!token) return;

      const prevStatus = token.status;
      token.status = newStatus;

      if ((newStatus === "Called" || newStatus === "Serving") && !token.counter) {
        token.counter = "Counter 1";
      }
      if (newStatus === "Completed" && prevStatus !== "Completed") {
        state.completedCounts[token.departmentId] =
          (state.completedCounts[token.departmentId] || 0) + 1;
      }
      if (newStatus === "Reinstated" && prevStatus === "Missed") {
        token.recoveryCount += 1;
        state.missedRecoveredCount += 1;
      }

      pushNotification(
        state,
        "Admin updated token " + token.code + " status from " + prevStatus + " to " + newStatus + "."
      );
      saveState(state);
      showBanner("Updated token " + token.code + " status to " + newStatus + ".");
      render();
    }

    window.addEventListener("storage", function (e) {
      if (e.key === STORAGE_KEY) {
        render();
      }
    });

    render();
  }

  /* =========================================================
     BOOTSTRAP
     ========================================================= */
  document.addEventListener("DOMContentLoaded", function () {
    const pageKey = document.body.getAttribute("data-page") || "";
    initNavigation(pageKey);

    if (pageKey === "login") initLoginPage();
    if (pageKey === "student-dashboard") initStudentDashboard();
    if (pageKey === "departments") initDepartmentsPage();
    if (pageKey === "token") initTokenPage();
    if (pageKey === "live-tracking") initLiveTrackingPage();
    if (pageKey === "admin-dashboard") initAdminDashboard();
  });
})();
