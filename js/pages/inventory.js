/**
 * Express - Gestión de Inventario
 */

let currentEditingItemId = null;

document.addEventListener('DOMContentLoaded', () => {
    loadInventory();
    setupEventListeners();
});

function setupEventListeners() {
    const newItemBtn = document.getElementById('newItemBtn');
    const searchBox = document.getElementById('searchInventory');
    const categoryFilter = document.getElementById('categoryFilter');
    const itemForm = document.getElementById('itemForm');

    if (newItemBtn) {
        newItemBtn.addEventListener('click', () => openNewItemModal());
    }

    if (searchBox) {
        searchBox.addEventListener('input', (e) => {
            const query = e.target.value;
            loadInventory(query);
        });
    }

    if (categoryFilter) {
        categoryFilter.addEventListener('change', (e) => {
            const category = e.target.value;
            loadInventoryByCategory(category);
        });
    }

    if (itemForm) {
        itemForm.addEventListener('submit', handleItemSubmit);
    }
}

function loadInventory(searchQuery = '') {
    let items;

    if (searchQuery) {
        items = API.inventory.search(searchQuery);
    } else {
        items = API.inventory.getAll();
    }

    renderInventoryTable(items);
}

function loadInventoryByCategory(category) {
    const items = API.inventory.filterByCategory(category);
    renderInventoryTable(items);
}

function renderInventoryTable(items) {
    const tbody = document.getElementById('inventoryTable');
    if (!tbody) return;

    if (items.length === 0) {
        tbody.innerHTML = '<tr class="empty-state"><td colspan="8">No hay artículos</td></tr>';
        return;
    }

    tbody.innerHTML = items.map(item => {
        const isLowStock = item.quantity <= item.minStock;
        const statusClass = isLowStock ? 'status-warning' : 'status-completado';
        const statusText = isLowStock ? 'Stock Bajo' : 'Normal';

        return `
            <tr>
                <td>${escapeHtml(item.id)}</td>
                <td>${escapeHtml(item.description || 'N/A')}</td>
                <td>${escapeHtml(item.category || 'N/A')}</td>
                <td>${item.quantity}</td>
                <td>${item.minStock}</td>
                <td>$${parseFloat(item.price || 0).toFixed(2)}</td>
                <td><span class="status-badge ${statusClass}">${statusText}</span></td>
                <td>
                    <button class="btn btn-small" onclick="editItem('${item.id}')">✎ Editar</button>
                    <button class="btn btn-small btn-danger" onclick="deleteItem('${item.id}')">🗑 Eliminar</button>
                </td>
            </tr>
        `;
    }).join('');
}

function openNewItemModal() {
    currentEditingItemId = null;
    resetItemForm();
    document.getElementById('modalTitle').textContent = 'Nuevo Artículo';
    openModal('itemModal');
}

function editItem(itemId) {
    const item = API.inventory.getById(itemId);
    if (!item) {
        showNotification('Artículo no encontrado', 'error');
        return;
    }

    currentEditingItemId = itemId;
    populateItemForm(item);
    document.getElementById('modalTitle').textContent = 'Editar Artículo';
    openModal('itemModal');
}

function deleteItem(itemId) {
    if (!confirm('¿Está seguro de que desea eliminar este artículo?')) {
        return;
    }

    if (API.inventory.delete(itemId)) {
        showNotification('Artículo eliminado exitosamente', 'success');
        loadInventory();
    } else {
        showNotification('Error al eliminar el artículo', 'error');
    }
}

function resetItemForm() {
    const form = document.getElementById('itemForm');
    if (form) {
        form.reset();
        document.getElementById('itemId').value = '';
    }
}

function populateItemForm(item) {
    document.getElementById('itemId').value = item.id;
    document.getElementById('description').value = item.description || '';
    document.getElementById('category').value = item.category || '';
    document.getElementById('quantity').value = item.quantity || 0;
    document.getElementById('minStock').value = item.minStock || 0;
    document.getElementById('price').value = item.price || 0;
    document.getElementById('provider').value = item.provider || '';
    document.getElementById('location').value = item.location || '';
}

function handleItemSubmit(e) {
    e.preventDefault();

    if (!validateForm('itemForm')) {
        showNotification('Complete los campos requeridos', 'error');
        return;
    }

    const formData = getFormData('itemForm');

    if (currentEditingItemId) {
        // Update existing item
        API.inventory.update(currentEditingItemId, formData);
        showNotification('Artículo actualizado exitosamente', 'success');
    } else {
        // Create new item
        API.inventory.create(formData);
        showNotification('Artículo creado exitosamente', 'success');
    }

    closeModal('itemModal');
    loadInventory();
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
