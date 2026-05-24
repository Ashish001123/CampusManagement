const API_BASE = '/api';

// State variables
let students = [];
let faculty = [];
let courses = [];
let attendanceLogs = [];

// DOM Loaded Entrypoint
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initDashboard();
  initStudentTab();
  initFacultyTab();
  initCourseTab();
  initAttendanceTab();
  
  // Set current date on attendance form
  document.getElementById('att-date').valueAsDate = new Date();
});

// Toast notifications
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span>${message}</span>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// Modal actions
window.openModal = function(modalId) {
  document.getElementById(modalId).classList.add('active');
};

window.closeModal = function(modalId) {
  document.getElementById(modalId).classList.remove('active');
};

// 1. NAVIGATION & TAB SYSTEM
function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  const tabPanels = document.querySelectorAll('.tab-panel');
  const pageHeading = document.getElementById('page-heading');
  const pageSubheading = document.getElementById('page-subheading');
  const actionContainer = document.getElementById('quick-action-container');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const tabName = link.getAttribute('data-tab');

      // Update Navigation links active state
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      // Update active tab panel
      tabPanels.forEach(p => p.classList.remove('active'));
      document.getElementById(tabName).classList.add('active');

      // Update page headers
      updateHeaderDetails(tabName, pageHeading, pageSubheading, actionContainer);
      
      // Refresh current page data
      refreshTabDetails(tabName);
    });
  });
}

function updateHeaderDetails(tabName, heading, subheading, actionContainer) {
  actionContainer.innerHTML = ''; // Clear action buttons

  switch(tabName) {
    case 'dashboard':
      heading.innerText = 'Dashboard';
      subheading.innerText = "Welcome back. Here is today's overview.";
      break;
    case 'students':
      heading.innerText = 'Student Directory';
      subheading.innerText = 'Manage and register students';
      actionContainer.innerHTML = `
        <button class="btn btn-primary" onclick="openAddStudentModal()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Add Student
        </button>
      `;
      break;
    case 'faculty':
      heading.innerText = 'Faculty Directory';
      subheading.innerText = 'Manage teachers & professor profiles';
      actionContainer.innerHTML = `
        <button class="btn btn-primary" onclick="openAddFacultyModal()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Add Faculty
        </button>
      `;
      break;
    case 'courses':
      heading.innerText = 'Academic Courses';
      subheading.innerText = 'Manage syllabus & instructor allocations';
      actionContainer.innerHTML = `
        <button class="btn btn-primary" onclick="openAddCourseModal()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Create Course
        </button>
      `;
      break;
    case 'attendance':
      heading.innerText = 'Attendance Tracker';
      subheading.innerText = 'Verify daily attendance & shortages';
      break;
  }
}

function refreshTabDetails(tabName) {
  if (tabName === 'dashboard') initDashboard();
  if (tabName === 'students') fetchStudents();
  if (tabName === 'faculty') fetchFaculty();
  if (tabName === 'courses') fetchCourses();
  if (tabName === 'attendance') fetchAttendanceDetails();
}

// 2. DASHBOARD MODULE
async function initDashboard() {
  try {
    // Fetch stats
    const statsRes = await fetch(`${API_BASE}/dashboard/stats`);
    const statsData = await statsRes.json();
    
    if (statsData.success) {
      document.getElementById('stat-students').innerText = statsData.data.totalStudents;
      document.getElementById('stat-faculty').innerText = statsData.data.totalFaculty;
      document.getElementById('stat-courses').innerText = statsData.data.totalCourses;
      
      // Render breakdown
      const deptBreakdown = document.getElementById('dept-breakdown');
      deptBreakdown.innerHTML = '';
      const shares = statsData.data.departmentWiseStudents;
      const total = statsData.data.totalStudents || 1;

      Object.entries(shares).forEach(([dept, count]) => {
        const pct = Math.round((count / total) * 100);
        deptBreakdown.innerHTML += `
          <div class="dept-item">
            <div class="dept-header">
              <span class="dept-name">${dept}</span>
              <span class="dept-count">${count} students (${pct}%)</span>
            </div>
            <div class="progress-bar-bg">
              <div class="progress-bar-fill" style="width: ${pct}%"></div>
            </div>
          </div>
        `;
      });
    }

    // Fetch top students list
    const studentsRes = await fetch(`${API_BASE}/students`);
    const studentsData = await studentsRes.json();
    if (studentsData.success) {
      const topStudents = studentsData.data
        .filter(s => s.cgpa)
        .sort((a, b) => b.cgpa - a.cgpa)
        .slice(0, 5);

      const tableBody = document.getElementById('top-students-table');
      tableBody.innerHTML = '';
      
      if (topStudents.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" class="empty-state">No students found with CGPA</td></tr>';
      }

      topStudents.forEach(s => {
        tableBody.innerHTML += `
          <tr>
            <td style="font-weight: 600;">${s.fullName}</td>
            <td>${s.enrollmentNumber}</td>
            <td>${s.department}</td>
            <td style="font-weight: 700; color: #60a5fa;">${s.cgpa.toFixed(2)}</td>
            <td><span class="badge badge-green">${s.status}</span></td>
          </tr>
        `;
      });
    }
  } catch (error) {
    console.error('Error loading dashboard stats:', error);
  }
}

// 3. STUDENTS MODULE
async function fetchStudents() {
  try {
    const res = await fetch(`${API_BASE}/students`);
    const data = await res.json();
    if (data.success) {
      students = data.data;
      renderStudentsTable(students);
    }
  } catch (err) {
    showToast('Failed to fetch students', 'error');
  }
}

function renderStudentsTable(studentsList) {
  const body = document.getElementById('students-table-body');
  body.innerHTML = '';

  if (studentsList.length === 0) {
    body.innerHTML = '<tr><td colspan="7" class="empty-state">No students match your query</td></tr>';
    return;
  }

  studentsList.forEach(s => {
    body.innerHTML += `
      <tr>
        <td style="font-weight: 600;">${s.fullName}</td>
        <td>${s.enrollmentNumber}</td>
        <td>${s.department}</td>
        <td>${s.semester}</td>
        <td style="font-weight: 700; color: #60a5fa;">${s.cgpa ? s.cgpa.toFixed(2) : 'N/A'}</td>
        <td><span class="badge ${s.status === 'ACTIVE' ? 'badge-green' : 'badge-orange'}">${s.status}</span></td>
        <td style="text-align: right;">
          <div style="display: flex; gap: 0.5rem; justify-content: flex-end;">
            <button class="btn-icon" onclick="openEditStudentModal(${s.id})">
              <svg viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4z"/></svg>
            </button>
            <button class="btn-icon btn-delete" onclick="deleteStudent(${s.id})">
              <svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
            </button>
          </div>
        </td>
      </tr>
    `;
  });
}

function initStudentTab() {
  const searchInput = document.getElementById('search-students');
  const deptFilter = document.getElementById('filter-dept');
  const semFilter = document.getElementById('filter-sem');

  const runFilter = () => {
    let filtered = students;
    const query = searchInput.value.toLowerCase().trim();
    const dept = deptFilter.value;
    const sem = semFilter.value;

    if (query) {
      filtered = filtered.filter(s => s.fullName.toLowerCase().includes(query) || s.enrollmentNumber.toLowerCase().includes(query));
    }
    if (dept) {
      filtered = filtered.filter(s => s.department === dept);
    }
    if (sem) {
      filtered = filtered.filter(s => s.semester === sem);
    }
    renderStudentsTable(filtered);
  };

  searchInput.addEventListener('input', runFilter);
  deptFilter.addEventListener('change', runFilter);
  semFilter.addEventListener('change', runFilter);

  // Form submission (Save)
  const form = document.getElementById('student-form');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('student-id').value;
    
    const payload = {
      firstName: document.getElementById('stud-first').value,
      lastName: document.getElementById('stud-last').value,
      email: document.getElementById('stud-email').value,
      phoneNumber: document.getElementById('stud-phone').value,
      enrollmentNumber: document.getElementById('stud-enroll').value,
      cgpa: document.getElementById('stud-cgpa').value ? parseFloat(document.getElementById('stud-cgpa').value) : null,
      department: document.getElementById('stud-dept').value,
      semester: document.getElementById('stud-sem').value,
      address: document.getElementById('stud-address').value
    };

    try {
      let res;
      if (id) {
        // Edit update
        res = await fetch(`${API_BASE}/students/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } else {
        // Create new
        res = await fetch(`${API_BASE}/students`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      }

      const response = await res.json();
      if (response.success) {
        showToast(id ? 'Student profile updated!' : 'Student profile registered successfully!');
        closeModal('student-modal');
        fetchStudents();
      } else {
        showToast(response.message, 'error');
      }
    } catch (err) {
      showToast('Error saving student profile', 'error');
    }
  });
}

window.openAddStudentModal = function() {
  document.getElementById('student-modal-title').innerText = 'Register New Student';
  document.getElementById('student-form').reset();
  document.getElementById('student-id').value = '';
  document.getElementById('stud-enroll').removeAttribute('disabled');
  openModal('student-modal');
};

window.openEditStudentModal = function(id) {
  const s = students.find(x => x.id === id);
  if (!s) return;

  document.getElementById('student-modal-title').innerText = 'Edit Student Profile';
  document.getElementById('student-id').value = s.id;
  document.getElementById('stud-first').value = s.firstName;
  document.getElementById('stud-last').value = s.lastName;
  document.getElementById('stud-email').value = s.email;
  document.getElementById('stud-phone').value = s.phoneNumber;
  
  // Enrollment cannot change to avoid keys issue
  document.getElementById('stud-enroll').value = s.enrollmentNumber;
  document.getElementById('stud-enroll').setAttribute('disabled', 'true');
  
  document.getElementById('stud-cgpa').value = s.cgpa || '';
  document.getElementById('stud-dept').value = s.department;
  document.getElementById('stud-sem').value = s.semester;
  document.getElementById('stud-address').value = s.address || '';

  openModal('student-modal');
};

window.deleteStudent = async function(id) {
  if (!confirm('Are you sure you want to permanently delete this student?')) return;
  try {
    const res = await fetch(`${API_BASE}/students/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (data.success) {
      showToast('Student deleted successfully');
      fetchStudents();
    } else {
      showToast(data.message, 'error');
    }
  } catch (err) {
    showToast('Failed to delete student', 'error');
  }
};

// 4. FACULTY MODULE
async function fetchFaculty() {
  try {
    const res = await fetch(`${API_BASE}/faculty`);
    const data = await res.json();
    if (data.success) {
      faculty = data.data;
      renderFacultyGrid(faculty);
    }
  } catch (err) {
    showToast('Failed to fetch faculty list', 'error');
  }
}

function renderFacultyGrid(facultyList) {
  const grid = document.getElementById('faculty-grid');
  grid.innerHTML = '';

  if (facultyList.length === 0) {
    grid.innerHTML = '<div class="glass-card empty-state" style="grid-column: 1/-1;">No faculty members found.</div>';
    return;
  }

  facultyList.forEach(f => {
    grid.innerHTML += `
      <div class="glass-card detail-card">
        <div class="detail-header">
          <div>
            <div class="detail-name">${f.fullName}</div>
            <div class="detail-subtitle">${f.designation} &bull; ${f.department}</div>
          </div>
          <span class="badge ${f.status === 'ACTIVE' ? 'badge-green' : 'badge-orange'}">${f.status}</span>
        </div>
        
        <div class="detail-body">
          <div class="detail-row">
            <svg viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            <span>${f.email}</span>
          </div>
          <div class="detail-row">
            <svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            <span>${f.phoneNumber || 'No phone'}</span>
          </div>
          <div class="detail-row">
            <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="7"/><path d="M5.5 21v-3.5a3.5 3.5 0 0 1 7 0V21"/></svg>
            <span>ID: ${f.employeeId}</span>
          </div>
          <div class="detail-row">
            <svg viewBox="0 0 24 24"><path d="M22 10v6M2 10v6M12 2L2 7l10 5 10-5-10-5z"/><path d="M6 12v5c0 2 2.7 3.5 6 3.5s6-1.5 6-3.5v-5"/></svg>
            <span>${f.qualification || 'No qualifications listed'}</span>
          </div>
        </div>

        <div class="detail-actions">
          <button class="btn-icon" onclick="openEditFacultyModal(${f.id})">
            <svg viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4z"/></svg>
          </button>
          <button class="btn-icon btn-delete" onclick="deleteFaculty(${f.id})">
            <svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
          </button>
        </div>
      </div>
    `;
  });
}

function initFacultyTab() {
  const searchInput = document.getElementById('search-faculty');
  const deptFilter = document.getElementById('filter-faculty-dept');

  const runFilter = () => {
    let filtered = faculty;
    const query = searchInput.value.toLowerCase().trim();
    const dept = deptFilter.value;

    if (query) {
      filtered = filtered.filter(f => f.fullName.toLowerCase().includes(query) || f.employeeId.toLowerCase().includes(query));
    }
    if (dept) {
      filtered = filtered.filter(f => f.department === dept);
    }
    renderFacultyGrid(filtered);
  };

  searchInput.addEventListener('input', runFilter);
  deptFilter.addEventListener('change', runFilter);

  const form = document.getElementById('faculty-form');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('faculty-id').value;
    
    const payload = {
      firstName: document.getElementById('fac-first').value,
      lastName: document.getElementById('fac-last').value,
      email: document.getElementById('fac-email').value,
      phoneNumber: document.getElementById('fac-phone').value,
      employeeId: document.getElementById('fac-emp').value,
      qualification: document.getElementById('fac-qual').value,
      department: document.getElementById('fac-dept').value,
      designation: document.getElementById('fac-desig').value
    };

    try {
      let res;
      if (id) {
        res = await fetch(`${API_BASE}/faculty/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } else {
        res = await fetch(`${API_BASE}/faculty`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      }

      const response = await res.json();
      if (response.success) {
        showToast(id ? 'Faculty profile updated!' : 'Faculty registered successfully!');
        closeModal('faculty-modal');
        fetchFaculty();
      } else {
        showToast(response.message, 'error');
      }
    } catch (err) {
      showToast('Error saving faculty profile', 'error');
    }
  });
}

window.openAddFacultyModal = function() {
  document.getElementById('faculty-modal-title').innerText = 'Add Faculty Member';
  document.getElementById('faculty-form').reset();
  document.getElementById('faculty-id').value = '';
  document.getElementById('fac-emp').removeAttribute('disabled');
  openModal('faculty-modal');
};

window.openEditFacultyModal = function(id) {
  const f = faculty.find(x => x.id === id);
  if (!f) return;

  document.getElementById('faculty-modal-title').innerText = 'Edit Faculty Profile';
  document.getElementById('faculty-id').value = f.id;
  document.getElementById('fac-first').value = f.firstName;
  document.getElementById('fac-last').value = f.lastName;
  document.getElementById('fac-email').value = f.email;
  document.getElementById('fac-phone').value = f.phoneNumber;
  
  document.getElementById('fac-emp').value = f.employeeId;
  document.getElementById('fac-emp').setAttribute('disabled', 'true');
  
  document.getElementById('fac-qual').value = f.qualification || '';
  document.getElementById('fac-dept').value = f.department;
  document.getElementById('fac-desig').value = f.designation;

  openModal('faculty-modal');
};

window.deleteFaculty = async function(id) {
  if (!confirm('Are you sure you want to delete this faculty member?')) return;
  try {
    const res = await fetch(`${API_BASE}/faculty/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (data.success) {
      showToast('Faculty deleted successfully');
      fetchFaculty();
    } else {
      showToast(data.message, 'error');
    }
  } catch (err) {
    showToast('Failed to delete faculty', 'error');
  }
};

// 5. COURSES MODULE
async function fetchCourses() {
  try {
    const res = await fetch(`${API_BASE}/courses`);
    const data = await res.json();
    if (data.success) {
      courses = data.data;
      renderCoursesGrid(courses);
    }
  } catch (err) {
    showToast('Failed to fetch courses', 'error');
  }
}

function renderCoursesGrid(coursesList) {
  const grid = document.getElementById('courses-grid');
  grid.innerHTML = '';

  if (coursesList.length === 0) {
    grid.innerHTML = '<div class="glass-card empty-state" style="grid-column: 1/-1;">No courses found.</div>';
    return;
  }

  coursesList.forEach(c => {
    const facultyName = c.faculty ? c.faculty.fullName : 'Not Assigned';
    const facultyEmail = c.faculty ? c.faculty.email : '';
    
    grid.innerHTML += `
      <div class="glass-card detail-card">
        <div class="detail-header">
          <div>
            <div class="detail-name">${c.courseName}</div>
            <div class="detail-subtitle">${c.courseCode} &bull; ${c.credits} Credits</div>
          </div>
          <span class="badge badge-blue">${c.semester}</span>
        </div>
        
        <div class="detail-body">
          <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.4; margin-bottom: 0.5rem;">
            ${c.description || 'No course syllabus description provided.'}
          </p>
          <div class="detail-row">
            <svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <span style="font-weight: 600; color: #fff;">Instructor: ${facultyName}</span>
          </div>
          <div class="detail-row">
            <svg viewBox="0 0 24 24"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
            <span>Department: ${c.department}</span>
          </div>
        </div>

        <div class="detail-actions">
          <button class="btn btn-secondary btn-icon" onclick="openAssignFacultyModal(${c.id})" style="padding: 0.4rem 0.8rem; font-size: 0.8rem; font-weight: 500;">
            Assign Faculty
          </button>
          <button class="btn-icon" onclick="openEditCourseModal(${c.id})">
            <svg viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4z"/></svg>
          </button>
          <button class="btn-icon btn-delete" onclick="deleteCourse(${c.id})">
            <svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
          </button>
        </div>
      </div>
    `;
  });
}

function initCourseTab() {
  const searchInput = document.getElementById('search-courses');
  const deptFilter = document.getElementById('filter-course-dept');

  const runFilter = () => {
    let filtered = courses;
    const query = searchInput.value.toLowerCase().trim();
    const dept = deptFilter.value;

    if (query) {
      filtered = filtered.filter(c => c.courseName.toLowerCase().includes(query) || c.courseCode.toLowerCase().includes(query));
    }
    if (dept) {
      filtered = filtered.filter(c => c.department === dept);
    }
    renderCoursesGrid(filtered);
  };

  searchInput.addEventListener('input', runFilter);
  deptFilter.addEventListener('change', runFilter);

  const form = document.getElementById('course-form');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('course-id').value;
    
    const payload = {
      courseCode: document.getElementById('course-code').value,
      courseName: document.getElementById('course-name').value,
      credits: parseInt(document.getElementById('course-credits').value),
      semester: document.getElementById('course-sem').value,
      department: document.getElementById('course-dept').value,
      description: document.getElementById('course-desc').value
    };

    try {
      let res;
      if (id) {
        res = await fetch(`${API_BASE}/courses/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } else {
        res = await fetch(`${API_BASE}/courses`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      }

      const response = await res.json();
      if (response.success) {
        showToast(id ? 'Course details updated!' : 'Course created successfully!');
        closeModal('course-modal');
        fetchCourses();
      } else {
        showToast(response.message, 'error');
      }
    } catch (err) {
      showToast('Error saving course info', 'error');
    }
  });

  // Assign faculty form submission
  const assignForm = document.getElementById('assign-faculty-form');
  assignForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const cid = document.getElementById('assign-course-id').value;
    const fid = document.getElementById('assign-faculty-id').value;

    try {
      const res = await fetch(`${API_BASE}/courses/${cid}/assign-faculty/${fid}`, {
        method: 'PUT'
      });
      const response = await res.json();
      if (response.success) {
        showToast('Faculty instructor assigned successfully!');
        closeModal('assign-faculty-modal');
        fetchCourses();
      } else {
        showToast(response.message, 'error');
      }
    } catch (err) {
      showToast('Failed to assign faculty member', 'error');
    }
  });
}

window.openAddCourseModal = function() {
  document.getElementById('course-modal-title').innerText = 'Create New Course';
  document.getElementById('course-form').reset();
  document.getElementById('course-id').value = '';
  document.getElementById('course-code').removeAttribute('disabled');
  openModal('course-modal');
};

window.openEditCourseModal = function(id) {
  const c = courses.find(x => x.id === id);
  if (!c) return;

  document.getElementById('course-modal-title').innerText = 'Edit Course details';
  document.getElementById('course-id').value = c.id;
  document.getElementById('course-code').value = c.courseCode;
  document.getElementById('course-code').setAttribute('disabled', 'true');
  
  document.getElementById('course-name').value = c.courseName;
  document.getElementById('course-credits').value = c.credits;
  document.getElementById('course-sem').value = c.semester;
  document.getElementById('course-dept').value = c.department;
  document.getElementById('course-desc').value = c.description || '';

  openModal('course-modal');
};

window.openAssignFacultyModal = async function(courseId) {
  document.getElementById('assign-course-id').value = courseId;
  
  try {
    const res = await fetch(`${API_BASE}/faculty`);
    const data = await res.json();
    if (data.success) {
      const dropdown = document.getElementById('assign-faculty-id');
      dropdown.innerHTML = '<option value="">Choose Instructor...</option>';
      data.data.forEach(f => {
        dropdown.innerHTML += `<option value="${f.id}">${f.fullName} (${f.department})</option>`;
      });
      openModal('assign-faculty-modal');
    }
  } catch (err) {
    showToast('Failed to load faculty options', 'error');
  }
};

window.deleteCourse = async function(id) {
  if (!confirm('Are you sure you want to delete this course?')) return;
  try {
    const res = await fetch(`${API_BASE}/courses/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (data.success) {
      showToast('Course deleted successfully');
      fetchCourses();
    } else {
      showToast(data.message, 'error');
    }
  } catch (err) {
    showToast('Failed to delete course', 'error');
  }
};

// 6. ATTENDANCE MODULE
async function fetchAttendanceDetails() {
  try {
    // Fetch all students for options
    const sRes = await fetch(`${API_BASE}/students`);
    const sData = await sRes.json();
    if (sData.success) {
      const studentOptions = sData.data;
      const selectors = ['att-student-id', 'stats-student-id'];
      selectors.forEach(id => {
        const el = document.getElementById(id);
        el.innerHTML = '<option value="">Choose Student...</option>';
        studentOptions.forEach(s => {
          el.innerHTML += `<option value="${s.id}">${s.fullName} (${s.enrollmentNumber})</option>`;
        });
      });
    }

    // Fetch all courses for options
    const cRes = await fetch(`${API_BASE}/courses`);
    const cData = await cRes.json();
    if (cData.success) {
      const courseOptions = cData.data;
      const selectors = ['att-course-id', 'stats-course-id'];
      selectors.forEach(id => {
        const el = document.getElementById(id);
        el.innerHTML = '<option value="">Choose Course...</option>';
        courseOptions.forEach(c => {
          el.innerHTML += `<option value="${c.id}">${c.courseCode} - ${c.courseName}</option>`;
        });
      });
    }

    // Fetch logs (sample date)
    const today = new Date().toISOString().split('T')[0];
    const logRes = await fetch(`${API_BASE}/attendance/date/${today}`);
    const logData = await logRes.json();
    if (logData.success) {
      attendanceLogs = logData.data;
      renderAttendanceLogs(attendanceLogs);
    }
  } catch (err) {
    showToast('Failed to load attendance options', 'error');
  }
}

function renderAttendanceLogs(logs) {
  const body = document.getElementById('attendance-logs-table');
  body.innerHTML = '';

  if (logs.length === 0) {
    body.innerHTML = '<tr><td colspan="5" class="empty-state">No attendance recorded today.</td></tr>';
    return;
  }

  logs.forEach(l => {
    let badgeClass = 'badge-green';
    if (l.status === 'ABSENT') badgeClass = 'badge-red';
    if (l.status === 'LATE' || l.status === 'EXCUSED') badgeClass = 'badge-orange';

    body.innerHTML += `
      <tr>
        <td style="font-weight: 600;">${l.attendanceDate}</td>
        <td>${l.student.fullName}</td>
        <td>${l.course.courseCode}</td>
        <td><span class="badge ${badgeClass}">${l.status}</span></td>
        <td>
          <button class="btn-icon btn-delete" onclick="deleteAttendanceRecord(${l.id})">
            <svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
          </button>
        </td>
      </tr>
    `;
  });
}

function initAttendanceTab() {
  const form = document.getElementById('mark-attendance-form');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const studentId = document.getElementById('att-student-id').value;
    const courseId = document.getElementById('att-course-id').value;
    const date = document.getElementById('att-date').value;
    const status = document.getElementById('att-status').value;
    const remarks = document.getElementById('att-remarks').value;

    const url = `${API_BASE}/attendance/mark?studentId=${studentId}&courseId=${courseId}&date=${date}&status=${status}&remarks=${encodeURIComponent(remarks)}`;

    try {
      const res = await fetch(url, { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        showToast('Attendance logged successfully!');
        form.reset();
        document.getElementById('att-date').valueAsDate = new Date();
        fetchAttendanceDetails(); // refresh logs
      } else {
        showToast(data.message, 'error');
      }
    } catch (err) {
      showToast('Error registering attendance record', 'error');
    }
  });

  // Calculate & show stats button
  const statsButton = document.getElementById('btn-fetch-stats');
  statsButton.addEventListener('click', async () => {
    const studentId = document.getElementById('stats-student-id').value;
    const courseId = document.getElementById('stats-course-id').value;

    if (!studentId || !courseId) {
      showToast('Please select both Student and Course', 'warning');
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/attendance/stats?studentId=${studentId}&courseId=${courseId}`);
      const data = await res.json();
      if (data.success) {
        const stats = data.data;
        
        // Show result box
        document.getElementById('stats-results-container').style.display = 'block';
        
        // Set metrics text
        document.getElementById('stat-total-classes').innerText = stats.totalClasses;
        document.getElementById('stat-present-classes').innerText = stats.presentCount;
        document.getElementById('stat-absent-classes').innerText = stats.absentCount;
        document.getElementById('attendance-pct-val').innerText = `${stats.attendancePercentage}%`;
        
        // Render Circular Progress Gauge
        const gauge = document.getElementById('attendance-gauge');
        const degrees = (stats.attendancePercentage / 100) * 360;
        
        let color = '#3b82f6'; // blue
        if (stats.attendancePercentage >= 75) {
          color = '#10b981'; // emerald green
        } else if (stats.attendancePercentage >= 50) {
          color = '#f59e0b'; // orange
        } else {
          color = '#ef4444'; // danger red
        }
        
        gauge.style.background = `conic-gradient(${color} ${degrees}deg, rgba(255, 255, 255, 0.05) 0deg)`;

        // Set Eligibility badge
        const badge = document.getElementById('eligibility-status-badge');
        if (stats.status === 'ELIGIBLE') {
          badge.className = 'badge badge-green';
          badge.innerText = 'Eligible for Exams (>=75%)';
        } else {
          badge.className = 'badge badge-red';
          badge.innerText = 'Shortage of Attendance (<75%)';
        }
      }
    } catch (err) {
      showToast('Failed to calculate stats', 'error');
    }
  });
}

window.deleteAttendanceRecord = async function(id) {
  if (!confirm('Are you sure you want to remove this attendance record?')) return;
  try {
    const res = await fetch(`${API_BASE}/attendance/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (data.success) {
      showToast('Attendance record deleted');
      fetchAttendanceDetails();
    }
  } catch (err) {
    showToast('Failed to delete attendance record', 'error');
  }
};
