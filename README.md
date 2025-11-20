# GreenHydro - AI-Powered Blockchain Certification System

A comprehensive system for analyzing green hydrogen production data using AI/ML models and blockchain-based subsidy certification.

## 🏗️ System Architecture

The project consists of four main components:

1. **Frontend** (React.js) - User interface for document upload and results viewing
2. **Backend** (Node.js/Express) - API server handling document processing and blockchain integration
3. **AI Model** (Python/Flask) - Machine learning model for data analysis and suspicious activity detection
4. **Blockchain** (Solidity/Hardhat) - Smart contracts for subsidy token management

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- Python (v3.8 or higher)
- npm or yarn
- Git

### 1. Clone the Repository

```bash
git clone <repository-url>
cd GreenHydro
```

### 2. Setup AI Model

```bash
cd AI
pip install -r requirements.txt
```

**Note**: You'll need to provide your own CSV dataset for training. Update the `CSV_PATH` in `final.py` to point to your dataset.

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

## 🏃‍♂️ Running the System

### Start AI Model Server

```bash
cd AI
python app.py
```

The AI server will run on `http://127.0.0.1:5000`

### Start Backend Server

```bash
cd backend
npm start
```

The backend server will run on `http://127.0.0.1:3001`

### Start Frontend

```bash
cd frontend/project
npm run dev
```

The frontend will run on `http://localhost:5173`

## 🔄 Complete Workflow

1. **Document Upload**: Users upload PDF documents or input text data through the frontend
2. **AI Analysis**: The AI model processes the data using Random Forest algorithm to detect suspicious patterns
3. **Results Processing**: Analysis results are stored in Firebase and displayed to users
4. **Blockchain Certification**: Approved documents can be submitted for blockchain-based subsidy certification
5. **Token Distribution**: Green Subsidy Tokens (GST) are distributed based on certification results

## 📊 AI Model Features

- **Random Forest Regression**: Predicts expected plant capacity based on environmental factors
- **Suspicious Activity Detection**: Identifies data inconsistencies and potential fraud
- **Multi-record Processing**: Handles multiple data points from single documents
- **Environmental Validation**: Validates solar irradiance, temperature, and other environmental parameters

## 🔗 API Endpoints

### Backend API (`http://127.0.0.1:3001/api`)

- `POST /process-document` - Process uploaded documents
- `GET /analysis/:id` - Get analysis results
- `POST /submit-certification` - Submit for blockchain certification
- `GET /certifications` - Get all certifications
- `POST /producers` - Register new producers
- `GET /health` - System health check

### AI Model API (`http://127.0.0.1:5000`)

- `POST /upload_pdf` - Process PDF files and text input
- `GET /health` - AI model health check

## 🏗️ Project Structure

```
GreenHydro/
├── AI/                    # AI/ML model and Flask server
│   ├── app.py            # Flask API server
│   ├── final.py          # ML model implementation
│   └── requirements.txt  # Python dependencies
├── backend/              # Node.js backend server
│   ├── server.js         # Express server
│   ├── firebase.js       # Firebase configuration
│   └── package.json      # Node.js dependencies
├── frontend/             # React frontend
│   └── project/
│       ├── src/
│       │   ├── pages/    # React components
│       │   ├── api.jsx   # API integration
│       │   └── ...
│       └── package.json
└── blockchain/           # Smart contracts
    ├── contracts/        # Solidity contracts
    ├── scripts/          # Deployment scripts
    └── package.json
```

## 🔧 Configuration

### Firebase Setup

1. Create a Firebase project
2. Enable Firestore Database
3. Update `backend/firebase.js` with your Firebase configuration

### AI Model Dataset

Update the `CSV_PATH` in `AI/final.py` to point to your training dataset. The dataset should include columns for:
- Solar_Irradiance_kWh_m2
- Temperature_C
- Wind_Speed_m_s
- Cloud_Cover_pct
- Energy_Input_kW
- Plant_Capacity_kg_day
- Location

## 🧪 Testing

### Test AI Model

```bash
cd AI
python -c "from final import check_pdf; print('Model loaded successfully')"
```

### Test Backend

```bash
cd backend
npm test
```

### Test Frontend

```bash
cd frontend/project
npm test
```

## 📝 Usage Examples

### Upload PDF Document

1. Navigate to the Document Upload page
2. Select a PDF file containing hydrogen production data
3. Click "Analyze Document"
4. View AI analysis results
5. Submit for blockchain certification if approved

### View Results

1. Navigate to the Results page
2. View summary statistics
3. Browse all certifications
4. Click "View Analysis Details" for detailed results

## 🔒 Security Features

- File upload validation
- AI-powered fraud detection
- Blockchain-based certification
- Secure data storage in Firebase
- Input sanitization and validation

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation in each component directory

## 🔮 Future Enhancements

- Real-time blockchain integration
- Advanced ML models
- Mobile application
- API rate limiting
- Enhanced security features
- Multi-language support