# 🎬 Video Presentation Script: LPU Academic Deadline Calendar

> **Project Title:** LPU Academic Deadline Calendar  
> **Team Members:**  
> - 👤 **Speaker 1:** Aditya Kumar (Roll No. 7)  
> - 👤 **Speaker 2:** Ronak Saini (Roll No. 27)  
> - 👤 **Speaker 3:** Shubham Kumar (Roll No. 29)  
> **Target Video Duration:** 5 to 7 Minutes  
> **Tech Stack:** HTML5, Modern CSS3 (Glassmorphism + Dark/Light Theme), Vanilla JavaScript (ES6+), LocalStorage

---

## ⏱️ Video Structure Breakdown

| Segment | Speaker | Topic / Demo Actions | Duration |
| :--- | :--- | :--- | :--- |
| **0:00 - 1:30** | **Aditya Kumar (Roll 7)** | Introduction, Problem Statement, LPU Branding & Month Grid | ~1.5 min |
| **1:30 - 3:15** | **Ronak Saini (Roll 27)** | Views, Student Completion, Pomodoro Timer & Calendar Sync | ~1.5 min |
| **3:15 - 5:15** | **Shubham Kumar (Roll 29)** | Faculty Security, Student Progress, Manual Reminders & Analytics | ~2.0 min |
| **5:15 - 5:45** | **All 3 Together** | 1-Click Printable Schedule, Tech Stack & Conclusion | ~45 sec |

---

## 📜 Full Step-by-Step Script

---

### 🎙️ Part 1: Introduction & Student Calendar Overview
**👤 Speaker: Aditya Kumar (Roll No. 7)**  
*🖥️ On-Screen: Main Dashboard (Month View)*

#### 🗣️ Speech:
> "Hello respected faculty members and everyone watching.  
> My name is **Aditya Kumar, Roll Number 7**, and along with my team partners **Ronak Saini (Roll 27)** and **Shubham Kumar (Roll 29)**, we are proud to present our web development group project: the **LPU Academic Deadline Calendar**.
>
> ### ❓ Why We Built This Project (Problem Statement):
> In universities like LPU, engineering students take 6 to 7 subjects per semester. Often, assignment deadlines, lab file submissions, project vivas, and exam dates are scattered across LMS, syllabus documents, and WhatsApp class groups. Because there is no single unified calendar, students frequently miss important deadlines or face extreme last-minute stress.
>
> ### 💡 Our Solution:
> We developed this responsive, unified academic web portal. As you can see at the top:
> - `[Action: Point cursor at header]` We have the **LPU Academic Calendar** header and our dedicated **Project Creators Ribbon** showing our roll numbers: 7, 27, and 29.
> - `[Action: Click on CSE326, MATHS, PHYSICS filters in the sidebar]` In the sidebar, all our exact subjects are pre-configured with distinct colors: **CSE326, MATHS, PHYSICS, CSE111, INT108, CHE110, and ECE120**.
> - `[Action: Hover over calendar cells]` Unlike standard calendars that only show dots, our calendar displays **readable micro-cards right on each day cell**—showing the subject code, exact deadline title, and due time!
> - `[Action: Click '+ New Deadline', fill a test task, and click Save]` Adding a new deadline is effortless: students can enter the title, choose the course, set the date and time, and it immediately renders onto the calendar with automatic LocalStorage persistence."
>
> "Now, I hand over to **Ronak Saini** to demonstrate the calendar views, student task completion, and productivity tools."

---

### 🎙️ Part 2: Dynamic Views, Task Completion & Study Focus
**👤 Speaker: Ronak Saini (Roll No. 27)**  
*🖥️ On-Screen: Switching between Views & Interacting with Sidebar*

#### 🗣️ Speech:
> "Thank you, Aditya. Hello everyone, my name is **Ronak Saini, Roll Number 27**.
>
> I will walk you through the dynamic view modes and student productivity features:
>
> ### 📅 1. Multiple Calendar Perspectives:
> - `[Action: Click 'Week View' tab]` On the top control bar, we have **Week View**, which gives students a focused 7-day column schedule to plan their upcoming week with direct quick-add buttons.
> - `[Action: Click 'Agenda & Countdowns' tab]` Next is our **Agenda View**. Here, all upcoming deadlines are chronologically grouped by date with clear badges for **TODAY, TOMORROW, and OVERDUE**. Every item displays a **live countdown timer**—for example, *'12h left'* or *'2d 4h left'*.
>
> ### ✅ 2. Interactive Task Completion Tracking:
> - `[Action: Click the round checkmark [✓] on an Agenda card]` As a student, once you submit your work, you simply click the checkmark button. Notice how it strikes through the title, updates to *'Completed'*, and instantly increases the **Done counter** in the top header.
>
> ### ⏱️ 3. Integrated Pomodoro Focus Study Timer:
> - `[Action: Scroll sidebar to Pomodoro Study Focus Timer]` When studying for a tough deadline like Discrete Math or Web Tech, students can use our built-in **Pomodoro Focus Timer**. With 1 click on **'Start'**, it begins a 25-minute focus session, and offers a **'Break'** button for a 5-minute breather.
>
> ### 📲 4. External Sync & Export:
> - `[Action: Click 'Sync .iCal' and 'CSV']` Students can click **'Sync .iCal'** to download a standard `.ics` file that directly imports into Google Calendar or Apple Calendar, or export a `.csv` spreadsheet for record-keeping."
>
> "Now, I will pass the screen to **Shubham Kumar**, who will demonstrate our Faculty Security System, Student Progress Monitor, and Academic Analytics."

---

### 🎙️ Part 3: Faculty Security, Student Monitor, Reminders & Analytics
**👤 Speaker: Shubham Kumar (Roll No. 29)**  
*🖥️ On-Screen: Role Switcher & Faculty Portal*

#### 🗣️ Speech:
> "Thank you, Ronak. Respected faculty, my name is **Shubham Kumar, Roll Number 29**.
>
> A major highlight of our project is the **Role-Based Access Control and Faculty Administrative Engine**:
>
> ### 🔒 1. Faculty Authentication & Security Shield:
> - `[Action: Click 'Faculty' button on the top right role switcher]` To prevent students from falsely switching to Faculty mode and broadcasting fake announcements, our system blocks unauthorized access and opens the **Faculty Verification Portal**.
> - `[Action: Type wrong password '123' and click Authenticate]` Notice the **card shake security animation** and the access-denied error warning!
> - `[Action: Click 'Auto-Fill' to populate lpu@faculty1 / faculty@123, click Authenticate]` When verified credentials are provided, access is granted. The purple **Faculty Admin Banner** activates, and the button changes to **'+ Publish Deadline'** with the ability to mark official syllabus notices.
>
> ### 👥 2. Subject-Wise Student Progress Monitor:
> - `[Action: Click 'Student Progress & Reminders' in the banner]` As faculty of CSE326 or Engineering Mathematics, teachers can open the **Class Progress Monitor**:
>   - We can switch between subjects using the tabs.
>   - In the roster, we can see enrolled students—including our own team members: **Roll 7 Aditya Kumar, Roll 27 Ronak Saini, and Roll 29 Shubham Kumar**.
>   - Faculty can review each student's submission status: *'Submitted'*, *'In Progress'*, or *'Pending / At Risk'*.
>
> ### 📢 3. Dispatching Manual Faculty Reminders:
> - `[Action: Click 'Send Reminder' on Roll No. 7 for CSE326]` If a deadline is less than 24 hours away, the button highlights with a warning icon.
> - Faculty can click **'Send Reminder'**, choose an official quick template (such as *Urgent Deadline Notice* or *Submission Reminder*), customize the message, and click **'Send Reminder'**.
> - `[Action: Close modal, switch to Student mode, click Notification Bell [🔔]]` When the student opens their notification bell, the faculty reminder appears right at the top with a **`[📢 Faculty Notice]`** badge!
>
> ### 📊 4. Academic Analytics & Printable Schedule:
> - `[Action: Click 'Analytics' in top bar]` The **Analytics Dashboard** provides visual workload distribution bar charts per course and submission efficiency metrics.
> - `[Action: Click 'Print' in top bar]` Finally, the **Print** button generates a formatted university examination timetable with the official LPU header and examiner signature lines, ready to save as PDF."

---

### 🎙️ Conclusion
**👤 All 3 Speakers Together / Shubham Kumar concludes:**

#### 🗣️ Speech:
> "To conclude, **LPU Academic Calendar** is built using pure **HTML5, modern responsive CSS3, and vanilla JavaScript**, requiring zero external backend installations and running completely offline through browser LocalStorage.  
>
> The entire code is hosted live on GitHub and accessible via GitHub Pages / Vercel.  
>
> On behalf of **Aditya Kumar (Roll 7)**, **Ronak Saini (Roll 27)**, and myself **Shubham Kumar (Roll 29)**, thank you very much for your time and guidance!"

---

## 💡 Quick Tips for Recording Your Video

1. **Screen Resolution:** Set your browser to full-screen (`F11`) with 100% zoom.
2. **Audio:** Speak clearly, keeping the microphone slightly away from your breath.
3. **Pacing:** Let each action on screen breathe for 1–2 seconds so the examiner can see the animations, badges, and modals.
4. **Testing Before Recording:** Run through the sequence once so everyone knows when their turn arrives.
