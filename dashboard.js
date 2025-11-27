// Dashboard functionality for EmmyTech Enterprise

class Dashboard {
    constructor() {
        this.charts = {};
        this.initializeCharts();
        this.initializeRealTimeUpdates();
        this.initializeDashboardFilters();
    }

    initializeCharts() {
        this.createRevenueChart();
        this.createClientsChart();
        this.createPerformanceChart();
    }

    createRevenueChart() {
        const ctx = document.getElementById('revenue-chart');
        if (!ctx) return;

        this.charts.revenue = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'Monthly Revenue',
                    data: [1850000, 1950000, 2100000, 2050000, 2200000, 2350000, 2300000, 2400000, 2350000, 2450000, 2500000, 2600000],
                    borderColor: '#2563eb',
                    backgroundColor: 'rgba(37, 99, 235, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                        callbacks: {
                            label: function(context) {
                                return `Revenue: $${(context.parsed.y / 1000000).toFixed(1)}M`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        ticks: {
                            callback: function(value) {
                                return '$' + (value / 1000000) + 'M';
                            }
                        }
                    }
                }
            }
        });
    }

    createClientsChart() {
        const ctx = document.getElementById('clients-chart');
        if (!ctx) return;

        this.charts.clients = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Q1', 'Q2', 'Q3', 'Q4'],
                datasets: [{
                    label: 'New Clients',
                    data: [45, 52, 48, 67],
                    backgroundColor: [
                        'rgba(139, 92, 246, 0.8)',
                        'rgba(124, 58, 237, 0.8)',
                        'rgba(109, 40, 217, 0.8)',
                        'rgba(91, 33, 182, 0.8)'
                    ],
                    borderColor: [
                        'rgb(139, 92, 246)',
                        'rgb(124, 58, 237)',
                        'rgb(109, 40, 217)',
                        'rgb(91, 33, 182)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 10
                        }
                    }
                }
            }
        });
    }

    createPerformanceChart() {
        // This would be used if we had a performance chart element
        const ctx = document.getElementById('performance-chart');
        if (!ctx) return;

        this.charts.performance = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Enterprise', 'Premium', 'Standard'],
                datasets: [{
                    data: [65, 25, 10],
                    backgroundColor: [
                        'rgba(37, 99, 235, 0.8)',
                        'rgba(139, 92, 246, 0.8)',
                        'rgba(107, 114, 128, 0.8)'
                    ],
                    borderWidth: 2,
                    borderColor: '#ffffff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    initializeRealTimeUpdates() {
        // Simulate real-time data updates
        setInterval(() => {
            this.updateDashboardStats();
        }, 30000); // Update every 30 seconds

        // Initial update
        this.updateDashboardStats();
    }

    updateDashboardStats() {
        // Simulate small fluctuations in stats
        const stats = {
            revenue: 2400000 + Math.random() * 100000,
            clients: 1247 + Math.floor(Math.random() * 10),
            projects: 84 + Math.floor(Math.random() * 3),
            performance: 99.8 + (Math.random() - 0.5) * 0.1
        };

        // Update stat cards with animation
        this.animateStatUpdate('.stat-card:nth-child(1) h3', `$${(stats.revenue / 1000000).toFixed(1)}M`);
        this.animateStatUpdate('.stat-card:nth-child(2) h3', stats.clients.toLocaleString());
        this.animateStatUpdate('.stat-card:nth-child(3) h3', stats.projects.toString());
        this.animateStatUpdate('.stat-card:nth-child(4) h3', `${stats.performance.toFixed(1)}%`);

        // Update charts with new data
        this.updateCharts(stats);
    }

    animateStatUpdate(selector, newValue) {
        const element = document.querySelector(selector);
        if (element) {
            element.style.transform = 'scale(1.1)';
            setTimeout(() => {
                element.textContent = newValue;
                element.style.transform = 'scale(1)';
            }, 150);
        }
    }

    updateCharts(stats) {
        // Update revenue chart with new data point
        if (this.charts.revenue) {
            const newData = [...this.charts.revenue.data.datasets[0].data];
            newData.push(stats.revenue);
            newData.shift(); // Remove oldest data point
            
            this.charts.revenue.data.labels = this.generateTimeLabels();
            this.charts.revenue.data.datasets[0].data = newData;
            this.charts.revenue.update('none');
        }

        // Update clients chart
        if (this.charts.clients) {
            const quarterlyGrowth = [45, 52, 48, Math.floor(stats.clients / 20)];
            this.charts.clients.data.datasets[0].data = quarterlyGrowth;
            this.charts.clients.update('none');
        }
    }

    generateTimeLabels() {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const now = new Date();
        const currentMonth = now.getMonth();
        
        return Array.from({ length: 12 }, (_, i) => {
            const monthIndex = (currentMonth - 11 + i) % 12;
            return months[monthIndex >= 0 ? monthIndex : monthIndex + 12];
        });
    }

    initializeDashboardFilters() {
        const filterSelects = document.querySelectorAll('.chart-filter');
        
        filterSelects.forEach(select => {
            select.addEventListener('change', (e) => {
                this.handleFilterChange(e.target);
            });
        });

        // Initialize quick action buttons
        this.initializeQuickActions();
    }

    handleFilterChange(select) {
        const filterType = select.closest('.chart-container').querySelector('h3').textContent;
        const selectedValue = select.value;
        
        // Show loading state
        const chartPlaceholder = select.closest('.chart-container').querySelector('.chart-placeholder');
        const originalContent = chartPlaceholder.innerHTML;
        chartPlaceholder.innerHTML = '<div class="loading-dots"><span></span><span></span><span></span></div>';
        
        // Simulate API call delay
        setTimeout(() => {
            chartPlaceholder.innerHTML = originalContent;
            this.updateChartData(filterType, selectedValue);
            
            // Show notification
            if (window.App && window.App.showNotification) {
                window.App.showNotification(`Updated ${filterType.toLowerCase()} view to ${selectedValue}`, 'success');
            }
        }, 1000);
    }

    updateChartData(chartType, timeframe) {
        // This would typically make an API call to get filtered data
        // For now, we'll just simulate with random data variations
        
        if (chartType === 'Revenue Analytics' && this.charts.revenue) {
            const baseData = [1850000, 1950000, 2100000, 2050000, 2200000, 2350000, 2300000, 2400000, 2350000, 2450000, 2500000, 2600000];
            const variation = timeframe === 'Last 7 Days' ? 0.1 : timeframe === 'Last 30 Days' ? 0.05 : 0.02;
            
            const newData = baseData.map(value => 
                value * (1 + (Math.random() - 0.5) * variation)
            );
            
            this.charts.revenue.data.datasets[0].data = newData;
            this.charts.revenue.update();
        }
    }

    initializeQuickActions() {
        const actionButtons = document.querySelectorAll('.btn-admin');
        
        actionButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const action = e.target.textContent;
                this.handleQuickAction(action);
            });
        });
    }

    handleQuickAction(action) {
        const actions = {
            'Manage Users': () => this.showFeatureComingSoon('User Management'),
            'System Settings': () => this.showFeatureComingSoon('System Settings'),
            'Billing & Invoices': () => this.showFeatureComingSoon('Billing & Invoices'),
            'API Configuration': () => this.showFeatureComingSoon('API Configuration'),
            'Security Settings': () => this.showFeatureComingSoon('Security Settings'),
            'Backup & Restore': () => this.showFeatureComingSoon('Backup & Restore')
        };

        if (actions[action]) {
            actions[action]();
        }
    }

    showFeatureComingSoon(feature) {
        if (window.App && window.App.showNotification) {
            window.App.showNotification(`${feature} feature coming soon!`, 'info');
        }
    }

    // Export dashboard data
    exportDashboardData(format = 'json') {
        const data = {
            timestamp: new Date().toISOString(),
            stats: {
                revenue: 2400000,
                clients: 1247,
                projects: 84,
                performance: 99.8
            },
            charts: this.getChartData()
        };

        if (format === 'json') {
            this.downloadJSON(data, 'emmytech-dashboard-export.json');
        } else if (format === 'csv') {
            this.downloadCSV(data);
        }
    }

    getChartData() {
        return {
            revenue: this.charts.revenue ? this.charts.revenue.data : null,
            clients: this.charts.clients ? this.charts.clients.data : null,
            performance: this.charts.performance ? this.charts.performance.data : null
        };
    }

    downloadJSON(data, filename) {
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        this.downloadBlob(blob, filename);
    }

    downloadCSV(data) {
        // Simplified CSV export - in a real app, this would be more comprehensive
        const csvContent = Object.entries(data.stats)
            .map(([key, value]) => `${key},${value}`)
            .join('\n');
        
        const blob = new Blob([csvContent], { type: 'text/csv' });
        this.downloadBlob(blob, 'emmytech-stats-export.csv');
    }

    downloadBlob(blob, filename) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
}

// Initialize Dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Wait for Chart.js to be available
    if (typeof Chart !== 'undefined') {
        window.dashboard = new Dashboard();
    } else {
        console.warn('Chart.js not loaded - dashboard charts disabled');
    }

    // Initialize CRM functionality
    initializeCRM();
});

// CRM-specific functionality
function initializeCRM() {
    const addClientBtn = document.getElementById('add-client');
    const clientCards = document.querySelectorAll('.client-card');
    
    if (addClientBtn) {
        addClientBtn.addEventListener('click', showAddClientModal);
    }
    
    // Add click handlers to client cards
    clientCards.forEach(card => {
        const viewProfileBtn = card.querySelector('.btn-outline');
        const messageBtn = card.querySelector('.btn-primary');
        
        if (viewProfileBtn) {
            viewProfileBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const clientName = card.querySelector('h3').textContent;
                showClientProfile(clientName);
            });
        }
        
        if (messageBtn) {
            messageBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const clientName = card.querySelector('h3').textContent;
                openClientChat(clientName);
            });
        }
        
        // Whole card click
        card.addEventListener('click', () => {
            const clientName = card.querySelector('h3').textContent;
            showClientQuickView(clientName);
        });
    });
}

function showAddClientModal() {
    if (window.App && window.App.showNotification) {
        window.App.showNotification('Add Client feature coming soon!', 'info');
    }
}

function showClientProfile(clientName) {
    if (window.App && window.App.showNotification) {
        window.App.showNotification(`Opening profile for ${clientName}`, 'info');
    }
}

function openClientChat(clientName) {
    const phoneNumber = '+2349054580216';
    const message = `Hello, I'm following up on our conversation about ${clientName}.`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappURL, '_blank');
}

function showClientQuickView(clientName) {
    // In a real application, this would show a modal with client details
    if (window.App && window.App.showNotification) {
        window.App.showNotification(`Quick view: ${clientName}`, 'info');
    }
}

// Export dashboard class for global access
window.Dashboard = Dashboard;