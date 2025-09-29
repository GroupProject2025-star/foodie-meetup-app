# Software Design Document: Foodie Meetup Mobile App

## 1.0 Introduction

### 1.1 Project Goal
This document outlines the software design and development plan for "Foodie Meetup," a cross-platform mobile application built with React Native. The project is guided by the "Group Project - Mobile App Development" rubric. The primary goal is to create a scalable, secure, and engaging "Local Events Hub" where users can discover local culinary events, connect with other food enthusiasts, and share their experiences in real-time. The app will adhere to best practices in UI/UX, security, and collaborative development.

### 1.2 Theme Rationale: Foodie Meetups
The chosen theme is **Foodie Meetups — Cafés, pop-ups, multicultural cuisine**. This theme was selected for its universal appeal and dynamic nature. Food is a powerful medium for social connection and cultural exploration. A "Foodie Meetup" app provides a rich landscape for features like event discovery (e.g., a new pop-up restaurant, a coffee tasting workshop), real-time engagement (e.g., commenting on a shared dish), and user-generated content (e.g., reviews, photos).

The visual and functional design will be tailored to evoke a sense of warmth, community, and culinary adventure. The UI will feature a palette inspired by natural food colors, high-quality imagery, and typography that is both elegant and highly readable. The content will be personalized with categories like "Street Food," "Fine Dining," "Vegan Spots," "Coffee & Pastry," and "Cultural Cuisine," making it easy for users to find events that match their tastes.

### 1.3 Scope
The scope of this project is to deliver a Minimum Viable Product (MVP) that includes all core features specified in the rubric, along with a set of well-defined bonus features.

**In Scope (Core MVP):**
*   User Authentication (Login, Registration, Profile Management)
*   Event Discovery (List, View Details, Search/Filter)
*   RSVP Functionality
*   Real-time Commenting on Events
*   User Profiles
*   Backend API for data management
*   Secure and robust data handling

**Bonus Features (To be implemented if time permits):**
*   Push notifications for event reminders and new comments.
*   Google Maps API integration for event locations.
*   Dark Mode/Theming support.
*   Offline mode for viewing cached event data.

## 2.0 System Requirements

### 2.1 Functional Requirements

#### 2.1.1 User Stories
*   **As a new user, I want to** sign up for an account using my email and password so that I can join the community.
*   **As a user, I want to** log in to my account securely to access the app's features.
*   **As a user, I want to** browse a list of upcoming foodie events to see what's happening near me.
*   **As a user, I want to** filter events by category (e.g., "Vegan," "Italian," "Pop-up") and date to find something that suits my preferences.
*   **As a user, I want to** view the detailed information of an event, including its description, date, time, location, and who else is attending.
*   **As a user, I want to** RSVP to an event to confirm my attendance.
*   **As a user, I want to** see and post comments on an event page in real-time to engage with other attendees.
*   **As a user, I want to** view my own profile to see a list of events I have RSVP'd to.
*   **As a user, I want to** view other users' profiles to see their public activity.

#### 2.1.2 Use Cases
*   **UC-01: User Registration:** A new user provides their name, email, and password. The system validates the input and creates a new user account.
*   **UC-02: User Login:** A registered user enters their email and password. The system authenticates the credentials and grants access.
*   **UC-03: Discover Events:** A logged-in user navigates to the main screen to see a list of all available events, sorted by date.
*   **UC-04: RSVP to Event:** A user on an event details page clicks the "RSVP" button. The system records their attendance and updates the attendee list.
*   **UC-05: Post Comment:** A user on an event details page types a message and submits it. The system adds the comment to the event's comment thread and broadcasts it to other users in real-time.

### 2.2 Non-Functional Requirements
*   **Performance:** The app must load event lists and details in under 2 seconds on a standard 4G connection. Real-time comments should appear within 500ms.
*   **Security:** All user passwords must be hashed using bcrypt. API endpoints must be protected using JWT (JSON Web Tokens). All data transmission will be over HTTPS. Input sanitization will be implemented on the backend to prevent injection attacks.
*   **Usability:** The app must be intuitive and easy to navigate for non-technical users. The design will be clean, responsive, and adhere to platform-specific UI conventions (iOS and Android).
*   **Scalability:** The backend architecture will be designed to handle a growing number of users and events, with the potential to scale horizontally.
*   **Cross-Platform Compatibility:** The app must provide a consistent and functional experience on both iOS and Android devices.

### 2.3 Technology Stack
*   **Frontend:** React Native (using Expo CLI for rapid development)
*   **State Management:** React Context or Zustand (for simplicity and performance)
*   **Backend:** Node.js with Express.js
*   **Database:** Firebase Realtime Database or MySQL for data storage.
*   **Authentication:** Firebase Authentication or custom JWT-based authentication.
*   **API Testing:** Postman
*   **Version Control:** Git & GitHub
*   **Collaboration:** Microsoft Teams / Google Drive

## 3.0 System Architecture and Design

### 3.1 High-Level Architecture
The application will follow a classic client-server architecture. The React Native mobile client will communicate with a RESTful API exposed by the Node.js/Express backend. The backend will handle all business logic, data storage, and authentication. For real-time features like commenting, WebSockets or Firebase Realtime Database will be used.

### 3.2 Component Diagram
![Component Diagram](component-diagram.png)

### 3.3 Data Model (Entity-Relationship Diagram)
![Entity-Relationship Diagram](er-diagram.png)

### 3.4 UI/UX Design
*   **User Flow:** The primary user flow starts from the login screen, moves to the event list, then to event details, and potentially to a user profile. The navigation will be managed by a bottom tab bar for easy access to major screens.
*   **Wireframes (Textual Description):**
    1.  **Login Screen:** App logo, email/password fields, "Login" button, and a link to the "Sign Up" screen.
    2.  **Event List Screen:** A scrollable list of event cards. Each card displays the event title, image, date, and a short description. A search bar and filter buttons are at the top.
    3.  **Event Details Screen:** A detailed view with a large header image, event title, full description, date/time, map view of the location, a list of attendees (avatars), and the real-time comment section. An "RSVP" button is prominently displayed.
    4.  **Profile Screen:** User's avatar, name, and a list of events they have RSVP'd to. A "Logout" button is also present.
*   **Color Palette:** A warm and inviting color scheme.
    *   Primary: `#FF6347` (Tomato Red - for buttons and highlights)
    *   Secondary: `#FDF5E6` (Old Lace - for backgrounds)
    *   Text: `#363636` (Dark Gray)
*   **Typography:** A modern and clean font pairing, such as "Lato" for headings and "Open Sans" for body text.

## 3.5 Screenshots

Here is a gallery showcasing the final application and its features.

| Login & Home Screen | Event Details & RSVP | Real-time Commenting |
| :---: | :---: | :---: |
 | ![Login Screen](Successful login screen.png) | ![Event Details](event details.png) | ![Commenting](commenting feature.png) |
| *Successful Login* | *Event Details View* | *Live commenting in action* |

| RSVP & Attendees | User Profiles | My Profile |
| :---: | :---: | :---: |
 | ![RSVP Clicked](rsvp button clicked.png) | ![User Profiles](user profiles clickable in comments.png) | ![My Profile](my profile clicked.png) |
| *RSVP confirmation and attendee list* | *Tappable user profiles* | *Viewing your own profile* |

## 4.0 API and Data Structure Documentation

This project uses Firebase as a Backend-as-a-Service (BaaS). Therefore, it does not have traditional REST API endpoints. The client interacts directly with the Firebase Authentication and Realtime Database services via the Firebase JS SDK.

This section documents the schema of the JSON data stored in the Firebase Realtime Database.

### 4.1 Data Schema

The root of the database is structured into three main nodes: `events`, `attendees`, and `comments`.

#### `events`
Stores the details for each event.
```
events/
  <eventId>/
    - title: "string"
    - description: "string"
    - date: "string" (ISO 8601 Format)
    - location: "string"
    - category: "string"
```

#### `attendees`
Stores a record of which users have RSVP'd to which events. This allows for quick lookups of an event's attendee list.
```
attendees/
  <eventId>/
    <userId>: {
      - email: "string"
    }
```

#### `comments`
Stores all comments for each event.
```
comments/
  <eventId>/
    <commentId>: {
      - text: "string"
      - timestamp: "number" (Server-side timestamp)
      - userId: "string"
      - userEmail: "string"
    }
```

### 4.2 Key SDK Interactions

- **Authentication**: User sign-up and login are handled by `createUserWithEmailAndPassword` and `signInWithEmailAndPassword` from the Firebase Auth SDK.
- **Data Writing**: New data is created using `set()` and `push()`. RSVPs and comments are written to the `attendees` and `comments` nodes respectively.
- **Data Reading**: Data is read in real-time using `onValue()` listeners on specific database paths (e.g., `events/`, `comments/<eventId>`).

## 5.0 System Diagrams (UML)

### 5.1 Use Case Diagram
![Use Case Diagram](use-case-diagram.png)

### 5.2 Sequence Diagram: User RSVPs for an Event
![Sequence Diagram: User RSVPs for an Event](sequence-diagram.png)

## 6.0 Project Management

### 6.1 Team Roles and Contributions
| Member Name | Student ID | Role(s) | Responsibilities |
| :--- | :--- | :--- | :--- |
| Syed Zafar Ahmed | S20241570 | Frontend Developer, UI/UX Designer | Designed wireframes, color palette, and typography; implemented LoginScreen and HomeScreen; contributed to UI/UX documentation. |
| Muhammad adil | S20241652 | Backend Developer | Developed Node.js/Express backend, designed database schema, implemented API endpoints, and handled data integration with Firebase. |
| Eucabeth Jepleting | S20242001 | Full Stack Developer | Integrated Firebase authentication and real-time comments; implemented EventDetailsScreen and RSVP functionality; contributed to API/data documentation. |
| Albright jeruto | S20242032 | Project Manager, Frontend Developer, Tester | Coordinated project milestones and planning; implemented ProfileScreen and SignUpScreen; performed unit and integration testing using Jest; contributed to user acceptance testing. |
| Haseeb ur Rehman | S20242152 | Project Manager, Documentation Lead | Coordinated project milestones and planning; maintained README and system diagrams; managed setup and installation guides. |

*(Specific roles and detailed contributions can be added here.)*

### 6.2 Implementation Plan (Milestones)
*   **Week 1-2:** Project setup, detailed planning, and UI wireframing.
*   **Week 3-5:** Backend development (API endpoints, database schema).
*   **Week 6-8:** Frontend development (React Native screens, navigation, API integration).
*   **Week 9-10:** Integration of all components, real-time features, and bonus features.
*   **Week 11:** Thorough testing, bug fixing, and preparation for submission.
*   **Week 12:** Final demo video recording and live presentation.

## 7.0 Setup and Installation Guide

### 7.1 Prerequisites
*   Node.js (v16+) and npm
*   Expo CLI (`npm install -g expo-cli`)
*   Git
*   Postman (for API testing)

### 7.2 Backend Setup
```bash
# Clone the repository
git clone <repository-url>
cd <project-folder>/backend

# Install dependencies
npm install

# Create a .env file with database credentials
# (see .env.example)

# Start the server
npm start
```

### 7.3 Frontend Setup
```bash
# Navigate to the frontend directory
cd ../frontend

# Install dependencies
npm install

# Start the Expo development server
expo start
```

## 8.0 Testing Strategy
*   **Unit Testing:** Jest will be used to test individual functions and components, especially utility functions and simple UI components.
*   **Integration Testing:** We will test the integration between the frontend and backend by making live API calls from the React Native app in a development environment and asserting the responses.
*   **User Acceptance Testing (UAT):** The app will be tested on both Android (Emulator) and iOS (Expo Go on a physical device) to ensure cross-platform functionality and a smooth user experience.

## 9.0 References

**References (APA 7th Edition):**

Meta Platforms, Inc. (2025). React Native documentation. https://reactnative.dev/

Expo. (2025). Expo documentation. https://docs.expo.dev/

Google. (2025). Firebase developer documentation. https://firebase.google.com/docs

OpenJS Foundation. (2025). Node.js documentation. https://nodejs.org/en/docs/

OpenJS Foundation. (2025). Express documentation. https://expressjs.com/

---

## Appendix: PlantUML Source Codes

### Component Diagram
```plantuml
@startuml
package "Mobile Client (React Native)" {
  [Login/Auth Screen] --> [Navigation]
  [Navigation] --> [Event List Screen]
  [Navigation] --> [Event Details Screen]
  [Navigation] --> [Profile Screen]
  [Event Details Screen] --> [Real-time Comments Component]
}

package "Backend (Node.js/Express)" {
  [API Gateway] --> [Authentication Middleware]
  [Authentication Middleware] --> [User Routes]
  [Authentication Middleware] --> [Event Routes]
  [Authentication Middleware] --> [RSVP Routes]
  [Authentication Middleware] --> [Comment Routes]
  [User Routes] --> [Database]
  [Event Routes] --> [Database]
  [RSVP Routes] --> [Database]
  [Comment Routes] --> [Database]
}

package "Database" {
  [Firebase/MySQL]
}

[Event List Screen] -right-> [Event Routes] : API Call
[Event Details Screen] -right-> [Event Routes] : API Call
[Profile Screen] -right-> [User Routes] : API Call
[Login/Auth Screen] -right-> [User Routes] : API Call
[Real-time Comments Component] -right-> [Comment Routes] : WebSocket/Realtime DB
@enduml
```

### Entity-Relationship Diagram
```plantuml
@startuml
entity USER {
  *user_id : string
  name : string
  email : string
  password_hash : string
  profile_picture_url : string
}
entity EVENT {
  *event_id : string
  title : string
  description : string
  date : datetime
  location : string
  category : string
  created_by : string
}
entity RSVP {
  *rsvp_id : string
  user_id : string
  event_id : string
}
entity COMMENT {
  *comment_id : string
  text : string
  timestamp : datetime
  user_id : string
  event_id : string
}
USER ||--o{ EVENT : creates
USER ||--o{ RSVP : attends
USER ||--o{ COMMENT : posts
EVENT ||--o{ RSVP : has
EVENT ||--o{ COMMENT : has
@enduml
```

### Use Case Diagram
```plantuml
@startuml
actor User
rectangle "Foodie Meetup App" {
  User -- (Register)
  User -- (Login)
  User -- (Discover Events)
  User -- (View Event Details)
  User -- (RSVP to Event)
  User -- (Post Comment)
  User -- (View Profile)
}
@enduml
```

### Sequence Diagram: User RSVPs for an Event
```plantuml
@startuml
participant User
participant "React Native App" as MobileApp
participant "Node.js API" as BackendAPI
participant Database
User ->> MobileApp: Taps "RSVP" button on Event Details screen
MobileApp ->> BackendAPI: POST /api/events/{id}/rsvp (with Auth Token)
BackendAPI ->> BackendAPI: Verify Auth Token
BackendAPI ->> Database: INSERT into RSVP table (user_id, event_id)
Database -->> BackendAPI: Success
BackendAPI -->> MobileApp: 201 Created
MobileApp ->> MobileApp: Update UI to show "Attending"
MobileApp -->> User: Display confirmation message
@enduml
```
