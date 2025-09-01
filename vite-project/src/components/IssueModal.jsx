import React from 'react';
import { X, MapPin, Clock, User, AlertTriangle } from 'lucide-react';
import './styles/IssueModal.css';

const IssueModal = ({ issue, onClose, onStatusUpdate }) => {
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

  const handleStatusChange = (newStatus) => {
    onStatusUpdate(issue.id, newStatus);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2 className="modal-title">Issue Details</h2>
          <button onClick={onClose} className="close-button">
            <X className="close-icon" />
          </button>
        </div>

        <div className="modal-body">
          {/* Title and Status */}
          <div className="issue-header-section">
            <h3 className="issue-title-modal">{issue.title}</h3>
            <div className="badges-container">
              <span className={`status-badge ${getStatusColor(issue.status)}`}>
                {issue.status}
              </span>
              <span className={`priority-badge ${getPriorityColor(issue.priority)}`}>
                {issue.priority} priority
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="description-section">
            <h4 className="section-title">Description</h4>
            <p className="description-text">{issue.description}</p>
          </div>

          {/* Details Grid */}
          <div className="details-grid">
            <div className="details-column">
              <div className="detail-item">
                <MapPin className="detail-icon" />
                <div>
                  <p className="detail-label">Location</p>
                  <p className="detail-value">{issue.location.address}</p>
                </div>
              </div>

              <div className="detail-item">
                <User className="detail-icon" />
                <div>
                  <p className="detail-label">Reported by</p>
                  <p className="detail-value">{issue.reportedBy}</p>
                </div>
              </div>
            </div>

            <div className="details-column">
              <div className="detail-item">
                <Clock className="detail-icon" />
                <div>
                  <p className="detail-label">Created</p>
                  <p className="detail-value">{issue.createdAt.toLocaleDateString()}</p>
                </div>
              </div>

              <div className="detail-item">
                <AlertTriangle className="detail-icon" />
                <div>
                  <p className="detail-label">Category</p>
                  <p className="detail-value category-text">{issue.category}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Status Update Actions */}
          <div className="actions-section">
            <h4 className="section-title">Update Status</h4>
            <div className="status-buttons">
              {['new', 'pending', 'completed', 'inverted'].map((status) => (
                <button
                  key={status}
                  onClick={() => handleStatusChange(status)}
                  disabled={issue.status === status}
                  className={`status-button ${issue.status === status ? 'disabled' : ''}`}
                >
                  Mark as {status}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IssueModal;