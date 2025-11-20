import axios from 'axios';

const API_BASE_URL = "http://127.0.0.1:3001/api"; // Backend server

// Upload PDF/Text for analysis
export const uploadDocument = async (formData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/process-document`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    console.error("Upload error:", error);
    return { error: error.response?.data?.error || "Failed to upload document" };
  }
};

// Submit results for blockchain certification
export const submitCertification = async (analysis_id, wallet, subsidyAmount) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/submit-certification`, {
      analysis_id,
      producer_wallet: wallet,
      subsidy_amount: subsidyAmount
    });

    return response.data;
  } catch (error) {
    console.error("Certification error:", error);
    return { error: error.response?.data?.error || "Failed to submit certification" };
  }
};

// Get analysis results
export const getAnalysisResults = async (analysisId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/analysis/${analysisId}`);
    return response.data;
  } catch (error) {
    console.error("Get analysis error:", error);
    return { error: error.response?.data?.error || "Failed to get analysis results" };
  }
};

// Get all certifications
export const getCertifications = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/certifications`);
    return response.data;
  } catch (error) {
    console.error("Get certifications error:", error);
    return { error: error.response?.data?.error || "Failed to get certifications" };
  }
};

// Register producer
export const registerProducer = async (name, wallet, plantCapacity) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/producers`, {
      name,
      wallet,
      plantCapacity
    });
    return response.data;
  } catch (error) {
    console.error("Register producer error:", error);
    return { error: error.response?.data?.error || "Failed to register producer" };
  }
};
