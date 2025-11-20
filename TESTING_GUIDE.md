# 🧪 GreenHydro System Testing Guide

## Step-by-Step Testing Process

### 1. **Start All Components**

Open three separate terminal windows and run:

**Terminal 1 - AI Model:**
```bash
cd AI
python app.py
```
Expected: Should see "✅ Model and features already exist" or "⚠ Model or features not found. Training model..."

**Terminal 2 - Backend:**
```bash
cd backend
npm start
```
Expected: Should see "Server running on port 3001"

**Terminal 3 - Frontend:**
```bash
cd frontend/project
npm run dev
```
Expected: Should see "Local: http://localhost:5173"

### 2. **Quick Health Check**

Run the test script:
```bash
python test-system.py
```

This will check if all components are running and communicating.

### 3. **Manual Testing Steps**

#### **Test 1: AI Model Direct Test**
- Open browser: http://127.0.0.1:5000/health
- Should return: `{"status": "healthy", "model_loaded": true}`

#### **Test 2: Backend Health Check**
- Open browser: http://127.0.0.1:3001/api/health
- Should return: `{"status": "healthy", "ai_model": {...}, "timestamp": "..."}`

#### **Test 3: Frontend Access**
- Open browser: http://localhost:5173
- Should see the GreenHydro homepage

#### **Test 4: Document Upload Workflow**
1. Go to http://localhost:5173
2. Navigate to "Document Upload" page
3. Switch to "Text Input" mode
4. Copy and paste the content from `test-data.txt`
5. Click "Analyze Document"
6. Should see analysis results with:
   - Summary statistics
   - Individual record analysis
   - Suspicious activity detection

#### **Test 5: Results Page**
1. Go to "Results" page
2. Should see any completed analyses
3. Click "View Analysis Details" to see full results

### 4. **Expected Results**

#### **Successful Analysis Should Show:**
- ✅ "Analysis completed successfully"
- 📊 Summary with total records, suspicious count, normal count
- 📋 Detailed table with Location, Reported Capacity, Predicted Capacity, Status
- 🔗 Option to submit for blockchain certification

#### **Certification Process:**
- Enter producer wallet address (e.g., "0x1234567890abcdef...")
- Enter subsidy amount (e.g., "100.50")
- Click "Submit for Certification"
- Should see approval/rejection based on suspicious percentage

### 5. **Troubleshooting**

#### **If AI Model Fails:**
- Check if CSV dataset exists
- Update `CSV_PATH` in `AI/final.py`
- Ensure all Python dependencies are installed

#### **If Backend Fails:**
- Check if Firebase is configured
- Ensure all npm packages are installed
- Check port 3001 is not in use

#### **If Frontend Fails:**
- Check if React dependencies are installed
- Ensure port 5173 is not in use
- Check browser console for errors

#### **If Communication Fails:**
- Verify all URLs in `frontend/project/src/api.jsx`
- Check CORS settings in backend
- Ensure all services are running on correct ports

### 6. **Complete System Verification**

When everything is working, you should be able to:

1. ✅ Upload documents (PDF or text)
2. ✅ Get instant AI analysis
3. ✅ View detailed results with predictions
4. ✅ See suspicious activity detection
5. ✅ Submit for blockchain certification
6. ✅ View all certifications in Results page

### 7. **Test Data**

Use the content from `test-data.txt` for testing:
- Contains realistic hydrogen production data
- Multiple records for comprehensive testing
- Various environmental conditions
- Different locations

### 8. **Performance Expectations**

- **AI Analysis**: Should complete within 5-10 seconds
- **Document Upload**: Should be instant for text, 10-30 seconds for PDF
- **Results Display**: Should be immediate
- **Certification**: Should be instant

## 🎯 Success Criteria

The system is working correctly if:
- All three components start without errors
- Health checks return "healthy" status
- Document upload and analysis works end-to-end
- Results are displayed correctly
- Certification workflow functions properly

## 🚨 Common Issues

1. **Port conflicts**: Change ports in respective config files
2. **Missing dependencies**: Run `npm install` and `pip install -r requirements.txt`
3. **Firebase not configured**: Set up Firebase and update `backend/firebase.js`
4. **CSV dataset missing**: Provide training dataset or update path in `AI/final.py`

