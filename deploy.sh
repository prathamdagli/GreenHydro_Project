#!/bin/bash

echo "🚀 GreenHydro System Deployment Script"
echo "======================================"
echo

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v16 or higher."
    exit 1
fi

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python3 is not installed. Please install Python 3.8 or higher."
    exit 1
fi

echo "✅ Prerequisites check passed"
echo

# Setup AI Model
echo "📦 Setting up AI Model..."
cd AI
if [ -f "requirements.txt" ]; then
    pip3 install -r requirements.txt
    echo "✅ AI dependencies installed"
else
    echo "❌ requirements.txt not found in AI directory"
    exit 1
fi
cd ..

# Setup Backend
echo "📦 Setting up Backend..."
cd backend
if [ -f "package.json" ]; then
    npm install
    echo "✅ Backend dependencies installed"
else
    echo "❌ package.json not found in backend directory"
    exit 1
fi
cd ..

# Setup Frontend
echo "📦 Setting up Frontend..."
cd frontend/project
if [ -f "package.json" ]; then
    npm install
    echo "✅ Frontend dependencies installed"
else
    echo "❌ package.json not found in frontend/project directory"
    exit 1
fi
cd ../..

# Setup Blockchain (optional)
echo "📦 Setting up Blockchain..."
cd blockchain
if [ -f "package.json" ]; then
    npm install
    echo "✅ Blockchain dependencies installed"
else
    echo "⚠️  package.json not found in blockchain directory (optional component)"
fi
cd ..

echo
echo "🎉 Setup Complete!"
echo
echo "📋 Next Steps:"
echo "1. Configure Firebase: Update backend/serviceAccountKey.json with your Firebase credentials"
echo "2. Configure AI Model: Update AI/final.py with your CSV training dataset path"
echo "3. Start the system:"
echo "   - AI Model: cd AI && python3 app.py"
echo "   - Backend: cd backend && npm start"
echo "   - Frontend: cd frontend/project && npm run dev"
echo
echo "4. Test connections: node test-connections.js"
echo "5. Visit: http://localhost:5173"
echo
echo "📖 For detailed instructions, see SETUP_GUIDE.md"
