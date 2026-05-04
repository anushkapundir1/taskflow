// API Configuration
const API_BASE = '/api';

// Auth helpers
const auth = {
    getToken: () => localStorage.getItem('access_token'),
    getUser: () => JSON.parse(localStorage.getItem('user') || 'null'),
    setAuth: (data) => {
        localStorage.setItem('access_token', data.access);
        localStorage.setItem('refresh_token', data.refresh);
        localStorage.setItem('user', JSON.stringify(data.user));
    },
    clear: () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user');
    },
    isLoggedIn: () => !!localStorage.getItem('access_token'),
    isAdmin: () => {
        const user = auth.getUser();
        return user && user.role === 'admin';
    }
};

// API fetch wrapper
async function apiFetch(endpoint, options = {}) {
    const token = auth.getToken();
    const headers = {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
        ...options.headers,
    };

    const res = await fetch(`${API_BASE}${endpoint}`, {
        ...options,
        headers,
    });

    if (res.status === 401) {
        // Try refresh
        const refreshed = await refreshToken();
        if (refreshed) {
            headers['Authorization'] = `Bearer ${auth.getToken()}`;
            return fetch(`${API_BASE}${endpoint}`, { ...options, headers });
        } else {
            auth.clear();
            window.location.href = '/login/';
            return;
        }
    }

    return res;
}

async function refreshToken() {
    const refresh = localStorage.getItem('refresh_token');
    if (!refresh) return false;
    try {
        const res = await fetch(`${API_BASE}/auth/token/refresh/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ refresh }),
        });
        if (res.ok) {
            const data = await res.json();
            localStorage.setItem('access_token', data.access);
            return true;
        }
    } catch {}
    return false;
}

// Guard: redirect if not logged in
function requireAuth() {
    if (!auth.isLoggedIn()) {
        window.location.href = '/login/';
        return false;
    }
    return true;
}

// Guard: redirect if already logged in
function redirectIfAuth() {
    if (auth.isLoggedIn()) {
        window.location.href = '/dashboard/';
    }
}

// Toast notifications
function showToast(message, type = 'success') {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <span class="toast-icon">${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}</span>
        <span>${message}</span>
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Format date
function formatDate(dateStr) {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function formatRelativeDate(dateStr) {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    const now = new Date();
    const diff = Math.floor((now - d) / 1000);
    if (diff < 60) return 'just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
}

// Status/priority badge helpers
function statusBadge(status) {
    const map = {
        'todo': ['◦ To Do', 'badge-todo'],
        'in_progress': ['◈ In Progress', 'badge-progress'],
        'review': ['◉ In Review', 'badge-review'],
        'done': ['✓ Done', 'badge-done'],
        'active': ['● Active', 'badge-active'],
        'on_hold': ['⏸ On Hold', 'badge-hold'],
        'completed': ['✓ Completed', 'badge-done'],
        'archived': ['⚿ Archived', 'badge-archived'],
    };
    const [label, cls] = map[status] || [status, ''];
    return `<span class="badge ${cls}">${label}</span>`;
}

function priorityBadge(priority) {
    const map = {
        'low': ['↓ Low', 'priority-low'],
        'medium': ['→ Med', 'priority-medium'],
        'high': ['↑ High', 'priority-high'],
        'critical': ['↑↑ Critical', 'priority-critical'],
    };
    const [label, cls] = map[priority] || [priority, ''];
    return `<span class="priority-tag ${cls}">${label}</span>`;
}

// Populate user nav
function populateNav() {
    const user = auth.getUser();
    if (!user) return;
    const navUser = document.getElementById('nav-user');
    if (navUser) {
        navUser.innerHTML = `
            <span class="nav-avatar">${user.avatar || '🦊'}</span>
            <span class="nav-name">${user.username}</span>
            <span class="nav-role role-${user.role}">${user.role}</span>
        `;
    }
    // Show admin links
    if (user.role === 'admin') {
        document.querySelectorAll('.admin-only').forEach(el => el.style.display = '');
    }
}