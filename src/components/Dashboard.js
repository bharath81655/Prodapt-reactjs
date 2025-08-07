import React from 'react';

function Dashboard() {
  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '40px 20px',
      minHeight: '100vh',
      backgroundColor: '#f0f4f8',
      fontFamily: 'Arial, sans-serif'
    },
    header: {
      marginBottom: '30px',
      textAlign: 'center'
    },
    heading: {
      fontSize: '32px',
      color: '#333',
      marginBottom: '10px'
    },
    subheading: {
      fontSize: '16px',
      color: '#666'
    },
    statsContainer: {
      display: 'flex',
      gap: '20px',
      marginBottom: '30px',
      flexWrap: 'wrap',
      justifyContent: 'center'
    },
    statCard: {
      backgroundColor: '#fff',
      padding: '20px 30px',
      borderRadius: '10px',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
      minWidth: '180px',
      textAlign: 'center'
    },
    statValue: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#4CAF50'
    },
    statLabel: {
      fontSize: '14px',
      color: '#666'
    },
    actionsContainer: {
      display: 'flex',
      gap: '15px',
      flexWrap: 'wrap',
      justifyContent: 'center'
    },
    button: {
      padding: '10px 20px',
      backgroundColor: '#1976d2',
      color: '#fff',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      transition: 'background-color 0.3s ease'
    }
  };

  const handleClick = (action) => {
    alert(`You clicked: ${action}`);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.heading}>👋 Welcome to the Dashboard</h1>
        <p style={styles.subheading}>Manage your stats, users, and content all in one place.</p>
      </div>

      <div style={styles.statsContainer}>
        <div style={styles.statCard}>
          <div style={styles.statValue}>1,024</div>
          <div style={styles.statLabel}>Users</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>512</div>
          <div style={styles.statLabel}>Posts</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>76%</div>
          <div style={styles.statLabel}>Engagement</div>
        </div>
      </div>

      <div style={styles.actionsContainer}>
        <button style={styles.button} onClick={() => handleClick("Add User")}>Add User</button>
        <button style={styles.button} onClick={() => handleClick("View Reports")}>View Reports</button>
        <button style={styles.button} onClick={() => handleClick("Settings")}>Settings</button>
      </div>
    </div>
  );
}

export default Dashboard;

