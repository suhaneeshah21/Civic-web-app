import React from 'react';
import './styles/StatusCard.css';

const StatusCard = ({
  title,
  count,
  icon: Icon,
  color,
  bgColor,
  borderColor
}) => {
  return (
    <div className={`status-card ${bgColor} ${borderColor}`}>
      <div className="status-card-content">
        <div className="status-card-info">
          <p className="status-card-title">{title}</p>
          <p className="status-card-count">{count}</p>
        </div>
        <Icon className={`status-card-icon ${color}`} />
      </div>
    </div>
  );
};

export default StatusCard;