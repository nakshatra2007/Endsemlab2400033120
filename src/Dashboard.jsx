import React, { Component } from "react";
import "./Dashboard.css";

class Dashboard extends Component {
  render() {
    return (
      <div className="layout">

        {/* Sidebar */}
        <div className="sidebar">
          <h2>Menu</h2>
          <ul>
            <li>Courses</li>
            <li>Marks</li>
            <li>Notifications</li>
            <li>Profile</li>
          </ul>
        </div>

        {/* Main content area */}
        <div className="main">

          {/* Top bar */}
          <div className="topbar">
            <h1>Student Dashboard</h1>
          </div>

          {/* Cards */}
          <div className="cards">
            <div className="card">Total Courses: 6</div>
            <div className="card">Average Marks: 82%</div>
            <div className="card">New Notifications: 3</div>
          </div>

          {/* Recent Activities */}
          <div className="section">
            <h2>Recent Activities</h2>
            <ul>
              <li>Assignment submitted</li>
              <li>New grade added</li>
              <li>Course announcement posted</li>
            </ul>
          </div>

        </div>
      </div>
    );
  }
}

export default Dashboard;
