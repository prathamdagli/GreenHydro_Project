const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const multer = require('multer');
const axios = require('axios');
const FormData = require('form-data');
const db = require('./firebase'); // Firebase connection

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Configure multer for file uploads in memory
const storage = multer.memoryStorage();
const upload = multer({ 
    storage,
    limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// AI Model API URL
const AI_API_URL = 'http://127.0.0.1:5000';

// Producer Registration Endpoint
app.post('/api/producers', async (req, res) => {
    try {
        const { name, wallet, plantCapacity } = req.body;
        if (!name || !wallet || !plantCapacity) {
            return res.status(400).send({ error: "Missing required fields" });
        }
        
        const docRef = await db.collection('producers').add({
            name,
            wallet,
            plantCapacity,
            createdAt: new Date().toISOString()
        });
        res.status(201).send({ id: docRef.id, message: "Producer registered successfully" });
    } catch (err) {
        console.error('Error registering producer:', err);
        res.status(500).send({ error: "Internal server error" });
    }
});

// Document Processing Endpoint
app.post('/api/process-document', upload.single('file'), async (req, res) => {
    try {
        const { text } = req.body;
        const file = req.file;

        if (!file && !text) {
            return res.status(400).send({ error: "No file or text provided" });
        }

        const formData = new FormData();
        let inputType;

        if (file) {
            formData.append('file', file.buffer, file.originalname);
            inputType = 'file';
        } else if (text) {
            formData.append('text', text);
            inputType = 'text';
        }

        const aiResponse = await axios.post(`${AI_API_URL}/analyze`, formData, {
            headers: formData.getHeaders(),
            maxContentLength: Infinity,
            maxBodyLength: Infinity
        });
        
        const aiResults = aiResponse.data || {};

        const docRef = await db.collection('document_analysis').add({
            timestamp: new Date().toISOString(),
            input_type: aiResults.input_type || inputType || 'unknown',
            summary: aiResults.summary || {},
            results: aiResults.results || {},
            message: aiResults.message || 'No message provided',
            status: 'completed'
        });

        res.json({
            success: true,
            analysis_id: docRef.id,
            ...aiResults
        });

    } catch (error) {
        console.error('Error processing document:', error);
        res.status(500).send({ 
            error: "Error processing document",
            details: error.message 
        });
    }
});

// Get Analysis Results
app.get('/api/analysis/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const doc = await db.collection('document_analysis').doc(id).get();
        if (!doc.exists) {
            return res.status(404).send({ error: "Analysis not found" });
        }
        res.json({
            success: true,
            analysis: doc.data()
        });
    } catch (error) {
        console.error('Error fetching analysis:', error);
        res.status(500).send({ error: "Internal server error" });
    }
});

// Submit for Blockchain Certification
app.post('/api/submit-certification', async (req, res) => {
    try {
        const { analysis_id, producer_wallet, subsidy_amount } = req.body;
        if (!analysis_id || !producer_wallet || !subsidy_amount) {
            return res.status(400).send({ error: "Missing required fields" });
        }

        const analysisDoc = await db.collection('document_analysis').doc(analysis_id).get();
        if (!analysisDoc.exists) {
            return res.status(404).send({ error: "Analysis not found" });
        }

        const analysis = analysisDoc.data();
        const suspiciousPercentage = analysis.summary?.suspicious_percentage || 0;
        const isApproved = suspiciousPercentage < 30;

        const certificationRef = await db.collection('certifications').add({
            analysis_id,
            producer_wallet,
            subsidy_amount: parseFloat(subsidy_amount),
            suspicious_percentage: suspiciousPercentage,
            is_approved: isApproved,
            status: isApproved ? 'approved' : 'rejected',
            timestamp: new Date().toISOString(),
            blockchain_tx_hash: null
        });

        res.json({
            success: true,
            certification_id: certificationRef.id,
            is_approved: isApproved,
            message: isApproved ? 
                "Document approved for blockchain certification" : 
                "Document rejected due to high suspicious activity"
        });

    } catch (error) {
        console.error('Error submitting certification:', error);
        res.status(500).send({ error: "Internal server error" });
    }
});

// Get All Certifications
app.get('/api/certifications', async (req, res) => {
    try {
        const snapshot = await db.collection('certifications').orderBy('timestamp', 'desc').get();
        const certifications = [];
        snapshot.forEach(doc => {
            certifications.push({
                id: doc.id,
                ...doc.data()
            });
        });
        res.json({ success: true, certifications });
    } catch (error) {
        console.error('Error fetching certifications:', error);
        res.status(500).send({ error: "Internal server error" });
    }
});

// Health Check
app.get('/api/health', async (req, res) => {
    try {
        const aiHealth = await axios.get(`${AI_API_URL}/health`);
        res.json({
            status: 'healthy',
            ai_model: aiHealth.data,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        console.error('Error with AI model health check:', error.message);
        res.status(500).send({ 
            status: 'unhealthy',
            error: "AI model service is unavailable" 
        });
    }
});

// Test endpoint
app.get("/test", (req, res) => {
    res.send("Backend is connected 🚀");
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
