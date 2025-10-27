import React from 'react'
import './StatCard.css'

export default function StatCard({ iconClass, label, value = 0, colorClass = '' , onClick}) {
  return (
    <div className="stat-card" onClick={onClick}>
      <div className={`stat-icon ${colorClass}`}><i className={`fas ${iconClass}`}></i></div>
      <div className="stat-info">
        <h3>{value}</h3>
        <p>{label}</p>
      </div>
    </div>
  )
}
