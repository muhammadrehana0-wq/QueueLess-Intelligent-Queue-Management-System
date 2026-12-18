# System Architecture and Design Specification

**Project Title:** QueueLess – An Intelligent Queue Management and Waiting-Time Prediction System for University Student Services  
**Document ID:** `02-System-Architecture`  
**Document Version:** `1.0` (Proposed Architectural Design)  
**Academic Level:** Level 6 Computing (BSc Honours Final Year Project)  
**Date:** 18 December 2026  
**Project Phase:** Phase 2 – System Architecture & Design  
**Related Specification:** [01-Project-Requirements.md](./01-Project-Requirements.md)

---

> **Proposed Design Notice**  
> This document specifies the **proposed system architecture, data model, interaction model, and operational workflows** for *QueueLess*. It does **not** represent a completed or deployed software product. At this stage of the project lifecycle, no application source code, MySQL database tables, Socket.IO servers, REST endpoints, or trained Scikit-learn Machine Learning models have been implemented or tested. All structural decisions documented herein form the architectural blueprint for subsequent build and evaluation phases.

---

## Table of Contents

1. [Introduction and Architectural Goals](#1-introduction-and-architectural-goals)
2. [Proposed System Architecture](#2-proposed-system-architecture)
3. [REST API and Socket.IO Communication Specification](#3-rest-api-and-socketio-communication-specification)
4. [Use Case Model Analysis](#4-use-case-model-analysis)
5. [Database Design and Entity-Relationship Analysis](#5-database-design-and-entity-relationship-analysis)
6. [End-to-End System Workflow Analysis](#6-end-to-end-system-workflow-analysis)
7. [Security, Concurrency, and Fault-Tolerance Design](#7-security-concurrency-and-fault-tolerance-design)
8. [Requirements-to-Architecture Traceability Matrix](#8-requirements-to-architecture-traceability-matrix)

---

## 1. Introduction and Architectural Goals

Building directly on the functional (`FR01`–`FR10`) and non-functional (`NFR01`–`NFR07`) baseline established in [01-Project-Requirements.md](./01-Project-Requirements.md), this document defines the technical design of **QueueLess**. The system is architected as a decoupled, multi-tier web application specifically designed for multi-department university student service centres.

### Key Architectural Design Drivers

1. **Separation of Concerns:** User presentation, queue business logic, relational persistence, and predictive Machine Learning inference are isolated into distinct layers so each tier can be developed, tested, and maintained independently (`NFR07`).
2. **Real-Time Responsiveness:** Synchronous HTTP REST APIs handle transactional state changes, while persistent WebSocket channels via **Socket.IO** push live queue position updates and counter call alerts to connected clients with minimal latency (`FR04`, `FR06`, `NFR02`).
3. **Transactional Integrity under Concurrency:** Multiple counter staff operating concurrently within the same department must never claim or modify the same queue token simultaneously (`FR09`, `NFR04`).
4. **Fault-Tolerant ML Integration:** The **Python and Scikit-learn** waiting-time prediction component operates as an isolated prediction service with a deterministic rolling-average fallback inside the Node.js backend, ensuring core queuing never halts if predictive inference is unavailable (`FR05`, `NFR04`).
5. **Security by Design:** Authentication, password hashing, and Role-Based Access Control (RBAC) strictly segregate `Student` capabilities from `Staff` and `Admin` operations (`FR01`, `NFR01`).

---

## 2. Proposed System Architecture

### 2.1 High-Level Architectural Diagram

The following Mermaid diagram illustrates the proposed four-tier component architecture and communication pathways for QueueLess.

```mermaid
flowchart TB
    subgraph ClientTier["Presentation Tier - React.js Frontend"]
        StudentUI["Student Web Portal"]
        AdminUI["Admin and Staff Dashboard"]
    end

    subgraph BackendTier["Application and Real-Time Tier - Node.js and Express.js"]
        RestAPI["REST API Gateway and Auth Middleware"]
        QueueEngine["Queue and Missed-Token Recovery Engine"]
        SocketServer["Socket.IO Real-Time Server"]
        FallbackCalc["Rolling-Average Fallback Estimator"]
    end

    subgraph DataTier["Persistence Tier"]
        MySQL[("MySQL Relational Database")]
    end

    subgraph MLTier["Predictive Analytics Tier - Python"]
        MLAPI["Prediction REST Microservice"]
        ScikitModel["Scikit-learn Regression Model - Proposed and Untrained"]
    end

    StudentUI -- "HTTPS REST API (JSON)" --> RestAPI
    AdminUI -- "HTTPS REST API (JSON)" --> RestAPI
    StudentUI <-->|Socket.IO WebSocket| SocketServer
    AdminUI <-->|Socket.IO WebSocket| SocketServer

    RestAPI --> QueueEngine
    QueueEngine --> SocketServer
    QueueEngine -- "ACID SQL Transactions" --> MySQL
    RestAPI -- "SQL Queries and Analytics" --> MySQL
    QueueEngine -- "Internal REST POST /predict" --> MLAPI
    MLAPI --> ScikitModel
    QueueEngine -. "Fallback if ML Unavailable" .-> FallbackCalc
```

### 2.2 Academic Explanation of the Proposed Architecture

The proposed system follows a **client–server, service-oriented multi-tier architecture** composed of four logical tiers:

#### 1. Presentation Tier — React.js Frontend
- **Role:** Renders responsive, browser-accessible interfaces for both primary user groups—students on mobile or desktop browsers and administrative/counter personnel on service desk workstations.
- **Design Structure:** Implemented as a Single-Page Application (SPA) in **React.js**, logically divided into route-guarded modules:
  - *Student Portal:* Registration, login, department directory with pre-queue wait estimates, digital token receipt view, live queue tracker, notification banner/alert handler, missed-token recovery trigger, and personal visit history.
  - *Admin / Staff Dashboard:* Counter status switcher, live department queue table, single-click counter action bar (`Call Next`, `Start Service`, `Complete`, `Mark Missed`), department configuration panel, and descriptive analytics visualisations.
- **Communication:** Sends state-changing commands and data queries over HTTPS **REST APIs** (JSON payloads) and subscribes to live queue state broadcasts over a **Socket.IO** client connection.
- **Accessibility Considerations:** Semantic HTML landmarks, keyboard-navigable controls, and ARIA live regions (`aria-live="polite"`) are planned so screen-reader users receive automatic spoken updates when their queue position or token status changes (`NFR06`).

#### 2. Application and Real-Time Tier — Node.js, Express.js, and Socket.IO
- **Role:** Acts as the central orchestration engine enforcing business rules, security policies, concurrency control, and real-time event distribution.
- **Express.js REST API Layer:** Exposes structured, versioned REST endpoints (`/api/...`) protected by JSON Web Token (JWT) validation and Role-Based Access Control (RBAC) middleware. Input validation middleware sanitises incoming payloads before reaching business logic.
- **Queue and Missed-Token Recovery Engine:** Governs token generation (preventing duplicate active tokens per student per department), position recalculation, atomic counter assignment, grace-period calculation (`grace_expires_at`), and reinstatement ordering.
- **Socket.IO Real-Time Server:** Attached to the Node.js HTTP server to manage bidirectional event channels. Clients join logical rooms scoped by department (`dept:<department_id>`) and user identity (`user:<user_id>`). Whenever a token is issued, called, missed, reinstated, or completed, the Queue Engine instructs Socket.IO to emit targeted updates immediately, eliminating manual page refreshes.
- **Fallback Estimator:** Maintains a lightweight deterministic heuristic (e.g., recent rolling average service duration multiplied by queue depth divided by active counters) inside Express.js to provide continuous waiting-time estimates whenever the Python ML service is unavailable or in a cold-start state.

#### 3. Persistence Tier — MySQL Relational Database
- **Role:** Provides durable, ACID-compliant relational storage for user accounts, departments, service counters, active/historical tokens, and audit logs.
- **Technology Rationale:** **MySQL** (with the InnoDB storage engine) is selected for its strict foreign-key referential integrity, transactional isolation, and row-level locking (`SELECT ... FOR UPDATE`), which are essential to prevent race conditions when multiple counters call the next waiting student concurrently.
- **Data Separation:** Active queue records (`Tokens`) are linked to an append-only event log (`Queue_History`) that records operational timestamps and queue-context snapshots (`queue_length_snapshot`, `active_counters_snapshot`), creating a structured dataset suitable for analytics and future supervised ML training.

#### 4. Predictive Analytics Tier — Python and Scikit-learn
- **Role:** Computes adaptive, non-linear waiting-time predictions (`FR05`) based on dynamic operational features rather than static averages.
- **Architecture:** Implemented as an isolated **Python** microservice (e.g., a lightweight HTTP REST wrapper around **Scikit-learn** pipelines) listening on an internal endpoint (`POST /predict`). Decoupling Python from Node.js allows the backend to benefit from Python's mature scientific ecosystem (`pandas`, `numpy`, `scikit-learn`) without sacrificing Node.js's event-driven concurrency for Socket.IO connections.
- **Proposed Feature Inputs:**
  - `department_id` (encoded categorical service context)
  - `queue_length` (number of eligible waiting/reinstated tokens ahead)
  - `active_counters` (number of counters currently in `active` status)
  - `hour_of_day` and `day_of_week` (cyclical peak-demand temporal indicators)
  - `rolling_service_rate` (recent observed completion rate in that department)
- **Current Status Clarification:** At this design stage, **no Scikit-learn model has been trained or benchmarked**. Candidate algorithms (such as Multiple Linear/Ridge Regression as a baseline compared against Random Forest Regressor or Gradient Boosting Regressor) will be trained on ethically compliant synthetic/simulated queue datasets and evaluated via Mean Absolute Error (MAE), Root Mean Squared Error (RMSE), and R² in Phase 4.

---

## 3. REST API and Socket.IO Communication Specification

### 3.1 Proposed REST API Endpoints

The table below defines the planned RESTful contract between the **React.js Frontend**, the **Express.js Backend**, and the internal **Python Scikit-learn Prediction Service**.

| Domain | HTTP Method & Endpoint | Access Role | Purpose (Proposed) |
| :--- | :--- | :--- | :--- |
| **Auth** | `POST /api/auth/register` | Public | Registers a new student account in `Users` with hashed password (`FR01`). |
| **Auth** | `POST /api/auth/login` | Public | Authenticates user credentials and issues a signed role-scoped JWT (`FR01`). |
| **Departments** | `GET /api/departments` | Authenticated | Lists departments with operational status, active counter count, queue depth, and estimated wait time (`FR02`, `FR05`). |
| **Departments** | `POST /api/departments` | Admin | Creates a new service department (`FR08`). |
| **Departments** | `PATCH /api/departments/:id` | Admin | Updates department status (`open`, `paused`, `closed`), grace period, or recovery limit (`FR08`). |
| **Tokens** | `POST /api/tokens` | Student | Generates a new digital queue token for an open department (`FR03`). |
| **Tokens** | `GET /api/tokens/active` | Student | Retrieves the student's active token, live position, and wait estimate (`FR04`). |
| **Tokens** | `PATCH /api/tokens/:id/cancel` | Student | Allows voluntary cancellation of a `waiting` token (`FR03`). |
| **Tokens** | `POST /api/tokens/:id/recover` | Student | Requests missed-token reinstatement within `grace_expires_at` (`FR07`). |
| **Counters** | `GET /api/queues/:departmentId` | Staff / Admin | Retrieves live ordered queue lists and active counter states for a department (`FR08`). |
| **Counters** | `PATCH /api/counters/:id/status` | Staff / Admin | Opens, pauses, or closes a service counter and binds staff identity (`FR08`). |
| **Counters** | `POST /api/counters/:id/call-next` | Staff / Admin | Atomically assigns the next eligible token to the specified counter (`FR09`). |
| **Tokens** | `PATCH /api/tokens/:id/status` | Staff / Admin | Updates called token state to `serving`, `completed`, or `missed` (`FR07`, `FR09`). |
| **History** | `GET /api/history/my-tokens` | Student | Returns personal past token records for the logged-in student (`FR10`). |
| **Statistics** | `GET /api/analytics/summary` | Admin | Returns aggregated KPIs, wait-time distributions, missed rates, and prediction error summaries (`FR10`). |
| **ML Internal** | `POST /predict` *(Internal Python API)* | Express Backend Only | Accepts current queue feature vector and returns `predicted_wait_mins` (`FR05`). |

### 3.2 Proposed Socket.IO Rooms and Real-Time Events

While REST endpoints guarantee transactional consistency for mutations, **Socket.IO** prevents stale user interfaces through server-pushed state synchronisation:

| Socket.IO Channel / Event | Direction | Target Room | Trigger & Payload Summary (Proposed) |
| :--- | :--- | :--- | :--- |
| `room:join` | Client -> Server | `dept:<id>` / `user:<id>` | Sent after authentication or token issuance to subscribe to relevant queue streams. |
| `queue:update` | Server -> Client | `dept:<id>` | Broadcast whenever any token is issued, called, reinstated, completed, or cancelled; carries updated queue depth, current serving tokens, and recalculated wait estimates. |
| `token:called` | Server -> Client | `user:<id>` | Targeted alert sent immediately when staff invokes `call-next`; carries `token_code` and assigned `counter_number`. |
| `token:approaching` | Server -> Client | `user:<id>` | Targeted early-warning notification when a student reaches a threshold (e.g., 2–3 positions remaining). |
| `token:missed` | Server -> Client | `user:<id>` | Notifies student that their token was marked `missed` and transmits `grace_expires_at` countdown metadata. |
| `token:expired` | Server -> Client | `user:<id>` | Notifies student if the missed-token grace window lapses without recovery. |

---

## 4. Use Case Model Analysis

**Standalone Diagram File:** [03-Use-Case-Diagram.mmd](./03-Use-Case-Diagram.mmd)

```mermaid
flowchart LR
    %% QueueLess - Proposed Use Case Diagram (Phase 2 Design - Not Yet Implemented)

    Student[["Actor: Student"]]
    Admin[["Actor: Admin / Staff"]]

    subgraph System["QueueLess System (Proposed Design)"]
        UC1(["Register"])
        UC2(["Login"])
        UC3(["Select Department"])
        UC4(["Generate Token"])
        UC5(["Track Queue"])
        UC6(["View Estimated Waiting Time"])
        UC7(["Receive Notification"])
        UC8(["Recover Missed Token"])
        UC9(["View Queue"])
        UC10(["Call Next Token"])
        UC11(["Update Token Status"])
        UC12(["Manage Departments"])
        UC13(["View Statistics"])
    end

    Student --- UC1
    Student --- UC2
    Student --- UC3
    Student --- UC4
    Student --- UC5
    Student --- UC6
    Student --- UC7
    Student --- UC8

    UC2 --- Admin
    UC9 --- Admin
    UC10 --- Admin
    UC11 --- Admin
    UC12 --- Admin
    UC13 --- Admin

    classDef actorStyle fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#111111
    classDef ucStyle fill:#ffffff,stroke:#334155,stroke-width:1.5px,color:#111111
    class Student,Admin actorStyle
    class UC1,UC2,UC3,UC4,UC5,UC6,UC7,UC8,UC9,UC10,UC11,UC12,UC13 ucStyle
```

### Academic Explanation of the Use Case Diagram

The Use Case Diagram in [03-Use-Case-Diagram.mmd](./03-Use-Case-Diagram.mmd) defines the functional boundary of the proposed **QueueLess** system and illustrates how its two primary external actors interact with core platform capabilities:

1. **System Boundary:** Encloses all thirteen proposed use cases inside the QueueLess web platform, establishing a clean separation between user responsibilities and server-enforced business logic.
2. **Actor 1 — `Student`:** Represents university students seeking administrative or advisory support. After creating an account (**Register**) and authenticating (**Login**), the student browses active services (**Select Department**) and requests a virtual ticket (**Generate Token**). Both prior to joining and throughout the wait, the student monitors real-time progress (**Track Queue**), inspects the ML-derived or fallback duration (**View Estimated Waiting Time**), and receives automated event alerts (**Receive Notification**). If a student fails to attend when called, they may invoke **Recover Missed Token** within the configured grace period.
3. **Actor 2 — `Admin / Staff`:** Represents both service counter advisors and department supervisors. Following role-verified authentication (**Login**, shared conceptually as a security entry point with strict RBAC separation), counter staff inspect live waiting lists (**View Queue**), advance the queue atomically (**Call Next Token**), and transition tickets through service milestones such as `serving`, `completed`, or `missed` (**Update Token Status**). Administrative supervisors additionally configure department availability, counters, and recovery windows (**Manage Departments**) and analyse historical throughput and waiting-time trends (**View Statistics**).
4. **Functional Coupling Across Actors:** Although each actor interacts through a distinct React.js workspace, administrative actions directly drive student-facing outcomes. Specifically, invoking **Call Next Token** or **Update Token Status** triggers backend state changes that automatically update **Track Queue**, refresh **View Estimated Waiting Time**, and dispatch **Receive Notification** to affected students via Socket.IO.

---

## 5. Database Design and Entity-Relationship Analysis

**Standalone Diagram File:** [04-ERD-Diagram.mmd](./04-ERD-Diagram.mmd)

```mermaid
erDiagram
    %% QueueLess - Proposed Entity-Relationship Diagram for MySQL (Not Yet Implemented)

    Users {
        INT user_id PK "Auto-increment primary key"
        VARCHAR full_name "User full name"
        VARCHAR university_id UK "Unique student or staff identifier"
        VARCHAR email UK "Unique institutional email address"
        VARCHAR password_hash "Salted bcrypt or Argon2 password hash"
        ENUM role "student | staff | admin"
        BOOLEAN is_active "Account active status flag"
        DATETIME created_at "UTC account registration timestamp"
    }

    Departments {
        INT department_id PK "Auto-increment primary key"
        VARCHAR code UK "Short department prefix e.g. REG or FIN"
        VARCHAR name UK "Unique department display name"
        TEXT description "Summary of student services offered"
        ENUM operational_status "open | paused | closed"
        INT grace_period_minutes "Configured missed-token recovery window"
        INT max_recovery_attempts "Maximum reinstatements allowed per token"
        DATETIME created_at "UTC creation timestamp"
    }

    Counters {
        INT counter_id PK "Auto-increment primary key"
        INT department_id FK "References Departments.department_id"
        INT assigned_staff_id FK "Nullable FK to Users.user_id"
        VARCHAR counter_number "Service desk identifier e.g. Counter 1"
        ENUM counter_status "active | inactive | break"
        DATETIME updated_at "Last counter status update UTC"
    }

    Tokens {
        INT token_id PK "Auto-increment primary key"
        VARCHAR token_code "Formatted ticket code e.g. FIN-014"
        INT user_id FK "References Users.user_id for student"
        INT department_id FK "References Departments.department_id"
        INT counter_id FK "Nullable FK to Counters.counter_id when called"
        ENUM status "waiting | called | serving | missed | reinstated | completed | cancelled | expired"
        INT queue_position "Current logical queue rank"
        DECIMAL predicted_wait_mins "Latest ML or fallback waiting-time estimate"
        INT recovery_count "Count of completed missed-token recoveries"
        DATETIME grace_expires_at "Nullable deadline for missed-token recovery"
        DATETIME issued_at "UTC token issuance timestamp"
        DATETIME called_at "Nullable UTC token call timestamp"
        DATETIME service_started_at "Nullable UTC service start timestamp"
        DATETIME completed_at "Nullable UTC service completion timestamp"
    }

    Queue_History {
        INT history_id PK "Auto-increment primary key"
        INT token_id FK "References Tokens.token_id"
        INT department_id FK "References Departments.department_id"
        INT counter_id FK "Nullable FK to Counters.counter_id"
        INT actor_user_id FK "Nullable FK to Users.user_id"
        ENUM event_type "issued | called | serving | missed | reinstated | completed | cancelled | expired"
        INT actual_wait_mins "Observed wait duration at service start"
        INT service_duration_mins "Observed consultation duration at completion"
        DECIMAL predicted_wait_mins_snapshot "Predicted wait stored for accuracy audit"
        INT queue_length_snapshot "Waiting queue count at event timestamp"
        INT active_counters_snapshot "Active counters count at event timestamp"
        DATETIME recorded_at "UTC immutable event log timestamp"
    }

    Users ||--o{ Tokens : "requests"
    Users |o--o{ Counters : "operates"
    Departments ||--o{ Counters : "contains"
    Departments ||--o{ Tokens : "issues"
    Counters |o--o{ Tokens : "calls_and_serves"
    Tokens ||--o{ Queue_History : "audits"
    Departments ||--o{ Queue_History : "archives"
    Users |o--o{ Queue_History : "triggers"
    Counters |o--o{ Queue_History : "participates_in"
```

### Academic Explanation of the Entity-Relationship Diagram

The proposed MySQL database schema in [04-ERD-Diagram.mmd](./04-ERD-Diagram.mmd) is normalised to **Third Normal Form (3NF)** across five core tables to eliminate update anomalies while preserving point-in-time historical context required for analytics and future ML evaluation:

1. **`Users`:** Stores authenticated actors across all three roles (`student`, `staff`, `admin`) via a unified identity table keyed by `user_id` (`PK`), enforcing uniqueness (`UK`) on `university_id` and `email`. Credentials are persisted exclusively as salted `password_hash` digests. A single user account may request zero or many `Tokens` (`1:N`) and, where assigned a `staff` or `admin` role, may operate `Counters` (`0..1:N`).
2. **`Departments`:** Represents individual university student service units (e.g., Registry, Finance, IT Support) uniquely identified by `department_id` (`PK`), `code` (`UK`), and `name` (`UK`). Storing `operational_status`, `grace_period_minutes`, and `max_recovery_attempts` directly on the department record enables administrators to adjust recovery policies dynamically without code changes.
3. **`Counters`:** Models physical or virtual service desks belonging to a specific department (`department_id` `FK` -> `Departments.department_id`). The nullable foreign key `assigned_staff_id` (`FK` -> `Users.user_id`) binds an active counter session to a staff member (`counter_status = active`) while permitting counters to sit idle (`inactive` or `break`) with no assigned user (`|o--o{`).
4. **`Tokens`:** Represents the active operational lifecycle of each digital queue ticket (`token_id` `PK`). Foreign keys associate each token with the requesting student (`user_id`), target service unit (`department_id`), and—once called—the serving desk (`counter_id`, nullable until call). The `status` enumeration captures the full state machine (`waiting`, `called`, `serving`, `missed`, `reinstated`, `completed`, `cancelled`, `expired`), while `recovery_count` and `grace_expires_at` enforce fair missed-token recovery boundaries. Composite indexing on `(department_id, status, issued_at)` is proposed to keep queue selection and position queries efficient.
5. **`Queue_History`:** Serves as an append-only audit and analytics table (`history_id` `PK`) linked to `Tokens`, `Departments`, and optionally `Counters` and `Users` (`actor_user_id`, nullable for automated system expiry transitions). Crucially, `Queue_History` intentionally records environmental snapshots (`queue_length_snapshot`, `active_counters_snapshot`, `predicted_wait_mins_snapshot`) alongside realised outcomes (`actual_wait_mins`, `service_duration_mins`). Retaining these point-in-time snapshots prevents historical feature loss as live queue counts change, enabling accurate post-hoc comparison of ML predicted wait times against observed outcomes (`FR10`).

---

## 6. End-to-End System Workflow Analysis

**Standalone Diagram File:** [05-System-Workflow.mmd](./05-System-Workflow.mmd)

```mermaid
sequenceDiagram
    %% QueueLess - Proposed End-to-End System Workflow (Not Yet Implemented)
    autonumber

    actor S as Student
    participant FE as React.js Frontend
    participant BE as Express.js API and Socket.IO
    participant ML as Python Scikit-learn Service
    participant DB as MySQL Database
    actor A as Admin / Staff

    Note over S,A: Phase 1 - Student Authentication and Department Discovery
    S->>FE: Submit login credentials
    FE->>BE: POST /api/auth/login
    BE->>DB: Query Users and verify password hash
    DB-->>BE: Validated student record
    BE-->>FE: Return signed JWT and student profile
    FE-->>S: Display authenticated Student Dashboard

    S->>FE: Open Department Selection view
    FE->>BE: GET /api/departments
    BE->>DB: Query Departments, active Counters, waiting Tokens
    DB-->>BE: Live queue counts and active counter count
    BE->>ML: POST /predict (queue length, active counters, time features)
    alt ML prediction service available (proposed future model)
        ML-->>BE: Return predicted waiting time (minutes)
    else ML service unavailable or cold-start
        BE->>BE: Compute fallback rolling-average heuristic
    end
    BE-->>FE: Return open departments and estimated wait times
    FE-->>S: Render department list with live wait estimates

    Note over S,A: Phase 2 - Digital Token Generation and Live Queue Tracking
    S->>FE: Select department and confirm Generate Token
    FE->>BE: POST /api/tokens
    BE->>DB: Transaction - verify open dept, no duplicate token, insert Tokens and Queue_History
    DB-->>BE: Persisted token record (status waiting)
    BE-->>FE: Return token code, queue position, and estimated wait time
    FE->>BE: Join Socket.IO room (dept_id and user_id)
    BE-->>FE: Emit queue:update via Socket.IO
    FE-->>S: Show live digital token card and real-time queue position

    Note over S,A: Phase 3 - Counter Staff Calling Next Token
    A->>FE: Click Call Next Token on active counter
    FE->>BE: POST /api/counters/:id/call-next
    BE->>DB: Atomic transaction (SELECT FOR UPDATE) - assign next eligible token
    DB-->>BE: Updated token (status called, counter_id, called_at) and Queue_History log
    BE->>ML: POST /predict for remaining waiting tokens
    ML-->>BE: Updated wait-time estimates (or fallback heuristic)
    BE-->>FE: Broadcast token:called and queue:update via Socket.IO
    FE-->>S: Display counter alert and real-time notification
    FE-->>A: Display called student token on counter screen

    Note over S,A: Phase 4 - Service Execution, Missed-Token Recovery, and Completion
    alt Student attends assigned counter
        A->>FE: Click Start Service
        FE->>BE: PATCH /api/tokens/:id/status (serving)
        BE->>DB: Update Tokens (service_started_at) and insert Queue_History
        A->>FE: Complete consultation and click Complete
        FE->>BE: PATCH /api/tokens/:id/status (completed)
        BE->>DB: Update Tokens (completed_at) and log final wait/service metrics in Queue_History
        BE-->>FE: Emit queue:update and completion notification via Socket.IO
        FE-->>S: Show completed status and update personal history
    else Student does not attend within call window
        A->>FE: Click Mark Missed
        FE->>BE: PATCH /api/tokens/:id/status (missed)
        BE->>DB: Set status missed, grace_expires_at, and log Queue_History
        BE-->>FE: Emit token:missed and recovery countdown via Socket.IO
        FE-->>S: Display Missed alert with Recover Token option
        alt Student requests recovery before grace_expires_at
            S->>FE: Click Recover Missed Token
            FE->>BE: POST /api/tokens/:id/recover
            BE->>DB: Validate recovery_count limit, set status reinstated, log Queue_History
            BE-->>FE: Emit queue:update with reinstated queue position
            FE-->>S: Show reinstated token status and updated position
        else Grace period expires without recovery
            BE->>DB: Set status expired and record Queue_History event
            BE-->>FE: Emit token:expired notification via Socket.IO
            FE-->>S: Display token expired notice
        end
    end
```

### Academic Explanation of the System Workflow

The sequence diagram in [05-System-Workflow.mmd](./05-System-Workflow.mmd) traces the complete operational lifecycle across six interacting participants—`Student`, `React.js Frontend`, `Express.js API and Socket.IO`, `Python Scikit-learn Service`, `MySQL Database`, and `Admin / Staff`—structured into four cohesive phases:

1. **Phase 1 — Student Authentication and Department Discovery (Steps 1–12):**  
   A student submits credentials through the React.js interface, which sends a REST login request to Express.js. Express verifies the hashed password against `Users` in MySQL and issues a signed JWT. Upon opening Department Selection, Express queries current department states, active counters, and waiting token counts, then requests a waiting-time prediction from the Python Scikit-learn microservice. An explicit `alt` branch handles service resilience: when the ML service is reachable, its regression estimate is returned; otherwise, Express calculates a deterministic rolling-average heuristic so department discovery remains uninterrupted.
2. **Phase 2 — Digital Token Generation and Live Queue Tracking (Steps 13–20):**  
   When the student confirms a department, Express executes a database transaction verifying that the department is `open` and that the student does not already hold an active token in that department. It creates the `Tokens` row (`status = waiting`) and appends an `issued` audit event to `Queue_History`. The React client immediately joins the department- and user-scoped Socket.IO rooms so subsequent queue transitions update the student's live position automatically without manual reloads.
3. **Phase 3 — Counter Staff Calling Next Token (Steps 21–28):**  
   An authenticated staff member triggers `Call Next Token` from their active counter workspace. Express initiates a MySQL transaction employing `SELECT ... FOR UPDATE` row locking to select the next eligible ticket (honouring reinstated priority rules alongside FIFO order) and bind it exclusively to that counter (`status = called`). Express invokes updated waiting-time estimates for downstream waiting students and broadcasts both a targeted `token:called` alert to the called student and a `queue:update` broadcast to the department room.
4. **Phase 4 — Service Execution, Missed-Token Recovery, and Completion (Steps 29–46):**  
   Depending on student attendance, execution diverges cleanly:
   - *Standard Attendance Branch:* Staff transition the token to `serving` upon student arrival (`service_started_at`) and to `completed` once consultation concludes (`completed_at`), writing realised wait and service durations alongside the predicted-wait snapshot into `Queue_History` (`FR10`).
   - *Missed-Token Recovery Branch:* If the student does not appear, staff mark the token `missed`, setting `grace_expires_at` and triggering a live countdown alert via Socket.IO. Within the grace period, the student may submit `POST /api/tokens/:id/recover` (`FR07`); if `recovery_count` remains below `max_recovery_attempts`, the token transitions to `reinstated` and re-enters the queue fairly. Otherwise, the token transitions to `expired`, preserving queue integrity.

---

## 7. Security, Concurrency, and Fault-Tolerance Design

### 7.1 Authentication and Role-Based Access Control (RBAC)
- **Password Storage:** Passwords will be hashed with `bcrypt` or `argon2` prior to database persistence.
- **Route Isolation:** Express.js middleware will validate JWT signatures on all protected routes and verify role claims (`student`, `staff`, `admin`) before executing controller logic (`NFR01`).
- **Query Safety:** All MySQL queries will use parameterised prepared statements (via an established query builder or driver such as `mysql2`) to prevent SQL injection, paired with strict server-side payload validation.

### 7.2 Atomic Token Calling under Multi-Counter Concurrency
In a busy university service hub, two advisors on adjacent counters may click **Call Next Token** within milliseconds of one another. To eliminate double-assignment race conditions (`NFR04`), `POST /api/counters/:id/call-next` is designed around an explicit InnoDB transaction:
1. Acquire a row-level exclusive lock on the highest-priority eligible waiting/reinstated token using `SELECT ... WHERE department_id = ? AND status IN ('reinstated', 'waiting') ORDER BY ... LIMIT 1 FOR UPDATE`.
2. Update the locked `Tokens` row (`status = 'called'`, `counter_id`, `called_at = UTC_TIMESTAMP()`) and insert the `Queue_History` record within the same transaction before committing.
3. Emit Socket.IO broadcasts only *after* the MySQL transaction commits successfully, preventing clients from receiving notifications for rolled-back states.

### 7.3 ML Service Fault Isolation and Graceful Degradation
Because the Python Scikit-learn prediction microservice runs as a separate process over HTTP, network timeouts or cold-start unavailability could occur. The Express.js Queue Engine wraps all `POST /predict` requests with a strict short timeout (e.g., 800 ms–1000 ms, aligned with `NFR02`). Upon timeout or non-200 response, Express immediately invokes the internal rolling-average heuristic and logs a non-fatal warning—preserving 100% availability of token generation and counter calling (`NFR04`).

---

## 8. Requirements-to-Architecture Traceability Matrix

The following matrix verifies that every functional and non-functional requirement defined in [01-Project-Requirements.md](./01-Project-Requirements.md) is directly addressed by the proposed design:

| Requirement ID | Requirement Summary | Architectural Component(s) | Database Table(s) | Diagram Reference |
| :--- | :--- | :--- | :--- | :--- |
| **FR01** | Student Registration & Login | React Auth Views, Express Auth API, JWT/bcrypt Middleware | `Users` | Use Case (`UC1`, `UC2`), Workflow (Phase 1) |
| **FR02** | Department Selection | React Department Catalogue, Express `GET /api/departments` | `Departments`, `Counters`, `Tokens` | Use Case (`UC3`), Workflow (Phase 1) |
| **FR03** | Digital Token Generation | React Token Request, Express Queue Engine (`POST /api/tokens`) | `Tokens`, `Queue_History` | Use Case (`UC4`), Workflow (Phase 2) |
| **FR04** | Live Queue Position Tracking | React Live Tracker, Socket.IO `dept:<id>` Room (`queue:update`) | `Tokens` | Use Case (`UC5`), Workflow (Phase 2–3) |
| **FR05** | ML Waiting-Time Prediction | Express Predictor Client, Python Scikit-learn Service (`POST /predict`), Fallback Heuristic | `Tokens`, `Queue_History` | Use Case (`UC6`), Workflow (Phase 1 & 3) |
| **FR06** | Notifications | Socket.IO `user:<id>` Events (`token:called`, `token:missed`), React Alert Banner | `Tokens`, `Queue_History` | Use Case (`UC7`), Workflow (Phase 3–4) |
| **FR07** | Missed-Token Recovery | Express Recovery Engine (`POST /api/tokens/:id/recover`), Grace Timer Logic | `Departments`, `Tokens`, `Queue_History` | Use Case (`UC8`), Workflow (Phase 4) |
| **FR08** | Admin Dashboard | React Admin/Staff Dashboard, Express RBAC Admin & Counter APIs | `Departments`, `Counters`, `Tokens` | Use Case (`UC9`, `UC12`) |
| **FR09** | Calling Next Token | Express Atomic Call Handler (`SELECT FOR UPDATE`), Counter Controls | `Counters`, `Tokens`, `Queue_History` | Use Case (`UC10`, `UC11`), Workflow (Phase 3–4) |
| **FR10** | Queue History & Statistics | React History & Analytics Views, Express Aggregation Queries | `Queue_History`, `Tokens`, `Departments` | Use Case (`UC13`), Workflow (Phase 4) |
| **NFR01** | Security | JWT + RBAC Middleware, bcrypt/Argon2, Parameterised SQL, HTTPS | `Users` | Architecture Diagram, Workflow (Phase 1) |
| **NFR02** | Performance | Express Async I/O, Indexed MySQL Queries, Socket.IO Push, Bounded ML Timeout | `Tokens`, `Queue_History` | Architecture Diagram |
| **NFR03** | Usability | Modular React.js Portals, Low-Click Staff Actions, Clear Token Cards | — | Use Case Diagram, Workflow |
| **NFR04** | Reliability | InnoDB ACID Transactions, Row Locking, ML Fallback Estimator | `Tokens`, `Queue_History` | Architecture Diagram, Workflow (Phase 1 & 3) |
| **NFR05** | Scalability | Decoupled React / Express / Python Tiers, Stateless REST Endpoints | `Departments`, `Counters` | Architecture Diagram |
| **NFR06** | Accessibility | Semantic React HTML, Keyboard Navigation, ARIA `aria-live` Regions | — | Presentation Tier Design |
| **NFR07** | Maintainability | Layered Controllers/Services/ML Separation, Versioned API Contracts | All 5 Core Entities | Architecture Diagram, ERD |

---

*End of Document — `02-System-Architecture.md` (Proposed Design Baseline)*
