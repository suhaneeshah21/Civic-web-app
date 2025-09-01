import React, { useState } from 'react';
import { MapPin, Navigation, ZoomIn, ZoomOut } from 'lucide-react';
import IssueModal from './IssueModal';
import './styles/DistrictMap.css';

const DistrictMap = ({ issues, onStatusUpdate }) => {
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [zoom, setZoom] = useState(1);

  const getMarkerColor = (status) => {
    switch (status) {
      case 'new': return 'marker-red';
      case 'pending': return 'marker-yellow';
      case 'completed': return 'marker-green';
      case 'inverted': return 'marker-purple';
      default: return 'marker-gray';
    }
  };

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 0.2, 2));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 0.2, 0.6));
  };

  return (
    <div className="district-map">
      <div className="map-header">
        <div className="map-header-content">
          <h3 className="map-title">District Map - Real-time Issues</h3>
          <div className="map-controls">
            <button onClick={handleZoomOut} className="zoom-button">
              <ZoomOut className="zoom-icon" />
            </button>
            <button onClick={handleZoomIn} className="zoom-button">
              <ZoomIn className="zoom-icon" />
            </button>
            <Navigation className="navigation-icon" />
          </div>
        </div>
      </div>

      <div className="map-container">
        {/* Mock District Map Background */}
        <div 
          className="map-background"
          style={{ transform: `scale(${zoom})`, transformOrigin: 'center' }}
        >
          {/* District boundaries and features */}
          <div className="district-boundary"></div>
          <div className="district-center"></div>
          
          {/* Roads */}
          <div className="road-vertical"></div>
          <div className="road-horizontal"></div>
          <div className="road-diagonal-1"></div>
          <div className="road-diagonal-2"></div>

          {/* Issue Markers */}
          {issues.map((issue) => (
            <div
              key={issue.id}
              className="marker-container"
              style={{
                left: `${issue.location.lat * 100}%`,
                top: `${issue.location.lng * 100}%`,
              }}
              onClick={() => setSelectedIssue(issue)}
            >
              <div className={`marker ${getMarkerColor(issue.status)}`}>
                <MapPin className="marker-icon" />
                {issue.priority === 'critical' && (
                  <div className="critical-indicator"></div>
                )}
              </div>
              <div className="marker-tooltip">
                {issue.title}
              </div>
            </div>
          ))}
        </div>

        {/* Map Legend */}
        <div className="map-legend">
          <h4 className="legend-title">Status Legend</h4>
          <div className="legend-items">
            {[
              { status: 'new', label: 'New Issues', color: 'legend-red' },
              { status: 'pending', label: 'In Progress', color: 'legend-yellow' },
              { status: 'completed', label: 'Resolved', color: 'legend-green' },
              { status: 'inverted', label: 'Inverted', color: 'legend-purple' }
            ].map(({ status, label, color }) => (
              <div key={status} className="legend-item">
                <div className={`legend-dot ${color}`}></div>
                <span className="legend-label">{label}</span>
                <span className="legend-count">
                  {issues.filter(issue => issue.status === status).length}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Real-time Indicator */}
        <div className="live-indicator-map">
          <div className="live-indicator-content">
            <div className="live-dot-map"></div>
            <span>Live</span>
          </div>
        </div>
      </div>

      {/* Issue Details Modal */}
      {selectedIssue && (
        <IssueModal
          issue={selectedIssue}
          onClose={() => setSelectedIssue(null)}
          onStatusUpdate={onStatusUpdate}
        />
      )}
    </div>
  );
};

export default DistrictMap;