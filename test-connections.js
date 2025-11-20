const axios = require('axios');

const AI_URL = 'http://127.0.0.1:5000';
const BACKEND_URL = 'http://127.0.0.1:3001/api';

async function testConnections() {
    console.log('🔍 Testing GreenHydro System Connections...\n');

    // Test AI Model
    try {
        console.log('1. Testing AI Model Server...');
        const aiHealth = await axios.get(`${AI_URL}/health`);
        console.log('✅ AI Model Server: RUNNING');
        console.log(`   Status: ${aiHealth.data.status}`);
        console.log(`   Model Loaded: ${aiHealth.data.model_loaded}\n`);
    } catch (error) {
        console.log('❌ AI Model Server: NOT RUNNING');
        console.log(`   Error: ${error.message}\n`);
    }

    // Test Backend
    try {
        console.log('2. Testing Backend Server...');
        const backendHealth = await axios.get(`${BACKEND_URL}/health`);
        console.log('✅ Backend Server: RUNNING');
        console.log(`   Status: ${backendHealth.data.status}`);
        console.log(`   AI Model Status: ${backendHealth.data.ai_model?.status}\n`);
    } catch (error) {
        console.log('❌ Backend Server: NOT RUNNING');
        console.log(`   Error: ${error.message}\n`);
    }

    // Test Frontend (basic check)
    try {
        console.log('3. Testing Frontend...');
        const frontendResponse = await axios.get('http://localhost:5173', { timeout: 5000 });
        console.log('✅ Frontend: RUNNING');
        console.log(`   Status: ${frontendResponse.status}\n`);
    } catch (error) {
        console.log('❌ Frontend: NOT RUNNING');
        console.log(`   Error: ${error.message}\n`);
    }

    // Test complete workflow
    console.log('4. Testing Complete Workflow...');
    try {
        // Test text processing
        const formData = new FormData();
        formData.append('text', 'Test data: Solar_Irradiance_kWh_m2: 5.2, Temperature_C: 25, Wind_Speed_m_s: 3.1, Cloud_Cover_pct: 20, Energy_Input_kW: 100, Plant_Capacity_kg_day: 50, Location: TestLocation');
        
        const response = await axios.post(`${BACKEND_URL}/process-document`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });

        if (response.data.success) {
            console.log('✅ Document Processing: WORKING');
            console.log(`   Analysis ID: ${response.data.analysis_id}`);
            console.log(`   Records Processed: ${response.data.summary?.total_records || 0}\n`);
        } else {
            console.log('❌ Document Processing: FAILED');
            console.log(`   Error: ${response.data.error}\n`);
        }
    } catch (error) {
        console.log('❌ Document Processing: FAILED');
        console.log(`   Error: ${error.message}\n`);
    }

    console.log('🎯 Connection Test Complete!');
    console.log('\n📋 Next Steps:');
    console.log('1. If all tests pass: Your system is ready!');
    console.log('2. If any test fails: Check the troubleshooting guide in SETUP_GUIDE.md');
    console.log('3. Start the frontend: cd frontend/project && npm run dev');
    console.log('4. Visit: http://localhost:5173');
}

// Run the test
testConnections().catch(console.error);



