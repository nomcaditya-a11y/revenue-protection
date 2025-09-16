// PKG Monitoring Dashboard JavaScript
class PKGDashboard {
    constructor() {
        this.currentPKG = 'hiprint';
        this.data = {
            "hiprint": {
                "mainAbstract": [
                    {
                        "region": "Ambikapur Region",
                        "circle": "Zone A North",
                        "connInList": 450,
                        "connChecking": 398,
                        "category": "Urban",
                        "irregNotFound": 12,
                        "irregFound": 38,
                        "mp": 8,
                        "misuseUnit": 15,
                        "misuseDemand": 2.5,
                        "misuseRecovery": 1.8,
                        "theftDirect": 5,
                        "theftByPass": 3,
                        "theftResistance": 2,
                        "theftCoverOpen": 1,
                        "theftOther": 4,
                        "theftUnit": 18,
                        "theftDemand": 4.2,
                        "theftRecovery": 3.1,
                        "totalDemand": 6.7,
                        "totalRecovery": 4.9,
                        "balance": 1.8
                    },
                    {
                        "region": "Ambikapur Region",
                        "circle": "Zone A South",
                        "connInList": 380,
                        "connChecking": 342,
                        "category": "Urban",
                        "irregNotFound": 9,
                        "irregFound": 29,
                        "mp": 6,
                        "misuseUnit": 12,
                        "misuseDemand": 2.1,
                        "misuseRecovery": 1.5,
                        "theftDirect": 4,
                        "theftByPass": 2,
                        "theftResistance": 1,
                        "theftCoverOpen": 2,
                        "theftOther": 3,
                        "theftUnit": 14,
                        "theftDemand": 3.8,
                        "theftRecovery": 2.9,
                        "totalDemand": 5.9,
                        "totalRecovery": 4.4,
                        "balance": 1.5
                    },
                    {
                        "region": "Bilaspur Region",
                        "circle": "Zone B East",
                        "connInList": 325,
                        "connChecking": 301,
                        "category": "Semi-Urban",
                        "irregNotFound": 8,
                        "irregFound": 24,
                        "mp": 6,
                        "misuseUnit": 11,
                        "misuseDemand": 1.9,
                        "misuseRecovery": 1.3,
                        "theftDirect": 3,
                        "theftByPass": 2,
                        "theftResistance": 1,
                        "theftCoverOpen": 2,
                        "theftOther": 3,
                        "theftUnit": 12,
                        "theftDemand": 2.8,
                        "theftRecovery": 2.2,
                        "totalDemand": 4.7,
                        "totalRecovery": 3.5,
                        "balance": 1.2
                    },
                    {
                        "region": "Bilaspur Region",
                        "circle": "Zone B West",
                        "connInList": 290,
                        "connChecking": 268,
                        "category": "Semi-Urban",
                        "irregNotFound": 7,
                        "irregFound": 21,
                        "mp": 5,
                        "misuseUnit": 9,
                        "misuseDemand": 1.6,
                        "misuseRecovery": 1.1,
                        "theftDirect": 2,
                        "theftByPass": 1,
                        "theftResistance": 2,
                        "theftCoverOpen": 1,
                        "theftOther": 2,
                        "theftUnit": 10,
                        "theftDemand": 2.4,
                        "theftRecovery": 1.9,
                        "totalDemand": 4.0,
                        "totalRecovery": 3.0,
                        "balance": 1.0
                    }
                ],
                "reportSubmission": [
                    {
                        "sNo": 1,
                        "regionName": "Ambikapur Region",
                        "reportType": "First Report",
                        "dateTime": "2025-09-12 14:30",
                        "uploadCount": 2,
                        "downloadCount": 5
                    },
                    {
                        "sNo": 2,
                        "regionName": "Bilaspur Region",
                        "reportType": "Second Report",
                        "dateTime": "2025-09-12 15:45",
                        "uploadCount": 1,
                        "downloadCount": 3
                    },
                    {
                        "sNo": 3,
                        "regionName": "Raigarh Region",
                        "reportType": "Third Report",
                        "dateTime": "2025-09-13 09:15",
                        "uploadCount": 3,
                        "downloadCount": 2
                    },
                    {
                        "sNo": 4,
                        "regionName": "Durg Region",
                        "reportType": "Fourth Report",
                        "dateTime": "2025-09-13 11:20",
                        "uploadCount": 1,
                        "downloadCount": 4
                    }
                ],
                "reportScreening": [
                    {
                        "sNo": 1,
                        "regionName": "Ambikapur Region",
                        "reportType": "First Report",
                        "dateTime": "2025-09-12 16:30",
                        "uploadCount": 1,
                        "downloadCount": 8
                    },
                    {
                        "sNo": 2,
                        "regionName": "Bilaspur Region",
                        "reportType": "Second Report",
                        "dateTime": "2025-09-12 17:45",
                        "uploadCount": 2,
                        "downloadCount": 6
                    },
                    {
                        "sNo": 3,
                        "regionName": "Raigarh Region",
                        "reportType": "Third Report",
                        "dateTime": "2025-09-13 10:15",
                        "uploadCount": 1,
                        "downloadCount": 4
                    },
                    {
                        "sNo": 4,
                        "regionName": "Durg Region",
                        "reportType": "Fourth Report",
                        "dateTime": "2025-09-13 12:20",
                        "uploadCount": 3,
                        "downloadCount": 7
                    }
                ],
                "caseBooked": [
                    {
                        "sNo": 1,
                        "regionName": "Ambikapur Region",
                        "reportType": "First Report",
                        "dateTime": "2025-09-13 09:30",
                        "uploadCount": 2,
                        "downloadCount": 3
                    },
                    {
                        "sNo": 2,
                        "regionName": "Bilaspur Region",
                        "reportType": "Second Report",
                        "dateTime": "2025-09-13 10:45",
                        "uploadCount": 1,
                        "downloadCount": 2
                    },
                    {
                        "sNo": 3,
                        "regionName": "Raigarh Region",
                        "reportType": "Third Report",
                        "dateTime": "2025-09-13 13:15",
                        "uploadCount": 3,
                        "downloadCount": 5
                    },
                    {
                        "sNo": 4,
                        "regionName": "Durg Region",
                        "reportType": "Fourth Report",
                        "dateTime": "2025-09-13 14:20",
                        "uploadCount": 2,
                        "downloadCount": 1
                    }
                ]
            },
            "genus": {
                "mainAbstract": [
                    {
                        "region": "Korba Region",
                        "circle": "Zone X Mining",
                        "connInList": 380,
                        "connChecking": 365,
                        "category": "Industrial",
                        "irregNotFound": 10,
                        "irregFound": 28,
                        "mp": 7,
                        "misuseUnit": 13,
                        "misuseDemand": 2.2,
                        "misuseRecovery": 1.6,
                        "theftDirect": 4,
                        "theftByPass": 2,
                        "theftResistance": 3,
                        "theftCoverOpen": 1,
                        "theftOther": 3,
                        "theftUnit": 14,
                        "theftDemand": 3.5,
                        "theftRecovery": 2.8,
                        "totalDemand": 5.7,
                        "totalRecovery": 4.4,
                        "balance": 1.3
                    },
                    {
                        "region": "Korba Region",
                        "circle": "Zone X Urban",
                        "connInList": 340,
                        "connChecking": 322,
                        "category": "Urban",
                        "irregNotFound": 8,
                        "irregFound": 25,
                        "mp": 6,
                        "misuseUnit": 11,
                        "misuseDemand": 1.9,
                        "misuseRecovery": 1.4,
                        "theftDirect": 3,
                        "theftByPass": 1,
                        "theftResistance": 2,
                        "theftCoverOpen": 1,
                        "theftOther": 2,
                        "theftUnit": 11,
                        "theftDemand": 2.8,
                        "theftRecovery": 2.2,
                        "totalDemand": 4.7,
                        "totalRecovery": 3.6,
                        "balance": 1.1
                    },
                    {
                        "region": "Jagdalpur Region",
                        "circle": "Zone Z Tribal",
                        "connInList": 295,
                        "connChecking": 278,
                        "category": "Tribal",
                        "irregNotFound": 18,
                        "irregFound": 22,
                        "mp": 5,
                        "misuseUnit": 10,
                        "misuseDemand": 1.4,
                        "misuseRecovery": 0.9,
                        "theftDirect": 3,
                        "theftByPass": 1,
                        "theftResistance": 2,
                        "theftCoverOpen": 0,
                        "theftOther": 2,
                        "theftUnit": 7,
                        "theftDemand": 1.6,
                        "theftRecovery": 1.2,
                        "totalDemand": 3.0,
                        "totalRecovery": 2.1,
                        "balance": 0.9
                    },
                    {
                        "region": "Jagdalpur Region",
                        "circle": "Zone Z Forest",
                        "connInList": 185,
                        "connChecking": 168,
                        "category": "Remote",
                        "irregNotFound": 12,
                        "irregFound": 15,
                        "mp": 3,
                        "misuseUnit": 6,
                        "misuseDemand": 0.8,
                        "misuseRecovery": 0.5,
                        "theftDirect": 1,
                        "theftByPass": 0,
                        "theftResistance": 1,
                        "theftCoverOpen": 0,
                        "theftOther": 1,
                        "theftUnit": 4,
                        "theftDemand": 0.9,
                        "theftRecovery": 0.7,
                        "totalDemand": 1.7,
                        "totalRecovery": 1.2,
                        "balance": 0.5
                    }
                ],
                "reportSubmission": [
                    {
                        "sNo": 1,
                        "regionName": "Korba Region",
                        "reportType": "Initial Report",
                        "dateTime": "2025-09-11 13:30",
                        "uploadCount": 4,
                        "downloadCount": 2
                    },
                    {
                        "sNo": 2,
                        "regionName": "Jagdalpur Region",
                        "reportType": "Follow-up Report",
                        "dateTime": "2025-09-12 10:45",
                        "uploadCount": 2,
                        "downloadCount": 6
                    },
                    {
                        "sNo": 3,
                        "regionName": "Rajnandgaon Region",
                        "reportType": "Final Report",
                        "dateTime": "2025-09-12 16:15",
                        "uploadCount": 3,
                        "downloadCount": 4
                    },
                    {
                        "sNo": 4,
                        "regionName": "Korba Region",
                        "reportType": "Supplementary Report",
                        "dateTime": "2025-09-13 08:20",
                        "uploadCount": 1,
                        "downloadCount": 3
                    }
                ],
                "reportScreening": [
                    {
                        "sNo": 1,
                        "regionName": "Korba Region",
                        "reportType": "Initial Report",
                        "dateTime": "2025-09-11 15:30",
                        "uploadCount": 2,
                        "downloadCount": 5
                    },
                    {
                        "sNo": 2,
                        "regionName": "Jagdalpur Region",
                        "reportType": "Follow-up Report",
                        "dateTime": "2025-09-12 12:45",
                        "uploadCount": 1,
                        "downloadCount": 4
                    },
                    {
                        "sNo": 3,
                        "regionName": "Rajnandgaon Region",
                        "reportType": "Final Report",
                        "dateTime": "2025-09-12 18:15",
                        "uploadCount": 3,
                        "downloadCount": 2
                    },
                    {
                        "sNo": 4,
                        "regionName": "Korba Region",
                        "reportType": "Supplementary Report",
                        "dateTime": "2025-09-13 10:20",
                        "uploadCount": 1,
                        "downloadCount": 7
                    }
                ],
                "caseBooked": [
                    {
                        "sNo": 1,
                        "regionName": "Korba Region",
                        "reportType": "Initial Report",
                        "dateTime": "2025-09-12 11:30",
                        "uploadCount": 1,
                        "downloadCount": 4
                    },
                    {
                        "sNo": 2,
                        "regionName": "Jagdalpur Region",
                        "reportType": "Follow-up Report",
                        "dateTime": "2025-09-12 14:45",
                        "uploadCount": 2,
                        "downloadCount": 3
                    },
                    {
                        "sNo": 3,
                        "regionName": "Rajnandgaon Region",
                        "reportType": "Final Report",
                        "dateTime": "2025-09-13 09:15",
                        "uploadCount": 1,
                        "downloadCount": 2
                    },
                    {
                        "sNo": 4,
                        "regionName": "Korba Region",
                        "reportType": "Supplementary Report",
                        "dateTime": "2025-09-13 15:20",
                        "uploadCount": 3,
                        "downloadCount": 1
                    }
                ]
            }
        };

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadData();
    }

    setupEventListeners() {
        // PKG select dropdown - using direct event handler
        const pkgSelect = document.getElementById('pkgSelect');
        if (pkgSelect) {
            pkgSelect.onchange = (e) => {
                this.switchPKG(e.target.value);
            };
        }

        // User button - using direct event handler
        const userBtn = document.getElementById('userBtn');
        if (userBtn) {
            userBtn.onclick = () => {
                alert('User profile access (login-less testing mode activated)');
            };
        }

        // Action icons - using event delegation with direct handler
        document.onclick = (e) => {
            if (e.target && e.target.classList.contains('action-icon')) {
                const action = e.target.getAttribute('data-action');
                const table = e.target.getAttribute('data-table');
                const rowIndex = parseInt(e.target.getAttribute('data-row'));
                
                if (action === 'upload') {
                    this.handleUpload(table, rowIndex);
                } else if (action === 'download') {
                    this.handleDownload(table, rowIndex);
                }
            }
            
            // Modal close functionality
            if (e.target && e.target.id === 'modalClose') {
                document.getElementById('successModal').classList.add('hidden');
            }
            if (e.target && e.target.id === 'successModal') {
                document.getElementById('successModal').classList.add('hidden');
            }
        };
    }

    switchPKG(pkgName) {
        if (pkgName === this.currentPKG) return;
        
        this.currentPKG = pkgName;
        this.loadData();
        
        // Show confirmation
        alert(`Successfully switched to ${pkgName.toUpperCase()} PKG`);
    }

    loadData() {
        const currentData = this.data[this.currentPKG];
        
        if (currentData) {
            this.populateMainAbstract(currentData.mainAbstract);
            this.populateStatusTable('reportSubmissionBody', currentData.reportSubmission, 'reportSubmission');
            this.populateStatusTable('reportScreeningBody', currentData.reportScreening, 'reportScreening');
            this.populateStatusTable('caseBookedBody', currentData.caseBooked, 'caseBooked');
            this.updateTableTitles();
        }
    }

    updateTableTitles() {
        // Update table titles based on current PKG if needed
    }

    populateMainAbstract(data) {
        const tbody = document.getElementById('mainAbstractBody');
        if (!tbody) return;
        
        tbody.innerHTML = '';

        data.forEach(row => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${row.region}</td>
                <td>${row.circle}</td>
                <td>${row.connInList}</td>
                <td>${row.connChecking}</td>
                <td>${row.category}</td>
                <td>${row.irregNotFound}</td>
                <td>${row.irregFound}</td>
                <td>${row.mp}</td>
                <td>${row.misuseUnit}</td>
                <td class="amount">${row.misuseDemand.toFixed(1)}</td>
                <td class="amount">${row.misuseRecovery.toFixed(1)}</td>
                <td>${row.theftDirect}</td>
                <td>${row.theftByPass}</td>
                <td>${row.theftResistance}</td>
                <td>${row.theftCoverOpen}</td>
                <td>${row.theftOther}</td>
                <td>${row.theftUnit}</td>
                <td class="amount">${row.theftDemand.toFixed(1)}</td>
                <td class="amount">${row.theftRecovery.toFixed(1)}</td>
                <td class="amount">${row.totalDemand.toFixed(1)}</td>
                <td class="amount">${row.totalRecovery.toFixed(1)}</td>
                <td class="amount ${row.balance > 0 ? 'positive-amount' : 'negative-amount'}">${row.balance.toFixed(1)}</td>
            `;
            tbody.appendChild(tr);
        });
    }

    populateStatusTable(bodyId, data, tableName) {
        const tbody = document.getElementById(bodyId);
        if (!tbody) return;
        
        tbody.innerHTML = '';

        data.forEach((row, index) => {
            const tr = document.createElement('tr');
            const reportTypeClass = this.getReportTypeClass(row.reportType, index);
            const actionIcons = this.getActionIcons(tableName, index);
            const fileCountDisplay = this.getFileCountDisplay(row.uploadCount, row.downloadCount);
            
            tr.innerHTML = `
                <td>${row.sNo}</td>
                <td>${row.regionName}</td>
                <td><span class="report-type ${reportTypeClass}">${row.reportType}</span></td>
                <td>${actionIcons}</td>
                <td>${fileCountDisplay}</td>
                <td>${this.formatDateTime(row.dateTime)}</td>
            `;
            tbody.appendChild(tr);
        });
    }

    getActionIcons(tableName, rowIndex) {
        let icons = '';
        
        // For Genus: Report Submission shows upload + download
        if (this.currentPKG === 'genus' && (tableName === 'reportSubmission' || tableName === 'caseBooked' || tableName === 'reportScreening')) {
            icons = `<div class="action-icons">
                <span class="action-icon upload-icon" data-action="upload" data-table="${tableName}" data-row="${rowIndex}" title="Upload File">↑</span>
                <span class="action-icon download-icon" data-action="download" data-table="${tableName}" data-row="${rowIndex}" title="Download File">↓</span>
            </div>`;
        }
        // For Hiprint: Case Booked and Report Screening show upload + download
        else if (this.currentPKG === 'hiprint' && (tableName === 'reportSubmission' || tableName === 'caseBooked' || tableName === 'reportScreening')) {
            icons = `<div class="action-icons">
                <span class="action-icon upload-icon" data-action="upload" data-table="${tableName}" data-row="${rowIndex}" title="Upload File">↑</span>
                <span class="action-icon download-icon" data-action="download" data-table="${tableName}" data-row="${rowIndex}" title="Download File">↓</span>
            </div>`;
        }
        // All other cases: show only download icon
        else {
            icons = `<div class="action-icons">
                <span class="action-icon download-icon" data-action="download" data-table="${tableName}" data-row="${rowIndex}" title="Download File">↓</span>
            </div>`;
        }
        
        return icons;
    }

    getFileCountDisplay(uploadCount, downloadCount) {
        return `<div class="file-count">
            <div class="upload-count">↑ ${uploadCount}</div>
            <div class="download-count">↓ ${downloadCount}</div>
        </div>`;
    }

    getReportTypeClass(reportType, index) {
        const classes = ['report-type-1', 'report-type-2', 'report-type-3', 'report-type-4'];
        return classes[index % classes.length];
    }

    formatDateTime(dateTime) {
        const date = new Date(dateTime);
        return date.toLocaleString('en-IN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    handleUpload(tableName, rowIndex) {
        const currentData = this.data[this.currentPKG][tableName];
        if (currentData && currentData[rowIndex]) {
            currentData[rowIndex].uploadCount += 1;
            currentData[rowIndex].dateTime = this.getCurrentDateTime();
            
            const regionName = currentData[rowIndex].regionName;
            const message = `File uploaded successfully!\n\nRegion: ${regionName}\nTable: ${this.getTableDisplayName(tableName)}\nFiles: ↑${currentData[rowIndex].uploadCount} ↓${currentData[rowIndex].downloadCount}\nDateTime: ${currentData[rowIndex].dateTime}`;
            
            // Re-populate the table to show updated counts and datetime
            this.populateStatusTable(tableName + 'Body', currentData, tableName);
            
            // Show success message
            alert(message);
        }
    }

    handleDownload(tableName, rowIndex) {
        const currentData = this.data[this.currentPKG][tableName];
        if (currentData && currentData[rowIndex]) {
            currentData[rowIndex].downloadCount += 1;
            
            const regionName = currentData[rowIndex].regionName;
            const message = `File downloaded successfully!\n\nRegion: ${regionName}\nTable: ${this.getTableDisplayName(tableName)}\nFiles: ↑${currentData[rowIndex].uploadCount} ↓${currentData[rowIndex].downloadCount}`;
            
            // Re-populate the table to show updated counts
            this.populateStatusTable(tableName + 'Body', currentData, tableName);
            
            // Show success message
            alert(message);
        }
    }

    getTableDisplayName(tableName) {
        const displayNames = {
            'reportSubmission': 'Report Submission',
            'reportScreening': 'Report Screening - CSPDCL',
            'caseBooked': 'Case Booked by CSPDCL'
        };
        return displayNames[tableName] || tableName;
    }

    getCurrentDateTime() {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        
        return `${year}-${month}-${day} ${hours}:${minutes}`;
    }
}

// Initialize the dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.pkgDashboard = new PKGDashboard();
});