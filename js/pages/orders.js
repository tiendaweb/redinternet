/**
 * Express - Gestión de Órdenes
 */

let currentEditingOrderId = null;

document.addEventListener('DOMContentLoaded', () => {
    loadOrders();
    setupEventListeners();
});

function setupEventListeners() {
    const newOrderBtn = document.getElementById('newOrderBtn');
    const searchBox = document.getElementById('searchOrders');
    const statusFilter = document.getElementById('statusFilter');
    const orderForm = document.getElementById('orderForm');

    if (newOrderBtn) {
        newOrderBtn.addEventListener('click', () => openNewOrderModal());
    }

    if (searchBox) {
        searchBox.addEventListener('input', (e) => {
            const query = e.target.value;
            loadOrders(query);
        });
    }

    if (statusFilter) {
        statusFilter.addEventListener('change', (e) => {
            const status = e.target.value;
            loadOrdersByStatus(status);
        });
    }

    if (orderForm) {
        orderForm.addEventListener('submit', handleOrderSubmit);
    }
}

function loadOrders(searchQuery = '') {
    let orders;

    if (searchQuery) {
        orders = API.orders.search(searchQuery);
    } else {
        orders = API.orders.getAll();
    }

    renderOrdersTable(orders);
}

function loadOrdersByStatus(status) {
    const orders = API.orders.filterByStatus(status);
    renderOrdersTable(orders);
}

function renderOrdersTable(orders) {
    const tbody = document.getElementById('ordersTable');
    if (!tbody) return;

    if (orders.length === 0) {
        tbody.innerHTML = '<tr class="empty-state"><td colspan="8">No hay órdenes</td></tr>';
        return;
    }

    tbody.innerHTML = orders.map(order => `
        <tr>
            <td>${escapeHtml(order.id)}</td>
            <td>${escapeHtml(order.type || 'N/A')}</td>
            <td>${escapeHtml(order.product || 'N/A')}</td>
            <td>${escapeHtml(order.customer || 'N/A')}</td>
            <td>${formatDate(order.startDate)}</td>
            <td>${order.endDate ? formatDate(order.endDate) : 'N/A'}</td>
            <td><span class="status-badge status-${order.status}">${formatStatus(order.status)}</span></td>
            <td>
                <button class="btn btn-small" onclick="editOrder('${order.id}')">✎ Editar</button>
                <button class="btn btn-small btn-danger" onclick="deleteOrder('${order.id}')">🗑 Eliminar</button>
            </td>
        </tr>
    `).join('');
}

function openNewOrderModal() {
    currentEditingOrderId = null;
    resetOrderForm();
    document.getElementById('modalTitle').textContent = 'Nueva Orden';
    openModal('orderModal');
}

function editOrder(orderId) {
    const order = API.orders.getById(orderId);
    if (!order) {
        showNotification('Orden no encontrada', 'error');
        return;
    }

    currentEditingOrderId = orderId;
    populateOrderForm(order);
    document.getElementById('modalTitle').textContent = 'Editar Orden';
    openModal('orderModal');
}

function deleteOrder(orderId) {
    if (!confirm('¿Está seguro de que desea eliminar esta orden?')) {
        return;
    }

    if (API.orders.delete(orderId)) {
        showNotification('Orden eliminada exitosamente', 'success');
        loadOrders();
    } else {
        showNotification('Error al eliminar la orden', 'error');
    }
}

function resetOrderForm() {
    const form = document.getElementById('orderForm');
    if (form) {
        form.reset();
        document.getElementById('orderId').value = '';
    }
}

function populateOrderForm(order) {
    document.getElementById('orderId').value = order.id;
    document.getElementById('orderType').value = order.type || '';
    document.getElementById('customer').value = order.customer || '';
    document.getElementById('product').value = order.product || '';
    document.getElementById('startDate').value = order.startDate || '';
    document.getElementById('endDate').value = order.endDate || '';
    document.getElementById('status').value = order.status || 'pendiente';
    document.getElementById('technician').value = order.technician || '';
    document.getElementById('notes').value = order.notes || '';
}

function handleOrderSubmit(e) {
    e.preventDefault();

    if (!validateForm('orderForm')) {
        showNotification('Complete los campos requeridos', 'error');
        return;
    }

    const formData = getFormData('orderForm');

    if (currentEditingOrderId) {
        // Update existing order
        API.orders.update(currentEditingOrderId, formData);
        showNotification('Orden actualizada exitosamente', 'success');
    } else {
        // Create new order
        API.orders.create(formData);
        showNotification('Orden creada exitosamente', 'success');
    }

    closeModal('orderModal');
    loadOrders();
}

function formatStatus(status) {
    const statusMap = {
        'pendiente': 'Pendiente',
        'en_proceso': 'En Proceso',
        'completado': 'Completado',
        'cancelado': 'Cancelado'
    };
    return statusMap[status] || status;
}

// Helper function to get form data
function getFormData(formId) {
    const form = document.getElementById(formId);
    const formData = new FormData(form);
    const data = {};

    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }

    return data;
}
