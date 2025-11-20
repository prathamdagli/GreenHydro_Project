import React, { useState } from 'react';
import { uploadDocument, submitCertification } from '../api';

function DocumentUpload() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [textInput, setTextInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadMethod, setUploadMethod] = useState('file');
  const [analysisResult, setAnalysisResult] = useState(null);
  const [producerWallet, setProducerWallet] = useState('');
  const [subsidyAmount, setSubsidyAmount] = useState('');
  const [certificationResult, setCertificationResult] = useState(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file && file.type === 'application/pdf') {
      setSelectedFile(file);
    } else {
      alert('Please select a valid PDF file.');
      event.target.value = '';
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (uploadMethod === 'file' && !selectedFile) {
      alert('Please select a PDF file to upload.');
      return;
    }

    if (uploadMethod === 'text' && !textInput.trim()) {
      alert('Please enter some text to process.');
      return;
    }

    setIsProcessing(true);
    setAnalysisResult(null);
    setCertificationResult(null);

    try {
      const formData = new FormData();
      if (uploadMethod === 'file') {
        formData.append('file', selectedFile);
      } else {
        formData.append('text', textInput);
      }

      const response = await uploadDocument(formData);
      
      if (response.error) {
        throw new Error(response.error);
      }

      setAnalysisResult(response);
      setIsProcessing(false);

      // Reset form
      setSelectedFile(null);
      setTextInput('');
      const fileInput = document.getElementById('file-input');
      if (fileInput) fileInput.value = '';
    } catch (error) {
      setIsProcessing(false);
      alert('An error occurred while processing your document: ' + error.message);
    }
  };

  const handleCertificationSubmit = async () => {
    if (!producerWallet.trim() || !subsidyAmount.trim()) {
      alert('Please provide both producer wallet and subsidy amount.');
      return;
    }

    if (!analysisResult?.analysis_id) {
      alert('No analysis result available for certification.');
      return;
    }

    try {
      const response = await submitCertification(
        analysisResult.analysis_id,
        producerWallet,
        subsidyAmount
      );

      if (response.error) {
        throw new Error(response.error);
      }

      setCertificationResult(response);
    } catch (error) {
      alert('Error submitting certification: ' + error.message);
    }
  };

  const renderAnalysisResults = () => {
    if (!analysisResult) return null;

    return (
      <div className="analysis-results">
        <h3>📊 Analysis Results</h3>
        
        {analysisResult.summary && (
          <div className="summary-stats">
            <h4>Summary Statistics</h4>
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-label">Total Records:</span>
                <span className="stat-value">{analysisResult.summary.total_records}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Normal Records:</span>
                <span className="stat-value normal">{analysisResult.summary.normal_count}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Suspicious Records:</span>
                <span className="stat-value suspicious">{analysisResult.summary.suspicious_count}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Suspicious %:</span>
                <span className="stat-value">{analysisResult.summary.suspicious_percentage.toFixed(1)}%</span>
              </div>
            </div>
          </div>
        )}

        {analysisResult.results && analysisResult.results.length > 0 && (
          <div className="detailed-results">
            <h4>Detailed Results</h4>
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
                  {analysisResult.results.map((result, index) => (
                    <tr 
                      key={index} 
                      className={result.Status?.toLowerCase().includes('suspicious') ? 'suspicious-row' : 'normal-row'}
                    >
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

        <div className="certification-section">
          <h4>🔗 Blockchain Certification</h4>
          <p>Submit your analysis for blockchain-based subsidy certification</p>
          
          <div className="certification-form">
            <div className="form-group">
              <label htmlFor="producer-wallet">Producer Wallet Address:</label>
              <input
                type="text"
                id="producer-wallet"
                value={producerWallet}
                onChange={(e) => setProducerWallet(e.target.value)}
                placeholder="Enter wallet address"
                className="form-input"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="subsidy-amount">Subsidy Amount (GST):</label>
              <input
                type="number"
                id="subsidy-amount"
                value={subsidyAmount}
                onChange={(e) => setSubsidyAmount(e.target.value)}
                placeholder="Enter subsidy amount"
                className="form-input"
                min="0"
                step="0.01"
              />
            </div>
            
            <button 
              onClick={handleCertificationSubmit}
              className="certification-btn"
              disabled={!producerWallet.trim() || !subsidyAmount.trim()}
            >
              Submit for Certification
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderCertificationResult = () => {
    if (!certificationResult) return null;

    return (
      <div className={`certification-result ${certificationResult.is_approved ? 'approved' : 'rejected'}`}>
        <h3>🎯 Certification Result</h3>
        <div className="result-content">
          <div className={`status-indicator ${certificationResult.is_approved ? 'approved' : 'rejected'}`}>
            {certificationResult.is_approved ? '✅ APPROVED' : '❌ REJECTED'}
          </div>
          <p className="result-message">{certificationResult.message}</p>
          <p className="certification-id">Certification ID: {certificationResult.certification_id}</p>
        </div>
      </div>
    );
  };

  return (
    <div className="page">
      <div className="container">
        <div className="upload-header">
          <h1>Document Upload & Analysis</h1>
          <p>Submit your document for AI-powered analysis and blockchain certification</p>
        </div>

        <div className="upload-container">
          <div className="upload-method-selector">
            <button 
              className={`method-btn ${uploadMethod === 'file' ? 'active' : ''}`}
              onClick={() => setUploadMethod('file')}
            >
              PDF Upload
            </button>
            <button 
              className={`method-btn ${uploadMethod === 'text' ? 'active' : ''}`}
              onClick={() => setUploadMethod('text')}
            >
              Text Input
            </button>
          </div>

          <form onSubmit={handleSubmit} className="upload-form">
            {uploadMethod === 'file' ? (
              <div className="upload-section">
                <label htmlFor="file-input" className="upload-label">
                  Select PDF Document
                </label>
                <div className="file-input-wrapper">
                  <input
                    id="file-input"
                    type="file"
                    accept=".pdf"
                    onChange={handleFileChange}
                    className="file-input"
                  />
                  <div className="file-input-display">
                    {selectedFile ? (
                      <div className="file-selected">
                        <span>📄</span>
                        <span>{selectedFile.name}</span>
                        <span className="file-size">
                          ({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
                        </span>
                      </div>
                    ) : (
                      <div className="file-placeholder">
                        <span>📤</span>
                        <span>Click to select PDF file</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="upload-section">
                <label htmlFor="text-input" className="upload-label">
                  Enter Document Text
                </label>
                <textarea
                  id="text-input"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder="Paste or type your document content here..."
                  className="text-input"
                  rows="12"
                />
              </div>
            )}

            <button 
              type="submit" 
              className={`submit-btn ${isProcessing ? 'processing' : ''}`}
              disabled={isProcessing}
            >
              {isProcessing ? (
                <>
                  <span className="spinner">⟳</span>
                  Processing with AI Model...
                </>
              ) : (
                'Analyze Document'
              )}
            </button>
          </form>

          {renderAnalysisResults()}
          {renderCertificationResult()}

          <div className="upload-info">
            <h3>Processing Information</h3>
            <ul>
              <li>Documents are analyzed using advanced AI/ML models</li>
              <li>Random Forest algorithm detects suspicious data patterns</li>
              <li>Results are stored securely in blockchain-ready format</li>
              <li>Approved documents can receive Green Subsidy Tokens (GST)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DocumentUpload;
