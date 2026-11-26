# LPU Academic Deadline Calendar

### 🌟 Project Created By:
- **Roll No. 7**: **Aditya Kumar**
- **Roll No. 27**: **Ronak Saini**
- **Roll No. 29**: **Shubham Kumar**

> **Course Specific Deliverable:** Web Development (HTML5, Modern CSS3, Vanilla JavaScript)  
> **Institution:** Lovely Professional University (LPU)

---

## 🎯 Project Overview
**LPU Academic Deadline Calendar** is an academic deadline management system built specifically for Lovely Professional University (LPU) students. It provides a single calendar view where students track their course deadlines and instructors publish official exam/project syllabus notices.

---

## 🔐 Role-Based Access Control & Security System

To prevent unauthorized students from switching to Faculty mode and publishing fake announcements, **AcademiSync implements role authentication**:

### 1. 👨‍🎓 Student Role (Public / Unrestricted)
* **Access**: Default mode.
* **Capabilities**:
  * View all academic calendar events and deadlines.
  * Check off completed assignments with personal progress tracking.
  * Live countdown remaining timers.
  * Export to Google/Apple Calendar (`.ics`) and `.csv`.
  * *Restricted*: Cannot broadcast official announcements or configure courses.

### 2. 👨‍🏫 Faculty Role (Password-Protected & Authenticated)
* **Access**: Requires authentication through the **Faculty Verification Portal**.
* **Security Credentials**: `ID: lpu@faculty1` | `Password: faculty@123` *(also accepts `lpu@123`)*.
* **Student Progress Monitor**:
  * Faculty can view the **Class Deliverable Progress** for their specific subjects (`CSE326`, `MATHS`, `PHYSICS`, `CSE111`, `INT108`, `CHE110`, `ECE120`).
  * Shows each student (Roll No. 7, 27, 29, 14, 38) with real-time submission percentage and status (`Submitted`, `In Progress`, `Pending / At Risk`).
* **Manual Faculty Reminders**:
  * If a deadline is near (&lt; 24h) or time is critical, faculty can click **"Send Reminder"**.
  * **✍️ Manual Composition**: Faculty can compose a custom instruction or warning message to individual students.
  * **Quick Templates**: 1-click official templates for Urgent Deadline Notices, Submission Reminders, and Office Hours queries.
  * **Real-time In-App Delivery**: When dispatched, reminders immediately show up in the student's notification bell menu with an official faculty badge!

#### 🔑 Verified Faculty Credentials:
| Designation | Faculty ID | Password |
| :--- | :--- | :--- |
| **LPU Course Instructor** *(Primary)* | `lpu@faculty1` | `faculty@123` *(or `lpu@123`)* |
| **Academic Admin** | `admin` | `admin123` |

*(A convenient **"Auto-Fill"** button is also built into the login modal for quick testing during demonstrations).*

---

## 📚 Enrolled Subjects Configured
- **`CSE326`**: Internet & Web Technologies (Theme: Indigo)
- **`MATHS`**: Engineering Mathematics (Theme: Purple)
- **`PHYSICS`**: Engineering Physics (Theme: Amber)
- **`CSE111`**: Computer Programming (Python) (Theme: Emerald)
- **`INT108`**: Python Programming Essentials (Theme: Cyan)
- **`CHE110`**: Environmental Studies & Engineering Chemistry (Theme: Rose)
- **`ECE120`**: Basic Electrical & Electronics Engineering (Theme: Orange)

---

## 🚀 Advanced Productivity & Analytics Features

1. **📊 Academic Analytics & Workload Dashboard**:
   - 1-Click modal showing real-time statistical breakdowns.
   - Proportional bar charts for course workload (`CSE326`, `MATHS`, etc.).
   - Deliverable category breakdown (Assignments, Exams, Labs, Quizzes, Projects).
   - Urgency & priority load index.

2. **🖨️ 1-Click Printable University Schedule (PDF)**:
   - Formats a print-ready document formatted with the official **Lovely Professional University (LPU)** header.
   - Includes candidate roll numbers (**7, 27, 29**), course timetable, and formal signature blocks for candidates and faculty examiners.

3. **⏱️ Integrated Pomodoro Focus Study Timer**:
   - Built-in 25-minute focus session and 5-minute break timer in the sidebar.
   - Designed to keep students concentrated on approaching deliverables.

4. **🔄 Reset Demo Data**:
   - 1-Click reset action in the Analytics modal to easily restore clean sample records anytime during project evaluation.

---

## 🚀 How to Run
Simply open [`index.html`](./index.html) in any browser (Chrome, Edge, Firefox).
