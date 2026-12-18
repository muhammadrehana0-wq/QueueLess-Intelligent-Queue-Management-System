# Project Requirements Specification

**Project Title:** QueueLess – An Intelligent Queue Management and Waiting-Time Prediction System for University Student Services  
**Document ID:** `01-Project-Requirements`  
**Document Version:** `1.0` (Initial Baseline)  
**Academic Level:** Level 6 Computing (BSc Honours Final Year Project)  
**Date:** 18 December 2026  
**Project Phase:** Phase 1 – Requirements Analysis & Specification  

---

> **Implementation Status Notice (Proposed vs. Implemented Features)**  
> This document serves as the **initial project requirements specification** for *QueueLess*. At the time of authoring, the project workspace contains **no implemented software modules, database schemas, user interfaces, or trained Machine Learning (ML) models**. Every capability, architectural component, and prediction mechanism detailed in this document represents a **proposed requirement** planned for future design, implementation, training, and evaluation phases. No empirical test results, production metrics, or pre-trained ML accuracies are claimed herein.

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [Project Overview](#2-project-overview)
3. [Background and Problem Statement](#3-background-and-problem-statement)
4. [Project Aim](#4-project-aim)
5. [Project Objectives](#5-project-objectives)
6. [Project Scope](#6-project-scope)
7. [Stakeholders](#7-stakeholders)
8. [Functional Requirements (FR01–FR10)](#8-functional-requirements-fr01fr10)
9. [Non-Functional Requirements (NFR01–NFR07)](#9-non-functional-requirements-nfr01nfr07)
10. [Student Requirements](#10-student-requirements)
11. [Admin/Staff Requirements](#11-adminstaff-requirements)
12. [Hardware Requirements](#12-hardware-requirements)
13. [Software Requirements](#13-software-requirements)
14. [System Constraints](#14-system-constraints)
15. [Assumptions](#15-assumptions)

---

## 1. Introduction

### 1.1 Purpose of the Document

This Project Requirements Specification (PRS) defines the baseline functional, non-functional, user, technical, and operational requirements for **QueueLess – An Intelligent Queue Management and Waiting-Time Prediction System for University Student Services**. Prepared as the foundational engineering deliverable for a Level 6 Computing Final Year Project, this document establishes a clear, verifiable specification to guide subsequent phases of system architecture design, full-stack implementation, Machine Learning (ML) model development, and critical evaluation.

### 1.2 Intended Audience

This specification is intended for the following readers:

- **Academic Supervisor and Project Assessors:** To evaluate the scope, technical depth, feasibility, and academic rigour of the proposed project prior to design and build stages.
- **Project Developer (Level 6 Student):** To serve as a single source of truth for system features, requirement traceability, architectural constraints, and acceptance criteria.
- **Conceptual University Service Stakeholders:** To illustrate how student service administrators, counter personnel, and students interact with the proposed solution.

### 1.3 Document Conventions and Status Distinction

To maintain strict traceability and prevent ambiguity between planned work and completed artefacts, the following conventions apply throughout this document:

- **Proposed vs. Implemented Classification:** All requirements carry an explicit status label. Because this is the initial requirements baseline, all features are currently tagged as **`Proposed (Not Yet Implemented)`**. Subsequent project deliverables will track progression toward implementation and verification.
- **Requirement Identifiers:** Requirements are uniquely indexed using structured prefixes:
  - `FR01`–`FR10`: Core Functional Requirements
  - `NFR01`–`NFR07`: Non-Functional Quality Attributes
  - `SR01`–`SR06`: Student User Requirements
  - `AR01`–`AR06`: Administrative and Counter Staff Requirements
- **Prioritisation Scheme (MoSCoW):**
  - **Must Have:** Essential capability required for the minimum viable academic prototype.
  - **Should Have:** Important capability that substantially enhances operational effectiveness or user experience.
  - **Could Have:** Desirable enhancement subject to schedule capacity.

---

## 2. Project Overview

**QueueLess** is a proposed web-based, intelligent virtual queue management and waiting-time prediction system tailored specifically for multi-department university student services. Instead of requiring students to wait physically in congested administrative lobbies or rely on static paper ticket dispensers, the proposed platform allows students to register, browse active campus service departments, obtain a digital queue token remotely, monitor their live queue position, receive timely notifications, and view an ML-estimated waiting time.

On the service delivery side, QueueLess proposes a dedicated administrative and counter-staff dashboard enabling staff members to manage departmental queues, call the next eligible token in sequence, handle missed tokens through a structured grace-period recovery mechanism, and examine historical queue statistics.

### High-Level Capability Comparison: Current Baseline vs. Proposed System

| System Component | Current Baseline (Initial Stage) | Proposed Target System (Planned) |
| :--- | :--- | :--- |
| **Student Portal** | Not implemented | Responsive web application supporting registration, login, department browsing, digital token generation, live queue tracking, and personal history. |
| **Queue Engine** | Not implemented | Stateful, transaction-safe backend managing multi-department queues, token lifecycles, and missed-token recovery windows. |
| **Waiting-Time Prediction** | Not implemented (no model trained) | Proposed supervised ML regression pipeline trained on ethically sourced or simulated queue logs, paired with a deterministic fallback heuristic. |
| **Notification Subsystem** | Not implemented | Event-driven alerts (in-app real-time updates, browser notifications, and optional email notifications) for approaching turns, calls, and recovery windows. |
| **Admin / Staff Dashboard** | Not implemented | Role-protected interface for calling next tokens, managing counter states, configuring service parameters, and reviewing operational analytics. |

---

## 3. Background and Problem Statement

### 3.1 Operational Context of University Student Services

Higher education institutions operate central student service hubs encompassing diverse administrative and advisory functions—for illustrative example, Academic Registry, Tuition and Finance Support, International Student Advisory, Examinations, IT Helpdesk, and Student Welfare. Student demand across these services is highly seasonal and non-uniform, with sharp surges occurring during enrolment weeks, module registration windows, assessment periods, and fee payment deadlines.

### 3.2 Limitations of Traditional Queue Practices

Conventional university queue management typically relies on either unstructured physical queues or standalone numbered paper-ticket dispensers. These approaches exhibit several recurring operational and user-experience deficiencies:

1. **Physical Presence Dependency and Lobby Congestion:** Students must remain physically inside or adjacent to service waiting areas to hear verbal announcements or monitor wall-mounted displays, causing overcrowding during peak periods and interfering with students' academic schedules.
2. **Absence of Reliable Waiting-Time Feedback:** Paper ticketing systems and basic digital counters rarely estimate waiting times accurately. When simple static averages are used (e.g., multiplying queue length by a fixed constant), they fail to account for dynamic variables such as enquiry complexity, number of active staff counters, time-of-day load, and recent service throughput.
3. **Rigid Missed-Turn Handling:** If a student steps away briefly due to an unexpectedly long wait and misses their call, traditional queues frequently void their ticket outright, forcing them to rejoin at the back of the queue and creating frustration for both students and staff.
4. **Limited Operational Visibility:** Without granular, digital timestamp logs capturing arrival, wait, service, and abandonment events, department supervisors lack empirical data to optimise counter staffing or identify seasonal bottlenecks.

### 3.3 Problem Statement

> University student service centres lack an accessible, unified digital queuing platform capable of supporting remote virtual check-in, adaptive Machine Learning waiting-time estimation, structured missed-token recovery, and granular operational analytics. Consequently, students experience unnecessary physical waiting and schedule uncertainty, while administrative staff lack real-time and historical insights required to manage service throughput effectively.

**QueueLess** addresses this gap by proposing an integrated software and ML architecture designed specifically around university multi-department service workflows.

---

## 4. Project Aim

The overarching aim of this Final Year Project is:

> **To design, implement, and critically evaluate a secure, web-based intelligent queue management and Machine Learning waiting-time prediction prototype (*QueueLess*) for university student services, enabling remote digital queuing, fair missed-token recovery, streamlined counter operations, and data-driven queue analytics.**

---

## 5. Project Objectives

To achieve the project aim within a Level 6 academic framework, the following measurable objectives (`OBJ-01` to `OBJ-07`) are established:

| Objective ID | Objective Description | Target Phase |
| :--- | :--- | :--- |
| **OBJ-01** | Conduct requirements engineering and domain analysis for multi-department university student services, documenting functional, non-functional, and stakeholder specifications. | Phase 1 (Current) |
| **OBJ-02** | Design a modular system architecture, relational database schema, and accessible UI/UX wireframes for both Student and Admin/Staff interfaces. | Phase 2 (Design) |
| **OBJ-03** | Implement core queue management workflows including student authentication, department selection, digital token generation, live position tracking, and atomic "call next token" counter controls. | Phase 3 (Build) |
| **OBJ-04** | Implement an event-driven notification system and a time-bounded missed-token recovery workflow that balances fairness with queue throughput. | Phase 3 (Build) |
| **OBJ-05** | Formulate, train, and evaluate a proposed Machine Learning waiting-time prediction model using ethically compliant synthetic/simulated (or appropriately anonymised) queue datasets, benchmarking its accuracy against a baseline rolling-average heuristic. *(Note: Model is not yet trained.)* | Phase 4 (ML & Integration) |
| **OBJ-06** | Develop an administrative analytics module providing historical queue statistics, service performance indicators, and prediction accuracy tracking. | Phase 4 (ML & Integration) |
| **OBJ-07** | Perform systematic verification—covering functional testing, API/concurrency checks, usability/accessibility inspection, and critical academic evaluation—prior to final dissertation submission. | Phase 5 (Testing & Evaluation) |

---

## 6. Project Scope

### 6.1 In-Scope (Proposed System Features)

The proposed initial release (v1.0 academic prototype) encompasses the following boundaries:

- **Student-Facing Web Application (Proposed):** Account registration and authentication; department catalogue view; digital token issuance and voluntary cancellation; live queue position monitoring; ML-estimated waiting time display; notification alerts; self-service missed-token recovery; and personal visit history.
- **Admin/Staff Web Portal (Proposed):** Secure staff login; counter assignment and availability management; "Call Next Token" and token lifecycle controls (`Called`, `Serving`, `Completed`, `Missed`); department and grace-period configuration; live queue oversight; and historical statistics dashboard with exportable records.
- **ML Waiting-Time Prediction Service (Proposed):** Feature extraction pipeline, offline model training and validation scripts, and live inference API integrated with a fallback heuristic estimator.
- **Database and Audit Logging (Proposed):** Persistent storage of users, departments, counters, tokens, status transitions, and historical timestamps.

### 6.2 Out-of-Scope (Explicit Exclusions)

To preserve feasibility within Level 6 project constraints, the following items are excluded from the v1.0 scope:

- **Enterprise University Integrations:** Direct live integration with institutional Single Sign-On (SSO / Shibboleth / Azure AD) or proprietary Student Information Systems (SIS) and ERP databases.
- **Dedicated Physical Kiosk Hardware & Thermal Printers:** Integration with proprietary lobby kiosk hardware, physical card swipers, or thermal receipt printers.
- **Native Mobile Applications:** Dedicated iOS (Swift) or Android (Kotlin) app-store binaries; mobile access will be delivered via a responsive web interface.
- **Commercial Paid SMS Gateways:** Automated paid international SMS messaging; notifications will utilise free web/in-app real-time channels and optional standard email protocols.
- **Live Production Rollout:** Deployment onto official university IT infrastructure with live student PII without separate institutional governance approval.

### 6.3 Proposed vs. Implemented Feature Matrix

The table below explicitly distinguishes proposed functionality from current implementation status:

| Feature Area | Implemented Status (Current) | Proposed Target Capability |
| :--- | :--- | :--- |
| Student Registration & Login (`FR01`) | **Not Implemented** | Proposed secure web authentication and RBAC |
| Department Selection (`FR02`) | **Not Implemented** | Proposed live department status and queue preview |
| Digital Token Generation (`FR03`) | **Not Implemented** | Proposed unique token issuance with anti-duplication |
| Live Queue Position Tracking (`FR04`) | **Not Implemented** | Proposed real-time position and status updates |
| ML Waiting-Time Prediction (`FR05`) | **Not Implemented (Untrained)** | Proposed regression model + baseline heuristic fallback |
| Event Notifications (`FR06`) | **Not Implemented** | Proposed in-app, browser push, and optional email alerts |
| Missed-Token Recovery (`FR07`) | **Not Implemented** | Proposed grace-period hold and fair re-insertion workflow |
| Admin Dashboard (`FR08`) | **Not Implemented** | Proposed staff/supervisor live control panel |
| Calling Next Token (`FR09`) | **Not Implemented** | Proposed atomic counter call and lifecycle transitions |
| Queue History & Statistics (`FR10`) | **Not Implemented** | Proposed visit logs, KPIs, and time-series analytics |

---

## 7. Stakeholders

Understanding stakeholder needs ensures that QueueLess balances student convenience, staff operational efficiency, and institutional governance.

| Stakeholder Group | Role / Relationship to System | Primary Interests & Needs |
| :--- | :--- | :--- |
| **Students** | Primary End Users | Fast virtual check-in, accurate waiting-time expectations, freedom to wait remotely, timely alerts, fair missed-token recovery, and privacy protection. |
| **Service Counter Staff / Advisors** | Operational End Users | Simple, low-friction controls to call, serve, complete, or mark tokens missed without disrupting face-to-face student consultations. |
| **Department Supervisors / Service Managers** | Administrative Users | Real-time visibility into departmental bottlenecks, control over counter/department status, and historical statistics to inform staffing schedules. |
| **System Administrator / Project Developer** | Technical Owner & Researcher | Clean architecture, maintainability, reliable concurrency handling, verifiable test coverage, and reproducible ML experimentation. |
| **Academic Supervisor & Examiners** | Evaluation Stakeholders | Evidence of sound Level 6 software engineering, rigorous ML methodology, honest scope control, and critical evaluation. |
| **University Data Protection / IT Governance (Conceptual)** | Compliance Reference | Adherence to data minimisation, role-based access control, secure authentication, and responsible data handling principles. |

---

## 8. Functional Requirements (FR01–FR10)

All functional requirements listed below are **Proposed (Not Yet Implemented)** as of this initial requirements baseline.

### 8.1 Functional Requirements Traceability Summary

| ID | Requirement Title | Primary Actor | Priority | Implementation Status |
| :--- | :--- | :--- | :--- | :--- |
| **FR01** | Student Registration and Login | Student (and Staff/Admin via RBAC) | Must Have | Proposed (Not Implemented) |
| **FR02** | Department Selection | Student | Must Have | Proposed (Not Implemented) |
| **FR03** | Digital Token Generation | Student | Must Have | Proposed (Not Implemented) |
| **FR04** | Live Queue Position Tracking | Student | Must Have | Proposed (Not Implemented) |
| **FR05** | Estimated Waiting-Time Prediction (ML) | System / ML Service | Must Have | Proposed (Not Implemented / Untrained) |
| **FR06** | Notifications | System -> Student | Should Have | Proposed (Not Implemented) |
| **FR07** | Missed-Token Recovery | Student & Counter Staff | Must Have | Proposed (Not Implemented) |
| **FR08** | Admin Dashboard | Admin / Counter Staff | Must Have | Proposed (Not Implemented) |
| **FR09** | Calling Next Token | Counter Staff | Must Have | Proposed (Not Implemented) |
| **FR10** | Queue History and Statistics | Student & Admin | Should Have | Proposed (Not Implemented) |

---

### 8.2 Detailed Functional Specifications

#### FR01 – Student Registration and Login
- **Status:** Proposed (Not Yet Implemented) | **Priority:** Must Have
- **Description:** The system shall allow prospective student users to create a personal account using a unique institutional-format identifier (e.g., student ID and university-style email address) and password, and subsequently authenticate securely into the student portal.
- **Inputs & Preconditions:** Registration requires full name, student identifier, email address, and password meeting complexity rules. Login requires registered credentials.
- **Expected Behaviour & Acceptance Criteria:**
  - Duplicate email addresses or student IDs must be rejected with clear validation feedback.
  - Passwords must be stored exclusively as salted cryptographic hashes (never in plaintext).
  - Successful authentication establishes an authenticated session scoped strictly to the `Student` role, isolating student accounts from administrative endpoints.
  - Users shall be able to log out cleanly, invalidating their active session token.

#### FR02 – Department Selection
- **Status:** Proposed (Not Yet Implemented) | **Priority:** Must Have
- **Description:** After authenticating, students shall be able to browse a structured list of available university student service departments (e.g., Academic Registry, Finance, IT Support, Student Welfare) and select a target department before joining a queue.
- **Inputs & Preconditions:** Authenticated student session; at least one configured service department in the database.
- **Expected Behaviour & Acceptance Criteria:**
  - Each department entry shall display its name, brief service description, current operational status (`Open`, `Paused`, or `Closed`), number of currently active counters, current waiting queue count, and current estimated waiting time.
  - Students shall be prevented from generating new tokens for departments whose status is `Closed` or `Paused`, with an informative message displayed.
  - Where applicable, students may select a specific enquiry category/service type within a department to support downstream waiting-time prediction features.

#### FR03 – Digital Token Generation
- **Status:** Proposed (Not Yet Implemented) | **Priority:** Must Have
- **Description:** Upon confirming a department selection, the system shall generate a unique, sequential digital queue token for the student and place them in the active queue for that department.
- **Inputs & Preconditions:** Student selects an `Open` department and submits a join-queue request.
- **Expected Behaviour & Acceptance Criteria:**
  - Each generated token shall carry a human-readable code prefixed by the department code (e.g., `REG-001`, `FIN-012`), an exact UTC issuance timestamp, an initial status of `Waiting`, and the student's initial queue position.
  - A student shall be restricted from holding more than one active (`Waiting`, `Called`, `Serving`, or `Missed-Grace`) token in the *same* department simultaneously to prevent queue hoarding.
  - Students shall also be permitted to voluntarily cancel their active `Waiting` token, immediately releasing their position and updating downstream positions.

#### FR04 – Live Queue Position Tracking
- **Status:** Proposed (Not Yet Implemented) | **Priority:** Must Have
- **Description:** Students holding an active digital token shall be able to view their real-time (or near-real-time) position in the queue without manually refreshing the browser.
- **Inputs & Preconditions:** Authenticated student with an active token; active connection to the QueueLess backend (via WebSockets, Server-Sent Events, or controlled real-time polling).
- **Expected Behaviour & Acceptance Criteria:**
  - The student view shall display: active token code, number of people ahead in the queue, currently serving token number(s) and assigned counter(s), current token status (`Waiting`, `Called`, `Serving`, `Missed`, `Reinstated`, `Completed`, `Cancelled`), and the latest estimated waiting time.
  - Whenever an upstream token is called, completed, cancelled, or reinstated, the student's displayed queue position shall update automatically within defined latency targets.

#### FR05 – Estimated Waiting-Time Prediction Using Machine Learning
- **Status:** Proposed (Not Yet Implemented; ML Model Not Yet Trained) | **Priority:** Must Have
- **Description:** The system shall incorporate a proposed supervised Machine Learning prediction component to dynamically estimate how many minutes a student is likely to wait before being called, replacing naive static assumptions.
- **Inputs & Preconditions:** Active queue state features (e.g., current queue length ahead, number of open counters in the department, department/enquiry category, time of day, day of week, and recent rolling service rate).
- **Expected Behaviour & Acceptance Criteria:**
  - An ML regression model (selected and trained during Phase 4 using synthetic/simulated or ethically anonymised historical queue logs) shall generate a predicted waiting duration in minutes both *prior* to token issuance (on the department overview) and dynamically as queue conditions change.
  - **Explicit Scope Constraint:** At this initial requirements stage, the ML model has **not** been trained, validated, or benchmarked; model selection (e.g., Linear Regression baseline vs. Random Forest / Gradient Boosted Trees) and evaluation metrics (MAE, RMSE, R²) will be executed in subsequent development phases.
  - If the ML inference service is unreachable or lacks sufficient feature history (cold-start condition), the system shall gracefully fall back to a deterministic rolling-average heuristic so queue visibility is never interrupted.

#### FR06 – Notifications
- **Status:** Proposed (Not Yet Implemented) | **Priority:** Should Have
- **Description:** The system shall automatically generate and dispatch timely notifications to students at critical stages of their queue token lifecycle.
- **Inputs & Preconditions:** Significant queue state events triggered by the queue engine or staff counter actions.
- **Expected Behaviour & Acceptance Criteria:**
  - Triggered events shall include: (a) token generated, (b) approaching turn threshold (e.g., when 2–3 positions remain ahead), (c) token called (specifying target counter number/name), (d) token marked missed (stating grace-window expiry countdown), and (e) token reinstated or expired.
  - Primary delivery channels in the prototype shall include real-time in-app notification banners/audio cues (optional/accessible) and Web Browser Notifications (with user permission); optional email notification support may be included via SMTP/sandboxed mail testing.
  - All dispatched notifications shall be recorded in the student's notification log within the portal.

#### FR07 – Missed-Token Recovery
- **Status:** Proposed (Not Yet Implemented) | **Priority:** Must Have
- **Description:** The system shall provide a structured, fair missed-token recovery workflow allowing students who fail to appear immediately when called to reclaim their service opportunity within a bounded grace period rather than restarting completely from the end of the queue.
- **Inputs & Preconditions:** Counter staff marks a `Called` token as `Missed` (or a configurable response timer expires without attendance).
- **Expected Behaviour & Acceptance Criteria:**
  - Marking a token `Missed` shall transition it to a `Missed (Recoverable)` state for a configurable grace period (e.g., 10 or 15 minutes, defined per department by an administrator).
  - Within the active grace period, the student shall see a clear countdown and a one-click **"Request Token Reinstatement"** action in their portal.
  - Upon requesting reinstatement, the token transitions to `Reinstated` and is re-inserted into the queue according to a transparent fairness rule (e.g., placed ahead of standard waiting tokens after a short buffer of *k* positions or at the head of a priority recovery queue) without immediately displacing a student currently being served.
  - Each token shall allow a configurable maximum number of recovery attempts (proposed default: 1) to prevent abuse; once the grace period or recovery limit expires, the token transitions permanently to `Expired`.

#### FR08 – Admin Dashboard
- **Status:** Proposed (Not Yet Implemented) | **Priority:** Must Have
- **Description:** The system shall provide a dedicated, role-protected web dashboard for Counter Staff and Department Administrators to monitor and control live departmental queue operations and system configurations.
- **Inputs & Preconditions:** Authenticated user with `Staff` or `Admin` role privileges.
- **Expected Behaviour & Acceptance Criteria:**
  - The dashboard shall display live queue lists per department, active/inactive service counters, waiting token counts, active `Called`/`Serving` tokens, and pending `Missed (Recoverable)` tokens.
  - Administrators shall be able to create or update departments, configure counter stations, adjust operational statuses (`Open`, `Paused`, `Closed`), and modify missed-token grace-window parameters.
  - Counter staff shall be able to open or close their assigned counter session cleanly so active counter counts accurately reflect real-time service capacity.

#### FR09 – Calling Next Token
- **Status:** Proposed (Not Yet Implemented) | **Priority:** Must Have
- **Description:** Authenticated counter staff shall be able to invoke a primary **"Call Next Token"** operation to advance the queue and manage the complete lifecycle of the student interaction at their counter.
- **Inputs & Preconditions:** Staff member is signed into an active counter for an open department containing at least one eligible (`Waiting` or `Reinstated`) token.
- **Expected Behaviour & Acceptance Criteria:**
  - Invoking **Call Next** shall atomically select the highest-priority eligible token (respecting FIFO ordering combined with configured `Reinstated` priority rules), bind it to that staff member's counter ID, record the `called_at` timestamp, and transition its state to `Called`.
  - Concurrency locking / database transaction isolation shall guarantee that two counters operating simultaneously can never be assigned the same token.
  - From the active token card, staff shall have one-click actions to transition the token through `Serving` (recording `service_started_at`), `Completed` (recording `completed_at`), or `Missed` (triggering `FR07`).

#### FR10 – Queue History and Statistics
- **Status:** Proposed (Not Yet Implemented) | **Priority:** Should Have
- **Description:** The system shall persist historical queue records and compute descriptive statistics for both students (personal visit history) and administrative users (departmental analytics and ML performance oversight).
- **Inputs & Preconditions:** Completed, missed, cancelled, or expired token lifecycle records stored with immutable timestamps.
- **Expected Behaviour & Acceptance Criteria:**
  - **Student View:** Students shall be able to review a chronological list of their past queue tokens, showing department, date, token number, final status, and wait duration.
  - **Admin/Staff View:** Administrators shall be able to view filterable statistics by department and date range, including: total tokens issued, completed count, missed/abandoned rate, average and median waiting time, average service duration, hourly arrival volume distributions, and (once ML integration is complete) comparative summaries of predicted vs. actual waiting times.
  - Administrators shall be able to export filtered queue logs in standard structured format (e.g., CSV) for offline evaluation and reporting.

---

## 9. Non-Functional Requirements (NFR01–NFR07)

All non-functional requirements below represent **proposed quality targets and verification criteria** for the planned prototype. No runtime benchmarks or audit scores exist at this stage.

| ID | Category | Target Specification & Acceptance Criteria | Verification Method (Planned) |
| :--- | :--- | :--- | :--- |
| **NFR01** | **Security** | • Passwords hashed via strong adaptive algorithms (e.g., Argon2 or bcrypt).<br>• Strict Role-Based Access Control (RBAC) enforcing separation between `Student`, `Staff`, and `Admin` endpoints.<br>• Transport encryption via HTTPS/TLS in deployed environments.<br>• Input validation and parameterised queries to mitigate OWASP Top 10 risks (SQLi, XSS, CSRF).<br>• Personal data minimisation aligned with GDPR principles. | Code review, negative RBAC API tests, and automated vulnerability scanning during Phase 5. |
| **NFR02** | **Performance** | • Standard REST API responses (authentication, department fetch, token generation) should target response times under 500 ms under local/prototype load.<br>• Live queue state broadcasts (`Call Next`, position shifts) should propagate to connected clients within 2 seconds.<br>• ML waiting-time inference calls should complete within 1 second (or asynchronously without blocking core queue transactions). | API response profiling and simulated concurrent request testing in Phase 5. |
| **NFR03** | **Usability** | • First-time student users should be able to register, select a department, and obtain a token in 3 or fewer logical steps without instructional manuals.<br>• Staff counter controls ("Call Next", "Serving", "Complete", "Missed") shall be accessible via prominent, clearly labelled single-click buttons.<br>• Error and status messages must use clear, non-technical plain English. | Task-walkthrough usability checklist and structured heuristic evaluation (Nielsen's heuristics). |
| **NFR04** | **Reliability** | • Queue state updates must enforce ACID transaction guarantees to prevent duplicate token assignment or lost updates.<br>• Graceful degradation: failure of the ML prediction module or optional email service must not disrupt core queue joining or token calling.<br>• System state must persist across backend restarts without losing active queues. | Integration tests targeting concurrent counter calls, simulated ML-service outage tests, and restart recovery checks. |
| **NFR05** | **Scalability** | • Backend API and queue logic should remain stateless where practical, storing state in a relational database (and optional pub/sub broker) to support scaling across multiple concurrent departments and seasonal demand spikes.<br>• Modular decoupling between the core web API and the ML prediction pipeline should allow independent scaling or model replacement. | Architectural inspection and simulated high-volume token load scripts (e.g., peak enrolment simulation). |
| **NFR06** | **Accessibility** | • Web interfaces should target **WCAG 2.1 Level AA** conformance.<br>• Full keyboard navigability for all forms, queue selection cards, and staff controls.<br>• Semantic HTML landmarks and ARIA live regions (`aria-live`) so screen-reader users receive dynamic queue position announcements.<br>• Minimum 4.5:1 text contrast ratio and status indicators pairing colour with explicit text/icons. | Automated accessibility auditing (e.g., Lighthouse / axe DevTools) and keyboard-only navigation verification. |
| **NFR07** | **Maintainability** | • Clean layered/modular architecture separating presentation, business logic, data access, and ML pipelines.<br>• Consistent coding style, docstrings, and environment-based configuration (`.env`) with zero hardcoded secrets.<br>• Version control via Git with meaningful commit history and comprehensive unit/integration test coverage for core queue state transitions. | Static linting, code structure review, and automated unit/integration test execution. |

---

## 10. Student Requirements

From the student end-user perspective, the proposed QueueLess platform shall satisfy the following user-centred requirements (`SR01`–`SR06`):

- **SR01 – Frictionless Mobile-First Onboarding:** Students require quick registration and login directly through any standard smartphone or laptop browser without downloading proprietary native software.
- **SR02 – Pre-Queue Waiting Transparency:** Before committing to a queue, students need clear visibility into whether a department is open, how many individuals are waiting, and the estimated waiting time so they can plan around lectures or deadlines.
- **SR03 – Immediate Digital Proof of Position:** Upon joining, students require a clearly presented digital token card showing their token code, department, active status, and real-time queue position.
- **SR04 – Remote Waiting Freedom and Timely Alerts:** Students require confidence that they can wait in a library, café, or study space rather than the service lobby, supported by reliable advance notifications before their token is called.
- **SR05 – Fair Recovery for Brief Absences:** If delayed unexpectedly when their turn arrives, students need clear visibility of the missed-token grace period countdown and a simple self-service button to reinstate their token once within policy limits.
- **SR06 – Self-Service Cancellation and Visit History:** Students require the ability to cancel an unwanted token easily and review a personal history of prior service interactions without exposing their queue activity to other students.

---

## 11. Admin/Staff Requirements

From the perspective of counter staff and service administrators, QueueLess shall satisfy the following operational requirements (`AR01`–`AR06`):

- **AR01 – Distinct Role-Protected Staff Workspace:** Counter staff and administrators require a dedicated operational view strictly separated from student interfaces, preventing unauthorised student access to queue manipulation controls.
- **AR02 – Rapid Single-Click Counter Workflow:** During peak service hours, advisors require minimal administrative overhead—specifically fast, unambiguous controls to open/close their counter, call the next student, begin/complete service, or log a no-show.
- **AR03 – Transparent Priority Handling:** Staff require clear visual distinction in the queue table between standard `Waiting` tokens and `Reinstated` recovery tokens so queue order appears fair and explainable if queried by a student.
- **AR04 – Dynamic Capacity and Intake Control:** Supervisors require the ability to pause new token intake temporarily (e.g., near closing time or during unexpected staff shortages) while still completing service for tokens already in the queue.
- **AR05 – Configurable Service Policies:** Administrators require self-service configuration of department details, active counter allocations, and missed-token grace-window durations without modifying application source code.
- **AR06 – Actionable Operational Analytics:** Managers require clear summary metrics and historical data exports to review daily service volumes, peak demand windows, missed-token proportions, and waiting-time prediction reliability.

---

## 12. Hardware Requirements

Because QueueLess is proposed as a web-based software platform, client hardware demands are intentionally lightweight, while server and development specifications reflect full-stack development and offline ML model training needs.

### 12.1 Development Environment Hardware (Developer Workstation)

| Resource | Minimum Specification | Recommended Specification |
| :--- | :--- | :--- |
| **Processor (CPU)** | Dual-core 64-bit processor (e.g., Intel i5 / AMD Ryzen 5) | Quad-core or higher modern 64-bit CPU |
| **Memory (RAM)** | 8 GB RAM | 16 GB RAM (for concurrent IDE, containers, DB, and ML training) |
| **Storage** | 20 GB free SSD/HDD space | 50 GB+ free SSD space |
| **Network** | Standard broadband / Wi-Fi | Reliable broadband for dependency installation and repository sync |

### 12.2 Target Deployment / Hosting Hardware (Prototype Server or Cloud Instance)

| Resource | Proposed Baseline Specification | Purpose |
| :--- | :--- | :--- |
| **Compute** | 2 vCPUs (x86_64 or ARM64) | Hosts web server, real-time queue API, and lightweight ML inference |
| **Memory (RAM)** | 2 GB – 4 GB RAM | Supports application runtime, database cache, and loaded regression model |
| **Storage** | 10 GB – 20 GB SSD | Stores relational database logs, application code, and serialised model artefacts |
| **Network** | Static IP / HTTPS domain endpoint | Serves concurrent browser clients and WebSocket/SSE connections |

### 12.3 End-User Client Hardware

- **Student Devices:** Any modern smartphone, tablet, laptop, or desktop capable of running an up-to-date HTML5/JavaScript web browser over campus Wi-Fi or mobile cellular data. No dedicated physical kiosk or specialised hardware is required.
- **Staff / Admin Devices:** Standard university desktop or laptop workstation equipped with keyboard, mouse/trackpad, and a display resolution of at least 1280×720 px for clear dashboard visibility.
- **Optional Lobby Display (Enhancement):** Any browser-capable large-format monitor or smart TV positioned in a physical waiting area to render a read-only "Now Serving" view.

---

## 13. Software Requirements

The software stack outlined below represents the **proposed technology baseline** for QueueLess. Final framework selections will be justified and confirmed in the System Design phase.

### 13.1 Client Tier (Student & Admin Interfaces)

- **Supported Web Browsers:** Current stable versions of Google Chrome, Mozilla Firefox, Microsoft Edge, and Apple Safari (desktop and mobile).
- **Proposed Frontend Technologies:** HTML5, CSS3, TypeScript/JavaScript with a component-based responsive frontend framework (e.g., React / Next.js or Vue.js) and accessibility-compliant UI components.

### 13.2 Application & Real-Time API Tier

- **Proposed Backend Runtime & Framework:** Python (e.g., FastAPI or Django) or Node.js (Express / NestJS), providing RESTful APIs alongside real-time communication support (WebSockets or Server-Sent Events) for live queue tracking (`FR04`) and instant counter updates (`FR09`).
- **Authentication & Security Libraries:** Standard cryptographic password hashing libraries (e.g., `argon2-cffi` or `bcrypt`) and JSON Web Token (JWT) or secure server-side session management.

### 13.3 Machine Learning & Analytics Tier (Proposed)

- **Runtime:** Python 3.10 or later.
- **Proposed Libraries:** `pandas` and `numpy` for data preprocessing and feature engineering; `scikit-learn` (and optionally `xgboost` or `lightgbm`) for regression model training and cross-validation; `joblib` or `pickle` for serialising the trained model artefact.
- **Important Note:** These libraries identify the *planned* software environment; no ML model exists or has been trained at this stage.

### 13.4 Database & Persistence Tier

- **Relational Database Management System (RDBMS):** PostgreSQL (recommended for production-grade ACID locking and concurrency control in `FR09`), or SQLite/MySQL during early local prototyping.
- **Optional Caching / Message Broker:** Redis (if horizontal scaling or multi-worker WebSocket pub/sub broadcasting is adopted during design).

### 13.5 Development, Testing, and DevOps Tools

- **Version Control:** Git (with remote hosting such as GitHub for commit history and documentation tracking).
- **Development IDE:** Visual Studio Code (or equivalent) with linting and formatting tools.
- **Testing & Quality Tools:** Automated backend/unit testing framework (`pytest` or `Jest`), API inspection tool (e.g., Postman or OpenAPI/Swagger UI), and browser accessibility/performance tools (Lighthouse, axe DevTools).
- **Containerisation (Optional):** Docker and Docker Compose to ensure reproducible execution across development and demonstration environments.

---

## 14. System Constraints

The design and implementation of QueueLess must operate within the following real-world and academic boundaries:

1. **Academic Schedule Constraint:** All research, requirements specification, system design, software implementation, ML experimentation, testing, and dissertation authoring must be completed within the fixed Level 6 Final Year Project timeframe.
2. **Zero-Budget / Open-Source Constraint:** The project has no commercial budget; all software frameworks, databases, ML libraries, and hosting approaches must utilise open-source technologies or free academic/local tiers (excluding paid commercial SMS gateways).
3. **Lack of Live Institutional Data & Ethical Boundaries:** Because direct access to live university student data and proprietary service desk logs is restricted due to institutional privacy policies and data protection regulations, ML training and system evaluation must rely on carefully designed synthetic/simulated queue datasets (or ethically approved anonymised datasets) without misrepresenting simulated data as live institutional records.
4. **No Live University Systems Integration:** QueueLess must function as a self-contained system without dependency on live university Active Directory / SSO credentials, timetable APIs, or student record databases.
5. **Network Connectivity Dependency:** As a web-based real-time platform, continuous functionality depends on end-user and counter-staff internet or campus Wi-Fi availability.
6. **Regulatory and Data Privacy Compliance:** Even in prototype form, data handling practices must align conceptually with UK GDPR / Data Protection Act 2018 principles—specifically lawful purpose, data minimisation, secure storage, and restricted role-based access.

---

## 15. Assumptions

The following operational and technical assumptions underpin the requirements specified in this document:

- **ASM-01 – Universal Device Access:** It is assumed that university students possess personal access to a smartphone, tablet, or laptop equipped with a modern web browser and campus Wi-Fi or mobile data connectivity.
- **ASM-02 – Counter Staff Equipment and Adoption:** It is assumed that service counter staff have access to a desktop browser throughout operating hours and will consistently execute digital token state transitions (`Call Next`, `Serving`, `Completed`, `Missed`) in real time, as both live tracking accuracy and historical analytics depend on accurate staff actions.
- **ASM-03 – Discrete Queueable Service Structure:** It is assumed that participating student service departments operate structured, turn-based advisory interactions whose start, waiting, and completion states can be represented as discrete queue tokens.
- **ASM-04 – Validity of Simulated Operational Modelling:** Where real institutional queue logs are unavailable, it is assumed that representative arrival rates, service durations, and counter configurations can be rigorously modelled using established queueing-theory distributions (e.g., Poisson arrivals and variable service times) to enable fair, reproducible training and comparative evaluation of the proposed ML waiting-time predictor.
- **ASM-05 – Good-Faith User Behaviour Reinforced by Rules:** It is assumed that students generally use the system in good faith, while deliberate misuse (such as holding multiple simultaneous tokens per department or abusing missed-token recovery) is mitigated through system-enforced limits.
- **ASM-06 – Time Synchronisation:** It is assumed that server-side UTC timestamps act as the authoritative clock for all queue ordering, grace-period countdowns, and ML feature computation, eliminating discrepancies caused by incorrect client device clocks.

---

*End of Document — `01-Project-Requirements.md` (Initial Baseline)*
