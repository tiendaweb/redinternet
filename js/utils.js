/**
 * Express - Sistema de Gestión
 * Utilidades globales
 */

// ===== THEME MANAGEMENT =====
const THEME_KEY = 'express-theme';
const THEME_DARK = 'dark';
const THEME_LIGHT = 'light';

function initTheme() {
    const savedTheme = localStorage.getItem(THEME_KEY) || THEME_LIGHT;
    applyTheme(savedTheme);
    setupThemeToggle();
}

function applyTheme(theme) {
    const html = document.documentElement;
    if (theme === THEME_DARK) {
        html.setAttribute('data-theme', THEME_DARK);
        localStorage.setItem(THEME_KEY, THEME_DARK);
    } else {
        html.removeAttribute('data-theme');
        localStorage.setItem(THEME_KEY, THEME_LIGHT);
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === THEME_DARK ? THEME_LIGHT : THEME_DARK;
    applyTheme(newTheme);
}

function setupThemeToggle() {
    const toggleBtns = document.querySelectorAll('.theme-toggle');
    toggleBtns.forEach(btn => {
        btn.addEventListener('click', toggleTheme);
    });
}

// ===== MODAL MANAGEMENT =====
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = '';
    }
}

function setupModalClosers() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal.id);
            }
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal.show').forEach(modal => {
                closeModal(modal.id);
            });
        }
    });
}

// ===== DATA STORAGE =====
const DB_KEY = 'express-db';

function getDatabase() {
    const data = localStorage.getItem(DB_KEY);
    return data ? JSON.parse(data) : {
        orders: [],
        inventory: [],
        projects: [],
        customers: []
    };
}

function saveDatabase(db) {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
}

function generateId(prefix) {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// ===== DATE UTILITIES =====
function formatDate(date) {
    if (typeof date === 'string') {
        date = new Date(date);
    }
    return date.toLocaleDateString('es-AR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    });
}

function getDaysUntil(endDate) {
    const today = new Date();
    const end = new Date(endDate);
    const diff = end - today;
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

// ===== SEARCH & FILTER =====
function filterData(data, searchTerm, searchFields) {
    if (!searchTerm) return data;

    const term = searchTerm.toLowerCase();
    return data.filter(item => {
        return searchFields.some(field => {
            const value = String(getNestedValue(item, field)).toLowerCase();
            return value.includes(term);
        });
    });
}

function getNestedValue(obj, path) {
    return path.split('.').reduce((current, prop) => current?.[prop], obj);
}

// ===== TABLE RENDERING =====
function renderTable(tableSelector, data, columns) {
    const tbody = document.querySelector(tableSelector);
    if (!tbody) return;

    if (data.length === 0) {
        tbody.innerHTML = `<tr class="empty-state"><td colspan="${columns.length}">No hay datos</td></tr>`;
        return;
    }

    tbody.innerHTML = data.map(row => {
        return `<tr>${columns.map(col => {
            const value = getNestedValue(row, col.field);
            return `<td>${col.render ? col.render(value, row) : escapeHtml(value)}</td>`;
        }).join('')}</tr>`;
    }).join('');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ===== NOTIFICATIONS =====
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 16px 20px;
        background: ${type === 'success' ? '#51cf66' : type === 'error' ? '#ff6b6b' : '#4a9eff'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===== VALIDATION =====
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return true;

    const inputs = form.querySelectorAll('[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = 'var(--accent-danger)';
        } else {
            input.style.borderColor = '';
        }
    });

    return isValid;
}

function getFormData(formId) {
    const form = document.getElementById(formId);
    if (!form) return null;

    const formData = new FormData(form);
    const data = {};

    formData.forEach((value, key) => {
        data[key] = value;
    });

    return data;
}

// ===== EXPORT/IMPORT =====
function exportToCSV(data, filename = 'export.csv') {
    if (!data || data.length === 0) {
        showNotification('No hay datos para exportar', 'error');
        return;
    }

    const headers = Object.keys(data[0]);
    const csv = [
        headers.join(','),
        ...data.map(row =>
            headers.map(header => {
                const value = row[header];
                return typeof value === 'string' && value.includes(',')
                    ? `"${value}"`
                    : value;
            }).join(',')
        )
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    window.URL.revokeObjectURL(url);

    showNotification('Datos exportados exitosamente', 'success');
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    setupModalClosers();
});
