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
* **Manual & AI Smart Reminders**:
  * If a deadline is near (&lt; 24h) or time is critical, faculty can click **"Send Reminder"**.
  * **✍️ Manual Mode**: Type custom instructions or warning messages.
  * **🤖 AI Nudge Mode**: Generates context-aware smart reminders using 3 AI tones:
    1. *Urgent & Strict* (Deadlines &lt; 24h, late marks warning)
    2. *Supportive & Encouraging* (Faculty office hours & help)
    3. *Action Checklist* (Step-by-step deliverable checklist)
  * **Real-time In-App Delivery**: When dispatched, reminders immediately show up in the student's notification bell menu!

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

## 🚀 How to Run
Simply open [`index.html`](./index.html) in any browser (Chrome, Edge, Firefox).
