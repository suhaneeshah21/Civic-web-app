import React, { useState } from 'react';
import { ArrowLeft, MapPin, Clock, User, Phone, Mail, Calendar, AlertTriangle, Camera, Volume2, UserPlus, Edit3 } from 'lucide-react';
import './styles/IssueDetailPage.css';

const IssueDetailPage = ({ 
  issue, 
  onBack, 
  onStatusUpdate,
  onAssign 
}) => {
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [assigneeName, setAssigneeName] = useState('');
  const [newStatus, setNewStatus] = useState(issue.status);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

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

  const handleAssign = () => {
    if (assigneeName.trim()) {
      onAssign(issue.id, assigneeName.trim());
      setAssigneeName('');
      setShowAssignModal(false);
    }
  };

  const handleStatusUpdate = () => {
    onStatusUpdate(issue.id, newStatus);
    setShowStatusModal(false);
  };

  const handlePlayAudio = () => {
    setIsPlayingAudio(true);
    // Simulate audio playback
    setTimeout(() => setIsPlayingAudio(false), 3000);
  };

  // Mock images for demonstration
  const mockImages = [
    'https://images.pexels.com/photos/1029604/pexels-photo-1029604.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=800'
  ];

  return (
    <div className="issue-detail-page">
      <header className="detail-header">
        <div className="detail-header-container">
          <div className="detail-header-content">
            <button onClick={onBack} className="back-button">
              <ArrowLeft className="back-icon" />
              Back to Issues
            </button>
            <h1 className="detail-title">
              Issue Details - {issue.reportId}
            </h1>
          </div>
        </div>
      </header>

      <main className="detail-main">
        <div className="detail-container">
          {/* Issue Header */}
          <div className="issue-header">
            <div className="issue-header-content">
              <div className="issue-header-info">
                <h2 className="issue-main-title">{issue.title}</h2>
                <div className="issue-badges">
                  <span className={`status-badge ${getStatusColor(issue.status)}`}>
                    {issue.status}
                  </span>
                  <span className={`priority-badge ${getPriorityColor(issue.priority)}`}>
                    {issue.priority} priority
                  </span>
                  <span className="category-badge">
                    {issue.category}
                  </span>
                </div>
              </div>
              <div className="report-id-section">
                <p className="report-id-label">Report ID</p>
                <p className="report-id-value">{issue.reportId}</p>
              </div>
            </div>
          </div>

          {/* Issue Content */}
          <div className="issue-content">
            {/* Location Information */}
            <div className="content-grid">
              <div className="content-section">
                <h3 className="section-title">
                  <MapPin className="section-icon" />
                  Location Details
                </h3>
                <div className="info-card">
                  <div className="info-item">
                    <p className="info-label">Address</p>
                    <p className="info-value">{issue.location.address}</p>
                  </div>
                  <div className="info-item">
                    <p className="info-label">Zone</p>
                    <p className="info-value">{issue.location.zone}</p>
                  </div>
                  <div className="info-item">
                    <p className="info-label">Coordinates</p>
                    <p className="info-value">
                      {(issue.location.lat * 100).toFixed(4)}°, {(issue.location.lng * 100).toFixed(4)}°
                    </p>
                  </div>
                </div>
              </div>

              <div className="content-section">
                <h3 className="section-title">
                  <Calendar className="section-icon" />
                  Timeline
                </h3>
                <div className="info-card">
                  <div className="info-item">
                    <p className="info-label">Reported</p>
                    <p className="info-value">{issue.createdAt.toLocaleDateString()}</p>
                  </div>
                  <div className="info-item">
                    <p className="info-label">Last Updated</p>
                    <p className="info-value">{issue.updatedAt.toLocaleDateString()}</p>
                  </div>
                  <div className="info-item">
                    <p className="info-label">Deadline</p>
                    <div className={`deadline-info ${isOverdue(issue.deadline) ? 'overdue' : ''}`}>
                      <p className="deadline-date">{issue.deadline.toLocaleDateString()}</p>
                      <p className="deadline-status">{formatDeadline(issue.deadline)}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Issue Photos */}
            <div className="photos-section">
              <h3 className="section-title">
                <Camera className="section-icon" />
                Issue Photos
              </h3>
              <div className="photos-grid">
                {mockImages.map((image, index) => (
                  <div key={index} className="photo-item">
                    <img
                      src={image}
                      alt={`Issue photo ${index + 1}`}
                      className="photo-image"
                    />
                    <div className="photo-overlay"></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="description-section">
              <h3 className="section-title">Description</h3>
              <div className="description-card">
                <p className="description-text">{issue.description}</p>
                
                {/* Audio Description */}
                {issue.audioDescription && (
                  <div className="audio-section">
                    <div className="audio-content">
                      <span className="audio-label">
                        <Volume2 className="audio-icon" />
                        Audio Description Available
                      </span>
                      <button
                        onClick={handlePlayAudio}
                        disabled={isPlayingAudio}
                        className={`audio-button ${isPlayingAudio ? 'playing' : ''}`}
                      >
                        {isPlayingAudio ? 'Playing...' : 'Play Audio'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Reporter Information */}
            <div className="reporter-section">
              <h3 className="section-title">
                <User className="section-icon" />
                Reporter Information
              </h3>
              <div className="reporter-card">
                <div className="reporter-grid">
                  <div className="reporter-item">
                    <p className="reporter-label">Name</p>
                    <p className="reporter-value">{issue.reportedBy}</p>
                  </div>
                  <div className="reporter-item">
                    <p className="reporter-label">
                      <Phone className="reporter-icon" />
                      Phone
                    </p>
                    <p className="reporter-value">{issue.reporterContact.phone}</p>
                  </div>
                  <div className="reporter-item">
                    <p className="reporter-label">
                      <Mail className="reporter-icon" />
                      Email
                    </p>
                    <p className="reporter-value">{issue.reporterContact.email}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Assignment Information */}
            {issue.assignedTo && (
              <div className="assignment-section">
                <h3 className="section-title">
                  <UserPlus className="section-icon" />
                  Assignment
                </h3>
                <div className="assignment-card">
                  <p className="assignment-text">
                    <span className="assignment-label">Assigned to:</span> {issue.assignedTo}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="actions-footer">
            <div className="actions-container">
              <button
                onClick={() => setShowAssignModal(true)}
                className="action-button primary"
              >
                <UserPlus className="action-icon" />
                {issue.assignedTo ? 'Reassign Issue' : 'Assign Issue'}
              </button>
              <button
                onClick={() => setShowStatusModal(true)}
                className="action-button secondary"
              >
                <Edit3 className="action-icon" />
                Update Status
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Assign Modal */}
      {showAssignModal && (
        <div className="modal-overlay">
          <div className="modal-dialog">
            <div className="modal-content-small">
              <h3 className="modal-title-small">Assign Issue</h3>
              <div className="modal-form">
                <div className="form-group">
                  <label className="form-label">
                    Assign to
                  </label>
                  <input
                    type="text"
                    value={assigneeName}
                    onChange={(e) => setAssigneeName(e.target.value)}
                    placeholder="Enter name or team"
                    className="form-input"
                  />
                </div>
                <div className="form-actions">
                  <button
                    onClick={handleAssign}
                    disabled={!assigneeName.trim()}
                    className="form-button primary"
                  >
                    Assign
                  </button>
                  <button
                    onClick={() => setShowAssignModal(false)}
                    className="form-button secondary"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Status Update Modal */}
      {showStatusModal && (
        <div className="modal-overlay">
          <div className="modal-dialog">
            <div className="modal-content-small">
              <h3 className="modal-title-small">Update Status</h3>
              <div className="modal-form">
                <div className="form-group">
                  <label className="form-label">
                    New Status
                  </label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value)}
                    className="form-select"
                  >
                    <option value="new">New</option>
                    <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                    <option value="inverted">Inverted</option>
                  </select>
                </div>
                <div className="form-actions">
                  <button
                    onClick={handleStatusUpdate}
                    className="form-button primary"
                  >
                    Update
                  </button>
                  <button
                    onClick={() => setShowStatusModal(false)}
                    className="form-button secondary"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default IssueDetailPage;