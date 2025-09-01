import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import DistrictMap from './components/DistrictMap';
import IssuesPage from './components/IssuesPage';
import IssueDetailPage from './components/IssueDetailPage';
import { generateMockIssues } from './utils/mockData';
import './styles/App.css';

function App() {
  const [issues, setIssues] = useState([]);
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [selectedIssue, setSelectedIssue] = useState(null);

  useEffect(() => {
    // Initialize with mock data
    setIssues(generateMockIssues());

    // Simulate real-time updates
    const interval = setInterval(() => {
      setIssues(currentIssues => {
        const updatedIssues = [...currentIssues];
        // Randomly update some issue statuses
        const randomIndex = Math.floor(Math.random() * updatedIssues.length);
        const statuses = ['new', 'pending', 'completed', 'inverted'];
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        
        if (updatedIssues[randomIndex]) {
          updatedIssues[randomIndex] = {
            ...updatedIssues[randomIndex],
            status: randomStatus,
            updatedAt: new Date()
          };
        }
        
        return updatedIssues;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleStatusUpdate = (issueId, newStatus) => {
    setIssues(currentIssues =>
      currentIssues.map(issue =>
        issue.id === issueId
          ? { ...issue, status: newStatus, updatedAt: new Date() }
          : issue
      )
    );
  };

  const handleViewIssues = (status) => {
    setSelectedStatus(status);
    setCurrentView('issues');
  };

  const handleViewIssueDetail = (issue) => {
    setSelectedIssue(issue);
    setCurrentView('issue-detail');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
    setSelectedStatus(null);
    setSelectedIssue(null);
  };

  const handleBackToIssues = () => {
    setCurrentView('issues');
    setSelectedIssue(null);
  };

  const handleAssignIssue = (issueId, assignedTo) => {
    setIssues(currentIssues =>
      currentIssues.map(issue =>
        issue.id === issueId
          ? { ...issue, assignedTo, updatedAt: new Date() }
          : issue
      )
    );
  };

  if (currentView === 'issue-detail' && selectedIssue) {
    return (
      <IssueDetailPage
        issue={selectedIssue}
        onBack={handleBackToIssues}
        onStatusUpdate={handleStatusUpdate}
        onAssign={handleAssignIssue}
      />
    );
  }

  if (currentView === 'issues') {
    return (
      <IssuesPage
        issues={issues}
        selectedStatus={selectedStatus}
        onBack={handleBackToDashboard}
        onStatusUpdate={handleStatusUpdate}
        onViewDetail={handleViewIssueDetail}
      />
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-container">
          <div className="header-content">
            <div className="logo-section">
              <div className="logo">
                <span>CI</span>
              </div>
              <h1 className="app-title">
                Civic Issues Dashboard
              </h1>
            </div>
            <div className="live-indicator">
              <div className="live-dot"></div>
              <span>Live Updates</span>
            </div>
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="content-grid">
          <div className="dashboard-section">
            <Dashboard issues={issues} onViewIssues={handleViewIssues} />
          </div>
          <div className="map-section">
            <DistrictMap issues={issues} onStatusUpdate={handleStatusUpdate} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;