// app.js - Vanilla JS Single Page Application Router

const routes = {
  '/': { title: 'Stop Missing The Right Jobs.', subtext: 'Precision-matched job discovery delivered daily at 9AM.' },
  '/dashboard': { title: 'Dashboard', subtext: 'View your job matches and active pipeline.' },
  '/settings': { title: 'Settings', subtext: 'Configure your job matching preferences.' },
  '/saved': { title: 'Saved Jobs', subtext: 'Review the opportunities you have bookmarked.' },
  '/digest': { title: 'Daily Digest', subtext: 'Your tailored summary of the best matches.' },
  '/proof': { title: 'System Proof', subtext: 'Artifact collection and validation.' },
  '/jt/07-test': { title: 'Built-In Test Checklist', subtext: 'System validation prior to shipping.' },
  '/jt/08-ship': { title: 'Ship Readiness', subtext: 'Final deployment area.' },
  '404': { title: 'Page Not Found', subtext: 'The page you are looking for does not exist.', isError: true }
};

const routerView = document.getElementById('router-view');

// Global State
let currentJobs = [];
if (typeof jobsData !== 'undefined') {
  currentJobs = jobsData;
}

// LocalStorage Utils
function getSavedJobIds() {
  const saved = localStorage.getItem('savedJobs');
  return saved ? JSON.parse(saved) : [];
}

function getPreferences() {
  const prefs = localStorage.getItem('jobTrackerPreferences');
  return prefs ? JSON.parse(prefs) : null;
}

function savePreferences(prefs) {
  localStorage.setItem('jobTrackerPreferences', JSON.stringify(prefs));
}

function toggleSaveJob(jobId) {
  let saved = getSavedJobIds();
  if (saved.includes(jobId)) {
    saved = saved.filter(id => id !== jobId);
  } else {
    saved.push(jobId);
  }
  localStorage.setItem('savedJobs', JSON.stringify(saved));

  // Re-render based on current view
  const path = window.location.pathname;
  if (path === '/saved') {
    renderSavedJobs();
  } else if (path === '/dashboard') {
    updateDashboardJobs();
  }
}

// Full Job Modal
function openJobModal(jobId) {
  const job = currentJobs.find(j => j.id === jobId);
  if (!job) return;

  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.onclick = (e) => {
    if (e.target === modal) {
      document.body.removeChild(modal);
    }
  };

  const skillsHtml = job.skills.map(s => `<span class="skill-tag">${s}</span>`).join('');
  const savedIds = getSavedJobIds();
  const isSaved = savedIds.includes(job.id);

  modal.innerHTML = `
    <div class="modal-content">
      <button class="modal-close">&times;</button>
      <div class="job-card-header" style="margin-bottom: var(--space-16);">
        <h2 class="job-title" style="font-size: 1.5rem;">${job.title}</h2>
        <span class="job-source-badge">${job.source}</span>
      </div>
      <div class="job-company" style="font-size: 1.125rem;">${job.company}</div>
      <div class="job-meta" style="margin-bottom: var(--space-24);">
        <span>${job.location}</span>
        <span>${job.mode}</span>
        <span>${job.salaryRange}</span>
        <span>${job.experience}</span>
        <span>${job.postedDaysAgo === 0 ? 'Posted today' : `Posted ${job.postedDaysAgo} days ago`}</span>
      </div>
      
      <h3 style="font-size: 1rem; margin-bottom: var(--space-8);">Skills</h3>
      <div style="margin-bottom: var(--space-24);">
        ${skillsHtml}
      </div>

      <h3 style="font-size: 1rem; margin-bottom: var(--space-8);">Description</h3>
      <p style="color: var(--text-secondary); max-width: 100%; white-space: pre-wrap;">${job.description}</p>
      
      <div class="job-actions" style="border-top: none; margin-top: var(--space-40); padding-top: 0;">
        <button class="btn ${isSaved ? 'btn-secondary' : 'btn-secondary'}" onclick="toggleSaveJob('${job.id}'); document.body.removeChild(this.closest('.modal-overlay')); window.openJobModal('${job.id}');">
          ${isSaved ? 'Unsave' : 'Save'}
        </button>
        <button class="btn btn-primary" onclick="window.open('${job.applyUrl}', '_blank')">Apply Now</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  modal.querySelector('.modal-close').onclick = () => {
    document.body.removeChild(modal);
  };
}
window.openJobModal = openJobModal;
window.toggleSaveJob = toggleSaveJob;

// UI Generators

function calculateMatchScore(job, prefs) {
  if (!prefs) return null;

  let score = 0;
  const keywords = prefs.roleKeywords ? prefs.roleKeywords.split(',').map(k => k.trim().toLowerCase()).filter(k => k) : [];
  const pSkills = prefs.skills ? prefs.skills.split(',').map(s => s.trim().toLowerCase()).filter(s => s) : [];

  // +25 if any roleKeyword appears in job.title
  if (keywords.some(k => job.title.toLowerCase().includes(k))) {
    score += 25;
  }

  // +15 if any roleKeyword appears in job.description
  if (keywords.some(k => job.description.toLowerCase().includes(k))) {
    score += 15;
  }

  // +15 if job.location matches preferredLocations
  if (prefs.preferredLocations && prefs.preferredLocations.includes(job.location)) {
    score += 15;
  }

  // +10 if job.mode matches preferredMode
  if (prefs.preferredMode && prefs.preferredMode.includes(job.mode)) {
    score += 10;
  }

  // +10 if job.experience matches experienceLevel
  if (prefs.experienceLevel && job.experience === prefs.experienceLevel) {
    score += 10;
  }

  // +15 if overlap between job.skills and user.skills
  if (pSkills.length > 0 && job.skills.some(js => pSkills.includes(js.toLowerCase()))) {
    score += 15;
  }

  // +5 if postedDaysAgo <= 2
  if (job.postedDaysAgo <= 2) {
    score += 5;
  }

  // +5 if source is LinkedIn
  if (job.source === 'LinkedIn') {
    score += 5;
  }

  return Math.min(score, 100);
}

function getBadgeHtml(score) {
  if (score === null) return '';
  let badgeClass = 'match-poor';
  if (score >= 80) badgeClass = 'match-high';
  else if (score >= 60) badgeClass = 'match-med';
  else if (score >= 40) badgeClass = 'match-low';

  return `<span class="match-badge ${badgeClass}">${score}% Match</span>`;
}

function getJobStatuses() {
  try {
    const statuses = localStorage.getItem('jobTrackerStatus');
    return statuses ? JSON.parse(statuses) : {};
  } catch (e) {
    return {};
  }
}

function getJobUpdates() {
  try {
    const updates = localStorage.getItem('jobTrackerUpdates');
    return updates ? JSON.parse(updates) : [];
  } catch (e) {
    return [];
  }
}

function showToast(msg) {
  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.innerText = msg;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('fade-out');
    setTimeout(() => {
      if (document.body.contains(toast)) document.body.removeChild(toast);
    }, 300);
  }, 3000);
}

window.setJobStatus = (jobId, status, title, company) => {
  const statuses = getJobStatuses();
  // Store exactly as jobTrackerStatus[jobId] = status
  statuses[jobId] = status;
  localStorage.setItem('jobTrackerStatus', JSON.stringify(statuses));

  if (status !== 'Not Applied') {
    const updates = getJobUpdates();
    const dateStr = getLocalDateString();
    // Add to history for digest
    updates.unshift({ jobId, status, title, company, date: dateStr });
    // Keep last 50
    localStorage.setItem('jobTrackerUpdates', JSON.stringify(updates.slice(0, 50)));
  }

  if (['Applied', 'Rejected', 'Selected'].includes(status)) {
    showToast(`Status updated: ${status}`);
  }

  const path = window.location.pathname;
  if (path === '/saved') renderSavedJobs();
  else if (path === '/dashboard') updateDashboardJobs();
  else if (path === '/digest') window.renderPage('/digest');
};

function generateJobCardHtml(job) {
  const savedIds = getSavedJobIds();
  const prefs = getPreferences();
  const matchScore = calculateMatchScore(job, prefs);
  const badgeHtml = getBadgeHtml(matchScore);

  const isSaved = savedIds.includes(job.id);
  const postedText = job.postedDaysAgo === 0 ? 'Posted today' : `${job.postedDaysAgo} days ago`;

  const statuses = getJobStatuses();
  const jobStatus = statuses[job.id] || 'Not Applied';
  let statusClass = 'neutral';
  if (jobStatus === 'Applied') statusClass = 'blue';
  else if (jobStatus === 'Rejected') statusClass = 'red';
  else if (jobStatus === 'Selected') statusClass = 'green';

  return `
    <div class="job-card">
      <div class="job-card-header">
        <h3 class="job-title" style="display: flex; align-items: center;">
          ${job.title}
          ${badgeHtml}
        </h3>
        <span class="job-source-badge">${job.source}</span>
      </div>
      <div class="job-company">${job.company}</div>
      <div class="job-meta">
        <span>${job.location}</span>
        <span>${job.mode}</span>
        <span>${job.experience}</span>
        <span>${job.salaryRange}</span>
        <span>${postedText}</span>
      </div>
      <div style="margin-top: var(--space-8);">
        <div class="status-btn-group">
          <button class="status-btn ${jobStatus === 'Not Applied' ? 'active neutral' : ''}" onclick="window.setJobStatus('${job.id}', 'Not Applied', '${job.title.replace(/'/g, "\\'")}', '${job.company.replace(/'/g, "\\'")}')">Not Applied</button>
          <button class="status-btn ${jobStatus === 'Applied' ? 'active blue' : ''}" onclick="window.setJobStatus('${job.id}', 'Applied', '${job.title.replace(/'/g, "\\'")}', '${job.company.replace(/'/g, "\\'")}')">Applied</button>
          <button class="status-btn ${jobStatus === 'Rejected' ? 'active red' : ''}" onclick="window.setJobStatus('${job.id}', 'Rejected', '${job.title.replace(/'/g, "\\'")}', '${job.company.replace(/'/g, "\\'")}')">Rejected</button>
          <button class="status-btn ${jobStatus === 'Selected' ? 'active green' : ''}" onclick="window.setJobStatus('${job.id}', 'Selected', '${job.title.replace(/'/g, "\\'")}', '${job.company.replace(/'/g, "\\'")}')">Selected</button>
        </div>
      </div>
      <div class="job-actions">
        <div style="flex: 1;"></div>
        <button class="btn btn-secondary" onclick="openJobModal('${job.id}')">View</button>
        <button class="btn btn-secondary" onclick="toggleSaveJob('${job.id}')">${isSaved ? 'Unsave' : 'Save'}</button>
        <button class="btn btn-primary" onclick="window.open('${job.applyUrl}', '_blank')">Apply</button>
      </div>
    </div>
  `;
}

function updateDashboardJobs() {
  const container = document.getElementById('dashboard-jobs-container');
  if (!container) return;

  const prefs = getPreferences();
  if (!prefs && !container.dataset.notified) {
    const header = document.querySelector('.context-header');
    if (header) {
      const banner = document.createElement('div');
      banner.className = 'alert alert-error';
      banner.style.marginTop = 'var(--space-24)';
      banner.style.borderColor = 'var(--warning-color)';
      banner.innerHTML = `<h4 style="color: var(--warning-color)">Wait</h4><p style="margin-bottom:0px;">Set your preferences to activate intelligent matching.</p>`;
      header.appendChild(banner);
      container.dataset.notified = "true";
    }
  }

  const search = document.getElementById('filter-search')?.value.toLowerCase() || '';
  const filterLoc = document.getElementById('filter-loc')?.value || '';
  const filterMode = document.getElementById('filter-mode')?.value || '';
  const filterExp = document.getElementById('filter-exp')?.value || '';
  const filterSource = document.getElementById('filter-source')?.value || '';
  const filterSort = document.getElementById('filter-sort')?.value || 'latest';
  const showMatchesOnly = document.getElementById('filter-threshold-toggle')?.checked || false;

  let filtered = currentJobs.filter(job => {
    // 1) Hard Filters (AND logical)
    if (search && !job.title.toLowerCase().includes(search) && !job.company.toLowerCase().includes(search)) return false;
    if (filterLoc && job.location !== filterLoc) return false;
    if (filterMode && job.mode !== filterMode) return false;
    if (filterExp && job.experience !== filterExp) return false;
    if (filterSource && job.source !== filterSource) return false;

    // 2) Optional intelligent matching threshold
    if (showMatchesOnly && prefs) {
      const score = calculateMatchScore(job, prefs);
      if (score < (prefs.minMatchScore || 0)) return false;
    }

    // 3) Job status filter
    const filterStatus = document.getElementById('filter-status')?.value || '';
    if (filterStatus) {
      const currentStatus = getJobStatuses()[job.id] || 'Not Applied';
      if (currentStatus !== filterStatus) return false;
    }

    return true;
  });

  if (filterSort === 'latest') {
    filtered.sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
  } else if (filterSort === 'match' && prefs) {
    filtered.sort((a, b) => calculateMatchScore(b, prefs) - calculateMatchScore(a, prefs));
  } else if (filterSort === 'salary') {
    // Basic structural parse, pushes higher bounds upwards.
    filtered.sort((a, b) => {
      const getNum = str => parseInt(str.replace(/[^0-9]/g, '')) || 0;
      return getNum(b.salaryRange) - getNum(a.salaryRange);
    });
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>No roles match your criteria.</h3>
        <p>Adjust filters or lower threshold.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="job-grid">
      ${filtered.map(j => generateJobCardHtml(j)).join('')}
    </div>
  `;
}
window.updateDashboardJobs = updateDashboardJobs;

function renderSavedJobs() {
  const container = document.getElementById('saved-jobs-container');
  if (!container) return;

  const savedIds = getSavedJobIds();
  const savedJobs = currentJobs.filter(j => savedIds.includes(j.id));

  if (savedJobs.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>No saved jobs</h3>
        <p>Jobs you bookmark for later will appear here. Currently, no opportunities have been saved.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="job-grid">
      ${savedJobs.map(j => generateJobCardHtml(j)).join('')}
    </div>
  `;
}
window.renderSavedJobs = renderSavedJobs;

function getLocalDateString() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

function computeDigestJobs() {
  const prefs = getPreferences();
  if (!prefs) return null;

  const today = getLocalDateString();
  const digestKey = `jobTrackerDigest_${today}`;
  const existingDigest = localStorage.getItem(digestKey);

  if (existingDigest) {
    return JSON.parse(existingDigest);
  }

  let matches = currentJobs.map(j => ({ ...j, score: calculateMatchScore(j, prefs) }))
    .filter(j => j.score !== null && j.score > 0);

  matches.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.postedDaysAgo - b.postedDaysAgo;
  });

  const top10 = matches.slice(0, 10);
  localStorage.setItem(digestKey, JSON.stringify(top10));
  return top10;
}

window.generateStatusUpdatesHtml = () => {
  const updates = getJobUpdates();

  if (updates.length === 0) {
    return `<p style="color: var(--text-secondary); margin-top: var(--space-8);">No recent status updates.</p>`;
  }

  return updates.map(su => {
    let statusColor = 'var(--text-secondary)';
    if (su.status === 'Applied') statusColor = '#2196F3';
    else if (su.status === 'Rejected') statusColor = '#F44336';
    else if (su.status === 'Selected') statusColor = '#4CAF50';

    return `
      <div style="padding: var(--space-8) 0; border-bottom: 1px solid #eee;">
        <h4 style="margin: 0; color: var(--text-primary); font-size: 1rem;">${su.title} <span style="font-weight: normal; color: var(--text-secondary);">at ${su.company}</span></h4>
        <div style="margin-top: var(--space-4); font-size: 0.875rem;">
          <span style="color: ${statusColor}; font-weight: 500;">${su.status}</span>
          <span style="color: var(--text-secondary); margin-left: var(--space-8);">• ${su.date}</span>
        </div>
      </div>
    `;
  }).join('');
};

window.handleGenerateDigest = () => {
  const container = document.getElementById('digest-content-area');
  if (!container) return;
  const prefs = getPreferences();

  if (!prefs) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>Preferences Required</h3>
        <p>Set preferences to generate a personalized digest.</p>
        <a href="/settings" class="btn btn-primary" data-route style="margin-top: var(--space-16);">Go to Settings</a>
      </div>
    `;
    return;
  }

  const jobs = computeDigestJobs();
  const today = getLocalDateString();

  if (!jobs || jobs.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>No matches found</h3>
        <p>No matching roles today. Check again tomorrow.</p>
      </div>
      <p style="text-align: center; color: var(--text-secondary); font-size: 0.8rem; font-style: italic; margin-top: var(--space-24);">Demo Mode: Daily 9AM trigger simulated manually.</p>
    `;
    return;
  }

  const digestHtml = jobs.map(j => `
    <div style="padding: var(--space-16); border-bottom: 1px solid #e0e0e0; display: flex; flex-direction: column; gap: var(--space-8);">
      <h3 style="font-family: var(--font-heading); color: var(--text-primary); margin: 0; font-size: 1.25rem;">${j.title}</h3>
      <p style="margin: 0; color: var(--text-secondary); font-size: 1rem; font-family: var(--font-body);">${j.company} • ${j.location} • ${j.experience}</p>
      <div style="display: flex; justify-content: space-between; align-items: center; margin-top: var(--space-8);">
        <div>${getBadgeHtml(j.score)}</div>
        <a href="${j.applyUrl}" target="_blank" class="btn btn-primary" style="padding: var(--space-8) var(--space-16); font-size: 0.875rem; text-decoration: none;">Apply</a>
      </div>
    </div>
  `).join('');

  container.innerHTML = `
    <div style="background-color: #ffffff; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); max-width: 720px; margin: 0 auto; overflow: hidden;">
      <div style="background-color: var(--accent-color); color: white; padding: var(--space-24); text-align: center;">
        <h2 style="font-family: var(--font-heading); margin: 0; font-size: 1.8rem; letter-spacing: -0.02em;">Top 10 Jobs For You — 9AM Digest</h2>
        <p style="margin: var(--space-8) 0 0 0; opacity: 0.9; font-family: var(--font-body);">${today}</p>
      </div>
      <div style="padding: 0 var(--space-16);">
        ${digestHtml}
      </div>
      <div style="background-color: #fafafa; padding: var(--space-24); text-align: center; border-top: 1px solid #eee;">
        <p style="margin: 0; color: var(--text-secondary); font-size: 0.875rem;">This digest was generated based on your preferences.</p>
        <p style="margin: var(--space-8) 0 0 0; color: var(--text-secondary); font-size: 0.75rem; font-style: italic;">Demo Mode: Daily 9AM trigger simulated manually.</p>
      </div>
    </div>
  `;
};

window.copyDigestToClipboard = () => {
  const today = getLocalDateString();
  const digestKey = `jobTrackerDigest_${today}`;
  const saved = localStorage.getItem(digestKey);
  if (!saved) {
    alert("Please generate a digest first.");
    return;
  }
  const jobs = JSON.parse(saved);

  let textOpts = `Top 10 Jobs For You — 9AM Digest (${today})\n\n`;
  jobs.forEach((j, i) => {
    textOpts += `${i + 1}. ${j.title} at ${j.company}\n`;
    textOpts += `   Location: ${j.location} | Exp: ${j.experience}\n`;
    textOpts += `   Match Score: ${j.score}\n`;
    textOpts += `   Apply: ${j.applyUrl}\n\n`;
  });

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(textOpts).then(() => alert('Digest copied to clipboard!'));
  } else {
    const textArea = document.createElement("textarea");
    textArea.value = textOpts;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      alert('Digest copied to clipboard!');
    } catch (err) {
      alert('Fallback: Oops, unable to copy');
    }
    document.body.removeChild(textArea);
  }
};

window.createDigestEmail = () => {
  const today = getLocalDateString();
  const digestKey = `jobTrackerDigest_${today}`;
  const saved = localStorage.getItem(digestKey);
  if (!saved) {
    alert("Please generate a digest first.");
    return;
  }
  const jobs = JSON.parse(saved);

  let textOpts = `Top 10 Jobs For You — 9AM Digest (${today})\n\n`;
  jobs.forEach((j, i) => {
    textOpts += `${i + 1}. ${j.title} at ${j.company}\n`;
    textOpts += `   Location: ${j.location} | Exp: ${j.experience}\n`;
    textOpts += `   Match Score: ${j.score}\n`;
    textOpts += `   Apply: ${j.applyUrl}\n\n`;
  });

  const pBody = encodeURIComponent(textOpts);
  const subject = encodeURIComponent("My 9AM Job Digest");
  window.open(`mailto:?subject=${subject}&body=${pBody}`, '_blank');
};

window.getTestStatus = () => {
  try {
    const status = localStorage.getItem('jobTrackerTestStatus');
    return status ? JSON.parse(status) : {};
  } catch (e) {
    return {};
  }
};

window.toggleTestStatus = (index) => {
  const status = window.getTestStatus();
  status[index] = !status[index];
  localStorage.setItem('jobTrackerTestStatus', JSON.stringify(status));
  window.updateTestProgress();
};

window.resetTestStatus = () => {
  localStorage.setItem('jobTrackerTestStatus', JSON.stringify({}));
  const checkboxes = document.querySelectorAll('.test-checkbox');
  checkboxes.forEach(cb => cb.checked = false);
  window.updateTestProgress();
};

window.updateTestProgress = () => {
  const status = window.getTestStatus();
  let passed = 0;
  for (let i = 0; i < 10; i++) {
    if (status[i]) passed++;
  }
  const el = document.getElementById('test-progress');
  if (el) el.innerText = `Tests Passed: ${passed} / 10`;
  const warn = document.getElementById('test-warning');
  if (warn) warn.style.display = passed < 10 ? 'block' : 'none';
};


function renderPage(path) {
  const route = routes[path] || routes['404'];

  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === path) {
      link.classList.add('active');
    }
  });

  if (path === '/') {
    document.title = `Job Notification Tracker`;
  } else {
    document.title = `${route.title} - Job Notification Tracker`;
  }

  // Pure 404 skeleton
  if (route.isError) {
    routerView.innerHTML = `
      <section class="context-header">
        <h1>${route.title}</h1>
        <p>${route.subtext}</p>
      </section>
      <main class="content-area" style="flex-direction: column; padding: var(--space-64) var(--space-40);">
        <div class="empty-state" style="margin: 0 auto; text-align: left; width: 100%; max-width: var(--text-max-width);">
          <h3>404 Error</h3>
          <p>The path '${path}' does not correspond to any known route.</p>
          <a href="/dashboard" class="btn btn-primary" data-route style="margin-top: var(--space-24);">Return to Dashboard</a>
        </div>
      </main>
    `;
    return;
  }

  // Landing Page
  if (path === '/') {
    routerView.innerHTML = `
      <main style="display: flex; flex-direction: column; align-items: center; justify-content: center; flex: 1; padding: var(--space-64); text-align: center;">
        <h1 style="font-size: 3rem; margin-bottom: var(--space-16); max-width: 800px; color: var(--text-primary); font-family: var(--font-heading);">${route.title}</h1>
        <p style="font-size: 1.25rem; margin-bottom: var(--space-40); max-width: 600px; color: var(--text-secondary);">${route.subtext}</p>
        <a href="/settings" class="btn btn-primary" data-route>Start Tracking</a>
      </main>
    `;
    return;
  }

  // Generate page-specific content
  let primaryContent = '';

  if (path === '/settings') {
    const locations = [...new Set(currentJobs.map(j => j.location))].sort();

    primaryContent = `
      < div class="card" >
        <h2>Job Preferences</h2>
        
        <div class="input-group">
          <label class="input-label" for="pref-keywords">Role keywords (comma-separated)</label>
          <input type="text" id="pref-keywords" class="input-field" placeholder="e.g. Developer, Intern, React">
        </div>

        <div class="input-group">
          <label class="input-label" for="pref-skills">Skills (comma-separated)</label>
          <input type="text" id="pref-skills" class="input-field" placeholder="e.g. Java, Python, AWS">
        </div>

        <div class="input-group">
          <label class="input-label" for="pref-locations">Preferred locations (multiple holding ctrl)</label>
          <select id="pref-locations" class="input-field" multiple style="background-color: var(--bg-color); height: 120px;">
            <option value="Remote">Remote</option>
            ${locations.filter(l => l !== 'Remote').map(l => `<option value="${l}">${l}</option>`).join('')}
          </select>
        </div>

        <div class="input-group">
          <label class="input-label">Preferred Mode</label>
          <div style="display: flex; gap: var(--space-16); margin-top: var(--space-8);">
            <label style="display: flex; align-items: center; gap: var(--space-8); color: var(--text-secondary); cursor: pointer;"><input type="checkbox" name="pref-mode" value="Remote"> Remote</label>
            <label style="display: flex; align-items: center; gap: var(--space-8); color: var(--text-secondary); cursor: pointer;"><input type="checkbox" name="pref-mode" value="Hybrid"> Hybrid</label>
            <label style="display: flex; align-items: center; gap: var(--space-8); color: var(--text-secondary); cursor: pointer;"><input type="checkbox" name="pref-mode" value="Onsite"> Onsite</label>
          </div>
        </div>

        <div class="input-group">
          <label class="input-label" for="pref-experience">Experience level</label>
          <select id="pref-experience" class="input-field" style="appearance: none; background-color: var(--bg-color);">
            <option value="">Any</option>
            <option value="Fresher">Fresher</option>
            <option value="0-1">0-1 Years</option>
            <option value="1-3">1-3 Years</option>
            <option value="3-5">3-5 Years</option>
          </select>
        </div>

        <div class="input-group">
          <label class="input-label" for="pref-threshold">Minimum Match Score Threshold (<span id="pref-threshold-val">40</span>)</label>
          <input type="range" id="pref-threshold" min="0" max="100" value="40" style="width: 100%; margin-top: var(--space-8);" oninput="document.getElementById('pref-threshold-val').innerText = this.value">
        </div>
      </div >
      <button class="btn btn-primary" onclick="handleSavePreferences()">Save Preferences</button>
    `;

    // Hook logic binding after render in main flow
    setTimeout(() => {
      const p = getPreferences();
      if (p) {
        document.getElementById('pref-keywords').value = p.roleKeywords || '';
        document.getElementById('pref-skills').value = p.skills || '';

        if (p.preferredLocations) {
          const opts = document.getElementById('pref-locations').options;
          for (let i = 0; i < opts.length; i++) {
            if (p.preferredLocations.includes(opts[i].value)) opts[i].selected = true;
          }
        }

        if (p.preferredMode) {
          document.querySelectorAll('input[name="pref-mode"]').forEach(cb => {
            if (p.preferredMode.includes(cb.value)) cb.checked = true;
          });
        }

        document.getElementById('pref-experience').value = p.experienceLevel || '';
        document.getElementById('pref-threshold').value = p.minMatchScore || 40;
        document.getElementById('pref-threshold-val').innerText = p.minMatchScore || 40;
      }

      window.handleSavePreferences = () => {
        const selectedLocs = Array.from(document.getElementById('pref-locations').selectedOptions).map(opt => opt.value);
        const selectedModes = Array.from(document.querySelectorAll('input[name="pref-mode"]:checked')).map(cb => cb.value);

        savePreferences({
          roleKeywords: document.getElementById('pref-keywords').value,
          skills: document.getElementById('pref-skills').value,
          preferredLocations: selectedLocs,
          preferredMode: selectedModes,
          experienceLevel: document.getElementById('pref-experience').value,
          minMatchScore: parseInt(document.getElementById('pref-threshold').value) || 40
        });

        const btn = document.querySelector('button[onclick="handleSavePreferences()"]');
        btn.innerText = "Saved!";
        btn.style.backgroundColor = "var(--success-color)";
        setTimeout(() => { btn.innerText = "Save Preferences"; btn.style.backgroundColor = ""; }, 2000);
      };
    }, 0);

  } else if (path === '/dashboard') {

    // Unique Locations, Sources extraction for real filtering dropdowns
    const uniqueLocations = [...new Set(currentJobs.map(j => j.location))].sort();

    const prefsExist = !!getPreferences();

    primaryContent = `
      <div class="filter-bar">
        <input type="text" id="filter-search" class="input-field" placeholder="Search title or company..." oninput="updateDashboardJobs()">
        
        <select id="filter-status" class="input-field" onchange="updateDashboardJobs()" style="background-color: var(--bg-color);">
          <option value="">All Statuses</option>
          <option value="Not Applied">Not Applied</option>
          <option value="Applied">Applied</option>
          <option value="Rejected">Rejected</option>
          <option value="Selected">Selected</option>
        </select>
        
        <select id="filter-loc" class="input-field" onchange="updateDashboardJobs()" style="background-color: var(--bg-color);">
          <option value="">All Locations</option>
          ${uniqueLocations.map(l => `<option value="${l}">${l}</option>`).join('')}
        </select>
        
        <select id="filter-mode" class="input-field" onchange="updateDashboardJobs()" style="background-color: var(--bg-color);">
          <option value="">All Modes</option>
          <option value="Remote">Remote</option>
          <option value="Hybrid">Hybrid</option>
          <option value="Onsite">Onsite</option>
        </select>

        <select id="filter-exp" class="input-field" onchange="updateDashboardJobs()" style="background-color: var(--bg-color);">
          <option value="">All Experience</option>
          <option value="Fresher">Fresher</option>
          <option value="0-1">0-1 Years</option>
          <option value="1-3">1-3 Years</option>
          <option value="3-5">3-5 Years</option>
        </select>

        <select id="filter-source" class="input-field" onchange="updateDashboardJobs()" style="background-color: var(--bg-color);">
          <option value="">All Sources</option>
          <option value="LinkedIn">LinkedIn</option>
          <option value="Naukri">Naukri</option>
          <option value="Indeed">Indeed</option>
        </select>
        
        <select id="filter-sort" class="input-field" onchange="updateDashboardJobs()" style="background-color: var(--bg-color);">
          <option value="latest">Sort: Latest</option>
          <option value="match" ${prefsExist ? '' : 'disabled'}>Sort: Match Score</option>
          <option value="salary">Sort: Salary</option>
        </select>
        
        ${prefsExist ? `
        <label style="display: flex; align-items: center; gap: var(--space-8); font-size: 0.875rem; color: var(--text-primary); cursor: pointer; width: 100%;">
          <input type="checkbox" id="filter-threshold-toggle" onchange="updateDashboardJobs()">
          Show only jobs above my threshold
        </label>` : ''}
      </div>

      <div id="dashboard-jobs-container"></div>
    `;
  } else if (path === '/saved') {
    primaryContent = `
      < div id = "saved-jobs-container" ></div >
        `;
  } else if (path === '/digest') {
    primaryContent = `
        < div style = "margin-bottom: var(--space-24); display: flex; gap: var(--space-16); flex-wrap: wrap;" >
        <button class="btn btn-primary" onclick="handleGenerateDigest()">Generate Today's 9AM Digest (Simulated)</button>
        <button class="btn" style="background-color: var(--bg-color); border: 1px solid var(--text-primary); color: var(--text-primary);" onclick="copyDigestToClipboard()">Copy Digest to Clipboard</button>
        <button class="btn" style="background-color: var(--bg-color); border: 1px solid var(--text-primary); color: var(--text-primary);" onclick="createDigestEmail()">Create Email Draft</button>
      </div >
      <div id="digest-content-area">
        <div class="empty-state">
          <h3>Daily Digest</h3>
          <p>Click "Generate Today's 9AM Digest" to simulate the daily trigger.</p>
        </div>
      </div>
      <div class="card" style="margin-top: var(--space-40);">
        <h2 style="font-family: var(--font-heading); margin-bottom: var(--space-16);">Recent Status Updates</h2>
        ${window.generateStatusUpdatesHtml()}
      </div>
    `;
  } else if (path === '/proof') {
    primaryContent = `
      <div class="card">
        <h2>System Artifacts</h2>
        <p>This is a placeholder page designed for artifact collection and system proofs.</p>
        <div style="margin-top: var(--space-24); gap: var(--space-16); display: flex;">
          <a href="/jt/07-test" class="btn btn-secondary" data-route>Run Tests</a>
          <a href="/jt/08-ship" class="btn btn-secondary" data-route>Ship</a>
        </div>
      </div>
    `;
  } else if (path === '/jt/07-test') {
    const checklistItems = [
      { text: "Preferences persist after refresh", tip: "How to test: Change settings, refresh, verify they stay." },
      { text: "Match score calculates correctly", tip: "How to test: Score reflects keyword and location matches." },
      { text: 'Show only matches toggle works', tip: 'How to test: Dashboard hides low scored jobs.' },
      { text: "Save job persists after refresh", tip: "How to test: Bookmark a job, refresh, still saved." },
      { text: "Apply opens in new tab", tip: "How to test: Apply button opens job url in new tab." },
      { text: "Status update persists after refresh", tip: "How to test: Mark applied, refresh, verify status." },
      { text: "Status filter works correctly", tip: "How to test: Choose 'Applied' filter, only applied show." },
      { text: "Digest generates top 10 by score", tip: "How to test: Digest only holds max 10 matched jobs." },
      { text: "Digest persists for the day", tip: "How to test: Reload page and view Digest again." },
      { text: "No console errors on main pages", tip: "How to test: F12 console shows clean." },
    ];

    const status = window.getTestStatus();

    let listHtml = '';
    checklistItems.forEach((item, index) => {
      const isChecked = status[index] ? 'checked' : '';
      listHtml += `
        <div style="display: flex; align-items: flex-start; margin-bottom: var(--space-16);">
          <input type="checkbox" class="test-checkbox" id="test-${index}" onchange="window.toggleTestStatus(${index})" ${isChecked} style="margin-top: 4px; margin-right: var(--space-16); cursor: pointer; width: 18px; height: 18px;">
          <div>
            <label for="test-${index}" style="font-size: 1.125rem; font-weight: 500; cursor: pointer; color: var(--text-primary); display: block; margin-bottom: 4px;">${item.text}</label>
            <div style="font-size: 0.875rem; color: var(--text-secondary);">${item.tip}</div>
          </div>
        </div>
      `;
    });

    primaryContent = `
      <div class="card" style="margin-bottom: var(--space-24);">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: var(--space-16);">
          <div>
            <h2 id="test-progress" style="margin: 0; color: var(--text-primary);">Tests Passed: 0 / 10</h2>
            <p id="test-warning" style="color: var(--warning-color); font-weight: 500; margin-top: var(--space-8); display: none;">Resolve all issues before shipping.</p>
          </div>
          <button class="btn btn-secondary" onclick="window.resetTestStatus()" style="padding: 6px 16px; font-size: 0.875rem;">Reset Test Status</button>
        </div>
      </div>
      <div class="card">
        ${listHtml}
      </div>
      <a href="/jt/08-ship" class="btn btn-primary" data-route style="margin-top: var(--space-16);">Proceed to Ship Module</a>
    `;
    setTimeout(() => { window.updateTestProgress(); }, 0);
  } else if (path === '/jt/08-ship') {
    const status = window.getTestStatus();
    let passed = 0;
    for (let i = 0; i < 10; i++) {
      if (status[i]) passed++;
    }

    if (passed < 10) {
      primaryContent = `
        <div class="empty-state" style="border-color: var(--accent-color); text-align: center; display: flex; align-items: center; justify-content: center; min-height: 400px; padding: var(--space-64);">
          <div style="text-align: center;">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--accent-color)" stroke-width="2" style="margin-bottom: var(--space-16);">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
            <h2 style="color: var(--accent-color); margin-bottom: var(--space-8);">Shipment Locked</h2>
            <p style="color: var(--text-secondary); max-width: 400px; margin: 0 auto;">Complete all tests before shipping. Navigation to the final deployment features is disabled.</p>
            <a href="/jt/07-test" class="btn btn-primary" data-route style="margin-top: var(--space-24);">Return to Test Checklist</a>
          </div>
        </div>
      `;
    } else {
      primaryContent = `
        <div class="card" style="text-align: center; padding: var(--space-64);">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--success-color)" stroke-width="2" style="margin-bottom: var(--space-24);">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
          <h2 style="color: var(--success-color); font-size: 2.5rem; margin-bottom: var(--space-16);">All Tests Passed</h2>
          <p style="font-size: 1.25rem;">You are cleared for final deployment.</p>
          <button class="btn btn-primary" style="margin-top: var(--space-24); background-color: var(--success-color);">Deploy to Production Sandbox</button>
        </div>
      `;
    }
  }

  routerView.innerHTML = `
      < !--CONTEXT HEADER-- >
    <section class="context-header">
      <h1>${route.title}</h1>
      <p>${route.subtext}</p>
    </section>

    <!--MAIN CONTENT AREA-- >
      <main class="content-area">
        <!-- PRIMARY WORKSPACE (70%) -->
        <section class="primary-workspace">
          ${primaryContent}
        </section>

        <!-- SECONDARY PANEL (30%) -->
        <aside class="secondary-panel">
          <h3>About This Context</h3>
          <p>This is a placeholder for secondary actions, related context, or helpful configuration snippets related to the current view.</p>
        </aside>
      </main>
    `;

  // Trigger content-specific renders after DOM injection
  if (path === '/dashboard') {
    updateDashboardJobs();
  } else if (path === '/saved') {
    renderSavedJobs();
  } else if (path === '/digest') {
    const today = getLocalDateString();
    if (localStorage.getItem(`jobTrackerDigest_${today} `)) {
      window.handleGenerateDigest();
    }
  }
}

function navigate(url) {
  history.pushState(null, null, url);
  renderPage(window.location.pathname);
}

// Intercept all route clicks gracefully
document.addEventListener('click', e => {
  if (e.target.matches('[data-route]')) {
    e.preventDefault();
    navigate(e.target.getAttribute('href'));
    // Close mobile menu if open
    document.getElementById('nav-links').classList.remove('open');
  }
});

// Capture native back-forward actions seamlessly
window.addEventListener('popstate', () => {
  renderPage(window.location.pathname);
});

// Mobile Nav Toggle
document.getElementById('nav-toggle').addEventListener('click', () => {
  document.getElementById('nav-links').classList.toggle('open');
});

// Initial Render Bootstrap 
document.addEventListener('DOMContentLoaded', () => {
  renderPage(window.location.pathname);
});
