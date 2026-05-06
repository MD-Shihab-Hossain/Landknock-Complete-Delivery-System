/**
 * Landknock Complete Delivery System - Shared Database Module
 * 
 * Unified localStorage-based database for all system modules
 * Handles: Users, Orders, Activity Logs, Settings
 * 
 * Author: Md. Shihab Hossain (Landknock Intern)
 * Version: 3.0.0
 */

const LandknockDB = (function() {
    const DB_KEYS = {
        users: 'lk_users',
        orders: 'lk_orders',
        activity: 'lk_activity',
        settings: 'lk_settings',
        currentUser: 'lk_current_user'
    };

    // Initialize database with sample data if empty
    function init() {
        if (!localStorage.getItem(DB_KEYS.users)) {
            // Default users
            const defaultUsers = [
                { id: 1, name: 'System Admin', email: 'admin@landknock.com', role: 'admin', phone: '01700-000001' },
                { id: 2, name: 'Rahman Traders', email: 'rahman@merchant.com', role: 'merchant', phone: '01712-345678', business: 'Rahman Traders' },
                { id: 3, name: 'Beauty Corner', email: 'beauty@merchant.com', role: 'merchant', phone: '01823-456789', business: 'Beauty Corner BD' },
                { id: 4, name: 'Rider Kamal', email: 'kamal@rider.com', role: 'rider', phone: '01900-111222', vehicle: 'Bike' },
                { id: 5, name: 'Rider Jamal', email: 'jamal@rider.com', role: 'rider', phone: '01900-333444', vehicle: 'Bike' }
            ];
            localStorage.setItem(DB_KEYS.users, JSON.stringify(defaultUsers));
        }

        if (!localStorage.getItem(DB_KEYS.orders)) {
            // Sample orders
            const sampleOrders = [
                {
                    id: 'ORD-2026-001',
                    merchantId: 2,
                    riderId: 4,
                    customer: { name: 'Md. Karim', phone: '01611-111111', address: 'Dhanmondi 27, Dhaka' },
                    product: { name: 'Electronic Gadgets', qty: 2, weight: 1.5 },
                    codAmount: 1250,
                    status: 'delivered',
                    createdAt: new Date('2026-05-01').toISOString(),
                    timeline: [
                        { status: 'created', time: new Date('2026-05-01T10:00').toISOString(), by: 'merchant' },
                        { status: 'picked', time: new Date('2026-05-01T14:00').toISOString(), by: 'rider' },
                        { status: 'transit', time: new Date('2026-05-01T15:00').toISOString(), by: 'rider' },
                        { status: 'delivered', time: new Date('2026-05-01T18:00').toISOString(), by: 'rider' }
                    ]
                },
                {
                    id: 'ORD-2026-002',
                    merchantId: 3,
                    riderId: null,
                    customer: { name: 'Mrs. Rahman', phone: '01622-222222', address: 'Mirpur 10, Dhaka' },
                    product: { name: 'Beauty Products', qty: 5, weight: 2.0 },
                    codAmount: 2850,
                    status: 'pending',
                    createdAt: new Date('2026-05-03').toISOString(),
                    timeline: [
                        { status: 'created', time: new Date('2026-05-03T09:00').toISOString(), by: 'merchant' }
                    ]
                },
                {
                    id: 'ORD-2026-003',
                    merchantId: 2,
                    riderId: 4,
                    customer: { name: 'Abdullah', phone: '01633-333333', address: 'Gulshan 1, Dhaka' },
                    product: { name: 'Mobile Phone', qty: 1, weight: 0.5 },
                    codAmount: 15999,
                    status: 'transit',
                    createdAt: new Date('2026-05-02').toISOString(),
                    timeline: [
                        { status: 'created', time: new Date('2026-05-02T11:00').toISOString(), by: 'merchant' },
                        { status: 'picked', time: new Date('2026-05-02T16:00').toISOString(), by: 'rider' },
                        { status: 'transit', time: new Date('2026-05-03T09:00').toISOString(), by: 'rider' }
                    ]
                },
                {
                    id: 'ORD-2026-004',
                    merchantId: 3,
                    riderId: null,
                    customer: { name: 'Fatima Begum', phone: '01644-444444', address: 'Uttara Sector 7, Dhaka' },
                    product: { name: 'Cosmetics Set', qty: 3, weight: 1.2 },
                    codAmount: 4500,
                    status: 'pending',
                    createdAt: new Date('2026-05-03').toISOString(),
                    timeline: [
                        { status: 'created', time: new Date('2026-05-03T10:30').toISOString(), by: 'merchant' }
                    ]
                },
                {
                    id: 'ORD-2026-005',
                    merchantId: 2,
                    riderId: null,
                    customer: { name: 'Hossain Ahmed', phone: '01655-555555', address: 'Banani 11, Dhaka' },
                    product: { name: 'Laptop Accessories', qty: 1, weight: 0.8 },
                    codAmount: 8500,
                    status: 'pending',
                    createdAt: new Date('2026-05-03').toISOString(),
                    timeline: [
                        { status: 'created', time: new Date('2026-05-03T11:00').toISOString(), by: 'merchant' }
                    ]
                },
                {
                    id: 'ORD-2026-006',
                    merchantId: 3,
                    riderId: null,
                    customer: { name: 'Nasrin Akter', phone: '01666-666666', address: 'Mohammadpur, Dhaka' },
                    product: { name: 'Skincare Products', qty: 4, weight: 1.5 },
                    codAmount: 3200,
                    status: 'pending',
                    createdAt: new Date('2026-05-03').toISOString(),
                    timeline: [
                        { status: 'created', time: new Date('2026-05-03T11:30').toISOString(), by: 'merchant' }
                    ]
                }
            ];
            localStorage.setItem(DB_KEYS.orders, JSON.stringify(sampleOrders));
        }

        if (!localStorage.getItem(DB_KEYS.activity)) {
            localStorage.setItem(DB_KEYS.activity, JSON.stringify([]));
        }

        if (!localStorage.getItem(DB_KEYS.settings)) {
            localStorage.setItem(DB_KEYS.settings, JSON.stringify({
                systemName: 'Landknock Delivery System',
                currency: 'BDT',
                currencySymbol: '৳'
            }));
        }
    }

    // User Operations
    function getUsers() {
        return JSON.parse(localStorage.getItem(DB_KEYS.users) || '[]');
    }

    function getUserById(id) {
        return getUsers().find(u => u.id === id);
    }

    function getUserByEmail(email) {
        return getUsers().find(u => u.email === email);
    }

    function addUser(user) {
        const users = getUsers();
        user.id = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
        users.push(user);
        localStorage.setItem(DB_KEYS.users, JSON.stringify(users));
        return user;
    }

    function updateUser(id, updates) {
        const users = getUsers();
        const index = users.findIndex(u => u.id === id);
        if (index !== -1) {
            users[index] = { ...users[index], ...updates };
            localStorage.setItem(DB_KEYS.users, JSON.stringify(users));
            return users[index];
        }
        return null;
    }

    // Order Operations
    function getOrders() {
        return JSON.parse(localStorage.getItem(DB_KEYS.orders) || '[]');
    }

    function getOrderById(orderId) {
        return getOrders().find(o => o.id === orderId);
    }

    function getOrdersByMerchant(merchantId) {
        return getOrders().filter(o => o.merchantId === merchantId);
    }

    function getOrdersByRider(riderId) {
        return getOrders().filter(o => o.riderId === riderId);
    }

    function getUnassignedOrders() {
        return getOrders().filter(o => o.riderId === null && o.status === 'pending');
    }

    function addOrder(order) {
        const orders = getOrders();
        order.id = generateOrderId();
        order.createdAt = new Date().toISOString();
        order.timeline = [
            { status: 'created', time: new Date().toISOString(), by: getCurrentUser()?.name || 'system' }
        ];
        orders.unshift(order);
        localStorage.setItem(DB_KEYS.orders, JSON.stringify(orders));
        addActivity('order_created', `New order ${order.id} created`, order.merchantId);
        return order;
    }

    function updateOrder(orderId, updates) {
        const orders = getOrders();
        const index = orders.findIndex(o => o.id === orderId);
        if (index !== -1) {
            const oldStatus = orders[index].status;
            orders[index] = { ...orders[index], ...updates };
            
            // Add timeline entry if status changed
            if (updates.status && updates.status !== oldStatus) {
                orders[index].timeline.push({
                    status: updates.status,
                    time: new Date().toISOString(),
                    by: getCurrentUser()?.name || 'system'
                });
                addActivity('status_update', `Order ${orderId} status changed to ${updates.status}`);
            }
            
            localStorage.setItem(DB_KEYS.orders, JSON.stringify(orders));
            return orders[index];
        }
        return null;
    }

    function deleteOrder(orderId) {
        const orders = getOrders().filter(o => o.id !== orderId);
        localStorage.setItem(DB_KEYS.orders, JSON.stringify(orders));
        addActivity('order_deleted', `Order ${orderId} deleted`);
    }

    // Activity Log
    function getActivity() {
        return JSON.parse(localStorage.getItem(DB_KEYS.activity) || '[]');
    }

    function addActivity(type, message, userId = null) {
        const activity = getActivity();
        activity.unshift({
            id: Date.now(),
            type,
            message,
            userId: userId || getCurrentUser()?.id,
            timestamp: new Date().toISOString()
        });
        // Keep only last 100 activities
        if (activity.length > 100) activity.pop();
        localStorage.setItem(DB_KEYS.activity, JSON.stringify(activity));
    }

    // Current Session
    function setCurrentUser(user) {
        localStorage.setItem(DB_KEYS.currentUser, JSON.stringify(user));
    }

    function getCurrentUser() {
        return JSON.parse(localStorage.getItem(DB_KEYS.currentUser) || 'null');
    }

    function logout() {
        localStorage.removeItem(DB_KEYS.currentUser);
    }

    // Stats
    function getStats() {
        const orders = getOrders();
        const today = new Date().toDateString();
        
        return {
            total: orders.length,
            pending: orders.filter(o => o.status === 'pending').length,
            picked: orders.filter(o => o.status === 'picked').length,
            transit: orders.filter(o => o.status === 'transit').length,
            delivered: orders.filter(o => o.status === 'delivered').length,
            todayDelivered: orders.filter(o => 
                o.status === 'delivered' && 
                new Date(o.timeline[o.timeline.length - 1]?.time).toDateString() === today
            ).length,
            totalRevenue: orders.filter(o => o.status === 'delivered').reduce((sum, o) => sum + o.codAmount, 0),
            unassigned: orders.filter(o => o.riderId === null && o.status === 'pending').length
        };
    }

    // Helpers
    function generateOrderId() {
        const date = new Date();
        const year = date.getFullYear();
        const random = Math.floor(Math.random() * 9000) + 1000;
        return `ORD-${year}-${random}`;
    }

    function formatCurrency(amount) {
        return '৳' + amount.toLocaleString('en-IN');
    }

    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    }

    function formatTime(dateString) {
        const date = new Date(dateString);
        return date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    // Reset database (for testing)
    function reset() {
        Object.values(DB_KEYS).forEach(key => localStorage.removeItem(key));
        init();
    }

    // Initialize on load
    init();

    // Public API
    return {
        // Users
        getUsers,
        getUserById,
        getUserByEmail,
        addUser,
        updateUser,
        
        // Orders
        getOrders,
        getOrderById,
        getOrdersByMerchant,
        getOrdersByRider,
        getUnassignedOrders,
        addOrder,
        updateOrder,
        deleteOrder,
        
        // Activity
        getActivity,
        addActivity,
        
        // Session
        setCurrentUser,
        getCurrentUser,
        logout,
        
        // Stats & Utils
        getStats,
        generateOrderId,
        formatCurrency,
        formatDate,
        formatTime,
        reset
    };
})();
