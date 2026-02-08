import requests
import sys
from datetime import datetime
import json

class SiteBoardAPITester:
    def __init__(self, base_url="https://80fbc41b-324d-47ec-9136-d8e0ab9eeced.preview.emergentagent.com"):
        self.base_url = base_url
        self.admin_token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        if headers:
            test_headers.update(headers)

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers, timeout=10)
            
            print(f"   Response Status: {response.status_code}")
            
            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
                except:
                    print(f"   Response: {response.text[:200]}...")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:300]}...")
                self.failed_tests.append({
                    'test': name,
                    'expected': expected_status,
                    'actual': response.status_code,
                    'response': response.text[:200]
                })

            return success, response.json() if response.headers.get('content-type', '').startswith('application/json') else {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append({
                'test': name,
                'error': str(e)
            })
            return False, {}

    def test_health(self):
        """Test health endpoint"""
        success, response = self.run_test(
            "Health Check",
            "GET",
            "api/health",
            200
        )
        return success and response.get('status') == 'ok'

    def test_create_lead(self):
        """Test creating a lead"""
        test_lead = {
            "name": f"Test User {datetime.now().strftime('%H%M%S')}",
            "company_name": "Test Company Ltd",
            "city": "Mumbai",
            "whatsapp_number": "+91 9876543210"
        }
        
        success, response = self.run_test(
            "Create Lead",
            "POST",
            "api/leads",
            200,
            data=test_lead
        )
        return success and response.get('success') is True

    def test_create_lead_validation(self):
        """Test lead validation - missing required fields"""
        invalid_lead = {
            "company_name": "Test Company",
            "city": "Mumbai"
            # Missing name and whatsapp_number
        }
        
        success, response = self.run_test(
            "Lead Validation (Missing Required Fields)",
            "POST",
            "api/leads",
            422,  # FastAPI validation error
            data=invalid_lead
        )
        return success

    def test_admin_login_correct(self):
        """Test admin login with correct password"""
        success, response = self.run_test(
            "Admin Login (Correct Password)",
            "POST",
            "api/admin/login",
            200,
            data={"password": "siteboard2024"}
        )
        
        if success and response.get('token'):
            self.admin_token = response['token']
            print(f"   Admin token received: {self.admin_token}")
            return True
        return False

    def test_admin_login_wrong(self):
        """Test admin login with wrong password"""
        success, response = self.run_test(
            "Admin Login (Wrong Password)",
            "POST",
            "api/admin/login",
            401,
            data={"password": "wrongpassword"}
        )
        return success

    def test_get_leads_without_auth(self):
        """Test getting leads without authorization"""
        success, response = self.run_test(
            "Get Leads (No Auth)",
            "GET",
            "api/admin/leads",
            401
        )
        return success

    def test_get_leads_with_auth(self):
        """Test getting leads with authorization"""
        if not self.admin_token:
            print("❌ No admin token available for authenticated test")
            return False
            
        success, response = self.run_test(
            "Get Leads (With Auth)",
            "GET",
            "api/admin/leads",
            200,
            headers={'Authorization': f'Bearer {self.admin_token}'}
        )
        
        if success:
            print(f"   Total leads: {response.get('total', 0)}")
            print(f"   Leads in response: {len(response.get('leads', []))}")
        
        return success and 'leads' in response and 'total' in response

def main():
    print("🚀 Starting SiteBoard API Tests")
    print("=" * 50)
    
    tester = SiteBoardAPITester()
    
    # Test sequence
    tests = [
        tester.test_health,
        tester.test_create_lead,
        tester.test_create_lead_validation,
        tester.test_admin_login_correct,
        tester.test_admin_login_wrong,
        tester.test_get_leads_without_auth,
        tester.test_get_leads_with_auth,
    ]
    
    for test in tests:
        test()
    
    # Print results
    print("\n" + "=" * 50)
    print(f"📊 TEST RESULTS")
    print(f"Tests passed: {tester.tests_passed}/{tester.tests_run}")
    print(f"Success rate: {(tester.tests_passed/tester.tests_run)*100:.1f}%")
    
    if tester.failed_tests:
        print(f"\n❌ FAILED TESTS:")
        for failed in tester.failed_tests:
            print(f"   - {failed.get('test', 'Unknown test')}")
            if 'error' in failed:
                print(f"     Error: {failed['error']}")
            else:
                print(f"     Expected: {failed.get('expected')}, Got: {failed.get('actual')}")
    
    if tester.tests_passed == tester.tests_run:
        print("\n🎉 All tests passed!")
        return 0
    else:
        print(f"\n⚠️  {tester.tests_run - tester.tests_passed} test(s) failed")
        return 1

if __name__ == "__main__":
    sys.exit(main())