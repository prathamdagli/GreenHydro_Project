import React, { useState, useEffect } from 'react';
import { getAnalysisResults, getCertifications } from '../api';

function Results() {
  const [analysisResults, setAnalysisResults] = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAnalysis, setSelectedAnalysis] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Load certifications (which include analysis references)
      const certResponse = await getCertifications();
      if (certResponse.success) {
        setCertifications(certResponse.certifications);
      }
      
      setLoading(false);
    } catch (error) {
      console.error('Error loading data:', error);
      setLoading(false);
    }
  };

  const loadAnalysisDetails = async (analysisId) => {
    try {
      const response = await getAnalysisResults(analysisId);
      if (response.success) {
        setSelectedAnalysis(response.analysis);
      }
    } catch (error) {
      console.error('Error loading analysis details:', error);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'approved':
        return 'status-approved';
      case 'rejected':
        return 'status-rejected';
      case 'pending':
        return 'status-pending';
      default:
        return 'status-unknown';
    }
  };

  const getSuspiciousLevel = (percentage) => {
    if (percentage < 10) return { level: 'Low', color: 'low-risk' };
    if (percentage < 30) return { level: 'Medium', color: 'medium-risk' };
    return { level: 'High', color: 'high-risk' };
  };

  if (loading) {
    return (
      <div className="page">
        <div className="container">
          <div className="loading">
            <div className="spinner">⟳</div>
            <p>Loading results...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container">
        <div className="results-header">
          <h1>Analysis Results & Certifications</h1>
          <p>View detailed analysis results and blockchain certification status</p>
        </div>

        <div className="results-container">
          <div className="results-summary">
            <h2>📊 Summary Overview</h2>
            <div className="summary-cards">
              <div className="summary-card">
                <h3>Total Certifications</h3>
                <div className="card-value">{certifications.length}</div>
              </div>
              <div className="summary-card">
                <h3>Approved</h3>
                <div className="card-value approved">
                  {certifications.filter(c => c.is_approved).length}
                </div>
              </div>
              <div className="summary-card">
                <h3>Rejected</h3>
                <div className="card-value rejected">
                  {certifications.filter(c => !c.is_approved).length}
                </div>
              </div>
            </div>
          </div>

          <div className="certifications-section">
            <h2>🔗 Blockchain Certifications</h2>
            {certifications.length === 0 ? (
              <div className="no-data">
                <p>No certifications found. Submit a document for analysis first.</p>
              </div>
            ) : (
              <div className="certifications-list">
                {certifications.map((cert) => {
                  const suspiciousLevel = getSuspiciousLevel(cert.suspicious_percentage);
                  
                  return (
                    <div key={cert.id} className="certification-item">
                      <div className="cert-header">
                        <div className={`status-badge ${getStatusColor(cert.status)}`}>
                          {cert.is_approved ? '✅ Approved' : '❌ Rejected'}
                        </div>
                        <div className="cert-date">
                          {new Date(cert.timestamp).toLocaleDateString()}
                        </div>
                      </div>
                      
                      <div className="cert-details">
                        <div className="detail-row">
                          <span className="label">Producer Wallet:</span>
                          <span className="value wallet">{cert.producer_wallet}</span>
                        </div>
                        <div className="detail-row">
                          <span className="label">Subsidy Amount:</span>
                          <span className="value">{cert.subsidy_amount} GST</span>
                        </div>
                        <div className="detail-row">
                          <span className="label">Suspicious Activity:</span>
                          <span className={`value ${suspiciousLevel.color}`}>
                            {cert.suspicious_percentage.toFixed(1)}% ({suspiciousLevel.level})
                          </span>
                        </div>
                        <div className="detail-row">
                          <span className="label">Certification ID:</span>
                          <span className="value id">{cert.id}</span>
                        </div>
                      </div>
                      
                      <div className="cert-actions">
                        <button 
                          onClick={() => loadAnalysisDetails(cert.analysis_id)}
                          className="view-details-btn"
                        >
                          View Analysis Details
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {selectedAnalysis && (
            <div className="analysis-details-modal">
              <div className="modal-content">
                <div className="modal-header">
                  <h3>📋 Detailed Analysis Results</h3>
                  <button 
                    onClick={() => setSelectedAnalysis(null)}
                    className="close-btn"
                  >
                    ×
                  </button>
                </div>
                
                <div className="modal-body">
                  <div className="analysis-summary">
                    <h4>Analysis Summary</h4>
                    <div className="summary-grid">
                      <div className="summary-item">
                        <span>Input Type:</span>
                        <span>{selectedAnalysis.input_type}</span>
                      </div>
                      <div className="summary-item">
                        <span>Total Records:</span>
                        <span>{selectedAnalysis.summary?.total_records || 'N/A'}</span>
                      </div>
                      <div className="summary-item">
                        <span>Suspicious %:</span>
                        <span>{selectedAnalysis.summary?.suspicious_percentage?.toFixed(1) || 'N/A'}%</span>
                      </div>
                    </div>
                  </div>
                  
                  {selectedAnalysis.results && selectedAnalysis.results.length > 0 && (
                    <div className="detailed-results">
                      <h4>Individual Record Analysis</h4>
                      <div className="results-table">
                        <table>
                          <thead>
                            <tr>
                              <th>Location</th>
                              <th>Reported Capacity</th>
                              <th>Predicted Capacity</th>
                              <th>Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {selectedAnalysis.results.map((result, index) => (
                              <tr key={index} className={result.Status?.includes('Suspicious') ? 'suspicious-row' : 'normal-row'}>
                                <td>{result.Location || 'N/A'}</td>
                                <td>{result.Reported_Capacity || 'N/A'}</td>
                                <td>{result.Predicted_Capacity || 'N/A'}</td>
                                <td className={`status ${result.Status?.toLowerCase().includes('suspicious') ? 'suspicious' : 'normal'}`}>
                                  {result.Status || 'N/A'}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Results;