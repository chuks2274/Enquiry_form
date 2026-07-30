# Business Enquiry Form

A responsive Business Enquiry Form built with **React**, **TypeScript**, **Bootstrap**, and **CSS** that allows customers to submit project enquiries, request consultations, and provide business information in a clean, user-friendly interface.

---

## Features

- Collect customer information
  - First Name
  - Last Name
  - Company Name
  - Email Address
  - Phone Number

- Business Information
  - Business Type
  - Existing Business Status
  - Ongoing Support Requirement
  - Free Consultation Request

- Service Selection
  - Website Development
  - Mobile App Development
  - Software Development
  - IT Support
  - UI/UX Design
  - Cloud Solutions

- Project Description
- Preferred Contact Method
- Privacy Policy Agreement Validation
- Success Confirmation Message
- Automatic Form Reset After Submission
- Responsive Design
- Unit Testing with Vitest

---

## Purpose

The Business Enquiry Form provides businesses with an organized way to collect customer enquiries while giving clients an easy method to describe their projects and service requirements.

The application improves communication by gathering all necessary information before the first conversation.

---

## Benefits

### For Customers

- Easy to submit project enquiries
- Saves time by providing all information in one form
- Select preferred communication method
- Request free consultations
- Describe project requirements clearly

### For Businesses

- Receive complete customer information
- Understand customer needs before responding
- Improve communication efficiency
- Organize enquiries consistently
- Reduce back-and-forth conversations

---

## Technologies Used

- React
- TypeScript
- Bootstrap 5
- CSS3
- React Hooks
- Vitest
- React Testing Library
- Jest DOM
- Vite


---

## Components

### EnquiryForm.tsx

The main component responsible for rendering the business enquiry form.

**Responsibilities**

- Handles form state
- Validates user input
- Displays success messages
- Resets form after submission
- Collects customer and business information

---

### types.ts

Contains the `EnquiryFormData` TypeScript interface used throughout the application for strong type safety.

---

### enquiry.css

Provides custom styling including:

- Layout
- Responsive design
- Form styling
- Button styling
- Success alerts
- Scrollbar customization

---

### App.tsx

The root application component that renders the `EnquiryForm`.

---

### main.tsx

Application entry point.

Responsibilities include:

- Creating the React root
- Rendering the App component
- Enabling React Strict Mode
- Importing Bootstrap
- Loading global styles

---

### App.test.tsx

Unit tests created using **Vitest** and **React Testing Library**.

Tests include:

- Form title rendering
- Submit button rendering
- Required field rendering
- Component rendering

---

## Installation

### Clone the repository

```bash
git clone https://github.com/your-username/business-enquiry-form.git
```

### Navigate into the project

```bash
cd business-enquiry-form
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open your browser and visit:

```
http://localhost:5173
```

---

## Running Tests

```bash
npm run test
```

---

## Future Improvements

- Email integration (EmailJS or Nodemailer)
- Backend API integration
- Database storage
- File upload support
- CAPTCHA verification
- Dark mode
- Form analytics
- Multi-step enquiry form


---

## Author

**Michael Chukwuka Meninwa**

GitHub: https://github.com/chuks2274

LinkedIn: https://linkedin.com/in/chukwuka-m-meninwa