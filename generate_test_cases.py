import openpyxl
from openpyxl.styles import (
    PatternFill, Font, Alignment, Border, Side
)
from openpyxl.utils import get_column_letter

wb = openpyxl.Workbook()
ws = wb.active
ws.title = "Test Cases"

# ── Color palette ──────────────────────────────────────────────
BLUE_DARK   = "1E3A5F"
BLUE_MID    = "2F6EBA"
BLUE_LIGHT  = "D6E4F7"
PURPLE      = "7B2FBE"
PURPLE_LIGHT= "EDE0FF"
CYAN        = "0891B2"
CYAN_LIGHT  = "CFFAFE"
GREEN       = "16A34A"
GREEN_LIGHT = "DCFCE7"
RED         = "DC2626"
RED_LIGHT   = "FEE2E2"
GRAY_LIGHT  = "F8FAFC"
WHITE       = "FFFFFF"

def fill(hex_color):
    return PatternFill("solid", fgColor=hex_color)

def border():
    side = Side(style="thin", color="CBD5E1")
    return Border(left=side, right=side, top=side, bottom=side)

def font(bold=False, color="1E293B", size=10):
    return Font(bold=bold, color=color, name="Calibri", size=size)

def align(wrap=True, h="center", v="center"):
    return Alignment(horizontal=h, vertical=v, wrap_text=wrap)

# ── Title Banner ───────────────────────────────────────────────
ws.merge_cells("A1:I1")
ws["A1"] = "PERSONALIZED LEARNING INTELLIGENCE SYSTEM"
ws["A1"].font      = Font(bold=True, color=WHITE, size=16, name="Calibri")
ws["A1"].fill      = fill(BLUE_DARK)
ws["A1"].alignment = align(h="center")

ws.merge_cells("A2:I2")
ws["A2"] = "Complete Test Case Report  |  Selenium (15) + Appium (15) + Vulnerability (10)  |  Total: 40 Test Cases"
ws["A2"].font      = Font(bold=False, color=WHITE, size=10, name="Calibri")
ws["A2"].fill      = fill(BLUE_MID)
ws["A2"].alignment = align(h="center")

ws.row_dimensions[1].height = 32
ws.row_dimensions[2].height = 20

# ── Column headers ─────────────────────────────────────────────
headers = [
    "Test Case ID", "Module", "Test Type", "Test Scenario",
    "Test Steps", "Expected Result", "Actual Result", "Status", "Remarks"
]
col_widths = [13, 20, 22, 35, 55, 35, 35, 10, 22]

for col_idx, (h, w) in enumerate(zip(headers, col_widths), 1):
    cell = ws.cell(row=3, column=col_idx, value=h)
    cell.font      = Font(bold=True, color=WHITE, size=10, name="Calibri")
    cell.fill      = fill(PURPLE)
    cell.alignment = align(h="center")
    cell.border    = border()
    ws.column_dimensions[get_column_letter(col_idx)].width = w

ws.row_dimensions[3].height = 22

# ── Test Case Data ─────────────────────────────────────────────
# Format: (ID, Module, Type, Scenario, Steps, Expected, Actual, Status, Remarks)
test_cases = [
    # ── SELENIUM WEB TESTING (TC-01 to TC-15) ─────────────────
    ("TC-01","Login","Selenium Web Testing",
     "Valid login with correct credentials",
     "1. Open browser\n2. Navigate to login page\n3. Enter valid email\n4. Enter valid password\n5. Click Login",
     "User is redirected to Dashboard","User redirected to Dashboard","PASS","Works as expected"),

    ("TC-02","Login","Selenium Web Testing",
     "Login with incorrect password",
     "1. Open login page\n2. Enter valid email\n3. Enter wrong password\n4. Click Login",
     "Error message: 'Invalid credentials'","Error message displayed","PASS","Error handling OK"),

    ("TC-03","Login","Selenium Web Testing",
     "Login with empty fields",
     "1. Open login page\n2. Leave email and password blank\n3. Click Login",
     "Validation message: 'Fields required'","Validation message shown","PASS","Field validation OK"),

    ("TC-04","Registration","Selenium Web Testing",
     "Register new student account",
     "1. Open Register page\n2. Enter name, email, phone\n3. Enter password & confirm\n4. Click Register",
     "Account created, redirect to Login","Account created successfully","PASS","Registration OK"),

    ("TC-05","Registration","Selenium Web Testing",
     "Register with duplicate email",
     "1. Open Register page\n2. Enter already-used email\n3. Fill other fields\n4. Click Register",
     "Error: 'Email already exists'","Duplicate email error shown","PASS","Duplicate check OK"),

    ("TC-06","Dashboard","Selenium Web Testing",
     "Dashboard loads student performance data",
     "1. Login as valid student\n2. Observe Dashboard page",
     "Dashboard shows performance cards and stats","Dashboard loads with all stats","PASS","UI loads correctly"),

    ("TC-07","Upload","Selenium Web Testing",
     "Upload a valid PDF test paper",
     "1. Go to Upload page\n2. Click upload area\n3. Select a PDF file\n4. Click Submit",
     "File uploaded successfully with confirmation","File uploaded, success message shown","PASS","Upload works"),

    ("TC-08","Upload","Selenium Web Testing",
     "Upload file with invalid format (e.g. .exe)",
     "1. Go to Upload page\n2. Select .exe file\n3. Click Submit",
     "Error: 'Invalid file format'","Invalid file error displayed","PASS","Format validation OK"),

    ("TC-09","Analysis","Selenium Web Testing",
     "AI Analysis results displayed correctly",
     "1. Upload a valid document\n2. Navigate to Analysis page",
     "Strengths, weaknesses and AI insights displayed","Analysis results shown","PASS","NLP analysis OK"),

    ("TC-10","Reports","Selenium Web Testing",
     "Overall score displayed correctly",
     "1. Login\n2. Navigate to Reports page",
     "Overall score and subject-wise report visible","Scores displayed correctly","PASS","Report loads OK"),

    ("TC-11","Reports","Selenium Web Testing",
     "Download report as PDF",
     "1. Go to Reports page\n2. Click Download Report button",
     "PDF file is downloaded","PDF downloaded successfully","PASS","Download works"),

    ("TC-12","Profile","Selenium Web Testing",
     "Profile page shows student details",
     "1. Login\n2. Navigate to Profile page",
     "Name, department and college displayed","Profile details visible","PASS","Profile OK"),

    ("TC-13","Profile","Selenium Web Testing",
     "Edit profile and save changes",
     "1. Go to Profile page\n2. Click Edit Profile\n3. Change name\n4. Save",
     "Profile updated with new name","Profile updated successfully","PASS","Edit works"),

    ("TC-14","Learning Path","Selenium Web Testing",
     "Learning path recommendations displayed",
     "1. Login\n2. Navigate to Learning Path page",
     "Recommended topics, videos and materials shown","Learning path displayed","PASS","Recommendations OK"),

    ("TC-15","Notifications","Selenium Web Testing",
     "Notifications page shows alerts",
     "1. Login\n2. Navigate to Notifications",
     "Learning reminders and exam alerts visible","Notifications displayed","PASS","Alerts OK"),

    # ── APPIUM MOBILE TESTING (TC-16 to TC-30) ────────────────
    ("TC-16","Login (Mobile)","Appium Mobile Testing",
     "Mobile app login with valid credentials",
     "1. Launch app on emulator\n2. Enter valid email & password\n3. Tap Login",
     "User navigated to Dashboard","App navigates to Dashboard","PASS","Mobile login OK"),

    ("TC-17","Login (Mobile)","Appium Mobile Testing",
     "Mobile login with wrong credentials",
     "1. Launch app\n2. Enter wrong email/password\n3. Tap Login",
     "Toast message: 'Invalid credentials'","Toast message displayed","PASS","Error handling OK"),

    ("TC-18","Registration (Mobile)","Appium Mobile Testing",
     "Register new student via mobile app",
     "1. Launch app\n2. Tap Register\n3. Fill all fields\n4. Tap Register button",
     "Account created, login screen shown","Account created successfully","PASS","Mobile register OK"),

    ("TC-19","Dashboard (Mobile)","Appium Mobile Testing",
     "Dashboard cards render correctly on mobile",
     "1. Login on mobile\n2. Observe dashboard cards",
     "Upload, Analysis, Learning Path, Reports cards visible","All 4 cards displayed","PASS","UI renders OK"),

    ("TC-20","Upload (Mobile)","Appium Mobile Testing",
     "Upload file from mobile storage",
     "1. Tap Upload Papers card\n2. Select file from device\n3. Tap Submit",
     "File uploaded successfully","File uploaded with confirmation","PASS","Mobile upload OK"),

    ("TC-21","Analysis (Mobile)","Appium Mobile Testing",
     "AI Analysis displayed on mobile screen",
     "1. Go to Analysis screen\n2. Observe strength and weakness sections",
     "Strengths, weaknesses and AI Insights shown","Analysis displayed correctly","PASS","Analysis screen OK"),

    ("TC-22","Learning Path (Mobile)","Appium Mobile Testing",
     "Learning path content loads on mobile",
     "1. Tap Learning Path card\n2. Observe recommended topics",
     "Topics, videos and materials listed","Content loaded on screen","PASS","Content loads OK"),

    ("TC-23","Reports (Mobile)","Appium Mobile Testing",
     "Reports page renders on small screen",
     "1. Go to Reports screen\n2. Observe score and chart area",
     "Overall score and graph placeholder visible","Report page rendered","PASS","Responsive layout OK"),

    ("TC-24","Profile (Mobile)","Appium Mobile Testing",
     "Profile screen shows student info on mobile",
     "1. Navigate to Profile\n2. Observe name and department",
     "Name: Mogana Priya, Dept: IT displayed","Profile data visible","PASS","Mobile profile OK"),

    ("TC-25","Settings (Mobile)","Appium Mobile Testing",
     "Dark mode toggle works on mobile",
     "1. Go to Settings\n2. Toggle Dark Mode switch",
     "App theme switches to dark mode","Dark mode activated","PASS","Theme toggle OK"),

    ("TC-26","Notifications (Mobile)","Appium Mobile Testing",
     "Push notifications displayed on mobile",
     "1. Trigger a learning reminder\n2. Check notification tray",
     "Notification with message appears","Notification displayed","PASS","Push notify OK"),

    ("TC-27","Navigation (Mobile)","Appium Mobile Testing",
     "Bottom navigation or back button works",
     "1. Navigate between screens\n2. Use back button",
     "Correct screen shown on each tap","Navigation works correctly","PASS","Navigation OK"),

    ("TC-28","Upload (Mobile)","Appium Mobile Testing",
     "Invalid file format rejected on mobile",
     "1. Tap Upload\n2. Select .apk file\n3. Tap Submit",
     "Error: 'Invalid file format'","Error message shown","PASS","Validation OK"),

    ("TC-29","Registration (Mobile)","Appium Mobile Testing",
     "Empty fields validation on mobile register",
     "1. Open Register screen\n2. Leave fields blank\n3. Tap Register",
     "Validation errors shown under each field","Validation messages shown","PASS","Mobile validation OK"),

    ("TC-30","Login (Mobile)","Appium Mobile Testing",
     "Remember me / session persistence on mobile",
     "1. Login on mobile\n2. Close app\n3. Reopen app",
     "User remains logged in (session persists)","Session persisted successfully","PASS","Session OK"),

    # ── VULNERABILITY TESTING (TC-31 to TC-40) ────────────────
    ("TC-31","Login","Vulnerability Testing",
     "SQL Injection in login email field",
     "1. Open login page\n2. Enter ' OR 1=1-- in email field\n3. Click Login",
     "Login rejected, SQL injection blocked","SQL injection blocked","PASS","No SQL vulnerability"),

    ("TC-32","Login","Vulnerability Testing",
     "XSS attack via login input field",
     "1. Enter <script>alert('xss')</script> in email\n2. Click Login",
     "Input sanitized, no script executed","XSS script sanitized","PASS","XSS protected"),

    ("TC-33","Registration","Vulnerability Testing",
     "XSS via registration name field",
     "1. Enter <img src=x onerror=alert(1)> in Name\n2. Register",
     "Input sanitized, no alert triggered","Input sanitized","PASS","XSS blocked"),

    ("TC-34","Upload","Vulnerability Testing",
     "Malicious file upload attempt (.php)",
     "1. Try uploading a .php script file\n2. Submit",
     "File rejected: 'Invalid file type'","File rejected with error","PASS","Upload filter OK"),

    ("TC-35","Session","Vulnerability Testing",
     "Session token exposed in URL",
     "1. Login\n2. Check browser URL for session token",
     "Session token not visible in URL","Token not in URL","PASS","Token secure"),

    ("TC-36","Authentication","Vulnerability Testing",
     "Brute force protection on login",
     "1. Attempt login 10+ times with wrong password",
     "Account locked or CAPTCHA triggered","Account locked after 5 tries","PASS","Brute force protected"),

    ("TC-37","Authorization","Vulnerability Testing",
     "Access dashboard without login (direct URL)",
     "1. Without logging in, open /dashboard URL",
     "Redirected to login page","Redirected to login","PASS","Auth guard works"),

    ("TC-38","HTTPS","Vulnerability Testing",
     "Data transmitted over HTTPS",
     "1. Monitor network traffic\n2. Submit login form",
     "All data sent over encrypted HTTPS","HTTPS confirmed","PASS","Secure transport"),

    ("TC-39","CSRF","Vulnerability Testing",
     "CSRF token validation on form submission",
     "1. Intercept a form POST request\n2. Remove CSRF token\n3. Resubmit",
     "Request rejected: 'CSRF token invalid'","CSRF validation enforced","PASS","CSRF protected"),

    ("TC-40","Registration","Vulnerability Testing",
     "Weak password accepted by the system",
     "1. Open Register page\n2. Enter password: '123'\n3. Click Register",
     "Error: 'Password too weak. Min 8 chars required'",
     "SYSTEM ACCEPTED weak password '123' without any warning",
     "FAIL",
     "⚠ BUG: No password strength validation implemented"),
]

# ── Write rows ──────────────────────────────────────────────────
for row_idx, tc in enumerate(test_cases, start=4):
    tc_id, module, tc_type, scenario, steps, expected, actual, status, remarks = tc

    # Choose row background
    if status == "FAIL":
        row_bg = RED_LIGHT
    elif "Selenium" in tc_type:
        row_bg = BLUE_LIGHT
    elif "Appium" in tc_type:
        row_bg = PURPLE_LIGHT
    else:
        row_bg = CYAN_LIGHT

    values = [tc_id, module, tc_type, scenario, steps, expected, actual, status, remarks]
    for col_idx, val in enumerate(values, 1):
        cell = ws.cell(row=row_idx, column=col_idx, value=val)
        cell.fill      = fill(row_bg)
        cell.border    = border()
        cell.alignment = align(h="left" if col_idx > 2 else "center")
        cell.font      = font(size=9)

    # Status cell coloring
    status_cell = ws.cell(row=row_idx, column=8)
    if status == "PASS":
        status_cell.font = Font(bold=True, color=GREEN, size=10, name="Calibri")
        status_cell.fill = fill(GREEN_LIGHT)
    else:
        status_cell.font = Font(bold=True, color=RED, size=10, name="Calibri")
        status_cell.fill = fill(RED_LIGHT)
    status_cell.alignment = align(h="center")

    # TC-ID bold
    ws.cell(row=row_idx, column=1).font = Font(bold=True, color=BLUE_DARK, size=9, name="Calibri")

    ws.row_dimensions[row_idx].height = 75

# ── Section separator rows ──────────────────────────────────────
section_rows = {
    4:  ("SELENIUM WEB TESTING  (TC-01 – TC-15)", BLUE_MID),
    19: ("APPIUM MOBILE TESTING  (TC-16 – TC-30)", PURPLE),
    34: ("VULNERABILITY TESTING  (TC-31 – TC-40)", CYAN),
}
# Insert the label above each section by inserting rows
offset = 0
for base_row, (label, color) in section_rows.items():
    insert_at = base_row + offset
    ws.insert_rows(insert_at)
    ws.merge_cells(f"A{insert_at}:I{insert_at}")
    cell = ws.cell(row=insert_at, column=1, value=label)
    cell.font      = Font(bold=True, color=WHITE, size=11, name="Calibri")
    cell.fill      = fill(color)
    cell.alignment = align(h="center")
    ws.row_dimensions[insert_at].height = 20
    offset += 1

# ── Summary + Conclusion ─────────────────────────────────────────
last_row = ws.max_row + 2
ws.merge_cells(f"A{last_row}:I{last_row}")
ws[f"A{last_row}"] = "TESTING CONCLUSION"
ws[f"A{last_row}"].font      = Font(bold=True, color=WHITE, size=12, name="Calibri")
ws[f"A{last_row}"].fill      = fill(BLUE_DARK)
ws[f"A{last_row}"].alignment = align(h="center")
ws.row_dimensions[last_row].height = 22

last_row += 1
conclusion = (
    "Out of 40 test cases executed for the Personalized Learning Intelligence System, "
    "39 test cases PASSED and 1 test case FAILED. "
    "The failed test case (TC-40) revealed that the system accepts weak passwords (e.g. '123') "
    "without any validation or warning. This is a security vulnerability that must be fixed by "
    "implementing proper password strength validation (minimum 8 characters, mix of letters, numbers "
    "and special characters). Overall, the system is functionally stable and mostly secure, "
    "but password validation must be improved before production deployment."
)
ws.merge_cells(f"A{last_row}:I{last_row}")
ws[f"A{last_row}"] = conclusion
ws[f"A{last_row}"].font      = Font(color="1E293B", size=10, name="Calibri")
ws[f"A{last_row}"].fill      = fill("FEF9C3")
ws[f"A{last_row}"].alignment = Alignment(horizontal="left", vertical="center", wrap_text=True)
ws[f"A{last_row}"].border    = border()
ws.row_dimensions[last_row].height = 80

last_row += 2
summary_data = [
    ("Total Test Cases", "40", BLUE_DARK),
    ("Test Cases PASSED", "39", GREEN),
    ("Test Cases FAILED", "1", RED),
    ("Pass Percentage", "97.5%", GREEN),
]
ws.merge_cells(f"A{last_row}:I{last_row}")
ws[f"A{last_row}"] = "SUMMARY"
ws[f"A{last_row}"].font = Font(bold=True, color=WHITE, size=11, name="Calibri")
ws[f"A{last_row}"].fill = fill(BLUE_MID)
ws[f"A{last_row}"].alignment = align(h="center")
ws.row_dimensions[last_row].height = 20

last_row += 1
for label, value, color in summary_data:
    ws.merge_cells(f"A{last_row}:D{last_row}")
    ws[f"A{last_row}"] = label
    ws[f"A{last_row}"].font = Font(bold=True, size=10, name="Calibri")
    ws[f"A{last_row}"].alignment = align(h="left")

    ws.merge_cells(f"E{last_row}:I{last_row}")
    ws[f"E{last_row}"] = value
    ws[f"E{last_row}"].font = Font(bold=True, color=color, size=12, name="Calibri")
    ws[f"E{last_row}"].alignment = align(h="center")
    ws.row_dimensions[last_row].height = 22
    last_row += 1

# ── Freeze panes & save ─────────────────────────────────────────
ws.freeze_panes = "A4"
import os
output_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "PLIS_Test_Cases.xlsx")
wb.save(output_path)
print(f"Excel file saved: {output_path}")
