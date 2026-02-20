import { courses } from './courses-data.js';

// ===== STATE =====
let currentPage = 'home';
let currentCourse = null;
let currentLevel = 'beginner';
let progress = JSON.parse(localStorage.getItem('techlearn_progress') || '{}');

// ===== DOM ELEMENTS =====
const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.nav-link[data-page]');
const navbar = document.getElementById('navbar');
const searchToggle = document.getElementById('search-toggle');
const searchOverlay = document.getElementById('search-overlay');
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const navLinksContainer = document.getElementById('nav-links');

// ===== NAVIGATION =====
function navigateTo(page, courseId = null, level = null) {
  currentPage = page;
  pages.forEach(p => p.classList.remove('active'));
  document.getElementById(`page-${page}`).classList.add('active');
  navLinks.forEach(l => {
    l.classList.toggle('active', l.dataset.page === page || (page === 'course-detail' && l.dataset.page === 'courses'));
  });
  if (page === 'courses') renderCourses();
  if (page === 'course-detail' && courseId) {
    currentCourse = courses.find(c => c.id === courseId);
    currentLevel = level || 'beginner';
    renderCourseDetail();
  }
  if (page === 'roadmap') renderRoadmapPage();
  if (page === 'progress') renderProgressPage();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  navLinksContainer.classList.remove('open');
  mobileMenuToggle.classList.remove('open');
}

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo(link.dataset.page);
  });
});

// Footer nav
document.querySelectorAll('.footer-col a[data-page]').forEach(a => {
  a.addEventListener('click', e => { e.preventDefault(); navigateTo(a.dataset.page); });
});
document.querySelectorAll('.footer-col a[data-course]').forEach(a => {
  a.addEventListener('click', e => { e.preventDefault(); navigateTo('course-detail', a.dataset.course); });
});

// Hero buttons
document.getElementById('explore-btn').addEventListener('click', () => navigateTo('courses'));
document.getElementById('roadmap-btn').addEventListener('click', () => navigateTo('roadmap'));
document.getElementById('view-all-btn').addEventListener('click', () => navigateTo('courses'));
document.getElementById('nav-logo').addEventListener('click', (e) => { e.preventDefault(); navigateTo('home'); });

// Mobile menu
mobileMenuToggle.addEventListener('click', () => {
  mobileMenuToggle.classList.toggle('open');
  navLinksContainer.classList.toggle('open');
});

// ===== SCROLL =====
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// ===== SEARCH =====
searchToggle.addEventListener('click', () => {
  searchOverlay.classList.add('active');
  setTimeout(() => searchInput.focus(), 100);
});

searchOverlay.addEventListener('click', (e) => {
  if (e.target === searchOverlay) searchOverlay.classList.remove('active');
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') searchOverlay.classList.remove('active');
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    searchOverlay.classList.add('active');
    setTimeout(() => searchInput.focus(), 100);
  }
});

searchInput.addEventListener('input', () => {
  const q = searchInput.value.toLowerCase().trim();
  if (!q) { searchResults.innerHTML = '<div class="search-empty">Start typing to search...</div>'; return; }
  let results = [];
  courses.forEach(course => {
    if (course.name.toLowerCase().includes(q) || course.desc.toLowerCase().includes(q)) {
      results.push({ type: 'course', course });
    }
    ['beginner', 'intermediate', 'pro'].forEach(level => {
      course.levels[level].topics.forEach(topic => {
        if (topic.title.toLowerCase().includes(q) || topic.desc.toLowerCase().includes(q)) {
          results.push({ type: 'topic', course, level, topic });
        }
      });
    });
  });
  results = results.slice(0, 8);
  if (results.length === 0) {
    searchResults.innerHTML = '<div class="search-empty">No results found</div>';
    return;
  }
  searchResults.innerHTML = results.map(r => {
    if (r.type === 'course') {
      return `<div class="search-result-item" data-course="${r.course.id}">
        <div class="search-result-icon">${r.course.icon}</div>
        <div class="search-result-info"><h4>${r.course.name}</h4><p>${r.course.desc.slice(0, 60)}...</p></div>
      </div>`;
    }
    return `<div class="search-result-item" data-course="${r.course.id}" data-level="${r.level}">
      <div class="search-result-icon">${r.course.icon}</div>
      <div class="search-result-info"><h4>${r.topic.title}</h4><p>${r.course.name} · ${r.level}</p></div>
    </div>`;
  }).join('');
  searchResults.querySelectorAll('.search-result-item').forEach(item => {
    item.addEventListener('click', () => {
      searchOverlay.classList.remove('active');
      searchInput.value = '';
      navigateTo('course-detail', item.dataset.course, item.dataset.level);
    });
  });
});

// ===== ANIMATE COUNTERS =====
function animateCounters() {
  document.querySelectorAll('.stat-number[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    let current = 0;
    const step = Math.ceil(target / 40);
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = current;
    }, 30);
  });
}

// ===== RENDER COURSE CARD =====
function renderCourseCard(course, compact = false) {
  const totalTopics = Object.values(course.levels).reduce((sum, l) => sum + l.topics.length, 0);
  const completed = getCompletedCount(course.id);
  return `<div class="course-card" data-course="${course.id}" data-category="${course.category}">
    <div class="course-card-header">
      <div class="course-card-icon" style="background: ${course.color}22">${course.icon}</div>
      <div>
        <div class="course-card-title">${course.name}</div>
        <div class="course-card-category">${course.category}</div>
      </div>
    </div>
    <p class="course-card-desc">${course.desc}</p>
    <div class="course-card-levels">
      <span class="level-badge beginner">Beginner</span>
      <span class="level-badge intermediate">Intermediate</span>
      <span class="level-badge pro">Pro</span>
    </div>
    <div class="course-card-meta">
      <span>📚 ${totalTopics} topics</span>
      <span>✅ ${completed}/${totalTopics} done</span>
      <span>🎯 3 levels</span>
    </div>
  </div>`;
}

// ===== HOME PAGE =====
function renderHome() {
  const popular = courses.slice(0, 6);
  document.getElementById('popular-grid').innerHTML = popular.map(c => renderCourseCard(c)).join('');
  attachCourseCardListeners(document.getElementById('popular-grid'));
  animateCounters();
}

// ===== COURSES PAGE =====
function renderCourses(filter = 'all') {
  const filtered = filter === 'all' ? courses : courses.filter(c => c.category === filter);
  const grid = document.getElementById('courses-grid');
  grid.innerHTML = filtered.map(c => renderCourseCard(c)).join('');
  attachCourseCardListeners(grid);
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderCourses(btn.dataset.filter);
  });
});

function attachCourseCardListeners(container) {
  container.querySelectorAll('.course-card').forEach(card => {
    card.addEventListener('click', () => navigateTo('course-detail', card.dataset.course));
  });
}

// ===== PROGRESS HELPERS =====
function getProgressKey(courseId, level, index) { return `${courseId}_${level}_${index}`; }
function isCompleted(courseId, level, index) { return !!progress[getProgressKey(courseId, level, index)]; }
function toggleComplete(courseId, level, index) {
  const key = getProgressKey(courseId, level, index);
  progress[key] = !progress[key];
  localStorage.setItem('techlearn_progress', JSON.stringify(progress));
}
function getCompletedCount(courseId) {
  let count = 0;
  const course = courses.find(c => c.id === courseId);
  if (!course) return 0;
  ['beginner', 'intermediate', 'pro'].forEach(level => {
    course.levels[level].topics.forEach((_, i) => { if (isCompleted(courseId, level, i)) count++; });
  });
  return count;
}
function getLevelCompletedCount(courseId, level) {
  const course = courses.find(c => c.id === courseId);
  if (!course) return 0;
  let count = 0;
  course.levels[level].topics.forEach((_, i) => { if (isCompleted(courseId, level, i)) count++; });
  return count;
}

// ===== COURSE DETAIL =====
function renderCourseDetail() {
  if (!currentCourse) return;
  const c = currentCourse;
  const levelData = c.levels[currentLevel];
  const totalTopics = levelData.topics.length;
  const completedCount = getLevelCompletedCount(c.id, currentLevel);
  const pct = totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;
  const circumference = 2 * Math.PI * 50;
  const offset = circumference - (pct / 100) * circumference;

  document.getElementById('course-detail-content').innerHTML = `
    <div class="course-detail-hero">
      <button class="course-detail-back" id="back-to-courses">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        Back to Courses
      </button>
      <div class="course-detail-info">
        <div class="course-detail-icon" style="background: ${c.color}22">${c.icon}</div>
        <h1 class="course-detail-title">${c.name}</h1>
      </div>
      <p class="course-detail-subtitle">${c.desc}</p>
      <div class="level-selector">
        <button class="btn-level beginner ${currentLevel === 'beginner' ? 'active' : ''}" data-level="beginner">🌱 Beginner</button>
        <button class="btn-level intermediate ${currentLevel === 'intermediate' ? 'active' : ''}" data-level="intermediate">🔥 Intermediate</button>
        <button class="btn-level pro ${currentLevel === 'pro' ? 'active' : ''}" data-level="pro">🚀 Pro</button>
      </div>
    </div>
    <div class="course-content-area">
      <div class="course-topics">
        ${levelData.topics.map((topic, i) => `
          <div class="topic-card" data-index="${i}">
            <div class="topic-header">
              <div class="topic-number ${currentLevel}">${i + 1}</div>
              <div class="topic-title">${topic.title}</div>
              <div class="topic-check ${isCompleted(c.id, currentLevel, i) ? 'completed' : ''}" data-index="${i}"></div>
              <div class="topic-chevron"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg></div>
            </div>
            <div class="topic-body">
              <div class="topic-content">
                <p class="topic-description">${topic.desc}</p>
                ${topic.resources.length > 0 ? `<div class="topic-resources"><h4>Resources</h4>${topic.resources.map(r => `
                  <a href="${r.url}" target="_blank" rel="noopener" class="resource-link">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                    ${r.name}
                  </a>`).join('')}</div>` : ''}
              </div>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="course-sidebar">
        <div class="sidebar-card">
          <h3>📊 Progress — ${currentLevel.charAt(0).toUpperCase() + currentLevel.slice(1)}</h3>
          <div class="progress-ring-container">
            <div class="progress-ring">
              <svg width="120" height="120" viewBox="0 0 120 120">
                <defs><linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#7c3aed"/><stop offset="100%" stop-color="#06b6d4"/></linearGradient></defs>
                <circle class="progress-ring-bg" cx="60" cy="60" r="50"/>
                <circle class="progress-ring-fill" cx="60" cy="60" r="50" stroke-dasharray="${circumference}" stroke-dashoffset="${offset}"/>
              </svg>
              <div class="progress-ring-text">${pct}%</div>
            </div>
          </div>
          <div class="sidebar-stats">
            <div class="sidebar-stat"><span class="sidebar-stat-label">Completed</span><span class="sidebar-stat-value">${completedCount}/${totalTopics}</span></div>
            <div class="sidebar-stat"><span class="sidebar-stat-label">Level</span><span class="sidebar-stat-value" style="color:var(--level-${currentLevel})">${currentLevel.charAt(0).toUpperCase() + currentLevel.slice(1)}</span></div>
          </div>
        </div>
        <div class="sidebar-card">
          <h3>🏷️ Skills You'll Gain</h3>
          <div class="sidebar-skills">${c.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}</div>
        </div>
      </div>
    </div>`;

  // Event listeners
  document.getElementById('back-to-courses').addEventListener('click', () => navigateTo('courses'));
  document.querySelectorAll('.btn-level').forEach(btn => {
    btn.addEventListener('click', () => { currentLevel = btn.dataset.level; renderCourseDetail(); });
  });
  document.querySelectorAll('.topic-header').forEach(header => {
    header.addEventListener('click', (e) => {
      if (e.target.closest('.topic-check')) return;
      header.closest('.topic-card').classList.toggle('expanded');
    });
  });
  document.querySelectorAll('.topic-check').forEach(check => {
    check.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = parseInt(check.dataset.index);
      toggleComplete(c.id, currentLevel, idx);
      check.classList.toggle('completed');
      renderCourseDetail();
    });
  });
}

// ===== ROADMAP =====
function renderRoadmapPage() {
  const select = document.getElementById('roadmap-select');
  select.innerHTML = '<option value="">Choose a skill...</option>' + courses.map(c => `<option value="${c.id}">${c.icon} ${c.name}</option>`).join('');
  select.addEventListener('change', () => renderRoadmap(select.value));
  const container = document.getElementById('roadmap-container');
  container.innerHTML = `<div class="roadmap-empty"><div class="roadmap-empty-icon">🗺️</div><p>Select a skill above to see its learning roadmap</p></div>`;
}

function renderRoadmap(courseId) {
  const container = document.getElementById('roadmap-container');
  if (!courseId) { container.innerHTML = `<div class="roadmap-empty"><div class="roadmap-empty-icon">🗺️</div><p>Select a skill above</p></div>`; return; }
  const course = courses.find(c => c.id === courseId);
  container.innerHTML = ['beginner', 'intermediate', 'pro'].map(level => {
    const data = course.levels[level];
    const labels = { beginner: '🌱 Beginner', intermediate: '🔥 Intermediate', pro: '🚀 Pro' };
    return `<div class="roadmap-level-section">
      <div class="roadmap-level-header"><div class="roadmap-level-dot ${level}"></div><h3 class="roadmap-level-title">${labels[level]} — ${data.title}</h3></div>
      <div class="roadmap-items">${data.topics.map((t, i) => `
        <div class="roadmap-item"><div class="roadmap-item-number">${i + 1}</div><span class="roadmap-item-text">${t.title}</span></div>
      `).join('')}</div>
    </div>`;
  }).join('');
}

// ===== PROGRESS PAGE =====
function renderProgressPage() {
  let totalAll = 0, completedAll = 0;
  courses.forEach(c => {
    const total = Object.values(c.levels).reduce((s, l) => s + l.topics.length, 0);
    totalAll += total;
    completedAll += getCompletedCount(c.id);
  });
  const startedCount = courses.filter(c => getCompletedCount(c.id) > 0).length;
  const pctAll = totalAll > 0 ? Math.round((completedAll / totalAll) * 100) : 0;

  document.getElementById('progress-overview').innerHTML = `
    <div class="progress-stat-card"><div class="progress-stat-number">${pctAll}%</div><div class="progress-stat-label">Overall Progress</div></div>
    <div class="progress-stat-card"><div class="progress-stat-number">${completedAll}</div><div class="progress-stat-label">Topics Completed</div></div>
    <div class="progress-stat-card"><div class="progress-stat-number">${totalAll}</div><div class="progress-stat-label">Total Topics</div></div>
    <div class="progress-stat-card"><div class="progress-stat-number">${startedCount}</div><div class="progress-stat-label">Skills Started</div></div>`;

  document.getElementById('progress-details').innerHTML = courses.map(c => {
    const total = Object.values(c.levels).reduce((s, l) => s + l.topics.length, 0);
    const completed = getCompletedCount(c.id);
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
    return `<div class="progress-course-card" data-course="${c.id}">
      <div class="progress-course-header"><span class="progress-course-icon">${c.icon}</span><span class="progress-course-name">${c.name}</span></div>
      <div class="progress-bar-container"><div class="progress-bar-bg"><div class="progress-bar-fill" style="width:${pct}%"></div></div><div class="progress-bar-label"><span>${completed}/${total} topics</span><span>${pct}%</span></div></div>
      <div class="progress-levels">
        ${['beginner', 'intermediate', 'pro'].map(level => {
      const lt = c.levels[level].topics.length;
      const lc = getLevelCompletedCount(c.id, level);
      return `<div class="progress-level-item"><span class="level-name" style="color:var(--level-${level})">${level.charAt(0).toUpperCase() + level.slice(1)}</span><span class="level-count">${lc}/${lt}</span></div>`;
    }).join('')}
      </div>
    </div>`;
  }).join('');

  document.querySelectorAll('.progress-course-card').forEach(card => {
    card.addEventListener('click', () => navigateTo('course-detail', card.dataset.course));
  });
}

// ===== INIT =====
renderHome();
