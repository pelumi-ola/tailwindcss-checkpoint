# Portfolio Website — Checkpoint Submission

This project is my **personal portfolio website**, created as part of the **HTML, CSS & Tailwind CSS Checkpoint**.  
The website showcases my skills, projects, resume, and contact information in a clean, responsive, modern layout.

---

## Project Overview

This portfolio website is fully built with:

- **HTML5**
- **Tailwind CSS (Utility Classes)**
- **JavaScript / Alpine.js** (for mobile navigation toggle)
- **Font Awesome** (icons)
- **Responsive design** principles

The goal of this project is to demonstrate:

- Strong HTML structure
- Utility-first styling using Tailwind CSS
- Responsive layouts for mobile, tablet, and desktop
- Clean visual design and UI structure
- Organized portfolio presentation

---

## Website Sections

### **Header (Sticky Navigation)**

- A fully responsive navigation bar
- Includes mobile menu powered by **Alpine.js (`x-data` and `x-show`)**
- Uses Tailwind utilities for spacing, colors, gradients, and layout
- Sticks to top of screen using:

```

sticky top-0 z-50

```

---

### **Hero Section**

- Fullscreen background image using inline styles
- Gradient overlay for improved readability
- Main introduction and call-to-action button
- Centered text using Tailwind flex utilities

---

### **About Section**

- Two-column layout (text + responsive video iframe)
- Custom gradient heading block
- Personal introduction and career goals
- Clean typography with Tailwind text utilities

---

### **Work / Projects Section**

- Grid layout of responsive project cards
- Each card contains:
- Project image
- Title and short description
- Links to demo and repo
- Styled with shadows, rounded corners, gradients, and hover animations

---

### **Resume Section**

- Contains:
- Profile image
- Social icons
- Summary
- Skills
- Education
- Project list
- Clean two-column responsive layout

---

### **Contact Form**

- Fully styled form created with Tailwind utilities
- Includes fields for:
- Name
- Email
- Phone
- Message
- Highlighted submit button with glow effect on hover

---

### **Footer**

- Gradient background
- Social icons
- Copyright text
- Responsive layout

---

## Design Features

- Fully configured **custom color palette**
- Uses gradients such as:

```

bg-gradient-hero
bg-accent-dark
bg-accent-light

```

- Custom utility classes for:
- Shadows
- Rounded corners
- Buttons
- Accent colors

---

## Responsiveness

The entire website adapts to all screen sizes using Tailwind utilities such as:

```

flex flex-col md:flex-row
hidden md:block
grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
w-full md:w-[40%]

```

This ensures:

- Perfect mobile experience
- Balanced tablet layout
- Wide desktop view

---

## Technologies Used

| Technology            | Purpose                       |
| --------------------- | ----------------------------- |
| **HTML5**             | Page structure                |
| **Tailwind CSS**      | Styling using utility classes |
| **Alpine.js**         | Mobile navigation toggle      |
| **Font Awesome**      | Icons                         |
| **YouTube iframe**    | Embedded video                |
| **Responsive Images** | Portfolio previews            |

## How to Run This Project

1. Clone or download the repository
2. Open the file:

```

index.html

```

3. Make sure Tailwind build is linked correctly:

```

./src/output.css

```

4. Open in any modern web browser — no server needed.

## Author

**Ola Esther Pelumi**
Aspiring Software Engineer
2025 — HerTechTrail Academy

## Final Notes

This portfolio is designed to:

- Present my skills professionally
- Demonstrate practical use of Tailwind CSS
- Serve as a foundation for future development

Thank you for reviewing my checkpoint submission!
