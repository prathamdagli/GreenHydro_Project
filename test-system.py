# Test Script for GreenHydro System
# This script will test each component individually

import requests
import json
import time

def test_ai_model():
    """Test AI Model Server"""
    print("🔍 Testing AI Model Server...")
    try:
        # Test health endpoint
        response = requests.get("http://127.0.0.1:5000/health", timeout=5)
        if response.status_code == 200:
            print("✅ AI Model Server is running!")
            print(f"   Response: {response.json()}")
            return True
        else:
            print(f"❌ AI Model Server returned status: {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ AI Model Server is not running on http://127.0.0.1:5000")
        return False
    except Exception as e:
        print(f"❌ Error testing AI Model: {e}")
        return False

def test_backend():
    """Test Backend Server"""
    print("\n🔍 Testing Backend Server...")
    try:
        # Test health endpoint
        response = requests.get("http://127.0.0.1:3001/api/health", timeout=5)
        if response.status_code == 200:
            print("✅ Backend Server is running!")
            print(f"   Response: {response.json()}")
            return True
        else:
            print(f"❌ Backend Server returned status: {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ Backend Server is not running on http://127.0.0.1:3001")
        return False
    except Exception as e:
        print(f"❌ Error testing Backend: {e}")
        return False

def test_frontend():
    """Test Frontend"""
    print("\n🔍 Testing Frontend...")
    try:
        # Test if frontend is accessible
        response = requests.get("http://localhost:5173", timeout=5)
        if response.status_code == 200:
            print("✅ Frontend is running!")
            return True
        else:
            print(f"❌ Frontend returned status: {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ Frontend is not running on http://localhost:5173")
        return False
    except Exception as e:
        print(f"❌ Error testing Frontend: {e}")
        return False

def test_document_processing():
    """Test complete document processing workflow"""
    print("\n🔍 Testing Document Processing Workflow...")
    
    # Create a simple test PDF content
    test_content = """
    Solar Irradiance: 5.2 kWh/m2
    Temperature: 25.5 C
    Wind Speed: 3.2 m/s
    Cloud Cover: 15 pct
    Energy Input: 1000 kW
    Plant Capacity: 850 kg/day
    Location: California
    """
    
    try:
        # Test text processing
        form_data = {'text': test_content}
        response = requests.post("http://127.0.0.1:3001/api/process-document", 
                               data=form_data, timeout=10)
        
        if response.status_code == 200:
            result = response.json()
            print("✅ Document processing successful!")
            print(f"   Analysis ID: {result.get('analysis_id', 'N/A')}")
            print(f"   Input Type: {result.get('input_type', 'N/A')}")
            print(f"   Message: {result.get('message', 'N/A')}")
            return True
        else:
            print(f"❌ Document processing failed: {response.status_code}")
            print(f"   Error: {response.text}")
            return False
    except Exception as e:
        print(f"❌ Error testing document processing: {e}")
        return False

def main():
    print("🚀 GreenHydro System Test Suite")
    print("=" * 50)
    
    # Test individual components
    ai_ok = test_ai_model()
    backend_ok = test_backend()
    frontend_ok = test_frontend()
    
    # Test complete workflow
    workflow_ok = False
    if ai_ok and backend_ok:
        workflow_ok = test_document_processing()
    
    # Summary
    print("\n" + "=" * 50)
    print("📊 TEST SUMMARY")
    print("=" * 50)
    print(f"AI Model Server:     {'✅ RUNNING' if ai_ok else '❌ NOT RUNNING'}")
    print(f"Backend Server:      {'✅ RUNNING' if backend_ok else '❌ NOT RUNNING'}")
    print(f"Frontend:            {'✅ RUNNING' if frontend_ok else '❌ NOT RUNNING'}")
    print(f"Complete Workflow:   {'✅ WORKING' if workflow_ok else '❌ FAILED'}")
    
    if ai_ok and backend_ok and frontend_ok and workflow_ok:
        print("\n🎉 ALL SYSTEMS OPERATIONAL!")
        print("You can now use the complete GreenHydro system.")
    else:
        print("\n⚠️  SOME COMPONENTS NEED ATTENTION")
        print("Please check the failed components above.")

if __name__ == "__main__":
    main()

