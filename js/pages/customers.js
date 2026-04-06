/**
 * Express - Gestión de Clientes
 */

let currentEditingCustomerId = null;

document.addEventListener('DOMContentLoaded', () => {
    loadCustomers();
    setupEventListeners();
});

function setupEventListeners() {
    const newCustomerBtn = document.getElementById('newCustomerBtn');
    const searchBox = document.getElementById('searchCustomers');
    const customerForm = document.getElementById('customerForm');

    if (newCustomerBtn) {
        newCustomerBtn.addEventListener('click', () => openNewCustomerModal());
    }

    if (searchBox) {
        searchBox.addEventListener('input', (e) => {
            const query = e.target.value;
            loadCustomers(query);
        });
    }

    if (customerForm) {
        customerForm.addEventListener('submit', handleCustomerSubmit);
    }
}

function loadCustomers(searchQuery = '') {
    let customers;

    if (searchQuery) {
        customers = API.customers.search(searchQuery);
    } else {
        customers = API.customers.getAll();
    }

    renderCustomersTable(customers);
}

function renderCustomersTable(customers) {
    const tbody = document.getElementById('customersTable');
    if (!tbody) return;

    if (customers.length === 0) {
        tbody.innerHTML = '<tr class="empty-state"><td colspan="8">No hay clientes</td></tr>';
        return;
    }

    tbody.innerHTML = customers.map(customer => `
        <tr>
            <td>${escapeHtml(customer.id)}</td>
            <td>${escapeHtml(customer.name || 'N/A')}</td>
            <td>${escapeHtml(customer.phone || 'N/A')}</td>
            <td>${escapeHtml(customer.email || 'N/A')}</td>
            <td>${escapeHtml(customer.address || 'N/A')}</td>
            <td>${escapeHtml(customer.department || 'N/A')}</td>
            <td>${escapeHtml(customer.locality || 'N/A')}</td>
            <td>
                <button class="btn btn-small" onclick="editCustomer('${customer.id}')">✎ Editar</button>
                <button class="btn btn-small btn-danger" onclick="deleteCustomer('${customer.id}')">🗑 Eliminar</button>
            </td>
        </tr>
    `).join('');
}

function openNewCustomerModal() {
    currentEditingCustomerId = null;
    resetCustomerForm();
    document.getElementById('modalTitle').textContent = 'Nuevo Cliente';
    openModal('customerModal');
}

function editCustomer(customerId) {
    const customer = API.customers.getById(customerId);
    if (!customer) {
        showNotification('Cliente no encontrado', 'error');
        return;
    }

    currentEditingCustomerId = customerId;
    populateCustomerForm(customer);
    document.getElementById('modalTitle').textContent = 'Editar Cliente';
    openModal('customerModal');
}

function deleteCustomer(customerId) {
    if (!confirm('¿Está seguro de que desea eliminar este cliente?')) {
        return;
    }

    if (API.customers.delete(customerId)) {
        showNotification('Cliente eliminado exitosamente', 'success');
        loadCustomers();
    } else {
        showNotification('Error al eliminar el cliente', 'error');
    }
}

function resetCustomerForm() {
    const form = document.getElementById('customerForm');
    if (form) {
        form.reset();
        document.getElementById('customerId').value = '';
    }
}

function populateCustomerForm(customer) {
    document.getElementById('customerId').value = customer.id;
    document.getElementById('name').value = customer.name || '';
    document.getElementById('phone').value = customer.phone || '';
    document.getElementById('email').value = customer.email || '';
    document.getElementById('address').value = customer.address || '';
    document.getElementById('department').value = customer.department || '';
    document.getElementById('locality').value = customer.locality || '';
    document.getElementById('notes').value = customer.notes || '';
}

function handleCustomerSubmit(e) {
    e.preventDefault();

    if (!validateForm('customerForm')) {
        showNotification('Complete los campos requeridos', 'error');
        return;
    }

    const formData = getFormData('customerForm');

    if (currentEditingCustomerId) {
        // Update existing customer
        API.customers.update(currentEditingCustomerId, formData);
        showNotification('Cliente actualizado exitosamente', 'success');
    } else {
        // Create new customer
        API.customers.create(formData);
        showNotification('Cliente creado exitosamente', 'success');
    }

    closeModal('customerModal');
    loadCustomers();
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
