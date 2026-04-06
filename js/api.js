/**
 * Express - Sistema de Gestión
 * API y Gestión de Datos
 */

const API = {
    // ===== ORDERS =====
    orders: {
        getAll() {
            const db = getDatabase();
            return db.orders || [];
        },

        getById(id) {
            return this.getAll().find(order => order.id === id);
        },

        create(data) {
            const db = getDatabase();
            const order = {
                id: generateId('ORD'),
                createdAt: new Date().toISOString(),
                status: 'pendiente',
                ...data
            };
            db.orders.push(order);
            saveDatabase(db);
            return order;
        },

        update(id, data) {
            const db = getDatabase();
            const index = db.orders.findIndex(order => order.id === id);
            if (index !== -1) {
                db.orders[index] = {
                    ...db.orders[index],
                    ...data,
                    updatedAt: new Date().toISOString()
                };
                saveDatabase(db);
                return db.orders[index];
            }
            return null;
        },

        delete(id) {
            const db = getDatabase();
            const index = db.orders.findIndex(order => order.id === id);
            if (index !== -1) {
                db.orders.splice(index, 1);
                saveDatabase(db);
                return true;
            }
            return false;
        },

        search(query) {
            return filterData(this.getAll(), query, ['id', 'product', 'customer', 'type']);
        },

        filterByStatus(status) {
            if (!status) return this.getAll();
            return this.getAll().filter(order => order.status === status);
        }
    },

    // ===== INVENTORY =====
    inventory: {
        getAll() {
            const db = getDatabase();
            return db.inventory || [];
        },

        getById(id) {
            return this.getAll().find(item => item.id === id);
        },

        create(data) {
            const db = getDatabase();
            const item = {
                id: generateId('ART'),
                createdAt: new Date().toISOString(),
                quantity: parseInt(data.quantity) || 0,
                minStock: parseInt(data.minStock) || 0,
                ...data
            };
            db.inventory.push(item);
            saveDatabase(db);
            return item;
        },

        update(id, data) {
            const db = getDatabase();
            const index = db.inventory.findIndex(item => item.id === id);
            if (index !== -1) {
                db.inventory[index] = {
                    ...db.inventory[index],
                    ...data,
                    updatedAt: new Date().toISOString()
                };
                saveDatabase(db);
                return db.inventory[index];
            }
            return null;
        },

        delete(id) {
            const db = getDatabase();
            const index = db.inventory.findIndex(item => item.id === id);
            if (index !== -1) {
                db.inventory.splice(index, 1);
                saveDatabase(db);
                return true;
            }
            return false;
        },

        search(query) {
            return filterData(this.getAll(), query, ['id', 'description', 'category']);
        },

        filterByCategory(category) {
            if (!category) return this.getAll();
            return this.getAll().filter(item => item.category === category);
        },

        getLowStock() {
            return this.getAll().filter(item => item.quantity <= item.minStock);
        },

        updateQuantity(id, amount) {
            const item = this.getById(id);
            if (item) {
                return this.update(id, {
                    quantity: Math.max(0, item.quantity + amount)
                });
            }
            return null;
        }
    },

    // ===== PROJECTS =====
    projects: {
        getAll() {
            const db = getDatabase();
            return db.projects || [];
        },

        getById(id) {
            return this.getAll().find(project => project.id === id);
        },

        create(data) {
            const db = getDatabase();
            const project = {
                id: generateId('PRY'),
                createdAt: new Date().toISOString(),
                status: 'planificacion',
                ...data
            };
            db.projects.push(project);
            saveDatabase(db);
            return project;
        },

        update(id, data) {
            const db = getDatabase();
            const index = db.projects.findIndex(project => project.id === id);
            if (index !== -1) {
                db.projects[index] = {
                    ...db.projects[index],
                    ...data,
                    updatedAt: new Date().toISOString()
                };
                saveDatabase(db);
                return db.projects[index];
            }
            return null;
        },

        delete(id) {
            const db = getDatabase();
            const index = db.projects.findIndex(project => project.id === id);
            if (index !== -1) {
                db.projects.splice(index, 1);
                saveDatabase(db);
                return true;
            }
            return false;
        },

        search(query) {
            return filterData(this.getAll(), query, ['id', 'projectName', 'customer', 'location']);
        },

        filterByStatus(status) {
            if (!status) return this.getAll();
            return this.getAll().filter(project => project.status === status);
        }
    },

    // ===== CUSTOMERS =====
    customers: {
        getAll() {
            const db = getDatabase();
            return db.customers || [];
        },

        getById(id) {
            return this.getAll().find(customer => customer.id === id);
        },

        create(data) {
            const db = getDatabase();
            const customer = {
                id: generateId('CLI'),
                createdAt: new Date().toISOString(),
                ...data
            };
            db.customers.push(customer);
            saveDatabase(db);
            return customer;
        },

        update(id, data) {
            const db = getDatabase();
            const index = db.customers.findIndex(customer => customer.id === id);
            if (index !== -1) {
                db.customers[index] = {
                    ...db.customers[index],
                    ...data,
                    updatedAt: new Date().toISOString()
                };
                saveDatabase(db);
                return db.customers[index];
            }
            return null;
        },

        delete(id) {
            const db = getDatabase();
            const index = db.customers.findIndex(customer => customer.id === id);
            if (index !== -1) {
                db.customers.splice(index, 1);
                saveDatabase(db);
                return true;
            }
            return false;
        },

        search(query) {
            return filterData(this.getAll(), query, ['id', 'name', 'phone', 'email', 'locality']);
        }
    },

    // ===== STATISTICS =====
    stats: {
        getOrderCount() {
            return API.orders.getAll().length;
        },

        getActiveOrderCount() {
            return API.orders.getAll().filter(o => o.status === 'en_proceso').length;
        },

        getProductCount() {
            return API.inventory.getAll().length;
        },

        getProjectCount() {
            return API.projects.getAll().length;
        },

        getCustomerCount() {
            return API.customers.getAll().length;
        },

        getRecentOrders(limit = 5) {
            return API.orders.getAll()
                .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                .slice(0, limit);
        },

        getLowStockItems(limit = 5) {
            return API.inventory.getLowStock()
                .slice(0, limit);
        }
    }
};

// ===== SAMPLE DATA INITIALIZATION =====
function initializeSampleData() {
    const db = getDatabase();

    // Only initialize if database is empty
    if (db.orders.length === 0) {
        const sampleOrders = [
            {
                id: 'ORD-001',
                type: 'DESCONEXION',
                product: 'Plan Telefonía Minutos Locales',
                customer: 'EVELYN BUERGUES',
                startDate: '2026-01-10',
                endDate: '2026-04-01',
                status: 'completado',
                technician: 'Técnico 1',
                createdAt: new Date().toISOString()
            },
            {
                id: 'ORD-002',
                type: 'INSTALACION',
                product: 'Grilla Digital + HD',
                customer: 'GRACIELA GUAYCARI',
                startDate: '2026-02-09',
                endDate: '2026-04-01',
                status: 'completado',
                technician: 'Técnico 2',
                createdAt: new Date().toISOString()
            }
        ];

        const sampleInventory = [
            {
                id: 'ART-001',
                description: 'FIBRA OPTICA 12 HILOS AUTOSOPORTADA',
                category: 'cables',
                quantity: 2590,
                minStock: 500,
                price: 45.50,
                createdAt: new Date().toISOString()
            },
            {
                id: 'ART-002',
                description: 'CONECTOR OPTICO DE CAMPO SC/APC',
                category: 'conectores',
                quantity: 1447,
                minStock: 500,
                price: 25.00,
                createdAt: new Date().toISOString()
            }
        ];

        const sampleCustomers = [
            {
                id: 'CLI-001',
                name: 'EVELYN BUERGUES',
                phone: '3876705330',
                email: '',
                address: 'ALVARADO SALTA',
                department: 'SALTA',
                locality: 'SALTA',
                createdAt: new Date().toISOString()
            },
            {
                id: 'CLI-002',
                name: 'GRACIELA GUAYCARI',
                phone: '3876709722',
                email: '',
                address: 'B° LA PAZ 25',
                department: 'SALTA',
                locality: 'SALTA',
                createdAt: new Date().toISOString()
            }
        ];

        db.orders = sampleOrders;
        db.inventory = sampleInventory;
        db.customers = sampleCustomers;
        saveDatabase(db);
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', initializeSampleData);
