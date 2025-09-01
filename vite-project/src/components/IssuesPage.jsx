import React, { useState, useMemo } from 'react';
import { ArrowLeft, Filter, Calendar, MapPin, Clock, AlertTriangle } from 'lucide-react';
import './styles/IssuesPage.css';

const IssuesPage = ({ 
  issues, 
  selectedStatus, 
  onBack, 
  onStatusUpdate,
  onViewDetail
}) => {
  const [deadlineFilter, setDeadlineFilter] = useState('all');
  const [zoneFilter, setZoneFilter] = useState('all');

  // Get unique zones from issues
  const zones = useMemo(() => {
    const uniqueZones = [...new Set(issues.map(issue => issue.location.zone))];
    return uniqueZones.sort();
  }, [issues]);

  // Filter issues based on status and filters
  const filteredIssues = useMemo(() => {
    let filtered = selectedStatus 
      ? issues.filter(issue => issue.status === selectedStatus)
      : issues;

    // Apply zone filter
    if (zoneFilter !== 'all') {
      filtered = filtered.filter(issue => issue.location.zone === zoneFilter);
    }

    // Apply deadline filter
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);

    switch (deadlineFilter) {
      case 'overdue':
        filtered = filtered.filter(issue => issue.deadline < now);
        break;
      case 'today':
        filtered = filtered.filter(issue => 
          issue.deadline >= today && issue.deadline < new Date(today.getTime() + 24 * 60 * 60 * 1000)
        );
        break;
      case 'week':
        filtered = filtered.filter(issue => issue.deadline <= weekFromNow);
        break;
    }

    return filtered.sort((a, b) => a.deadline.getTime() - b.deadline.getTime());
  }, [issues, selectedStatus, deadlineFilter, zoneFilter]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'new': return 'status-new';
      case 'pending': return 'status-pending';
      case 'completed': return 'status-completed';
      case 'inverted': return 'status-inverted';
      default: return 'status-default';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'critical': return 'priority-critical';
      case 'high': return 'priority-high';
      case 'medium': return 'priority-medium';
      case 'low': return 'priority-low';
      default: return 'priority-default';
    }
  };

  const isOverdue = (deadline) => deadline < new Date();

  const formatDeadline = (deadline) => {
    const now = new Date();
    const diffTime = deadline.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return `${Math.abs(diffDays)} days overdue`;
    } else if (diffDays === 0) {
      return 'Due today';
    } else if (diffDays === 1) {
      return 'Due tomorrow';
    } else {
      return `Due in ${diffDays} days`;
    }
  };

  return (
    <div className="issues-page">
      <header className="issues-header">
        <div className="issues-header-container">
          <div className="issues-header-content">
            <button onClick={onBack} className="back-button">
              <ArrowLeft className="back-icon" />
              Back to Dashboard
            </button>
            <h1 className="issues-title">
              {selectedStatus ? `${selectedStatus.charAt(0).toUpperCase() + selectedStatus.slice(1)} Issues` : 'All Issues'}
            </h1>
            <div className="issues-count">
              <span>{filteredIssues.length} issues</span>
            </div>
          </div>
        </div>
      </header>

      <main className="issues-main">
        {/* Filters */}
        <div className="filters-container">
          <div className="filters-header">
            <Filter className="filter-icon" />
            <h3 className="filters-title">Filters</h3>
          </div>
          
          <div className="filters-grid">
            {/* Deadline Filter */}
            <div className="filter-group">
              <label className="filter-label">
                <Calendar className="filter-label-icon" />
                Deadline
              </label>
              <select
                value={deadlineFilter}
                onChange={(e) => setDeadlineFilter(e.target.value)}
                className="filter-select"
              >
                <option value="all">All Deadlines</option>
                <option value="overdue">Overdue</option>
                <option value="today">Due Today</option>
                <option value="week">Due This Week</option>
              </select>
            </div>

            {/* Zone Filter */}
            <div className="filter-group">
              <label className="filter-label">
                <MapPin className="filter-label-icon" />
                Zone
              </label>
              <select
                value={zoneFilter}
                onChange={(e) => setZoneFilter(e.target.value)}
                className="filter-select"
              >
                <option value="all">All Zones</option>
                {zones.map(zone => (
                  <option key={zone} value={zone}>{zone}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Issues List */}
        <div className="issues-list-container">
          <div className="issues-list-header">
            <h3 className="issues-list-title">Issues List</h3>
          </div>

          {filteredIssues.length === 0 ? (
            <div className="no-issues">
              <AlertTriangle className="no-issues-icon" />
              <p className="no-issues-text">No issues found matching your filters.</p>
            </div>
          ) : (
            <div className="table-container">
              <table className="issues-table">
                <thead className="table-header">
                  <tr>
                    <th className="table-th">Report ID</th>
                    <th className="table-th">Issue</th>
                    <th className="table-th">Date</th>
                    <th className="table-th">Location</th>
                    <th className="table-th">Zone</th>
                    <th className="table-th">Deadline</th>
                    <th className="table-th">Priority</th>
                    <th className="table-th">Status</th>
                    <th className="table-th">Actions</th>
                  </tr>
                </thead>
                <tbody className="table-body">
                  {filteredIssues.map((issue) => (
                    <tr key={issue.id} className="table-row" onClick={() => onViewDetail(issue)}>
                      <td className="table-td report-id">
                        {issue.reportId}
                      </td>
                      <td className="table-td">
                        <div className="issue-info">
                          <div className="issue-title-cell">{issue.title}</div>
                          <div className="issue-category">{issue.category}</div>
                        </div>
                      </td>
                      <td className="table-td date-cell">
                        {issue.createdAt.toLocaleDateString()}
                      </td>
                      <td className="table-td location-cell">
                        {issue.location.address}
                      </td>
                      <td className="table-td zone-cell">
                        {issue.location.zone}
                      </td>
                      <td className="table-td deadline-cell">
                        <div className={`deadline-date ${isOverdue(issue.deadline) ? 'overdue' : ''}`}>
                          {issue.deadline.toLocaleDateString()}
                        </div>
                        <div className={`deadline-info ${isOverdue(issue.deadline) ? 'overdue' : ''}`}>
                          {formatDeadline(issue.deadline)}
                        </div>
                      </td>
                      <td className="table-td">
                        <span className={`priority-badge ${getPriorityColor(issue.priority)}`}>
                          {issue.priority}
                        </span>
                      </td>
                      <td className="table-td">
                        <span className={`status-badge ${getStatusColor(issue.status)}`}>
                          {issue.status}
                        </span>
                      </td>
                      <td className="table-td">
                        <select
                          value={issue.status}
                          onChange={(e) => onStatusUpdate(issue.id, e.target.value)}
                          onClick={(e) => e.stopPropagation()}
                          className="status-select"
                        >
                          <option value="new">New</option>
                          <option value="pending">Pending</option>
                          <option value="completed">Completed</option>
                          <option value="inverted">Inverted</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default IssuesPage;