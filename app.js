/**
 * LPU Academic Deadline Calendar
 * Core Engine & Interactive State Management
 * Lovely Professional University (LPU)
 * Project Creators: Aditya Kumar (7), Ronak Saini (27), Shubham Kumar (29)
 */

// Course Database with requested college subjects
const DEFAULT_COURSES = [
  { id: 'CSE326', code: 'CSE326', name: 'Internet & Web Technologies', color: '#6366f1' },
  { id: 'MATHS', code: 'MATHS', name: 'Engineering Mathematics', color: '#8b5cf6' },
  { id: 'PHYSICS', code: 'PHYSICS', name: 'Engineering Physics', color: '#f59e0b' },
  { id: 'CSE111', code: 'CSE111', name: 'Computer Programming (Python)', color: '#10b981' },
  { id: 'INT108', code: 'INT108', name: 'Python Programming Essentials', color: '#06b6d4' },
  { id: 'CHE110', code: 'CHE110', name: 'Environmental Studies & Chemistry', color: '#ec4899' },
  { id: 'ECE120', code: 'ECE120', name: 'Basic Electrical & Electronics', color: '#f97316' }
];

// Activity categories
const ACTIVITY_TYPES = [
  { id: 'assignment', name: 'Assignment', icon: 'file-text' },
  { id: 'exam', name: 'Exam / Midterm', icon: 'alert-circle' },
  { id: 'project', name: 'Project Submission', icon: 'folder-git-2' },
  { id: 'quiz', name: 'Quiz', icon: 'help-circle' },
  { id: 'lab', name: 'Lab Report', icon: 'cpu' }
];

// Generate comprehensive sample deadlines for the requested subjects
function generateInitialEvents() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();

  const formatIsoDate = (d) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };

  const sampleDeadlines = [
    {
      offset: 0, // Today
      title: 'HTML & CSS Web Project Submission & Viva',
      course: 'CSE326',
      type: 'project',
      time: '23:59',
      priority: 'high',
      desc: 'Submit fully responsive HTML/CSS/JS frontend website with repository link and viva demonstration.',
      completed: false,
      recurring: 'none'
    },
    {
      offset: 0, // Today
      title: 'Python Lab Practical 5: Data Structures',
      course: 'INT108',
      type: 'lab',
      time: '17:00',
      priority: 'medium',
      desc: 'Complete exercises on lists, tuples, and dictionary manipulation with test cases.',
      completed: false,
      recurring: 'weekly'
    },
    {
      offset: 1, // Tomorrow
      title: 'Calculus & Differential Equations Assignment 4',
      course: 'MATHS',
      type: 'assignment',
      time: '23:59',
      priority: 'high',
      desc: 'Solve problem set 4: Second order differential equations and Laplace transforms.',
      completed: false,
      recurring: 'none'
    },
    {
      offset: 3,
      title: 'Laser & Fiber Optics Lab File Submission',
      course: 'PHYSICS',
      type: 'lab',
      time: '16:30',
      priority: 'medium',
      desc: 'Submit verified lab readings and error calculation graphs for He-Ne laser experiment.',
      completed: false,
      recurring: 'weekly'
    },
    {
      offset: 5,
      title: 'Python Functions & Modular Coding Quiz',
      course: 'CSE111',
      type: 'quiz',
      time: '14:00',
      priority: 'high',
      desc: 'Online MCQs & 2 coding problems on recursion, lambda functions, and file I/O.',
      completed: false,
      recurring: 'bi-weekly'
    },
    {
      offset: 7,
      title: 'Water Treatment & Polymer Tech Report',
      course: 'CHE110',
      type: 'assignment',
      time: '18:00',
      priority: 'low',
      desc: 'Hard water analysis, EDTA titration method, and green chemistry case study.',
      completed: false,
      recurring: 'none'
    },
    {
      offset: 9,
      title: 'Kirchhoff Laws & AC Circuits Midterm Test',
      course: 'ECE120',
      type: 'exam',
      time: '10:00',
      priority: 'high',
      desc: 'Covers mesh analysis, Norton theorem, Thevenin equivalent, and RLC series resonance.',
      completed: false,
      recurring: 'none'
    },
    {
      offset: 12,
      title: 'JavaScript DOM & Fetch API Integration',
      course: 'CSE326',
      type: 'assignment',
      time: '23:59',
      priority: 'high',
      desc: 'Build an interactive CRUD web application connected to a public REST API.',
      completed: false,
      recurring: 'none'
    },
    {
      offset: 14,
      title: 'Linear Algebra & Eigenvalues Problem Set',
      course: 'MATHS',
      type: 'assignment',
      time: '20:00',
      priority: 'medium',
      desc: 'Eigenvectors, diagonalization of matrices, and Cayley-Hamilton theorem proofs.',
      completed: false,
      recurring: 'weekly'
    },
    {
      offset: 16,
      title: 'OOPs Concept & Python Class Modeling Project',
      course: 'CSE111',
      type: 'project',
      time: '23:59',
      priority: 'high',
      desc: 'Design a library or student management system implementing inheritance & polymorphism.',
      completed: false,
      recurring: 'none'
    },
    {
      offset: -2, // Past (Completed)
      title: 'Diode & Transistor Characteristics Lab Verification',
      course: 'ECE120',
      type: 'lab',
      time: '17:00',
      priority: 'medium',
      desc: 'PN junction diode forward and reverse bias V-I characteristic curve measurements.',
      completed: true,
      recurring: 'none'
    },
    {
      offset: -4, // Past (Completed)
      title: 'UV-Visible Spectroscopy Worksheet',
      course: 'CHE110',
      type: 'assignment',
      time: '19:00',
      priority: 'low',
      desc: 'Beer-Lambert law numericals and chromophore identification questions.',
      completed: true,
      recurring: 'none'
    }
  ];

  return sampleDeadlines.map((item, idx) => {
    const targetDate = new Date(year, month, now.getDate() + item.offset);
    return {
      id: 'event_' + (Date.now() + idx),
      title: item.title,
      courseId: item.course,
      activityType: item.type,
      dueDate: formatIsoDate(targetDate),
      dueTime: item.time,
      priority: item.priority,
      description: item.desc,
      recurring: item.recurring,
      completed: item.completed,
      facultyBroadcast: item.priority === 'high',
      createdAt: new Date().toISOString()
    };
  });
}

// Global Application State
const state = {
  events: [],
  courses: [],
  currentDate: new Date(),
  currentView: 'month', // 'month', 'week', 'agenda'
  currentRole: 'student', // 'student' or 'faculty'
  isFacultyLoggedIn: false,
  facultyReminders: [],
  selectedProgressSubject: 'CSE326',
  activeReminderTarget: null,
  filters: {
    course: 'all',
    activity: 'all',
    status: 'all',
    search: ''
  },
  editingEventId: null
};

// Verified Faculty Credentials
const VALID_FACULTY_USERS = [
  { id: 'lpu@faculty1', pass: 'lpu@123', name: 'Dr. Sharma (LPU Faculty)' },
  { id: 'lpu@faculty1', pass: 'faculty@123', name: 'Dr. Sharma (LPU Faculty)' },
  { id: 'faculty@edu.in', pass: 'faculty@123', name: 'Dr. Sharma (Faculty Admin)' },
  { id: 'admin', pass: 'admin123', name: 'Academic Dean' }
];

// Student Class Roster (Group Members: Roll No 7, 27, 29 + Classmates)
const DEFAULT_STUDENTS = [
  { roll: '7', name: 'Aditya Kumar', section: 'K23AB', email: 'aditya.7@lpu.in', progress: { CSE326: 65, MATHS: 30, PHYSICS: 80, CSE111: 45, INT108: 70, CHE110: 90, ECE120: 40 } },
  { roll: '27', name: 'Ronak Saini', section: 'K23AB', email: 'ronak.27@lpu.in', progress: { CSE326: 100, MATHS: 75, PHYSICS: 20, CSE111: 60, INT108: 85, CHE110: 40, ECE120: 30 } },
  { roll: '29', name: 'Shubham Kumar', section: 'K23AB', email: 'shubham.29@lpu.in', progress: { CSE326: 80, MATHS: 40, PHYSICS: 100, CSE111: 85, INT108: 50, CHE110: 60, ECE120: 15 } },
  { roll: '14', name: 'Priya Sharma', section: 'K23AB', email: 'priya.14@lpu.in', progress: { CSE326: 25, MATHS: 90, PHYSICS: 50, CSE111: 70, INT108: 40, CHE110: 100, ECE120: 65 } },
  { roll: '38', name: 'Karan Singh', section: 'K23AB', email: 'karan.38@lpu.in', progress: { CSE326: 40, MATHS: 50, PHYSICS: 35, CSE111: 30, INT108: 60, CHE110: 55, ECE120: 80 } }
];

// Storage Keys
const STORAGE_KEYS = {
  EVENTS: 'academisync_events_v2',
  COURSES: 'academisync_courses_v2',
  ROLE: 'academisync_role',
  THEME: 'academisync_theme',
  FACULTY_SESSION: 'academisync_faculty_auth_token',
  REMINDERS: 'academisync_student_reminders_v2'
};

/* ==========================================================================
   Initialization
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  loadData();
  setupEventListeners();
  renderApp();
  initTheme();
  startLiveClock();
});

function loadData() {
  const savedCourses = localStorage.getItem(STORAGE_KEYS.COURSES);
  state.courses = savedCourses ? JSON.parse(savedCourses) : DEFAULT_COURSES;

  const savedEvents = localStorage.getItem(STORAGE_KEYS.EVENTS);
  state.events = savedEvents ? JSON.parse(savedEvents) : generateInitialEvents();

  const savedReminders = localStorage.getItem(STORAGE_KEYS.REMINDERS);
  state.facultyReminders = savedReminders ? JSON.parse(savedReminders) : [
    {
      id: 'rem_init_1',
      studentRoll: '7',
      studentName: 'Aditya Kumar',
      courseId: 'CSE326',
      title: 'HTML & CSS Web Project Submission & Viva',
      message: '📢 Faculty Notice: Aditya Kumar, your CSE326 project viva is scheduled today. Please ensure your project repository and viva report are submitted on the portal on time.',
      timestamp: new Date(Date.now() - 3600000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ];

  state.isFacultyLoggedIn = sessionStorage.getItem(STORAGE_KEYS.FACULTY_SESSION) === 'true';

  const savedRole = localStorage.getItem(STORAGE_KEYS.ROLE);
  if (savedRole === 'faculty' && state.isFacultyLoggedIn) {
    state.currentRole = 'faculty';
  } else {
    state.currentRole = 'student';
  }

  saveData();
}

function saveData() {
  localStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(state.courses));
  localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(state.events));
  localStorage.setItem(STORAGE_KEYS.ROLE, state.currentRole);
  localStorage.setItem(STORAGE_KEYS.REMINDERS, JSON.stringify(state.facultyReminders));
}

/* ==========================================================================
   Master Render Function
   ========================================================================== */
function renderApp() {
  renderHeaderStats();
  renderSidebarContent();
  renderNextDeadlineHero();
  renderControlBar();

  if (state.currentView === 'month') {
    renderMonthView();
  } else if (state.currentView === 'week') {
    renderWeekView();
  } else if (state.currentView === 'agenda') {
    renderAgendaView();
  }

  renderNotificationsDropdown();

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

/* ==========================================================================
   Header Statistics & Next Deadline Hero
   ========================================================================== */
function renderHeaderStats() {
  const nowTime = Date.now();
  let overdueCount = 0;
  let dueWeekCount = 0;
  let completedCount = 0;

  const oneWeekAhead = nowTime + (7 * 24 * 60 * 60 * 1000);

  state.events.forEach(ev => {
    if (ev.completed) {
      completedCount++;
      return;
    }
    const [y, m, d] = ev.dueDate.split('-').map(Number);
    const [hh, mm] = (ev.dueTime || '23:59').split(':').map(Number);
    const evTime = new Date(y, m - 1, d, hh, mm).getTime();

    if (evTime < nowTime) overdueCount++;
    else if (evTime <= oneWeekAhead) dueWeekCount++;
  });

  const total = state.events.length;

  const overdueEl = document.getElementById('statOverdue');
  const thisWeekEl = document.getElementById('statThisWeek');
  const completedEl = document.getElementById('statCompleted');

  if (overdueEl) overdueEl.innerHTML = `<span class="chip-dot"></span> Overdue: <strong>${overdueCount}</strong>`;
  if (thisWeekEl) thisWeekEl.innerHTML = `<span class="chip-dot"></span> Due This Week: <strong>${dueWeekCount}</strong>`;
  if (completedEl) completedEl.innerHTML = `<span class="chip-dot"></span> Completed: <strong>${completedCount}/${total}</strong>`;
}

function renderNextDeadlineHero() {
  const heroContainer = document.getElementById('nextDeadlineHero');
  if (!heroContainer) return;

  const now = Date.now();
  const upcoming = state.events
    .filter(e => !e.completed)
    .map(e => {
      const [y, m, d] = e.dueDate.split('-').map(Number);
      const [hh, mm] = (e.dueTime || '23:59').split(':').map(Number);
      return { ...e, targetTime: new Date(y, m - 1, d, hh, mm).getTime() };
    })
    .filter(e => e.targetTime >= now)
    .sort((a, b) => a.targetTime - b.targetTime);

  if (upcoming.length === 0) {
    heroContainer.innerHTML = `
      <div class="hero-subtitle">NEXT DELIVERABLE</div>
      <div class="hero-event-title">All caught up! 🎉</div>
      <div style="font-size:0.75rem; color:#c7d2fe;">No pending deadlines right now.</div>
    `;
    return;
  }

  const next = upcoming[0];
  const cd = calculateCountdown(next.dueDate, next.dueTime);
  const course = state.courses.find(c => c.id === next.courseId) || { code: next.courseId, color: '#6366f1' };

  heroContainer.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center;">
      <span class="hero-subtitle">NEXT UPCOMING DEADLINE</span>
      <span class="course-badge-pill" style="background:${course.color}; font-size:0.65rem;">${course.code}</span>
    </div>
    <div class="hero-event-title" style="cursor:pointer;" onclick="openEventDetail('${next.id}')" title="Click to view details">
      ${next.title}
    </div>
    <div style="display:flex; justify-content:space-between; align-items:center;">
      <div class="hero-countdown-box">
        <i data-lucide="clock" style="width:14px;height:14px;"></i>
        <span>${cd.text}</span>
      </div>
      <button class="btn btn-sm btn-ghost" onclick="toggleEventCompletion('${next.id}')" style="color:#fff; padding:2px 8px; font-size:0.72rem; background:rgba(255,255,255,0.15);">
        Mark Done
      </button>
    </div>
  `;
}

/* ==========================================================================
   Sidebar: Mini Calendar, Courses & Activities
   ========================================================================== */
function renderSidebarContent() {
  // Mini Calendar
  renderMiniCalendar();

  // Courses list
  const courseListEl = document.getElementById('courseChipsContainer');
  if (courseListEl) {
    let html = `
      <div class="course-chip-item ${state.filters.course === 'all' ? 'active' : ''}" onclick="setCourseFilter('all')">
        <div class="course-chip-left">
          <span class="course-badge-pill" style="background:#64748b;">ALL</span>
          <span class="course-title-text">All Subjects (${state.courses.length})</span>
        </div>
        <span class="course-event-count">${state.events.length}</span>
      </div>
    `;

    state.courses.forEach(c => {
      const count = state.events.filter(e => e.courseId === c.id).length;
      html += `
        <div class="course-chip-item ${state.filters.course === c.id ? 'active' : ''}" onclick="setCourseFilter('${c.id}')" title="${c.name}">
          <div class="course-chip-left">
            <span class="course-badge-pill" style="background:${c.color};">${c.code}</span>
            <span class="course-title-text">${c.name}</span>
          </div>
          <span class="course-event-count">${count}</span>
        </div>
      `;
    });
    courseListEl.innerHTML = html;
  }

  // Activity filter buttons
  const actContainer = document.getElementById('activityFilterGrid');
  if (actContainer) {
    let html = `
      <button class="activity-filter-btn ${state.filters.activity === 'all' ? 'active' : ''}" onclick="setActivityFilter('all')">
        <i data-lucide="layers" style="width:13px;height:13px;"></i>
        <span>All (${state.events.length})</span>
      </button>
    `;

    ACTIVITY_TYPES.forEach(act => {
      const count = state.events.filter(e => e.activityType === act.id).length;
      html += `
        <button class="activity-filter-btn ${state.filters.activity === act.id ? 'active' : ''}" onclick="setActivityFilter('${act.id}')">
          <i data-lucide="${act.icon}" style="width:13px;height:13px;"></i>
          <span>${act.name} (${count})</span>
        </button>
      `;
    });
    actContainer.innerHTML = html;
  }
}

function renderMiniCalendar() {
  const miniGrid = document.getElementById('miniCalGrid');
  const miniTitle = document.getElementById('miniCalTitle');
  if (!miniGrid || !miniTitle) return;

  const y = state.currentDate.getFullYear();
  const m = state.currentDate.getMonth();
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  miniTitle.innerText = `${monthNames[m]} ${y}`;

  const firstDay = new Date(y, m, 1).getDay();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const prevMonthDays = new Date(y, m, 0).getDate();

  const today = new Date();
  const isThisMonth = today.getFullYear() === y && today.getMonth() === m;

  let html = '';

  for (let i = firstDay - 1; i >= 0; i--) {
    html += `<div class="mini-day other-month">${prevMonthDays - i}</div>`;
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const isToday = isThisMonth && today.getDate() === d;
    const dateStr = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const dayEvents = state.events.filter(e => e.dueDate === dateStr);
    const hasEvent = dayEvents.length > 0;

    let tooltip = '';
    if (hasEvent) {
      tooltip = dayEvents.map(e => `• [${e.courseId}] ${e.title}`).join('\n');
    }

    html += `
      <div class="mini-day ${isToday ? 'today' : ''} ${hasEvent ? 'has-event' : ''}" 
           onclick="jumpToDate('${dateStr}')" 
           title="${hasEvent ? tooltip : dateStr}">
        ${d}
      </div>
    `;
  }

  miniGrid.innerHTML = html;
}

/* ==========================================================================
   MONTH GRID VIEW: SHOWS READABLE DEADLINES IN "SMALL WORDS" ON EACH DAY
   ========================================================================== */
function renderMonthView() {
  const container = document.getElementById('calendarContainer');
  const y = state.currentDate.getFullYear();
  const m = state.currentDate.getMonth();

  const firstDay = new Date(y, m, 1).getDay();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const daysInPrevMonth = new Date(y, m, 0).getDate();

  const today = new Date();
  const isCurrentMonth = today.getFullYear() === y && today.getMonth() === m;

  let cellsHtml = '';

  // Previous month trailing cells
  for (let i = firstDay - 1; i >= 0; i--) {
    const dayNum = daysInPrevMonth - i;
    cellsHtml += `
      <div class="month-cell other-month">
        <div class="cell-top-bar">
          <span class="cell-day-circle">${dayNum}</span>
        </div>
      </div>
    `;
  }

  // Active month cells
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const isToday = isCurrentMonth && today.getDate() === d;
    const dayEvents = getFilteredEvents().filter(ev => ev.dueDate === dateStr);

    let eventsHtml = '';
    dayEvents.forEach(ev => {
      const course = state.courses.find(c => c.id === ev.courseId) || { code: ev.courseId, color: '#6366f1' };
      const isUrgent = ev.priority === 'high';

      eventsHtml += `
        <div class="day-event-micro-card ${ev.completed ? 'completed' : ''}" 
             style="background:${course.color}15; border-left-color:${course.color};"
             onclick="openEventDetail('${ev.id}')"
             title="${course.code}: ${ev.title} (Due: ${ev.dueTime || '23:59'})">
          <div class="micro-card-header">
            <span class="micro-course-tag" style="background:${course.color}">${course.code}</span>
            <span class="micro-time-tag">${isUrgent ? '🔥 ' : ''}${ev.dueTime || '23:59'}</span>
          </div>
          <div class="micro-card-title">${ev.title}</div>
        </div>
      `;
    });

    cellsHtml += `
      <div class="month-cell ${isToday ? 'today' : ''}" id="cell_${dateStr}">
        <div class="cell-top-bar">
          <div style="display:flex; align-items:center; gap:0.35rem;">
            <span class="cell-day-circle">${d}</span>
            ${dayEvents.length > 0 ? `<span class="cell-day-badge">${dayEvents.length} due</span>` : ''}
          </div>
          <button class="cell-add-quick-btn" onclick="openAddEventModal('${dateStr}')" title="Add deadline for ${dateStr}">
            <i data-lucide="plus" style="width:14px;height:14px;"></i>
          </button>
        </div>
        <div class="cell-events-stack">
          ${eventsHtml}
        </div>
      </div>
    `;
  }

  // Next month leading cells
  const totalRendered = firstDay + daysInMonth;
  const remainingCells = (7 - (totalRendered % 7)) % 7;
  for (let j = 1; j <= remainingCells; j++) {
    cellsHtml += `
      <div class="month-cell other-month">
        <div class="cell-top-bar">
          <span class="cell-day-circle">${j}</span>
        </div>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="month-calendar-wrapper">
      <div class="month-weekdays-bar">
        <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
      </div>
      <div class="month-cells-grid">
        ${cellsHtml}
      </div>
    </div>
  `;
}

/* ==========================================================================
   AGENDA & COUNTDOWNS VIEW
   ========================================================================== */
function renderAgendaView() {
  const container = document.getElementById('calendarContainer');
  const filteredEvents = getFilteredEvents();

  if (filteredEvents.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding:5rem 1rem; color:var(--text-secondary);">
        <i data-lucide="calendar-x" style="width:52px;height:52px; opacity:0.35; margin-bottom:1rem;"></i>
        <h3 style="font-size:1.25rem; font-weight:800;">No Deadlines Match Current Filter</h3>
        <p style="font-size:0.875rem; margin-top:0.25rem;">Try resetting your filters or click "+ New Deadline".</p>
      </div>
    `;
    return;
  }

  // Sort chronologically
  const sorted = [...filteredEvents].sort((a, b) => {
    return new Date(`${a.dueDate}T${a.dueTime || '23:59'}`) - new Date(`${b.dueDate}T${b.dueTime || '23:59'}`);
  });

  // Group by date
  const groups = {};
  sorted.forEach(ev => {
    if (!groups[ev.dueDate]) groups[ev.dueDate] = [];
    groups[ev.dueDate].push(ev);
  });

  let html = '<div class="agenda-wrapper">';

  Object.keys(groups).forEach(dateKey => {
    const dateObj = new Date(dateKey + 'T00:00:00');
    const dateLabel = dateObj.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' });
    
    const today = new Date();
    today.setHours(0,0,0,0);
    const diffDays = Math.round((new Date(dateObj) - today) / (1000 * 60 * 60 * 24));

    let dayBadge = '';
    if (diffDays === 0) dayBadge = '<span class="meta-priority-pill high">TODAY</span>';
    else if (diffDays === 1) dayBadge = '<span class="meta-priority-pill medium">TOMORROW</span>';
    else if (diffDays < 0) dayBadge = '<span class="meta-priority-pill high">OVERDUE</span>';

    html += `
      <div class="agenda-day-group">
        <div class="agenda-date-header">
          <i data-lucide="calendar" style="width:17px;height:17px; color:var(--primary);"></i>
          <span>${dateLabel}</span>
          ${dayBadge}
        </div>
        <div style="display:flex; flex-direction:column; gap:0.75rem;">
    `;

    groups[dateKey].forEach(ev => {
      const course = state.courses.find(c => c.id === ev.courseId) || { code: ev.courseId, color: '#6366f1' };
      const cd = calculateCountdown(ev.dueDate, ev.dueTime);
      const isUrgent = cd.diffHours < 24 && !ev.completed;

      html += `
        <div class="agenda-event-card" style="border-left-color:${course.color};">
          <div class="agenda-left">
            ${state.currentRole === 'student' ? `
              <div class="completion-check-btn ${ev.completed ? 'checked' : ''}" 
                   onclick="toggleEventCompletion('${ev.id}', event)" 
                   title="${ev.completed ? 'Mark pending' : 'Mark completed'}">
                ${ev.completed ? '<i data-lucide="check" style="width:15px;height:15px;"></i>' : ''}
              </div>
            ` : `
              <div style="width:26px; height:26px; border-radius:var(--radius-sm); background:rgba(99,102,241,0.12); color:var(--primary); display:flex; align-items:center; justify-content:center; flex-shrink:0;" title="Faculty Published Item">
                <i data-lucide="shield-check" style="width:16px;height:16px;"></i>
              </div>
            `}
            <div class="agenda-info" onclick="openEventDetail('${ev.id}')" style="cursor:pointer;">
              <div class="agenda-title-row ${ev.completed && state.currentRole === 'student' ? 'completed' : ''}">
                <span>${ev.title}</span>
                ${ev.facultyBroadcast ? `<span class="meta-priority-pill" style="background:#e0e7ff; color:#3730a3;"><i data-lucide="megaphone" style="width:11px;height:11px;display:inline-block;vertical-align:-1px;"></i> Official Syllabus Notice</span>` : ''}
              </div>
              <div class="agenda-meta-badges">
                <span class="meta-course-pill" style="background:${course.color};">${course.code}</span>
                <span class="meta-activity-pill">${capitalize(ev.activityType)}</span>
                <span class="meta-priority-pill ${ev.priority}">${ev.priority} Priority</span>
                <span style="font-size:0.78rem; color:var(--text-secondary);"><i data-lucide="clock" style="width:13px;height:13px;display:inline-block;vertical-align:-2px;"></i> ${ev.dueTime || '23:59'}</span>
              </div>
            </div>
          </div>
          <div class="agenda-right">
            <div class="countdown-display">
              <div class="countdown-sub">${ev.completed ? 'STATUS' : 'REMAINING'}</div>
              <div class="countdown-val ${ev.completed ? 'ok' : (isUrgent ? 'urgent' : 'soon')}">
                ${ev.completed ? 'Completed' : cd.text}
              </div>
            </div>
            <div style="display:flex; gap:0.35rem;">
              <button class="btn btn-sm btn-ghost" onclick="openEditEventModal('${ev.id}')" title="Edit">
                <i data-lucide="edit-3" style="width:15px;height:15px;"></i>
              </button>
              <button class="btn btn-sm btn-ghost" onclick="deleteEvent('${ev.id}')" title="Delete" style="color:var(--danger)">
                <i data-lucide="trash-2" style="width:15px;height:15px;"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    });

    html += `</div></div>`;
  });

  html += '</div>';
  container.innerHTML = html;
}

/* ==========================================================================
   WEEK VIEW
   ========================================================================== */
function renderWeekView() {
  const container = document.getElementById('calendarContainer');
  const current = new Date(state.currentDate);
  const day = current.getDay();
  
  const sunday = new Date(current);
  sunday.setDate(current.getDate() - day);

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date();
  let colsHtml = '';

  for (let i = 0; i < 7; i++) {
    const loopDate = new Date(sunday);
    loopDate.setDate(sunday.getDate() + i);

    const y = loopDate.getFullYear();
    const m = String(loopDate.getMonth() + 1).padStart(2, '0');
    const d = String(loopDate.getDate()).padStart(2, '0');
    const dateStr = `${y}-${m}-${d}`;

    const isToday = loopDate.toDateString() === today.toDateString();
    const dayEvents = getFilteredEvents().filter(ev => ev.dueDate === dateStr);

    let eventsHtml = '';
    if (dayEvents.length === 0) {
      eventsHtml = `<div style="text-align:center; color:var(--text-tertiary); font-size:0.75rem; margin-top:2rem;">No deadlines</div>`;
    } else {
      dayEvents.forEach(ev => {
        const course = state.courses.find(c => c.id === ev.courseId) || { color: '#6366f1', code: ev.courseId };
        eventsHtml += `
          <div class="day-event-micro-card ${ev.completed ? 'completed' : ''}" 
               style="background:${course.color}15; border-left:3px solid ${course.color}; padding:0.6rem; cursor:pointer;" 
               onclick="openEventDetail('${ev.id}')">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.25rem;">
              <span class="micro-course-tag" style="background:${course.color}">${course.code}</span>
              <span class="micro-time-tag">${ev.dueTime || '23:59'}</span>
            </div>
            <div class="micro-card-title">${ev.title}</div>
          </div>
        `;
      });
    }

    colsHtml += `
      <div class="week-day-column">
        <div class="week-col-header ${isToday ? 'today' : ''}">
          <div class="week-day-name">${daysOfWeek[i]}</div>
          <div class="week-day-num">${loopDate.getDate()}</div>
        </div>
        <div class="week-col-content">
          <button class="btn btn-sm btn-secondary" style="width:100%; font-size:0.72rem; padding:0.3rem;" onclick="openAddEventModal('${dateStr}')">
            <i data-lucide="plus" style="width:12px;height:12px;"></i> Add Due Date
          </button>
          ${eventsHtml}
        </div>
      </div>
    `;
  }

  container.innerHTML = `<div class="week-columns-grid">${colsHtml}</div>`;
}

/* ==========================================================================
   Filters & Search
   ========================================================================== */
function getFilteredEvents() {
  return state.events.filter(ev => {
    if (state.filters.course !== 'all' && ev.courseId !== state.filters.course) return false;
    if (state.filters.activity !== 'all' && ev.activityType !== state.filters.activity) return false;
    if (state.filters.status === 'completed' && !ev.completed) return false;
    if (state.filters.status === 'pending' && ev.completed) return false;

    if (state.filters.search.trim()) {
      const q = state.filters.search.toLowerCase();
      const matchTitle = ev.title.toLowerCase().includes(q);
      const matchDesc = (ev.description || '').toLowerCase().includes(q);
      const matchCourse = (ev.courseId || '').toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchCourse) return false;
    }

    return true;
  });
}

function setCourseFilter(courseId) {
  state.filters.course = courseId;
  renderApp();
}

function setActivityFilter(activityId) {
  state.filters.activity = activityId;
  renderApp();
}

function handleSearch(q) {
  state.filters.search = q;
  renderApp();
}

/* ==========================================================================
   CRUD Operations
   ========================================================================== */
function openAddEventModal(prefillDate = null) {
  state.editingEventId = null;
  const isFaculty = state.currentRole === 'faculty';
  document.getElementById('modalTitle').innerText = isFaculty ? 'Publish Official Course Deadline' : 'Add Academic Deadline';
  document.getElementById('eventForm').reset();

  populateCourseDropdown();

  const defaultDate = prefillDate || new Date().toISOString().split('T')[0];
  document.getElementById('fieldDueDate').value = defaultDate;
  document.getElementById('fieldDueTime').value = '23:59';
  document.getElementById('fieldPriority').value = 'medium';
  document.getElementById('fieldRecurring').value = 'none';

  const facultyGroup = document.getElementById('facultyBroadcastGroup');
  const broadcastCheck = document.getElementById('fieldBroadcast');
  if (facultyGroup) {
    facultyGroup.style.display = isFaculty ? 'flex' : 'none';
  }
  if (broadcastCheck) {
    broadcastCheck.checked = isFaculty;
  }

  showModal('eventModal');
}

function openEditEventModal(id) {
  const ev = state.events.find(e => e.id === id);
  if (!ev) return;

  state.editingEventId = id;
  document.getElementById('modalTitle').innerText = 'Edit Academic Deadline';

  populateCourseDropdown(ev.courseId);

  document.getElementById('fieldTitle').value = ev.title;
  document.getElementById('fieldCourse').value = ev.courseId;
  document.getElementById('fieldActivity').value = ev.activityType;
  document.getElementById('fieldDueDate').value = ev.dueDate;
  document.getElementById('fieldDueTime').value = ev.dueTime || '23:59';
  document.getElementById('fieldPriority').value = ev.priority || 'medium';
  document.getElementById('fieldRecurring').value = ev.recurring || 'none';
  document.getElementById('fieldDesc').value = ev.description || '';

  const broadcastCheck = document.getElementById('fieldBroadcast');
  if (broadcastCheck) broadcastCheck.checked = !!ev.facultyBroadcast;

  const facultyGroup = document.getElementById('facultyBroadcastGroup');
  if (facultyGroup) {
    facultyGroup.style.display = state.currentRole === 'faculty' ? 'flex' : 'none';
  }

  showModal('eventModal');
}

function saveEventForm(e) {
  e.preventDefault();

  const title = document.getElementById('fieldTitle').value.trim();
  const courseId = document.getElementById('fieldCourse').value;
  const activityType = document.getElementById('fieldActivity').value;
  const dueDate = document.getElementById('fieldDueDate').value;
  const dueTime = document.getElementById('fieldDueTime').value || '23:59';
  const priority = document.getElementById('fieldPriority').value;
  const recurring = document.getElementById('fieldRecurring').value;
  const description = document.getElementById('fieldDesc').value.trim();
  const broadcastCheck = document.getElementById('fieldBroadcast');
  const facultyBroadcast = broadcastCheck ? broadcastCheck.checked : false;

  if (!title || !dueDate) {
    showToast('Please provide a title and due date', 'danger');
    return;
  }

  if (state.editingEventId) {
    const idx = state.events.findIndex(ev => ev.id === state.editingEventId);
    if (idx !== -1) {
      state.events[idx] = {
        ...state.events[idx],
        title,
        courseId,
        activityType,
        dueDate,
        dueTime,
        priority,
        recurring,
        description,
        facultyBroadcast
      };
      showToast('Deadline updated successfully!', 'success');
    }
  } else {
    const newEvent = {
      id: 'event_' + Date.now(),
      title,
      courseId,
      activityType,
      dueDate,
      dueTime,
      priority,
      recurring,
      description,
      completed: false,
      facultyBroadcast,
      createdAt: new Date().toISOString()
    };
    state.events.push(newEvent);
    showToast('New deadline added to calendar!', 'success');
  }

  saveData();
  closeModal('eventModal');
  renderApp();
}

function deleteEvent(id) {
  if (confirm('Are you sure you want to delete this deadline?')) {
    state.events = state.events.filter(e => e.id !== id);
    saveData();
    closeModal('eventDetailModal');
    renderApp();
    showToast('Deadline removed', 'warning');
  }
}

function toggleEventCompletion(id, eventObj) {
  if (eventObj) eventObj.stopPropagation();
  const ev = state.events.find(e => e.id === id);
  if (ev) {
    ev.completed = !ev.completed;
    saveData();
    renderApp();
    showToast(ev.completed ? 'Deadline marked completed! 🎉' : 'Marked as pending', 'success');
  }
}

/* ==========================================================================
   Event Detail Modal
   ========================================================================== */
function openEventDetail(id) {
  const ev = state.events.find(e => e.id === id);
  if (!ev) return;

  const course = state.courses.find(c => c.id === ev.courseId) || { name: ev.courseId, code: ev.courseId, color: '#6366f1' };
  const cd = calculateCountdown(ev.dueDate, ev.dueTime);

  const detailContent = document.getElementById('detailContent');
  detailContent.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:1rem;">
      <div>
        <div style="display:flex; align-items:center; gap:0.5rem; margin-bottom:0.4rem;">
          <span class="course-badge-pill" style="background:${course.color}; font-size:0.8rem; font-weight:800;">
            ${course.code}
          </span>
          <span style="font-size:0.85rem; font-weight:700; color:var(--text-secondary);">${course.name}</span>
        </div>
        <h2 style="font-size:1.35rem; line-height:1.25; margin-bottom:0.4rem;">${ev.title}</h2>
      </div>
      <div class="countdown-display" style="background:var(--bg-surface-hover); padding:0.6rem 0.85rem; border-radius:var(--radius-md); border:1px solid var(--border-soft);">
        <div class="countdown-sub">Time Remaining</div>
        <div class="countdown-val ${ev.completed ? 'ok' : 'urgent'}" style="font-size:1.15rem;">
          ${ev.completed ? 'COMPLETED' : cd.text}
        </div>
      </div>
    </div>

    <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.85rem; margin:1rem 0; padding:1rem; background:var(--bg-surface-hover); border-radius:var(--radius-md);">
      <div>
        <div style="font-size:0.75rem; color:var(--text-tertiary); font-weight:800; text-transform:uppercase;">DUE DATE & TIME</div>
        <div style="font-weight:800; font-size:0.95rem; margin-top:3px;">
          📅 ${ev.dueDate} at ${ev.dueTime || '23:59'}
        </div>
      </div>
      <div>
        <div style="font-size:0.75rem; color:var(--text-tertiary); font-weight:800; text-transform:uppercase;">TYPE & PRIORITY</div>
        <div style="font-weight:800; font-size:0.95rem; margin-top:3px; display:flex; gap:0.4rem;">
          <span class="meta-activity-pill">${capitalize(ev.activityType)}</span>
          <span class="meta-priority-pill ${ev.priority}">${ev.priority}</span>
        </div>
      </div>
    </div>

    ${ev.description ? `
      <div>
        <h4 style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:0.35rem; font-weight:700;">Instructions / Submission Guidelines:</h4>
        <div style="background:var(--bg-surface); border:1px solid var(--border-soft); padding:0.85rem; border-radius:var(--radius-md); font-size:0.9rem; line-height:1.6;">
          ${escapeHtml(ev.description)}
        </div>
      </div>
    ` : ''}

    ${ev.facultyBroadcast ? `
      <div style="display:flex; align-items:center; gap:0.5rem; background:#eff6ff; color:#1e40af; border:1px solid #bfdbfe; padding:0.65rem 0.85rem; border-radius:var(--radius-md); font-size:0.825rem; font-weight:700;">
        <i data-lucide="megaphone" style="width:16px;height:16px;"></i>
        <span>Official faculty announcement - mandatory course evaluation.</span>
      </div>
    ` : ''}

    <div style="display:flex; justify-content:space-between; align-items:center; margin-top:1.5rem; padding-top:1rem; border-top:1px solid var(--border-soft);">
      <button class="btn btn-secondary btn-sm" onclick="toggleEventCompletion('${ev.id}')">
        <i data-lucide="${ev.completed ? 'rotate-ccw' : 'check-circle'}" style="width:14px;height:14px;"></i>
        ${ev.completed ? 'Mark Incomplete' : 'Mark as Done'}
      </button>

      <div style="display:flex; gap:0.5rem;">
        <button class="btn btn-secondary btn-sm" onclick="exportSingleEventICS('${ev.id}')" title="Sync to Calendar">
          <i data-lucide="calendar-plus" style="width:14px;height:14px;"></i> .ICS
        </button>
        <button class="btn btn-secondary btn-sm" onclick="closeModal('eventDetailModal'); openEditEventModal('${ev.id}');">
          <i data-lucide="edit-3" style="width:14px;height:14px;"></i> Edit
        </button>
        <button class="btn btn-sm btn-ghost" onclick="deleteEvent('${ev.id}')" style="color:var(--danger)">
          <i data-lucide="trash-2" style="width:14px;height:14px;"></i>
        </button>
      </div>
    </div>
  `;

  showModal('eventDetailModal');
  if (window.lucide) window.lucide.createIcons();
}

/* ==========================================================================
   Export Engines: iCal (.ICS) & CSV
   ========================================================================== */
function exportToICS() {
  const events = getFilteredEvents();
  if (events.length === 0) {
    showToast('No events found to export!', 'warning');
    return;
  }

  let lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//LPU//Academic Deadline Calendar Team 7,27,29//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH'
  ];

  events.forEach(ev => {
    const [y, m, d] = ev.dueDate.split('-');
    const [hh, mm] = (ev.dueTime || '23:59').split(':');
    const dt = `${y}${m}${d}T${hh}${mm}00`;

    lines.push('BEGIN:VEVENT');
    lines.push(`UID:${ev.id}@lpu.in`);
    lines.push(`DTSTAMP:${dt}Z`);
    lines.push(`DTSTART:${dt}`);
    lines.push(`DTEND:${dt}`);
    lines.push(`SUMMARY:[${ev.courseId}] ${ev.title}`);
    lines.push(`DESCRIPTION:${(ev.description || 'Academic Deliverable').replace(/\n/g, '\\n')}`);
    lines.push(`STATUS:${ev.completed ? 'COMPLETED' : 'CONFIRMED'}`);
    lines.push('END:VEVENT');
  });

  lines.push('END:VCALENDAR');
  downloadFile('Academic_Deadlines_Schedule.ics', lines.join('\r\n'), 'text/calendar;charset=utf-8');
  showToast('Calendar (.ics) downloaded! Ready to import to Google/Apple Calendar.', 'success');
}

function exportSingleEventICS(id) {
  const ev = state.events.find(e => e.id === id);
  if (!ev) return;

  const [y, m, d] = ev.dueDate.split('-');
  const [hh, mm] = (ev.dueTime || '23:59').split(':');
  const dt = `${y}${m}${d}T${hh}${mm}00`;

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//LPU//Single Event//EN',
    'BEGIN:VEVENT',
    `UID:${ev.id}@lpu.in`,
    `DTSTAMP:${dt}Z`,
    `DTSTART:${dt}`,
    `DTEND:${dt}`,
    `SUMMARY:[${ev.courseId}] ${ev.title}`,
    `DESCRIPTION:${ev.description || 'Deadline'}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ];

  downloadFile(`${ev.courseId}_${ev.title.slice(0, 20)}.ics`, lines.join('\r\n'), 'text/calendar;charset=utf-8');
  showToast('Deadline (.ics) exported!', 'success');
}

function exportToCSV() {
  const events = getFilteredEvents();
  if (events.length === 0) {
    showToast('No events to export!', 'warning');
    return;
  }

  const headers = ['Course Code', 'Title', 'Activity Type', 'Due Date', 'Due Time', 'Priority', 'Status', 'Description'];
  const rows = events.map(e => [
    `"${e.courseId}"`,
    `"${(e.title || '').replace(/"/g, '""')}"`,
    `"${e.activityType}"`,
    `"${e.dueDate}"`,
    `"${e.dueTime}"`,
    `"${e.priority}"`,
    `"${e.completed ? 'Completed' : 'Pending'}"`,
    `"${(e.description || '').replace(/"/g, '""')}"`
  ]);

  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  downloadFile('Academic_Deadlines.csv', csvContent, 'text/csv;charset=utf-8;');
  showToast('Exported to CSV spreadsheet!', 'success');
}

function downloadFile(filename, text, mimeType) {
  const blob = new Blob([text], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/* ==========================================================================
   Course Manager
   ========================================================================== */
function openCourseManagerModal() {
  const listEl = document.getElementById('manageCourseList');
  if (listEl) {
    let html = '';
    state.courses.forEach(c => {
      html += `
        <div style="display:flex; align-items:center; justify-content:space-between; padding:0.65rem 0.85rem; border:1px solid var(--border-soft); border-radius:var(--radius-md); background:var(--bg-surface);">
          <div style="display:flex; align-items:center; gap:0.75rem;">
            <input type="color" value="${c.color}" onchange="updateCourseColor('${c.id}', this.value)" style="border:none; width:30px; height:30px; cursor:pointer; background:transparent;">
            <div>
              <div style="font-weight:800; font-size:0.875rem;">${c.code}</div>
              <div style="font-size:0.75rem; color:var(--text-secondary);">${c.name}</div>
            </div>
          </div>
          <button class="btn btn-sm btn-ghost" onclick="deleteCourse('${c.id}')" style="color:var(--danger)">
            <i data-lucide="trash-2" style="width:14px;height:14px;"></i>
          </button>
        </div>
      `;
    });
    listEl.innerHTML = html;
  }
  showModal('courseManagerModal');
  if (window.lucide) window.lucide.createIcons();
}

function addNewCourse(e) {
  e.preventDefault();
  const code = document.getElementById('newCourseCode').value.trim().toUpperCase();
  const name = document.getElementById('newCourseName').value.trim();
  const color = document.getElementById('newCourseColor').value;

  if (!code || !name) {
    showToast('Course code and name required', 'danger');
    return;
  }

  if (state.courses.some(c => c.id === code)) {
    showToast(`Course ${code} already exists`, 'warning');
    return;
  }

  state.courses.push({ id: code, code, name, color });
  saveData();
  document.getElementById('newCourseCode').value = '';
  document.getElementById('newCourseName').value = '';
  openCourseManagerModal();
  renderApp();
  showToast(`Course ${code} added!`, 'success');
}

function updateCourseColor(id, color) {
  const c = state.courses.find(item => item.id === id);
  if (c) {
    c.color = color;
    saveData();
    renderApp();
  }
}

function deleteCourse(id) {
  if (confirm(`Remove course ${id}?`)) {
    state.courses = state.courses.filter(c => c.id !== id);
    saveData();
    openCourseManagerModal();
    renderApp();
    showToast(`Course ${id} deleted`, 'warning');
  }
}

/* ==========================================================================
   Calendar Navigation & Controls
   ========================================================================== */
function changeMonth(direction) {
  state.currentDate.setMonth(state.currentDate.getMonth() + direction);
  renderApp();
}

function goToToday() {
  state.currentDate = new Date();
  renderApp();
}

function jumpToDate(dateStr) {
  state.currentDate = new Date(dateStr + 'T00:00:00');
  state.currentView = 'agenda';
  updateViewTabs();
  renderApp();
}

function switchView(view) {
  state.currentView = view;
  updateViewTabs();
  renderApp();
}

function updateViewTabs() {
  document.querySelectorAll('.view-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.view === state.currentView);
  });
}

function renderControlBar() {
  const label = document.getElementById('currentMonthLabel');
  if (!label) return;

  const y = state.currentDate.getFullYear();
  const m = state.currentDate.getMonth();
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  
  if (state.currentView === 'month') {
    label.innerText = `${monthNames[m]} ${y}`;
  } else if (state.currentView === 'week') {
    const cur = new Date(state.currentDate);
    const d = cur.getDay();
    const sun = new Date(cur); sun.setDate(cur.getDate() - d);
    const sat = new Date(sun); sat.setDate(sun.getDate() + 6);
    label.innerText = `${monthNames[sun.getMonth()]} ${sun.getDate()} - ${sat.getDate()}, ${y}`;
  } else {
    label.innerText = `Agenda Overview (${monthNames[m]} ${y})`;
  }
}

/* ==========================================================================
   Role Switcher (Student / Faculty)
   ========================================================================== */
/* ==========================================================================
   Faculty Authentication & Role Management (Security Shield)
   ========================================================================== */
function requestFacultyMode() {
  if (state.isFacultyLoggedIn) {
    switchRole('faculty');
    return;
  }
  // Open secure login modal
  const errorAlert = document.getElementById('facultyLoginError');
  if (errorAlert) errorAlert.style.display = 'none';
  document.getElementById('facultyLoginForm')?.reset();
  showModal('facultyLoginModal');
}

function handleFacultyLogin(e) {
  e.preventDefault();

  const idInput = document.getElementById('facultyIdInput').value.trim();
  const passInput = document.getElementById('facultyPassInput').value.trim();
  const modalBox = document.querySelector('#facultyLoginModal .modal-card');
  const errorAlert = document.getElementById('facultyLoginError');

  // Verify credentials
  const matchedUser = VALID_FACULTY_USERS.find(u => 
    u.id.toLowerCase() === idInput.toLowerCase() && u.pass === passInput
  );

  if (matchedUser) {
    state.isFacultyLoggedIn = true;
    sessionStorage.setItem(STORAGE_KEYS.FACULTY_SESSION, 'true');
    closeModal('facultyLoginModal');
    switchRole('faculty');
    showToast(`Access Granted: Welcome, ${matchedUser.name}!`, 'success');
  } else {
    // Access Denied: Trigger security shake animation
    if (modalBox) {
      modalBox.classList.remove('shake-animation');
      void modalBox.offsetWidth; // Force reflow
      modalBox.classList.add('shake-animation');
    }
    if (errorAlert) {
      errorAlert.style.display = 'flex';
      errorAlert.innerHTML = `
        <i data-lucide="shield-alert" style="width:16px;height:16px;flex-shrink:0;"></i>
        <span>Invalid Faculty ID or Password. Try the demo credentials below.</span>
      `;
      if (window.lucide) window.lucide.createIcons();
    }
    showToast('Authentication Failed: Invalid Credentials', 'danger');
  }
}

function fillDemoCredentials() {
  const idField = document.getElementById('facultyIdInput');
  const passField = document.getElementById('facultyPassInput');
  if (idField && passField) {
    idField.value = 'lpu@faculty1';
    passField.value = 'faculty@123';
    showToast('Faculty credentials filled: lpu@faculty1', 'info');
  }
}

function togglePasswordVisibility() {
  const passField = document.getElementById('facultyPassInput');
  const toggleIcon = document.getElementById('passwordToggleIcon');
  if (!passField || !toggleIcon) return;

  if (passField.type === 'password') {
    passField.type = 'text';
    toggleIcon.setAttribute('data-lucide', 'eye-off');
  } else {
    passField.type = 'password';
    toggleIcon.setAttribute('data-lucide', 'eye');
  }
  if (window.lucide) window.lucide.createIcons();
}

function logoutFaculty() {
  state.isFacultyLoggedIn = false;
  sessionStorage.removeItem(STORAGE_KEYS.FACULTY_SESSION);
  switchRole('student');
  showToast('Logged out securely from Faculty Mode.', 'info');
}

function switchRole(role) {
  if (role === 'faculty' && !state.isFacultyLoggedIn) {
    requestFacultyMode();
    return;
  }

  state.currentRole = role;
  saveData();

  const studentBtn = document.getElementById('roleBtnStudent');
  const facultyBtn = document.getElementById('roleBtnFaculty');
  const banner = document.getElementById('facultyBanner');
  const ctaBtn = document.getElementById('newDeadlineBtn');

  if (role === 'faculty') {
    facultyBtn?.classList.add('active');
    studentBtn?.classList.remove('active');
    if (banner) banner.style.display = 'flex';
    if (ctaBtn) ctaBtn.innerHTML = '<i data-lucide="megaphone" style="width:16px;height:16px;"></i><span>Publish Deadline</span>';
  } else {
    studentBtn?.classList.add('active');
    facultyBtn?.classList.remove('active');
    if (banner) banner.style.display = 'none';
    if (ctaBtn) ctaBtn.innerHTML = '<i data-lucide="plus-circle" style="width:16px;height:16px;"></i><span>New Deadline</span>';
  }

  renderApp();
}

/* ==========================================================================
   Faculty Student Progress Monitor & AI / Manual Reminders Engine
   ========================================================================== */
function openStudentProgressModal() {
  renderStudentProgressSubjects();
  renderStudentProgressTable();
  showModal('studentProgressModal');
  if (window.lucide) window.lucide.createIcons();
}

function renderStudentProgressSubjects() {
  const container = document.getElementById('progressSubjectSelector');
  if (!container) return;

  let html = '';
  state.courses.forEach(c => {
    const isSelected = c.id === state.selectedProgressSubject;
    html += `
      <button type="button" class="view-tab ${isSelected ? 'active' : ''}" 
              style="padding: 0.35rem 0.8rem; font-size: 0.76rem;" 
              onclick="filterProgressSubject('${c.id}')">
        <span class="micro-course-tag" style="background:${c.color}; font-size: 0.65rem;">${c.code}</span>
        <span>${c.name.length > 16 ? c.name.slice(0, 16) + '...' : c.name}</span>
      </button>
    `;
  });
  container.innerHTML = html;
}

function filterProgressSubject(courseCode) {
  state.selectedProgressSubject = courseCode;
  renderStudentProgressSubjects();
  renderStudentProgressTable();
}

function renderStudentProgressTable() {
  const tableBody = document.getElementById('progressTableBody');
  const subjectDeliverableBanner = document.getElementById('subjectDeliverableBanner');
  if (!tableBody) return;

  const currentCourse = state.courses.find(c => c.id === state.selectedProgressSubject) || state.courses[0];
  const upcomingEvent = state.events.find(e => e.courseId === currentCourse.id && !e.completed) || 
                        state.events.find(e => e.courseId === currentCourse.id);

  const deliverableTitle = upcomingEvent ? upcomingEvent.title : 'General Course Assessment';
  const dueDateStr = upcomingEvent ? `${upcomingEvent.dueDate} at ${upcomingEvent.dueTime || '23:59'}` : 'Semester End';
  const cd = upcomingEvent ? calculateCountdown(upcomingEvent.dueDate, upcomingEvent.dueTime) : { text: 'Upcoming', diffHours: 48 };

  const isUrgent = upcomingEvent && cd.diffHours < 24;

  if (subjectDeliverableBanner) {
    subjectDeliverableBanner.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
        <div>
          <div style="display:flex; align-items:center; gap:0.45rem;">
            <span class="course-badge-pill" style="background:${currentCourse.color};">${currentCourse.code}</span>
            <strong style="font-size:0.95rem; color:var(--text-primary);">${deliverableTitle}</strong>
          </div>
          <div style="font-size:0.75rem; color:var(--text-secondary); margin-top:2px;">
            Due: 📅 ${dueDateStr}
          </div>
        </div>
        <div style="text-align:right;">
          <span class="meta-priority-pill ${isUrgent ? 'high' : 'medium'}" style="font-size:0.75rem;">
            ${isUrgent ? '⚠️ TIME CRITICAL: ' : 'REMAINING: '}${cd.text}
          </span>
        </div>
      </div>
    `;
  }

  let rowsHtml = '';
  DEFAULT_STUDENTS.forEach(student => {
    const score = student.progress[currentCourse.id] || 45;
    let statusBadge = '';
    let barColor = 'var(--primary)';

    if (score >= 90) {
      statusBadge = '<span class="meta-priority-pill low">Submitted & Verified</span>';
      barColor = 'var(--success)';
    } else if (score >= 50) {
      statusBadge = '<span class="meta-priority-pill medium">In Progress</span>';
      barColor = 'var(--warning)';
    } else {
      statusBadge = '<span class="meta-priority-pill high">Pending / At Risk</span>';
      barColor = 'var(--danger)';
    }

    const hasReminderSent = state.facultyReminders.some(r => r.studentRoll === student.roll && r.courseId === currentCourse.id);

    rowsHtml += `
      <tr>
        <td>
          <div style="display:flex; align-items:center; gap:0.6rem;">
            <div class="student-avatar">${student.roll}</div>
            <div>
              <div style="font-weight:800; color:var(--text-primary);">${student.name}</div>
              <div style="font-size:0.72rem; color:var(--text-tertiary);">Roll No: ${student.roll} • Sec ${student.section}</div>
            </div>
          </div>
        </td>
        <td>
          <div style="display:flex; align-items:center; gap:0.5rem;">
            <div class="student-bar-track">
              <div class="student-bar-fill" style="width:${score}%; background:${barColor};"></div>
            </div>
            <strong style="font-size:0.78rem;">${score}%</strong>
          </div>
        </td>
        <td>
          ${statusBadge}
        </td>
        <td>
          <div style="display:flex; align-items:center; gap:0.4rem;">
            <button class="btn btn-sm ${isUrgent ? 'btn-primary' : 'btn-secondary'}" 
                    style="font-size:0.74rem; padding:0.3rem 0.65rem;"
                    onclick="openSendReminderModal('${student.roll}', '${currentCourse.id}', '${escapeHtml(deliverableTitle)}', ${cd.diffHours})">
              <i data-lucide="${hasReminderSent ? 'check-check' : 'bell-ring'}" style="width:13px;height:13px;"></i>
              <span>${hasReminderSent ? 'Re-Send' : 'Send Reminder'}</span>
            </button>
            ${isUrgent ? `<span title="Less than 24h remaining" style="color:var(--danger); font-size:0.75rem;">⚡</span>` : ''}
          </div>
        </td>
      </tr>
    `;
  });

  tableBody.innerHTML = rowsHtml;
  if (window.lucide) window.lucide.createIcons();
}

function openSendReminderModal(roll, courseId, deliverableTitle, hoursLeft) {
  const student = DEFAULT_STUDENTS.find(s => s.roll === roll) || { name: 'Student', roll };
  state.activeReminderTarget = { student, courseId, deliverableTitle, hoursLeft };

  document.getElementById('reminderRecipientText').innerText = `${student.name} (Roll No. ${student.roll} • ${student.email})`;
  document.getElementById('reminderCourseSubject').innerText = `[${courseId}] ${deliverableTitle}`;
  document.getElementById('reminderUrgencyBadge').innerText = hoursLeft < 24 ? `⚠️ Urgent: ${Math.round(hoursLeft)}h left` : `Due in ${Math.round(hoursLeft)}h`;

  // Apply default manual reminder template
  applyReminderTemplate('urgent');
  showModal('sendReminderModal');
  if (window.lucide) window.lucide.createIcons();
}

function applyReminderTemplate(type = 'urgent') {
  if (!state.activeReminderTarget) return;

  const { student, courseId, deliverableTitle, hoursLeft } = state.activeReminderTarget;
  const textarea = document.getElementById('reminderCustomMessage');

  let text = '';
  if (type === 'urgent') {
    text = `🚨 [URGENT ACADEMIC NOTICE: ${courseId}]\n` +
           `Dear ${student.name} (Roll No. ${student.roll}),\n` +
           `This is an official faculty reminder that your deliverable "${deliverableTitle}" is due in approximately ${Math.max(1, Math.round(hoursLeft))} hours. ` +
           `Please ensure your project files and submission are uploaded on the student portal before the deadline to avoid late evaluation penalty.\n\n` +
           `- Course Instructor, ${courseId}`;
  } else if (type === 'submission') {
    text = `📌 [SUBMISSION REMINDER: ${courseId}]\n` +
           `Hello ${student.name},\n` +
           `Friendly reminder from your ${courseId} faculty regarding "${deliverableTitle}". ` +
           `Please review your submission files and submit them on the portal ahead of time.\n\n` +
           `- Department Faculty, ${courseId}`;
  } else {
    text = `💬 [OFFICE HOURS & DOUBTS: ${courseId}]\n` +
           `Hello ${student.name},\n` +
           `If you have encountered any questions or doubts regarding "${deliverableTitle}", please feel free to reach out during faculty office hours.\n\n` +
           `- ${courseId} Faculty`;
  }

  if (textarea) textarea.value = text;
}

function dispatchReminder(e) {
  e.preventDefault();
  if (!state.activeReminderTarget) return;

  const { student, courseId, deliverableTitle } = state.activeReminderTarget;
  const message = document.getElementById('reminderCustomMessage').value.trim();

  if (!message) {
    showToast('Please enter a reminder message', 'warning');
    return;
  }

  const newReminder = {
    id: 'rem_' + Date.now(),
    studentRoll: student.roll,
    studentName: student.name,
    courseId,
    title: deliverableTitle,
    message,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };

  state.facultyReminders.unshift(newReminder);
  saveData();

  closeModal('sendReminderModal');
  renderStudentProgressTable();
  renderNotificationsDropdown();

  showToast(`Reminder successfully dispatched to ${student.name} (Roll No. ${student.roll})! 🚀`, 'success');
}

/* ==========================================================================
   Notifications Center (Shows Both Deadlines & Faculty Messages)
   ========================================================================== */
function renderNotificationsDropdown() {
  const notifList = document.getElementById('notificationList');
  const notifBadge = document.getElementById('notifCountBadge');
  if (!notifList) return;

  const now = Date.now();
  const alerts = state.events.filter(e => {
    if (e.completed) return false;
    const [y, m, d] = e.dueDate.split('-').map(Number);
    const [hh, mm] = (e.dueTime || '23:59').split(':').map(Number);
    const evTime = new Date(y, m - 1, d, hh, mm).getTime();
    const diffHours = (evTime - now) / (1000 * 60 * 60);
    return diffHours >= -48 && diffHours <= 72;
  });

  const totalCount = alerts.length + (state.facultyReminders ? state.facultyReminders.length : 0);

  if (notifBadge) {
    notifBadge.innerText = totalCount;
    notifBadge.style.display = totalCount > 0 ? 'inline-flex' : 'none';
  }

  let html = '';

  // Render Faculty Sent Messages First (High Priority for Student)
  if (state.facultyReminders && state.facultyReminders.length > 0) {
    html += `
      <div style="padding: 0.45rem 1rem; background: var(--bg-surface-hover); font-size: 0.72rem; font-weight: 800; color: var(--primary); text-transform: uppercase; letter-spacing: 0.05em; display: flex; align-items: center; justify-content: space-between;">
        <span>Faculty Reminders (${state.facultyReminders.length})</span>
        <span style="font-size:0.65rem; color:var(--text-tertiary);">Direct to Student</span>
      </div>
    `;

    state.facultyReminders.slice(0, 4).forEach(rem => {
      html += `
        <div style="padding: 0.75rem 1rem; border-bottom: 1px solid var(--border-soft); background: rgba(99, 102, 241, 0.04);">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.2rem;">
            <div style="display: flex; align-items: center; gap: 0.35rem;">
              <span class="micro-course-tag" style="background: var(--primary);">${rem.courseId}</span>
              <span class="meta-priority-pill high" style="font-size:0.65rem;">📢 Faculty Notice</span>
            </div>
            <span style="font-size: 0.68rem; color: var(--text-tertiary);">${rem.timestamp}</span>
          </div>
          <div style="font-size: 0.8rem; font-weight: 700; color: var(--text-primary); line-height: 1.35; white-space: pre-line;">
            ${rem.message.length > 130 ? rem.message.slice(0, 130) + '...' : rem.message}
          </div>
          <div style="font-size: 0.7rem; color: var(--text-secondary); margin-top: 0.2rem;">Target: Roll No. ${rem.studentRoll} (${rem.studentName})</div>
        </div>
      `;
    });
  }

  // Render Upcoming Calendar Deadlines
  if (alerts.length > 0) {
    html += `
      <div style="padding: 0.45rem 1rem; background: var(--bg-surface-hover); font-size: 0.72rem; font-weight: 800; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.05em;">
        Upcoming Deadlines (${alerts.length})
      </div>
    `;

    alerts.forEach(ev => {
      const cd = calculateCountdown(ev.dueDate, ev.dueTime);
      html += `
        <div style="padding: 0.75rem 1rem; border-bottom: 1px solid var(--border-soft); cursor: pointer;" onclick="openEventDetail('${ev.id}')">
          <div style="display: flex; justify-content: space-between; font-size: 0.75rem; margin-bottom: 0.25rem;">
            <span style="font-weight: 800; color: var(--primary);">${ev.courseId}</span>
            <span class="${cd.diffHours < 24 ? 'meta-priority-pill high' : 'meta-priority-pill medium'}" style="font-size: 0.65rem;">${cd.text}</span>
          </div>
          <div style="font-size: 0.85rem; font-weight: 800; color: var(--text-primary); line-height: 1.2;">${ev.title}</div>
        </div>
      `;
    });
  }

  if (totalCount === 0) {
    html = `<div style="padding: 1.5rem; text-align: center; color: var(--text-secondary); font-size: 0.85rem;">No alerts or faculty reminders right now! 🎉</div>`;
  }

  notifList.innerHTML = html;
}

function toggleNotificationMenu() {
  const panel = document.getElementById('notificationsPanel');
  if (panel) {
    const isVisible = panel.style.display === 'block';
    panel.style.display = isVisible ? 'none' : 'block';
  }
}

/* ==========================================================================
   Utilities & Live Clock
   ========================================================================== */
function calculateCountdown(dueDate, dueTime) {
  const [y, m, d] = dueDate.split('-').map(Number);
  const [hh, mm] = (dueTime || '23:59').split(':').map(Number);
  const target = new Date(y, m - 1, d, hh, mm).getTime();
  const diffMs = target - Date.now();
  const diffHours = diffMs / (1000 * 60 * 60);

  if (diffMs < 0) {
    const pastH = Math.abs(Math.floor(diffHours));
    if (pastH < 24) return { text: `${pastH}h overdue`, diffHours };
    return { text: `${Math.floor(pastH / 24)}d overdue`, diffHours };
  }

  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

  if (days > 0) return { text: `${days}d ${hours}h left`, diffHours };
  return { text: `${hours}h ${mins}m left`, diffHours };
}

function populateCourseDropdown(selectedId = null) {
  const select = document.getElementById('fieldCourse');
  if (!select) return;
  let html = '';
  state.courses.forEach(c => {
    html += `<option value="${c.id}" ${c.id === selectedId ? 'selected' : ''}>${c.code} - ${c.name}</option>`;
  });
  select.innerHTML = html;
}

function showModal(id) {
  document.getElementById(id)?.classList.add('active');
}
function closeModal(id) {
  document.getElementById(id)?.classList.remove('active');
}

function showToast(msg, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `
    <i data-lucide="${type === 'success' ? 'check-circle' : (type === 'danger' ? 'alert-triangle' : 'info')}" style="width:16px;height:16px;"></i>
    <span>${msg}</span>
  `;
  container.appendChild(t);
  if (window.lucide) window.lucide.createIcons();

  setTimeout(() => {
    t.style.opacity = '0';
    t.style.transform = 'translateX(100%)';
    t.style.transition = 'all 0.3s ease';
    setTimeout(() => t.remove(), 300);
  }, 3500);
}

function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeIcon(saved);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem(STORAGE_KEYS.THEME, next);
  updateThemeIcon(next);
}

/* ==========================================================================
   Pomodoro Focus Study Timer Widget
   ========================================================================== */
const pomodoroState = {
  timeLeft: 25 * 60,
  isRunning: false,
  intervalId: null,
  mode: 'pomodoro' // 'pomodoro' or 'break'
};

function togglePomodoro() {
  if (pomodoroState.isRunning) {
    pausePomodoro();
  } else {
    startPomodoro();
  }
}

function startPomodoro() {
  if (pomodoroState.isRunning) return;
  pomodoroState.isRunning = true;
  updatePomodoroDisplay();

  pomodoroState.intervalId = setInterval(() => {
    if (pomodoroState.timeLeft > 0) {
      pomodoroState.timeLeft--;
      updatePomodoroDisplay();
    } else {
      pausePomodoro();
      showToast(pomodoroState.mode === 'pomodoro' ? 'Focus Session Completed! Take a 5-minute break ☕' : 'Break Ended! Ready to focus? 🎯', 'success');
      switchPomodoroMode();
    }
  }, 1000);
}

function pausePomodoro() {
  pomodoroState.isRunning = false;
  if (pomodoroState.intervalId) {
    clearInterval(pomodoroState.intervalId);
    pomodoroState.intervalId = null;
  }
  updatePomodoroDisplay();
}

function resetPomodoro() {
  pausePomodoro();
  pomodoroState.timeLeft = pomodoroState.mode === 'pomodoro' ? 25 * 60 : 5 * 60;
  updatePomodoroDisplay();
}

function switchPomodoroMode() {
  pausePomodoro();
  pomodoroState.mode = pomodoroState.mode === 'pomodoro' ? 'break' : 'pomodoro';
  pomodoroState.timeLeft = pomodoroState.mode === 'pomodoro' ? 25 * 60 : 5 * 60;
  updatePomodoroDisplay();
  showToast(`Switched to ${pomodoroState.mode === 'pomodoro' ? '25-minute Study Focus' : '5-minute Short Break'}`, 'info');
}

function updatePomodoroDisplay() {
  const display = document.getElementById('pomodoroDisplay');
  const startText = document.getElementById('pomodoroStartText');
  const modeLabel = document.getElementById('pomodoroModeLabel');
  const startBtn = document.getElementById('pomodoroStartBtn');

  const mins = Math.floor(pomodoroState.timeLeft / 60);
  const secs = pomodoroState.timeLeft % 60;
  const timeStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  if (display) display.innerText = timeStr;
  if (startText) startText.innerText = pomodoroState.isRunning ? 'Pause' : 'Start';
  if (modeLabel) modeLabel.innerText = pomodoroState.mode === 'pomodoro' ? '25m Pomodoro' : '5m Break';
  if (startBtn) startBtn.classList.toggle('active', pomodoroState.isRunning);
}

/* ==========================================================================
   Academic Analytics & Workload Dashboard
   ========================================================================== */
function openAnalyticsModal() {
  renderAnalyticsDashboard();
  showModal('analyticsModal');
  if (window.lucide) window.lucide.createIcons();
}

function renderAnalyticsDashboard() {
  const kpiGrid = document.getElementById('analyticsKpiGrid');
  const subjectChart = document.getElementById('analyticsSubjectChart');
  const activityChart = document.getElementById('analyticsActivityChart');
  const priorityChart = document.getElementById('analyticsPriorityChart');

  const total = state.events.length;
  const completed = state.events.filter(e => e.completed).length;
  const pending = total - completed;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  const now = Date.now();
  const urgentCount = state.events.filter(e => {
    if (e.completed) return false;
    const [y, m, d] = e.dueDate.split('-').map(Number);
    const [hh, mm] = (e.dueTime || '23:59').split(':').map(Number);
    const evTime = new Date(y, m - 1, d, hh, mm).getTime();
    return (evTime - now) < (24 * 60 * 60 * 1000);
  }).length;

  if (kpiGrid) {
    kpiGrid.innerHTML = `
      <div class="analytics-stat-card">
        <span class="analytics-stat-label">Total Course Deliverables</span>
        <div class="analytics-stat-value">${total}</div>
        <div style="font-size:0.75rem; color:var(--text-secondary);">Across all 7 enrolled subjects</div>
      </div>
      <div class="analytics-stat-card">
        <span class="analytics-stat-label">Completion Efficiency</span>
        <div class="analytics-stat-value" style="color:var(--success);">${completionRate}%</div>
        <div style="font-size:0.75rem; color:var(--text-secondary);">${completed} done • ${pending} in progress</div>
      </div>
      <div class="analytics-stat-card">
        <span class="analytics-stat-label">Urgent / Time-Critical (&lt; 24h)</span>
        <div class="analytics-stat-value" style="color:${urgentCount > 0 ? 'var(--danger)' : 'var(--text-primary)'};">${urgentCount}</div>
        <div style="font-size:0.75rem; color:var(--text-secondary);">Requiring immediate action</div>
      </div>
      <div class="analytics-stat-card">
        <span class="analytics-stat-label">Study Workload Index</span>
        <div class="analytics-stat-value" style="color:var(--primary);">${pending > 6 ? 'High' : (pending > 3 ? 'Moderate' : 'Light')}</div>
        <div style="font-size:0.75rem; color:var(--text-secondary);">Based on pending due dates</div>
      </div>
    `;
  }

  // Course Workload Distribution
  if (subjectChart) {
    let subHtml = '';
    const maxCourseCount = Math.max(...state.courses.map(c => state.events.filter(e => e.courseId === c.id).length), 1);

    state.courses.forEach(c => {
      const count = state.events.filter(e => e.courseId === c.id).length;
      const pct = Math.round((count / maxCourseCount) * 100);
      subHtml += `
        <div class="bar-chart-row">
          <span class="bar-label" style="color:${c.color};">${c.code}</span>
          <div class="bar-track">
            <div class="bar-fill" style="width:${pct}%; background:${c.color};"></div>
          </div>
          <span class="bar-count">${count} items</span>
        </div>
      `;
    });
    subjectChart.innerHTML = subHtml;
  }

  // Activity Breakdown
  if (activityChart) {
    let actHtml = '';
    ACTIVITY_TYPES.forEach(act => {
      const count = state.events.filter(e => e.activityType === act.id).length;
      const pct = total > 0 ? Math.round((count / total) * 100) : 0;
      actHtml += `
        <div class="bar-chart-row">
          <span class="bar-label" style="font-size:0.74rem;">${act.name}</span>
          <div class="bar-track">
            <div class="bar-fill" style="width:${pct}%; background:var(--secondary);"></div>
          </div>
          <span class="bar-count">${count}</span>
        </div>
      `;
    });
    activityChart.innerHTML = actHtml;
  }

  // Priority Breakdown
  if (priorityChart) {
    const high = state.events.filter(e => e.priority === 'high').length;
    const med = state.events.filter(e => e.priority === 'medium').length;
    const low = state.events.filter(e => e.priority === 'low').length;

    priorityChart.innerHTML = `
      <div class="bar-chart-row">
        <span class="bar-label" style="color:var(--danger);">High</span>
        <div class="bar-track">
          <div class="bar-fill" style="width:${total > 0 ? Math.round((high/total)*100) : 0}%; background:var(--danger);"></div>
        </div>
        <span class="bar-count">${high}</span>
      </div>
      <div class="bar-chart-row">
        <span class="bar-label" style="color:var(--warning-text);">Medium</span>
        <div class="bar-track">
          <div class="bar-fill" style="width:${total > 0 ? Math.round((med/total)*100) : 0}%; background:var(--warning);"></div>
        </div>
        <span class="bar-count">${med}</span>
      </div>
      <div class="bar-chart-row">
        <span class="bar-label" style="color:var(--success);">Low</span>
        <div class="bar-track">
          <div class="bar-fill" style="width:${total > 0 ? Math.round((low/total)*100) : 0}%; background:var(--success);"></div>
        </div>
        <span class="bar-count">${low}</span>
      </div>
    `;
  }
}

/* ==========================================================================
   1-Click Print University Schedule (PDF Generation)
   ========================================================================== */
function triggerPrintSchedule() {
  const dateEl = document.getElementById('printGeneratedDate');
  const tableBody = document.getElementById('printTableBody');
  const printContainer = document.getElementById('printScheduleView');

  if (dateEl) {
    dateEl.innerText = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  if (tableBody) {
    const sorted = [...state.events].sort((a, b) => new Date(`${a.dueDate}T${a.dueTime || '23:59'}`) - new Date(`${b.dueDate}T${b.dueTime || '23:59'}`));
    let rowsHtml = '';
    sorted.forEach((ev, idx) => {
      rowsHtml += `
        <tr>
          <td style="padding:5px 8px; border:1px solid #cbd5e1; text-align:center;">${idx + 1}</td>
          <td style="padding:5px 8px; border:1px solid #cbd5e1; font-weight:bold;">${ev.courseId}</td>
          <td style="padding:5px 8px; border:1px solid #cbd5e1;">${ev.title}</td>
          <td style="padding:5px 8px; border:1px solid #cbd5e1; text-transform:capitalize;">${ev.activityType}</td>
          <td style="padding:5px 8px; border:1px solid #cbd5e1;">${ev.dueDate} at ${ev.dueTime || '23:59'}</td>
          <td style="padding:5px 8px; border:1px solid #cbd5e1; text-transform:uppercase; font-size:10px;">${ev.priority}</td>
          <td style="padding:5px 8px; border:1px solid #cbd5e1;">${ev.completed ? 'COMPLETED' : 'PENDING'}</td>
        </tr>
      `;
    });
    tableBody.innerHTML = rowsHtml;
  }

  if (printContainer) {
    printContainer.style.display = 'block';
  }

  window.print();

  setTimeout(() => {
    if (printContainer) printContainer.style.display = 'none';
  }, 1000);
}

/* ==========================================================================
   Reset to Fresh Demo Data (For Viva Evaluations)
   ========================================================================== */
function resetToDemoData() {
  if (confirm('Reset calendar and student records to default university demo data?')) {
    localStorage.removeItem(STORAGE_KEYS.EVENTS);
    localStorage.removeItem(STORAGE_KEYS.COURSES);
    localStorage.removeItem(STORAGE_KEYS.REMINDERS);
    state.courses = DEFAULT_COURSES;
    state.events = generateInitialEvents();
    state.facultyReminders = [];
    saveData();
    closeModal('analyticsModal');
    renderApp();
    showToast('Calendar restored to fresh demo data! 🔄', 'success');
  }
}

function updateThemeIcon(t) {
  const icon = document.getElementById('themeIcon');
  if (icon) {
    icon.setAttribute('data-lucide', t === 'dark' ? 'sun' : 'moon');
    if (window.lucide) window.lucide.createIcons();
  }
}

function startLiveClock() {
  setInterval(() => {
    renderNextDeadlineHero();
    if (state.currentView === 'agenda') {
      renderAgendaView();
    }
  }, 60000);
}

function capitalize(s) {
  if (!s) return '';
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function escapeHtml(t) {
  const d = document.createElement('div');
  d.innerText = t;
  return d.innerHTML;
}

function setupEventListeners() {
  document.getElementById('searchInput')?.addEventListener('input', (e) => handleSearch(e.target.value));

  document.querySelectorAll('.modal-backdrop').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('active');
    });
  });

  document.addEventListener('click', (e) => {
    const panel = document.getElementById('notificationsPanel');
    const bellBtn = e.target.closest('[onclick="toggleNotificationMenu()"]');
    if (panel && panel.style.display === 'block' && !panel.contains(e.target) && !bellBtn) {
      panel.style.display = 'none';
    }
  });
}
