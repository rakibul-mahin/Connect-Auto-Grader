# 🎓 Connect Automatic Mark Entry

This Chrome extension streamlines the process of entering student marks into `connect.bracu.ac.bd`. Instead of typing marks manually one by one, you can copy-paste them directly from your Google Sheet or Excel file in seconds.

---

## **STEP 1: Extension Setup** (One-Time Only)
Since this is a custom tool for faculty use, it is not available in the public Chrome Web Store. You need to load it manually once.

1.  **Download & Prepare:**
    Ensure you have the extension folder saved on your computer containing these 4 required files:
    * `manifest.json`
    * `popup.html`
    * `popup.js`
    * `content.js`

2.  **Install in Chrome:**
    * Open your **Chrome Browser** and type `chrome://extensions/` in the address bar (or go to Menu > Extensions > Manage Extensions).
    * In the **top-right corner**, toggle the switch to enable **Developer mode**.
    * In the **top-left corner**, click the **Load unpacked** button.
    * Select the folder you prepared in Step 1.

> If the extension you created is not visible in Chrome and then you have to simply PIN the extension so that it is visible.

*The extension icon should now appear in your browser toolbar.*

---

## **STEP 2: How to Use** (Routine Usage)

### 1. Prepare Your Data
Go to your final gradesheet (Google Sheet or Excel).
* Select and copy **only** the **Student ID** and **Total Marks** columns side-by-side.
* **Important:** Do not copy the header rows (e.g., "Student ID", "Marks"). Copy only the data.
* *Tip: Ensure marks are rounded if required by Connect.*

### 2. Navigate to Connect
Log in to [connect.bracu.ac.bd](https://connect.bracu.ac.bd/) and navigate to the marks entry page:
* `Exam Controller` -> `Exam Marks Entry` -> `(Select Course)` -> `Three dots (Menu)` -> `Final` (or Midterm)

> **Note:** Ensure you are on the specific page where the mark input boxes are visible before proceeding.

### 3. Run the Extension
* Click the **Extension Icon** in your Chrome toolbar.
* **Paste** the copied ID and Marks from your sheet into the text field.
* Click the **Start Auto-Fill** button.

### 4. Review & Submit
The extension will map the IDs from your sheet to the Connect page and fill in the marks.
* **Success:** Matched students will have their marks entered automatically.
* **Missing Students:** If an ID exists in your sheet but is **not** in Connect (e.g., a dropped student), the extension will display a list of these missing IDs for your reference.

> **Critical Note on Absences:** If a student is marked as **Absent** in your final exam, you must manually change their `Status` dropdown to **Absent** in Connect. The extension only fills the text box.

---

## ⚠️ Disclaimer & Important Notes

* **Manual Verification Required:** This tool is an automation assistant, **not a replacement for verification**. You must visually verify that the marks entered by this extension are correct before saving. The developer accepts no responsibility for grading errors.
* **Absent Students:** If a student has no mark in your sheet, the extension may skip them. You must manually verify "Absent" statuses are set correctly as required by the system.
* **Editing Rights:** Marks entered by this tool are not permanent until you submit them to the Chairperson. You can edit any field manually after the auto-fill runs.

### If you have any suggestions or feedback, feel free to let me know about it, I will try to update this in future. Thank You

Developed By:</br>
Name: Mohammad Rakibul Hasan Mahin</br>
Initials: RKBM</br>
Designation: Lecturer, Department of Computer Science and Engineering</br>
Email: mohammad.rakibul@bracu.ac.bd</br>