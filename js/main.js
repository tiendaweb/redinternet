/**
 * Express - Sistema de Gestión
 * Dashboard Principal
 */

document.addEventListener('DOMContentLoaded', () => {
    loadDashboard();
});

function loadDashboard() {
    updateStats();
    loadRecentOrders();
    loadLowStock();
}

function updateStats() {
    const stats = API.stats;

    const activeOrdersEl = document.getElementById('activeOrders');
    const totalProductsEl = document.getElementById('totalProducts');
    const totalProjectsEl = document.getElementById('totalProjects');
    const totalCustomersEl = document.getElementById('totalCustomers');

    if (activeOrdersEl) activeOrdersEl.textContent = stats.getActiveOrderCount();
    if (totalProductsEl) totalProductsEl.textContent = stats.getProductCount();
    if (totalProjectsEl) totalProjectsEl.textContent = stats.getProjectCount();
    if (totalCustomersEl) totalCustomersEl.textContent = stats.getCustomerCount();
}

function loadRecentOrders() {
    const recentOrders = API.stats.getRecentOrders(5);
    const tbody = document.getElementById('recentOrders');

    if (!tbody) return;

    if (recentOrders.length === 0) {
        tbody.innerHTML = '<tr class="empty-state"><td colspan="5">No hay órdenes</td></tr>';
        return;
    }

    tbody.innerHTML = recentOrders.map(order => `
        <tr>
            <td>${escapeHtml(order.id)}</td>
            <td>${escapeHtml(order.type || 'N/A')}</td>
            <td>${escapeHtml(order.product || 'N/A')}</td>
            <td><span class="status-badge status-${order.status}">${formatStatus(order.status)}</span></td>
            <td>${formatDate(order.startDate)}</td>
        </tr>
    `).join('');
}

function loadLowStock() {
    const lowStockItems = API.stats.getLowStockItems(5);
    const tbody = document.getElementById('lowStock');

    if (!tbody) return;

    if (lowStockItems.length === 0) {
        tbody.innerHTML = '<tr class="empty-state"><td colspan="3">Todo el stock está bien</td></tr>';
        return;
    }

    tbody.innerHTML = lowStockItems.map(item => `
        <tr>
            <td>${escapeHtml(item.description || item.id)}</td>
            <td><strong>${item.quantity}</strong></td>
            <td>${item.minStock}</td>
        </tr>
    `).join('');
}

function formatStatus(status) {
    const statusMap = {
        'pendiente': 'Pendiente',
        'en_proceso': 'En Proceso',
        'completado': 'Completado',
        'cancelado': 'Cancelado',
        'planificacion': 'Planificación',
        'en_ejecucion': 'En Ejecución',
        'suspendido': 'Suspendido'
    };
    return statusMap[status] || status;
}
