import React from 'react';
import { Clock, MapPin, AlertCircle } from 'lucide-react';
import './styles/RecentIssues.css';

const RecentIssues = ({ issues }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'new': return 'status-new';
      case 'pending': return 'status-pending';
      case 'completed': return 'status-completed';
      case 'inverted': return 'status-inverted';
      default: return 'status-default';
    }
  };

  const getPriorityIcon = (priority) => {
    if (priority === 'critical' || priority === 'high') {
      return <AlertCircle className="priority-icon" />;
    }
    return null;
  };

  return (
    <div className="recent-issues">
      <h3 className="recent-issues-title">Recent Issues</h3>
      <div className="issues-list">
        {issues.map((issue) => (
          <div key={issue.id} className="issue-item">
            <div className="issue-content">
              <div className="issue-header">
                {getPriorityIcon(issue.priority)}
                <h4 className="issue-title">
                  {issue.title}
                </h4>
              </div>
              <div className="issue-meta">
                <div className="meta-item">
                  <MapPin className="meta-icon" />
                  {issue.location.address}
                </div>
                <div className="meta-item">
                  <Clock className="meta-icon" />
                  {issue.createdAt.toLocaleDateString()}
                </div>
              </div>
            </div>
            <span className={`status-badge ${getStatusColor(issue.status)}`}>
              {issue.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentIssues;