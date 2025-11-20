# GreenHydro Complete Setup Guide

This guide will help you set up and deploy the complete GreenHydro system with all components connected and working.

## 🏗️ System Architecture

The GreenHydro system consists of 4 main components:
1. **Frontend** (React.js) - User interface on port 5173
2. **Backend** (Node.js/Express) - API server on port 3001
3. **AI Model** (Python/Flask) - ML analysis on port 5000
4. **Blockchain** (Solidity/Hardhat) - Smart contracts (optional)

## 📋 Prerequisites

- Node.js (v16 or higher)
- Python (v3.8 or higher)
- npm or yarn
- Git

## 🚀 Step-by-Step Setup

### 1. Clone and Navigate
```bash
git clone <your-repo-url>
cd GreenHydro
```

### 2. Setup AI Model
```bash
cd AI
pip install -r requirements.txt
```

**Important**: You need to provide a CSV dataset for **training the AI model**. Update the `CSV_PATH` in `final.py` to point to your training dataset.

### 3. Setup Backend
```bash
cd ../backend
npm install
```

### 4. Setup Frontend
```bash
cd ../frontend/project
npm install
```

### 5. Setup Blockchain (Optional)
```bash
cd ../../blockchain
npm install
```

## 🔧 Configuration

### Firebase Setup (Required)

1. **Create Firebase Project**:
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project
   - Enable Firestore Database

2. **Generate Service Account Key**:
   - Go to Project Settings > Service Accounts
   - Click "Generate new private key"
   - Download the JSON file

3. **Update Configuration**:
   - Replace `backend/serviceAccountKey.json` with your downloaded file
   - Or update the values in the existing file with your actual Firebase credentials

### AI Model Training Dataset

**This is for training the AI model, not for user input!**

Update the `CSV_PATH` in `AI/final.py` to point to your training dataset. The dataset should include:
- Solar_Irradiance_kWh_m2
- Temperature_C
- Wind_Speed_m_s
- Cloud_Cover_pct
- Energy_Input_kW
- Plant_Capacity_kg_day
- Location

**User Workflow**: Users upload PDF documents through the webpage, and the trained AI model analyzes those PDFs.

## 🏃‍♂️ Running the System

### Option 1: Manual Start (Recommended for Development)

**Terminal 1 - AI Model Server**:
```bash
cd AI
python app.py
```
Server will run on: http://127.0.0.1:5000

**Terminal 2 - Backend Server**:
```bash
cd backend
npm start
```
Server will run on: http://127.0.0.1:3001

**Terminal 3 - Frontend**:
```bash
cd frontend/project
npm run dev
```
Frontend will run on: http://localhost:5173

### Option 2: Automated Start

**Windows**:
```bash
start-system.bat
```

**Linux/Mac**:
```bash
chmod +x start-system.sh
./start-system.sh
```

## 🔍 Testing the System

### 1. Health Checks
- **AI Model**: http://127.0.0.1:5000/health
- **Backend**: http://127.0.0.1:3001/api/health
- **Frontend**: http://localhost:5173

### 2. Test Document Upload
1. Navigate to http://localhost:5173/upload
2. Upload a PDF file or enter text
3. Check if analysis results appear
4. Test blockchain certification submission

### 3. Test Results Page
1. Navigate to http://localhost:5173/results
2. Verify that analysis results are displayed

## 🔗 API Endpoints

### Backend API (http://127.0.0.1:3001/api)
- `POST /process-document` - Process uploaded documents
- `GET /analysis/:id` - Get analysis results
- `POST /submit-certification` - Submit for blockchain certification
- `GET /certifications` - Get all certifications
- `POST /producers` - Register new producers
- `GET /health` - System health check

### AI Model API (http://127.0.0.1:5000)
- `POST /upload_pdf` - Process PDF files and text input
- `GET /health` - AI model health check

## 🐛 Troubleshooting

### Common Issues

1. **Port Already in Use**:
   ```bash
   # Find process using port
   lsof -i :3001  # or :5000, :5173
   # Kill process
   kill -9 <PID>
   ```

2. **Firebase Connection Error**:
   - Verify `serviceAccountKey.json` is properly configured
   - Check Firebase project settings
   - Ensure Firestore is enabled

3. **AI Model Not Loading**:
   - Check if CSV dataset path is correct (for training)
   - Verify all Python dependencies are installed
   - Check console for model training errors

4. **Frontend Not Connecting**:
   - Verify backend is running on port 3001
   - Check CORS settings in backend
   - Verify API endpoints in `frontend/project/src/api.jsx`

### Logs and Debugging

**Backend Logs**:
```bash
cd backend
npm start
# Check console output for errors
```

**AI Model Logs**:
```bash
cd AI
python app.py
# Check console output for model loading and processing
```

**Frontend Logs**:
- Open browser developer tools
- Check Console tab for errors
- Check Network tab for API calls

## 🔒 Security Considerations

1. **Firebase Security Rules**: Configure appropriate Firestore security rules
2. **API Rate Limiting**: Consider implementing rate limiting for production
3. **File Upload Validation**: Ensure proper file type and size validation
4. **Environment Variables**: Use environment variables for sensitive data

## 🚀 Production Deployment

### Frontend Deployment
```bash
cd frontend/project
npm run build
# Deploy dist/ folder to your hosting service
```

### Backend Deployment
```bash
cd backend
# Set environment variables
export PORT=3001
export NODE_ENV=production
npm start
```

### AI Model Deployment
```bash
cd AI
# Use production WSGI server
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section above
2. Review console logs for error messages
3. Verify all components are running on correct ports
4. Ensure Firebase configuration is correct

## 🔄 System Flow

1. **Document Upload**: User uploads PDF or enters text via frontend
2. **Backend Processing**: Backend receives request and forwards to AI model
3. **AI Analysis**: AI model processes document and returns analysis
4. **Data Storage**: Results stored in Firebase via backend
5. **Certification**: User can submit for blockchain certification
6. **Results Display**: Analysis results displayed in frontend

## 📝 Important Notes

- **CSV Dataset**: Used only for training the AI model, not for user input
- **User Input**: Users upload PDF documents through the web interface
- **AI Model**: Pre-trained on the CSV dataset to analyze uploaded PDFs
- **Analysis**: The trained model compares uploaded data against expected patterns

The system is now fully connected and ready for use! 🎉
