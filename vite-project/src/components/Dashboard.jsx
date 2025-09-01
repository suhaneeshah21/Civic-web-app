import React from 'react';
import { AlertTriangle, Clock, CheckCircle, RotateCcw, TrendingUp, Users } from 'lucide-react';
import StatusCard from './StatusCard';
import RecentIssues from './RecentIssues';
import './styles/Dashboard.css';

const Dashboard = ({ issues, onViewIssues }) => {
  const getStatusCount = (status) =>
    issues.filter(issue => issue.status === status).length;

  const getPriorityCount = (priority) =>
    issues.filter(issue => issue.priority === priority).length;

  const statusCards = [
    {
      title: 'New Issues',
      count: getStatusCount('new'),
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      status: 'new'
    },
    {
      title: 'Pending',
      count: getStatusCount('pending'),
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200',
      status: 'pending'
    },
    {
      title: 'Completed',
      count: getStatusCount('completed'),
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      status: 'completed'
    },
    {
      title: 'Inverted',
      count: getStatusCount('inverted'),
      icon: RotateCcw,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      status: 'inverted'
    }
  ];

  const criticalIssues = getPriorityCount('critical');
  const totalIssues = issues.length;
  const completionRate = totalIssues > 0 ? Math.round((getStatusCount('completed') / totalIssues) * 100) : 0;

  return (
    <div className="dashboard">
      {/* Status Cards */}
      <div className="status-cards-grid">
        {statusCards.map((card, index) => (
          <div key={index} onClick={() => onViewIssues(card.status)}>
            <StatusCard
              title={card.title}
              count={card.count}
              icon={card.icon}
              color={card.color}
              bgColor={card.bgColor}
              borderColor={card.borderColor}
            />
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="summary-stats">
        <h3 className="summary-title">Summary Statistics</h3>
        <div className="stats-list">
          <div className="stat-item">
            <div className="stat-label">
              <TrendingUp className="stat-icon text-blue-600" />
              <span>Completion Rate</span>
            </div>
            <span className="stat-value">{completionRate}%</span>
          </div>
          
          <div className="stat-item">
            <div className="stat-label">
              <AlertTriangle className="stat-icon text-red-600" />
              <span>Critical Issues</span>
            </div>
            <span className="stat-value critical">{criticalIssues}</span>
          </div>

          <div className="stat-item">
            <div className="stat-label">
              <Users className="stat-icon text-gray-600" />
              <span>Total Issues</span>
            </div>
            <span className="stat-value">{totalIssues}</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="progress-section">
          <div className="progress-header">
            <span>Progress</span>
            <span>{completionRate}%</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${completionRate}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Recent Issues */}
      <RecentIssues issues={issues.slice(0, 5)} />
    </div>
  );
};

export default Dashboard;