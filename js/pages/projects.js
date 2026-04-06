/**
 * Express - Gestión de Proyectos
 */

let currentEditingProjectId = null;

document.addEventListener('DOMContentLoaded', () => {
    loadProjects();
    setupEventListeners();
});

function setupEventListeners() {
    const newProjectBtn = document.getElementById('newProjectBtn');
    const searchBox = document.getElementById('searchProjects');
    const statusFilter = document.getElementById('statusFilter');
    const projectForm = document.getElementById('projectForm');

    if (newProjectBtn) {
        newProjectBtn.addEventListener('click', () => openNewProjectModal());
    }

    if (searchBox) {
        searchBox.addEventListener('input', (e) => {
            const query = e.target.value;
            loadProjects(query);
        });
    }

    if (statusFilter) {
        statusFilter.addEventListener('change', (e) => {
            const status = e.target.value;
            loadProjectsByStatus(status);
        });
    }

    if (projectForm) {
        projectForm.addEventListener('submit', handleProjectSubmit);
    }
}

function loadProjects(searchQuery = '') {
    let projects;

    if (searchQuery) {
        projects = API.projects.search(searchQuery);
    } else {
        projects = API.projects.getAll();
    }

    renderProjectsTable(projects);
}

function loadProjectsByStatus(status) {
    const projects = API.projects.filterByStatus(status);
    renderProjectsTable(projects);
}

function renderProjectsTable(projects) {
    const tbody = document.getElementById('projectsTable');
    if (!tbody) return;

    if (projects.length === 0) {
        tbody.innerHTML = '<tr class="empty-state"><td colspan="8">No hay proyectos</td></tr>';
        return;
    }

    tbody.innerHTML = projects.map(project => `
        <tr>
            <td>${escapeHtml(project.id)}</td>
            <td>${escapeHtml(project.projectName || 'N/A')}</td>
            <td>${escapeHtml(project.customer || 'N/A')}</td>
            <td>${escapeHtml(project.location || 'N/A')}</td>
            <td>${formatDate(project.startDate)}</td>
            <td>${formatDate(project.endDate)}</td>
            <td><span class="status-badge status-${project.status}">${formatStatus(project.status)}</span></td>
            <td>
                <button class="btn btn-small" onclick="editProject('${project.id}')">✎ Editar</button>
                <button class="btn btn-small btn-danger" onclick="deleteProject('${project.id}')">🗑 Eliminar</button>
            </td>
        </tr>
    `).join('');
}

function openNewProjectModal() {
    currentEditingProjectId = null;
    resetProjectForm();
    document.getElementById('modalTitle').textContent = 'Nuevo Proyecto';
    openModal('projectModal');
}

function editProject(projectId) {
    const project = API.projects.getById(projectId);
    if (!project) {
        showNotification('Proyecto no encontrado', 'error');
        return;
    }

    currentEditingProjectId = projectId;
    populateProjectForm(project);
    document.getElementById('modalTitle').textContent = 'Editar Proyecto';
    openModal('projectModal');
}

function deleteProject(projectId) {
    if (!confirm('¿Está seguro de que desea eliminar este proyecto?')) {
        return;
    }

    if (API.projects.delete(projectId)) {
        showNotification('Proyecto eliminado exitosamente', 'success');
        loadProjects();
    } else {
        showNotification('Error al eliminar el proyecto', 'error');
    }
}

function resetProjectForm() {
    const form = document.getElementById('projectForm');
    if (form) {
        form.reset();
        document.getElementById('projectId').value = '';
    }
}

function populateProjectForm(project) {
    document.getElementById('projectId').value = project.id;
    document.getElementById('projectName').value = project.projectName || '';
    document.getElementById('customer').value = project.customer || '';
    document.getElementById('location').value = project.location || '';
    document.getElementById('startDate').value = project.startDate || '';
    document.getElementById('endDate').value = project.endDate || '';
    document.getElementById('status').value = project.status || 'planificacion';
    document.getElementById('budget').value = project.budget || '';
    document.getElementById('description').value = project.description || '';
    document.getElementById('materials').value = project.materials || '';
}

function handleProjectSubmit(e) {
    e.preventDefault();

    if (!validateForm('projectForm')) {
        showNotification('Complete los campos requeridos', 'error');
        return;
    }

    const formData = getFormData('projectForm');

    if (currentEditingProjectId) {
        // Update existing project
        API.projects.update(currentEditingProjectId, formData);
        showNotification('Proyecto actualizado exitosamente', 'success');
    } else {
        // Create new project
        API.projects.create(formData);
        showNotification('Proyecto creado exitosamente', 'success');
    }

    closeModal('projectModal');
    loadProjects();
}

function formatStatus(status) {
    const statusMap = {
        'planificacion': 'Planificación',
        'en_ejecucion': 'En Ejecución',
        'completado': 'Completado',
        'suspendido': 'Suspendido'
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
