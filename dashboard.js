// Update last update time
function updateTime() {
    const now = new Date();
    const options = { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit',
        second: '2-digit'
    };
    document.getElementById('lastUpdate').textContent = now.toLocaleString('en-US', options);
}

updateTime();
setInterval(updateTime, 1000);

// Chart.js default configuration
Chart.defaults.font.family = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
Chart.defaults.color = '#64748b';

// Problem Areas Chart (Bar Chart)
const problemAreasCtx = document.getElementById('problemAreasChart').getContext('2d');
const problemAreasChart = new Chart(problemAreasCtx, {
    type: 'bar',
    data: {
        labels: ['Bottling Line #2', 'Cooling System #3', 'Conveyor Belt A', 'Mill #2', 'Pump Station #5'],
        datasets: [{
            label: 'Number of Breakdowns',
            data: [8, 5, 4, 3, 2],
            backgroundColor: [
                '#ef4444',
                '#f59e0b',
                '#f59e0b',
                '#3b82f6',
                '#3b82f6'
            ],
            borderColor: [
                '#dc2626',
                '#d97706',
                '#d97706',
                '#2563eb',
                '#2563eb'
            ],
            borderWidth: 2
        }]
    },
    options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        onClick: (event, elements) => {
            if (elements.length > 0) {
                const index = elements[0].index;
                const equipment = problemAreasChart.data.labels[index];
                showProblemDetails(equipment);
            }
        },
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return context.parsed.x + ' breakdowns';
                    }
                }
            }
        },
        scales: {
            x: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Number of Breakdowns',
                    font: {
                        size: 12,
                        weight: 'bold'
                    }
                },
                grid: {
                    color: '#e2e8f0'
                }
            },
            y: {
                grid: {
                    display: false
                },
                ticks: {
                    font: {
                        size: 11
                    }
                }
            }
        }
    }
});

// Team Efficiency Chart (Doughnut)
const teamEfficiencyCtx = document.getElementById('teamEfficiencyChart').getContext('2d');
const teamEfficiencyChart = new Chart(teamEfficiencyCtx, {
    type: 'doughnut',
    data: {
        labels: ['High Efficiency (90%+)', 'Medium Efficiency (70-89%)', 'Low Efficiency (<70%)'],
        datasets: [{
            data: [60, 30, 10],
            backgroundColor: [
                '#22c55e',
                '#f59e0b',
                '#ef4444'
            ],
            borderColor: '#ffffff',
            borderWidth: 3
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: true,
                position: 'bottom',
                labels: {
                    padding: 10,
                    font: {
                        size: 11
                    }
                }
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return context.label + ': ' + context.parsed + '%';
                    }
                }
            }
        }
    }
});

// Downtime Stats Chart (Line Chart with Trend)
const downtimeStatsCtx = document.getElementById('downtimeStatsChart').getContext('2d');
const downtimeStatsChart = new Chart(downtimeStatsCtx, {
    type: 'line',
    data: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        datasets: [{
            label: 'Total Downtime (hours)',
            data: [112, 105, 98, 96.5],
            backgroundColor: 'rgba(59, 130, 246, 0.2)',
            borderColor: 'rgba(59, 130, 246, 1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointRadius: 5,
            pointBackgroundColor: 'rgba(59, 130, 246, 1)',
            pointBorderColor: '#fff',
            pointBorderWidth: 2
        }, {
            label: 'Unplanned Downtime (hours)',
            data: [45, 42, 39, 42.3],
            backgroundColor: 'rgba(239, 68, 68, 0.2)',
            borderColor: 'rgba(239, 68, 68, 1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointRadius: 5,
            pointBackgroundColor: 'rgba(239, 68, 68, 1)',
            pointBorderColor: '#fff',
            pointBorderWidth: 2
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: true,
                position: 'bottom',
                labels: {
                    padding: 15,
                    font: {
                        size: 12
                    }
                }
            },
            tooltip: {
                mode: 'index',
                intersect: false
            }
        },
        scales: {
            x: {
                grid: {
                    color: '#e2e8f0'
                }
            },
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Hours',
                    font: {
                        size: 12,
                        weight: 'bold'
                    }
                },
                grid: {
                    color: '#e2e8f0'
                }
            }
        }
    }
});

// Cost Chart (Doughnut)
const costCtx = document.getElementById('costChart').getContext('2d');
const costChart = new Chart(costCtx, {
    type: 'doughnut',
    data: {
        labels: ['Labor', 'Parts', 'Contractors', 'Equipment'],
        datasets: [{
            data: [18500, 15200, 7800, 3700],
            backgroundColor: [
                '#3b82f6',
                '#8b5cf6',
                '#ec4899',
                '#f59e0b'
            ],
            borderColor: '#ffffff',
            borderWidth: 3
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: true,
                position: 'bottom',
                labels: {
                    padding: 10,
                    font: {
                        size: 11
                    }
                }
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return context.label + ': RM ' + context.parsed.toLocaleString();
                    }
                }
            }
        }
    }
});

// Time Chart (Horizontal Bar)
const timeCtx = document.getElementById('timeChart').getContext('2d');
const timeChart = new Chart(timeCtx, {
    type: 'bar',
    data: {
        labels: ['Repairs', 'Preventive', 'Inspections', 'Emergency'],
        datasets: [{
            label: 'Hours',
            data: [42.5, 28.3, 15.8, 9.9],
            backgroundColor: [
                '#ef4444',
                '#3b82f6',
                '#22c55e',
                '#f59e0b'
            ],
            borderColor: [
                '#dc2626',
                '#2563eb',
                '#16a34a',
                '#d97706'
            ],
            borderWidth: 2
        }]
    },
    options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return context.parsed.x + ' hours';
                    }
                }
            }
        },
        scales: {
            x: {
                beginAtZero: true,
                grid: {
                    color: '#e2e8f0'
                }
            },
            y: {
                grid: {
                    display: false
                }
            }
        }
    }
});

// ===============================
// DRILL-DOWN FUNCTIONS
// ===============================

// Show Machine Details
function showMachineDetails(machineName) {
    const modal = document.getElementById('detailModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.textContent = machineName + ' - Detailed Information';
    
    // Simulate detailed data (would come from database in production)
    const machineData = {
        'Mill #1': {
            status: 'Working',
            uptime: '96.5%',
            lastMaintenance: 'Nov 5, 2025',
            nextMaintenance: 'Nov 20, 2025',
            totalDowntime: '8.2 hours (last 30 days)',
            breakdowns: 1,
            cost: 'RM 3,200',
            technician: 'Kumar Rajesh',
            notes: 'Recent bearing replacement. Performance excellent.'
        },
        'Bottling Line #2': {
            status: 'BROKEN - Motor Failure',
            uptime: '72.3%',
            lastMaintenance: 'Oct 28, 2025',
            nextMaintenance: 'Urgent Repair',
            totalDowntime: '45.8 hours (last 30 days)',
            breakdowns: 8,
            cost: 'RM 28,500',
            technician: 'Ahmad bin Hassan',
            notes: 'CRITICAL: Motor replacement in progress. Est. completion: 6 hours. Root cause: Worn bearings causing excessive vibration. Recommend full system overhaul.'
        },
        'Cooling System #3': {
            status: 'BROKEN - Coolant Leak',
            uptime: '81.2%',
            lastMaintenance: 'Oct 30, 2025',
            nextMaintenance: 'Urgent Repair',
            totalDowntime: '28.4 hours (last 30 days)',
            breakdowns: 5,
            cost: 'RM 15,200',
            technician: 'Siti Aminah',
            notes: 'URGENT: Leak in primary coolant line. Parts ordered. Temporary patch applied.'
        }
    };
    
    const data = machineData[machineName] || {
        status: 'Data not available',
        uptime: 'N/A',
        lastMaintenance: 'N/A',
        nextMaintenance: 'N/A',
        totalDowntime: 'N/A',
        breakdowns: 0,
        cost: 'N/A',
        technician: 'N/A',
        notes: 'No additional information available.'
    };
    
    modalBody.innerHTML = `
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin-bottom: 20px;">
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
                <strong>Status:</strong><br>
                <span style="color: ${data.status.includes('BROKEN') ? '#ef4444' : '#22c55e'}; font-size: 18px; font-weight: 700;">${data.status}</span>
            </div>
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
                <strong>Uptime (30 days):</strong><br>
                <span style="font-size: 18px; font-weight: 700;">${data.uptime}</span>
            </div>
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
                <strong>Last Maintenance:</strong><br>${data.lastMaintenance}
            </div>
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
                <strong>Next Maintenance:</strong><br>${data.nextMaintenance}
            </div>
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
                <strong>Total Downtime:</strong><br>${data.totalDowntime}
            </div>
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
                <strong>Breakdowns (30d):</strong><br><span style="font-size: 18px; font-weight: 700; color: ${data.breakdowns > 5 ? '#ef4444' : '#22c55e'};">${data.breakdowns}</span>
            </div>
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
                <strong>Maintenance Cost (MTD):</strong><br><span style="font-size: 16px; font-weight: 700;">${data.cost}</span>
            </div>
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
                <strong>Assigned Technician:</strong><br>${data.technician}
            </div>
        </div>
        <div style="background: ${data.notes.includes('CRITICAL') || data.notes.includes('URGENT') ? '#fee2e2' : '#f0fdf4'}; padding: 15px; border-radius: 8px; border-left: 4px solid ${data.notes.includes('CRITICAL') || data.notes.includes('URGENT') ? '#ef4444' : '#22c55e'};">
            <strong>Engineer's Notes:</strong><br>
            ${data.notes}
        </div>
        <div style="margin-top: 20px; display: flex; gap: 10px;">
            <button onclick="closeModal()" style="flex: 1; padding: 12px; background: #3b82f6; color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer;">Close</button>
            <button onclick="alert('Work order functionality would be here')" style="flex: 1; padding: 12px; background: #22c55e; color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer;">Create Work Order</button>
        </div>
    `;
    
    modal.style.display = 'block';
}

// Show Inventory Details
function showInventoryDetails(partName) {
    const modal = document.getElementById('detailModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.textContent = partName + ' - Inventory Details';
    
    modalBody.innerHTML = `
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px;">
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
                <strong>Part Name:</strong><br>${partName}
            </div>
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
                <strong>Part Number:</strong><br>PN-${Math.floor(Math.random() * 10000)}
            </div>
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
                <strong>Supplier:</strong><br>ABC Industrial Supplies
            </div>
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
                <strong>Lead Time:</strong><br>3-5 days
            </div>
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
                <strong>Unit Cost:</strong><br>RM ${(Math.random() * 1000 + 100).toFixed(2)}
            </div>
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
                <strong>Location:</strong><br>Warehouse A, Shelf ${Math.floor(Math.random() * 20) + 1}
            </div>
        </div>
        <div style="margin-top: 15px; background: #fee2e2; padding: 15px; border-radius: 8px; border-left: 4px solid #ef4444;">
            <strong>⚠️ Alert:</strong> Stock level below minimum threshold. Recommend immediate reorder.
        </div>
        <button onclick="closeModal()" style="margin-top: 15px; width: 100%; padding: 12px; background: #3b82f6; color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer;">Close</button>
    `;
    
    modal.style.display = 'block';
}

// Show Job Details
function showJobDetails(jobId) {
    const modal = document.getElementById('detailModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.textContent = jobId + ' - Job Details';
    
    modalBody.innerHTML = `
        <div style="background: #fef2f2; padding: 15px; border-radius: 8px; border-left: 4px solid #ef4444; margin-bottom: 15px;">
            <strong>⚠️ Status:</strong> OVERDUE - Immediate attention required
        </div>
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px;">
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
                <strong>Job ID:</strong><br>${jobId}
            </div>
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
                <strong>Priority:</strong><br><span style="color: #ef4444; font-weight: 700;">URGENT</span>
            </div>
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
                <strong>Created:</strong><br>Nov 8, 2025 10:30 AM
            </div>
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
                <strong>Due Date:</strong><br>Nov 9, 2025 (OVERDUE)
            </div>
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
                <strong>Estimated Time:</strong><br>8 hours
            </div>
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
                <strong>Time Spent:</strong><br>6 hours
            </div>
        </div>
        <div style="margin-top: 15px; background: #f8fafc; padding: 15px; border-radius: 8px;">
            <strong>Description:</strong><br>
            Motor replacement on Bottling Line #2. Old motor showing signs of bearing failure and excessive vibration. 
            Replace with new motor (Part #MOT-5500). Also inspect and replace drive belts if worn.
        </div>
        <div style="margin-top: 15px; background: #f8fafc; padding: 15px; border-radius: 8px;">
            <strong>Work Log:</strong><br>
            <ul style="margin: 5px 0; padding-left: 20px;">
                <li>10:45 AM - Disconnected old motor</li>
                <li>11:30 AM - Inspected mounting brackets - found cracks</li>
                <li>1:00 PM - Ordered replacement brackets (delayed)</li>
                <li>3:00 PM - Brackets arrived, installation in progress</li>
            </ul>
        </div>
        <button onclick="closeModal()" style="margin-top: 15px; width: 100%; padding: 12px; background: #3b82f6; color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer;">Close</button>
    `;
    
    modal.style.display = 'block';
}

// Show Problem Details
function showProblemDetails(equipment) {
    const modal = document.getElementById('detailModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.textContent = equipment + ' - Breakdown Analysis';
    
    modalBody.innerHTML = `
        <div style="background: #fee2e2; padding: 15px; border-radius: 8px; border-left: 4px solid #ef4444; margin-bottom: 15px;">
            <strong>🔴 Problem Area Identified:</strong> This equipment has the highest breakdown frequency
        </div>
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin-bottom: 15px;">
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
                <strong>Total Breakdowns (30d):</strong><br><span style="font-size: 24px; font-weight: 700; color: #ef4444;">8</span>
            </div>
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
                <strong>Total Downtime:</strong><br><span style="font-size: 24px; font-weight: 700;">45.8 hours</span>
            </div>
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
                <strong>Estimated Cost:</strong><br><span style="font-size: 24px; font-weight: 700;">RM 28,500</span>
            </div>
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
                <strong>Production Loss:</strong><br><span style="font-size: 24px; font-weight: 700;">3,200 units</span>
            </div>
        </div>
        <div style="background: #f8fafc; padding: 15px; border-radius: 8px; margin-bottom: 15px;">
            <strong>Root Causes Identified:</strong>
            <ol style="margin: 10px 0; padding-left: 20px;">
                <li>Worn motor bearings (60% of failures)</li>
                <li>Drive belt misalignment (25% of failures)</li>
                <li>Electrical issues (15% of failures)</li>
            </ol>
        </div>
        <div style="background: #d1fae5; padding: 15px; border-radius: 8px; border-left: 4px solid #22c55e;">
            <strong>✅ Recommended Actions:</strong>
            <ul style="margin: 10px 0; padding-left: 20px;">
                <li>Replace motor with heavy-duty model (Est. RM 12,000)</li>
                <li>Install vibration monitoring system (Est. RM 5,000)</li>
                <li>Schedule weekly inspections for next 2 months</li>
                <li>Consider equipment replacement if issues persist</li>
            </ul>
        </div>
        <button onclick="closeModal()" style="margin-top: 15px; width: 100%; padding: 12px; background: #3b82f6; color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer;">Close</button>
    `;
    
    modal.style.display = 'block';
}

// Show Worker Details
function showWorkerDetails(workerName) {
    const modal = document.getElementById('detailModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.textContent = workerName + ' - Performance Details';
    
    modalBody.innerHTML = `
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin-bottom: 15px;">
            <div style="background: #d1fae5; padding: 15px; border-radius: 8px;">
                <strong>Efficiency Rating:</strong><br><span style="font-size: 28px; font-weight: 700; color: #22c55e;">95%</span>
            </div>
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
                <strong>Jobs Completed (MTD):</strong><br><span style="font-size: 28px; font-weight: 700;">38</span>
            </div>
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
                <strong>Average Job Time:</strong><br>2.3 hours
            </div>
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px;">
                <strong>On-Time Completion:</strong><br>92%
            </div>
        </div>
        <div style="background: #f8fafc; padding: 15px; border-radius: 8px; margin-bottom: 15px;">
            <strong>Specializations:</strong><br>
            Mechanical Repairs, Motor Replacements, Conveyor Systems
        </div>
        <div style="background: #f8fafc; padding: 15px; border-radius: 8px; margin-bottom: 15px;">
            <strong>Recent Completed Jobs:</strong>
            <ul style="margin: 10px 0; padding-left: 20px;">
                <li>Mill #1 Bearing Replacement - 3.2 hrs (Nov 9)</li>
                <li>Conveyor B Alignment - 2.1 hrs (Nov 8)</li>
                <li>Pump Station #2 Maintenance - 1.8 hrs (Nov 7)</li>
            </ul>
        </div>
        <div style="background: #d1fae5; padding: 15px; border-radius: 8px; border-left: 4px solid #22c55e;">
            <strong>✅ Performance Notes:</strong> Excellent performance. Consistently meets deadlines. 
            Recommended for senior mechanic promotion consideration.
        </div>
        <button onclick="closeModal()" style="margin-top: 15px; width: 100%; padding: 12px; background: #3b82f6; color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer;">Close</button>
    `;
    
    modal.style.display = 'block';
}

// Close Modal
function closeModal() {
    document.getElementById('detailModal').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('detailModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// ===============================
// ALERT & FILTERING FUNCTIONS
// ===============================

// Order Part Function
function orderPart(partName) {
    alert(`🛒 Purchase Order Created!\n\nPart: ${partName}\nQuantity: 10 units\nSupplier: ABC Industrial Supplies\nExpected Delivery: 3-5 business days\n\nPO Number: PO-${Math.floor(Math.random() * 10000)}\n\nProcurement team will be notified.`);
}

// Filter Jobs
function filterJobs(status) {
    const jobs = document.querySelectorAll('.job-card');
    const tabs = document.querySelectorAll('.tab-btn');
    
    // Update active tab
    tabs.forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    
    // Filter jobs
    jobs.forEach(job => {
        if (status === 'all') {
            job.style.display = 'block';
        } else {
            if (job.getAttribute('data-status') === status) {
                job.style.display = 'block';
            } else {
                job.style.display = 'none';
            }
        }
    });
}

// Show Alert Panel
function showAlertPanel() {
    const alertPanel = document.getElementById('alertPanel');
    const alertContent = document.getElementById('alertPanelContent');
    
    alertContent.innerHTML = `
        <div style="background: #fee2e2; padding: 12px; border-radius: 8px; margin-bottom: 10px; border-left: 4px solid #ef4444;">
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="font-size: 24px;">🔴</span>
                <div style="flex: 1;">
                    <strong>CRITICAL: 2 Machines Down</strong><br>
                    <span style="font-size: 12px; color: #64748b;">Bottling Line #2 & Cooling System #3</span>
                </div>
            </div>
        </div>
        <div style="background: #fef3c7; padding: 12px; border-radius: 8px; margin-bottom: 10px; border-left: 4px solid #f59e0b;">
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="font-size: 24px;">⚠️</span>
                <div style="flex: 1;">
                    <strong>LOW STOCK: 5 Critical Parts</strong><br>
                    <span style="font-size: 12px; color: #64748b;">Conveyor belts, bearings, sensors</span>
                </div>
            </div>
        </div>
        <div style="background: #fee2e2; padding: 12px; border-radius: 8px; margin-bottom: 10px; border-left: 4px solid #ef4444;">
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="font-size: 24px;">⏰</span>
                <div style="flex: 1;">
                    <strong>OVERDUE: 3 Jobs Past Deadline</strong><br>
                    <span style="font-size: 12px; color: #64748b;">JOB-2401, JOB-2398, JOB-2395</span>
                </div>
            </div>
        </div>
        <div style="background: #fef3c7; padding: 12px; border-radius: 8px; margin-bottom: 10px; border-left: 4px solid #f59e0b;">
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="font-size: 24px;">💰</span>
                <div style="flex: 1;">
                    <strong>Budget Alert: Bottling Repair +25%</strong><br>
                    <span style="font-size: 12px; color: #64748b;">RM 28,500 vs RM 22,800 budgeted</span>
                </div>
            </div>
        </div>
    `;
    
    alertPanel.classList.add('show');
}

// Close Alert Panel
function closeAlertPanel() {
    document.getElementById('alertPanel').classList.remove('show');
}

// Auto-show alerts on load (after 3 seconds)
setTimeout(() => {
    showAlertPanel();
}, 3000);

// Auto-hide alerts after 10 seconds
setTimeout(() => {
    closeAlertPanel();
}, 13000);

// ===============================
// REAL-TIME UPDATES
// ===============================

// Simulate real-time updates
function simulateRealTimeUpdates() {
    setInterval(() => {
        // Update random KPI values slightly
        const kpiValues = document.querySelectorAll('.kpi-value');
        kpiValues.forEach(kpi => {
            if (kpi.textContent.includes('18/22')) {
                // Don't change machine count
                return;
            }
            if (kpi.textContent.includes('RM')) {
                // Slightly change cost
                const currentValue = parseFloat(kpi.textContent.replace('RM ', '').replace('K', ''));
                const newValue = (currentValue + (Math.random() - 0.5) * 0.5).toFixed(1);
                kpi.textContent = 'RM ' + newValue + 'K';
            }
        });
        
    }, 5000); // Update every 5 seconds
}

// Initialize real-time updates
simulateRealTimeUpdates();

// Console messages
console.log('%c🏭 Carlsberg Chief Engineer Dashboard - Maintenance Edition', 'color: #3b82f6; font-size: 18px; font-weight: bold;');
console.log('%c✅ Dashboard loaded successfully!', 'color: #10b981; font-size: 14px;');
console.log('%c🔧 Features: Machine Status, Inventory Tracking, Job Progress, Problem Areas, Work Logs, Downtime Stats, Cost Analysis', 'color: #64748b; font-size: 12px;');
console.log('%c⚡ Drill-down enabled - Click on any item for detailed view', 'color: #f59e0b; font-size: 12px;');
