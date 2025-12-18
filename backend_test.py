#!/usr/bin/env python3
"""
Backend API Testing for Asmaraloka Villa & Resto Website
Tests the contact form API endpoints and data validation
"""

import requests
import json
import uuid
from datetime import datetime
import time

# Get backend URL from frontend .env file
def get_backend_url():
    try:
        with open('/app/frontend/.env', 'r') as f:
            for line in f:
                if line.startswith('REACT_APP_BACKEND_URL='):
                    return line.split('=', 1)[1].strip()
    except Exception as e:
        print(f"Error reading frontend .env: {e}")
        return "http://localhost:8001"
    return "http://localhost:8001"

BASE_URL = get_backend_url()
API_BASE = f"{BASE_URL}/api"

print(f"Testing backend API at: {API_BASE}")

class ContactFormTester:
    def __init__(self):
        self.test_results = []
        self.failed_tests = []
        
    def log_test(self, test_name, success, message="", response_data=None):
        """Log test results"""
        result = {
            'test': test_name,
            'success': success,
            'message': message,
            'response_data': response_data,
            'timestamp': datetime.now().isoformat()
        }
        self.test_results.append(result)
        
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status}: {test_name}")
        if message:
            print(f"   {message}")
        if not success:
            self.failed_tests.append(test_name)
        print()

    def test_api_health(self):
        """Test basic API connectivity"""
        try:
            response = requests.get(f"{API_BASE}/", timeout=10)
            if response.status_code == 200:
                self.log_test("API Health Check", True, f"API is accessible, response: {response.json()}")
                return True
            else:
                self.log_test("API Health Check", False, f"API returned status {response.status_code}")
                return False
        except Exception as e:
            self.log_test("API Health Check", False, f"Failed to connect to API: {str(e)}")
            return False

    def test_contact_post_valid_data(self):
        """Test POST /api/contact with valid data"""
        test_data = {
            "name": "John Doe",
            "email": "john.doe@example.com",
            "message": "I would like to make a reservation for next weekend. Please let me know availability."
        }
        
        try:
            response = requests.post(f"{API_BASE}/contact", json=test_data, timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                
                # Validate response structure
                required_fields = ['id', 'name', 'email', 'message', 'timestamp']
                missing_fields = [field for field in required_fields if field not in data]
                
                if missing_fields:
                    self.log_test("Contact POST Valid Data", False, 
                                f"Missing fields in response: {missing_fields}", data)
                    return False
                
                # Validate UUID format
                try:
                    uuid.UUID(data['id'])
                    uuid_valid = True
                except ValueError:
                    uuid_valid = False
                
                # Validate timestamp format
                try:
                    datetime.fromisoformat(data['timestamp'].replace('Z', '+00:00'))
                    timestamp_valid = True
                except ValueError:
                    timestamp_valid = False
                
                if uuid_valid and timestamp_valid:
                    self.log_test("Contact POST Valid Data", True, 
                                f"Message created successfully with ID: {data['id']}", data)
                    return data
                else:
                    issues = []
                    if not uuid_valid:
                        issues.append("Invalid UUID format")
                    if not timestamp_valid:
                        issues.append("Invalid timestamp format")
                    self.log_test("Contact POST Valid Data", False, 
                                f"Data format issues: {', '.join(issues)}", data)
                    return False
            else:
                self.log_test("Contact POST Valid Data", False, 
                            f"Expected status 200, got {response.status_code}: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("Contact POST Valid Data", False, f"Request failed: {str(e)}")
            return False

    def test_contact_post_missing_fields(self):
        """Test POST /api/contact with missing required fields"""
        test_cases = [
            {"email": "test@example.com", "message": "Missing name"},
            {"name": "John Doe", "message": "Missing email"},
            {"name": "John Doe", "email": "test@example.com"},  # Missing message
            {}  # All fields missing
        ]
        
        all_passed = True
        
        for i, test_data in enumerate(test_cases):
            try:
                response = requests.post(f"{API_BASE}/contact", json=test_data, timeout=10)
                
                # Should return 422 for validation errors
                if response.status_code in [400, 422]:
                    self.log_test(f"Contact POST Missing Fields (Case {i+1})", True, 
                                f"Correctly rejected invalid data with status {response.status_code}")
                else:
                    self.log_test(f"Contact POST Missing Fields (Case {i+1})", False, 
                                f"Expected 400/422, got {response.status_code}: {response.text}")
                    all_passed = False
                    
            except Exception as e:
                self.log_test(f"Contact POST Missing Fields (Case {i+1})", False, 
                            f"Request failed: {str(e)}")
                all_passed = False
        
        return all_passed

    def test_contact_get_messages(self):
        """Test GET /api/contact to retrieve all messages"""
        try:
            response = requests.get(f"{API_BASE}/contact", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                
                if isinstance(data, list):
                    self.log_test("Contact GET Messages", True, 
                                f"Retrieved {len(data)} contact messages", 
                                {"message_count": len(data), "sample": data[:2] if data else []})
                    return data
                else:
                    self.log_test("Contact GET Messages", False, 
                                f"Expected list response, got: {type(data)}", data)
                    return False
            else:
                self.log_test("Contact GET Messages", False, 
                            f"Expected status 200, got {response.status_code}: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("Contact GET Messages", False, f"Request failed: {str(e)}")
            return False

    def test_contact_special_characters(self):
        """Test contact form with special characters"""
        test_data = {
            "name": "José María Ñoño",
            "email": "jose.maria@café.com",
            "message": "Hola! I'm interested in your villa. Can you provide info about: \n- Pricing 💰\n- Availability 📅\n- Special packages 🎉\n\nThanks! 😊"
        }
        
        try:
            response = requests.post(f"{API_BASE}/contact", json=test_data, timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                # Verify special characters are preserved
                if (data['name'] == test_data['name'] and 
                    data['email'] == test_data['email'] and 
                    data['message'] == test_data['message']):
                    self.log_test("Contact Special Characters", True, 
                                "Special characters handled correctly", data)
                    return True
                else:
                    self.log_test("Contact Special Characters", False, 
                                "Special characters not preserved correctly", data)
                    return False
            else:
                self.log_test("Contact Special Characters", False, 
                            f"Expected status 200, got {response.status_code}: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("Contact Special Characters", False, f"Request failed: {str(e)}")
            return False

    def test_contact_long_message(self):
        """Test contact form with very long message content"""
        long_message = "This is a very long message. " * 100  # ~2700 characters
        
        test_data = {
            "name": "Long Message Tester",
            "email": "longmessage@example.com",
            "message": long_message
        }
        
        try:
            response = requests.post(f"{API_BASE}/contact", json=test_data, timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if len(data['message']) == len(long_message):
                    self.log_test("Contact Long Message", True, 
                                f"Long message ({len(long_message)} chars) handled correctly")
                    return True
                else:
                    self.log_test("Contact Long Message", False, 
                                f"Message truncated: expected {len(long_message)}, got {len(data['message'])}")
                    return False
            else:
                self.log_test("Contact Long Message", False, 
                            f"Expected status 200, got {response.status_code}: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("Contact Long Message", False, f"Request failed: {str(e)}")
            return False

    def test_email_format_validation(self):
        """Test email format validation"""
        invalid_emails = [
            "invalid-email",
            "@example.com",
            "test@",
            "test.example.com",
            ""
        ]
        
        all_passed = True
        
        for email in invalid_emails:
            test_data = {
                "name": "Test User",
                "email": email,
                "message": "Test message"
            }
            
            try:
                response = requests.post(f"{API_BASE}/contact", json=test_data, timeout=10)
                
                # Should reject invalid emails
                if response.status_code in [400, 422]:
                    self.log_test(f"Email Validation ({email})", True, 
                                f"Correctly rejected invalid email with status {response.status_code}")
                else:
                    self.log_test(f"Email Validation ({email})", False, 
                                f"Invalid email accepted: {response.status_code}")
                    all_passed = False
                    
            except Exception as e:
                self.log_test(f"Email Validation ({email})", False, 
                            f"Request failed: {str(e)}")
                all_passed = False
        
        return all_passed

    def run_all_tests(self):
        """Run all contact form tests"""
        print("=" * 60)
        print("ASMARALOKA VILLA & RESTO - BACKEND API TESTING")
        print("=" * 60)
        print()
        
        # Test API connectivity first
        if not self.test_api_health():
            print("❌ API is not accessible. Stopping tests.")
            return False
        
        # Run all contact form tests
        print("Testing Contact Form API Endpoints...")
        print("-" * 40)
        
        self.test_contact_post_valid_data()
        self.test_contact_post_missing_fields()
        self.test_contact_get_messages()
        self.test_contact_special_characters()
        self.test_contact_long_message()
        self.test_email_format_validation()
        
        # Summary
        print("=" * 60)
        print("TEST SUMMARY")
        print("=" * 60)
        
        total_tests = len(self.test_results)
        passed_tests = len([t for t in self.test_results if t['success']])
        failed_tests = len(self.failed_tests)
        
        print(f"Total Tests: {total_tests}")
        print(f"Passed: {passed_tests}")
        print(f"Failed: {failed_tests}")
        print()
        
        if self.failed_tests:
            print("FAILED TESTS:")
            for test in self.failed_tests:
                print(f"  ❌ {test}")
            print()
        
        success_rate = (passed_tests / total_tests) * 100 if total_tests > 0 else 0
        print(f"Success Rate: {success_rate:.1f}%")
        
        return failed_tests == 0

if __name__ == "__main__":
    tester = ContactFormTester()
    success = tester.run_all_tests()
    
    if success:
        print("\n🎉 All tests passed! Contact form API is working correctly.")
    else:
        print(f"\n⚠️  {len(tester.failed_tests)} test(s) failed. Please check the issues above.")