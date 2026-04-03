============================================================
Rediff Alert Handling Automation 
Playwright Automation Project - User Guide ============================================================

1. PROJECT OVERVIEW
This project automates alert handling and multiple window navigation on the Rediffmail login page using Playwright with TypeScript.
The automation demonstrates:
•	Browser launch and navigation
•	Handling JavaScript alerts
•	Validating alert text using assertions
•	Closing alerts gracefully
•	Navigating between parent and child windows
•	Capturing screenshots at key steps
•	Recording execution videos
This project is intended for learning and demonstration of Playwright automation concepts.

2. TECHNOLOGY STACK
Automation Tool : Playwright Language : TypeScript Test Runner : Playwright Test Browser : Chromium (default) Operating System : Windows / macOS / Linux

3. PROJECT STRUCTURE
Code
project-root
|
|-- tests
|   |-- rediff_alert_handling.spec.ts
|
|-- screenshots
|   |-- login_alert.png
|   |-- forgot_alert.png
|   |-- privacy_window.png
|
|-- videos
|   |-- test execution videos
|
|-- playwright.config.ts
|-- package.json
|-- README.txt
|-- node_modules

4. PREREQUISITES
The following software must be installed:
1.	Node.js (Version 16 or above)
2.	npm (comes with Node.js)
3.	Internet connection
Verify installation using:
node -v
npm -v

5. PROJECT SETUP
Step 1: Install dependencies
bash
npm install
Step 2: Install Playwright browsers
bash
npx playwright install

6. TEST EXECUTION
Run all tests:
bash
npx playwright test
Run specific test file:
bash
npx playwright test tests/rediff-alert-handling.spec.ts
Run test in headed mode (visible browser):
bash
npx playwright test --headed
View HTML test report:
bash
npx playwright show-report

7. TEST SCENARIO DETAILS
The test performs the following steps:
1.	Launch browser with video recording enabled
2.	Navigate to https://rediff.com
3.	Click on Sign in link
4.	Keep all fields empty
5.	Click on Sign In button
6.	Handle alert → Fetch text and verify correctness
7.	Close alert
8.	Click on Forgot Password link
9.	Click on Next button without filling details
10.	Handle alert → Fetch text and verify correctness
11.	Close alert and return to webpage
12.	Click on Privacy Policy link at bottom of page
13.	Verify respective page opens in new tab
14.	Close child window and return to parent
15.	Close browser context

8. SCREENSHOTS
Screenshots are saved in the screenshots folder:
•	login_alert.png : Alert after empty Sign In
•	forgot_alert.png : Alert after empty Forgot Password
•	privacy_window.png : Privacy Policy page in new tab
•	error.png : Captured only on test failure

9. VIDEO RECORDING
•	Video recording is enabled at BrowserContext level
•	Videos are saved in the videos folder
•	Each test execution generates a video automatically

10. ALERT & WINDOW HANDLING
The test handles alerts and multiple windows using:
•	page.on('dialog') to capture and validate alerts
•	dialog.message() to fetch alert text
•	dialog.accept() to close alerts
•	context.waitForEvent('page') to capture child windows
•	Promise.all() for synchronization
•	Child window operations performed independently
•	Child window closed before returning to parent window

11. ERROR HANDLING
•	Test logic wrapped inside try-catch block
•	On failure:
o	Error logged in console
o	Full-page screenshot captured
o	Test execution marked as failed

12. UTILITIES
Utility functions are used to:
•	Generate timestamps for screenshot file names
•	Avoid overwriting existing screenshots
Sample format:
Code
YYYY-MM-DD_HH-MM-SS

13. KEY PLAYWRIGHT CONCEPTS USED
•	BrowserContext
•	Page navigation and assertions
•	Locators and role-based selectors
•	Screenshot and video capture
•	Alert handling (page.on('dialog'))
•	Handling child windows
•	Test hooks (beforeAll, afterAll)

14. NOTES
•	Ensure screenshots and videos folders exist before execution
•	UI changes in Rediff website may require locator updates
•	Stable internet connection is required

15. AUTHOR
Name : Sadhama Thanuja
Role : Programmer Analyst Trainee
Location : Chennai
============================================================  ============================================================

