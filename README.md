# EcoPulse &bull; Smart Energy & Sustainable Computing Hub
> **First-Year B.Tech Computer Science and Engineering | Web Development Lab Assignment**  
> *Rajiv Gandhi Institute of Petroleum Technology (RGIPT)*

[![HTML5](https://img.shields.io/badge/HTML5-Semantic_Standards-E34F26?logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/CSS3-Responsive_&_Themed-1572B6?logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla_ES6+-F7DF1E?logo=javascript&logoColor=black)](#)
[![RGIPT](https://img.shields.io/badge/RGIPT-CSE_Department-0284c7)](#)

---

## 1. Project Overview & Original Theme Justification

**EcoPulse** is an original academic web portal created for the RGIPT First-Year B.Tech Web Development Lab (*"Understand, Customize, Publish"*). 

- **Theme Category**: *Sustainability Awareness, Renewable Clean Energy & Green Computing (Theme F)*
- **Intended Audience**: First-year engineering & computer science students, academic faculty, and student innovators passionate about clean technology and sustainable computing.
- **Main Purpose**: To bridge computer science engineering with clean energy initiatives at RGIPT by showcasing renewable energy systems (solar microgrids, wind telemetry, battery storage), teaching algorithmic power optimization (green computing), providing an interactive carbon/financial savings simulator, and offering an accessible project registration portal for campus capstone proposals.

---

## 2. Page Architecture & Section Mapping

```mermaid
flowchart TD
    Header["Header: EcoPulse Logo, Campus Solar Progress, Dark/Light Switch"] --> Nav["Sticky Navigation: 7 In-Page Anchors + External RGIPT Portal"]
    Nav --> Main["Main Container (<main class='container'>)"]
    
    subgraph ContentSections["Thematic Content Sections"]
        Main --> S1["#home: Hero Overview, Principles (<dl>), Blockquote, Timestamps"]
        Main --> S2["#technologies: Filterable Tech Cards, Dynamic Search, <details>"]
        Main --> S3["#benchmarks: Comparative LCOE Table (<table/thead/tbody/tfoot>), <aside>"]
        Main --> S4["#calculator: Interactive Carbon & Financial Savings Estimator"]
        Main --> S5["#gallery: Media Showcase (SVGs, <audio>, <video>, <iframe>)"]
        Main --> S6["#faq: Knowledge Base (<details> & <summary>, Lists)"]
        Main --> S7["#register: Student Innovation Proposal Form with Validation"]
    end
    
    ContentSections --> Footer["Footer: Semantic <address>, Copyright, Contact, Back-to-Top"]
```

---

## 3. Compliance with Minimum Lab Requirements

| Requirement (Section 7) | Implementation Details | Status |
| :--- | :--- | :---: |
| **At least 4 meaningful content sections** | 7 structured semantic sections (`#home`, `#technologies`, `#benchmarks`, `#calculator`, `#gallery`, `#faq`, `#register`). | :white_check_mark: Complete |
| **At least 5 navigation links (>= 3 in-page)** | 7 in-page navigation anchors + 1 external target link (`https://www.rgipt.ac.in`). | :white_check_mark: Complete |
| **At least 3 relevant images with alt text** | 5 custom high-resolution SVG diagrams (`solar-microgrid.svg`, `green-computing.svg`, `wind-turbine.svg`, `campus-sustainability.svg`, `logo.svg`). | :white_check_mark: Complete |
| **Lists & Structured Table** | `<ol>`, `<ul>`, `<dl>`, plus comparative `<table>` with `<caption>`, `<thead>`, `<tbody>`, and `<tfoot>`. | :white_check_mark: Complete |
| **Purposeful Form with Proper Inputs** | Includes `text`, `email`, `number`, `date`, `radio`, `checkbox`, `select`, `range`, `color`, `file`, `textarea`, `submit`, `reset`, `button`. | :white_check_mark: Complete |
| **Interactive JavaScript Demonstration** | 1. Dark/Light theme toggle with `localStorage`<br>2. Live real-time search filtering tech cards<br>3. Category tab filter buttons<br>4. Dynamic carbon & savings calculator<br>5. Client-side form validation & success toast<br>6. "Fill Sample Data" test helper<br>7. Mobile hamburger menu toggle | :white_check_mark: Complete |
| **Responsive Mobile Layout** | Mobile-first CSS media queries (`max-width: 768px`), collapsible navigation bar, responsive tables and touch targets. | :white_check_mark: Complete |
| **Consistent Design & Accessibility** | Semantic HTML5, WCAG color contrast, `:focus-visible` accessibility rings, and skip-to-content anchor. | :white_check_mark: Complete |

---

## 4. File Organization

```
WebLab_Project/
├── index.html                  # Semantic HTML5 document
├── style.css                   # Custom responsive styling and theme variables
├── script.js                   # Interactive client-side JavaScript engine
├── original_demo_backup.html   # Preserved backup copy of original demonstration
├── README.txt                  # Plaintext lab documentation
├── README.md                   # Formatted lab documentation with Viva answers
└── assets/
    ├── images/                 # Custom SVG graphics and branding
    ├── audio/                  # Sample 16-bit PCM WAV audio clip
    └── video/                  # Educational MP4 video container
```

---

## 5. Running the Project Locally

### Option 1: Direct File Launch
Double-click `index.html` inside the `WebLab_Project` folder to open it in Chrome, Edge, or Firefox.

### Option 2: VS Code Live Server
1. Open the `WebLab_Project` folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` &rarr; click **Open with Live Server**.

### Option 3: Python Built-in Server
Run the following in PowerShell inside the `WebLab_Project` directory:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000` in your web browser.

---

## 6. Viva & Reflection Questions (Section 12 Reference)

### Q17. What is the difference between HTML, CSS, and JavaScript?
> **Answer**: 
> - **HTML** (*HyperText Markup Language*) specifies the structural foundation and semantic meaning of content on a webpage (e.g., text, headings, forms, tables, media).
> - **CSS** (*Cascading Style Sheets*) governs layout, presentation, colors, fonts, responsiveness, and visual visual effects, decoupling design from content.
> - **JavaScript** is an interpreted programming language that provides interactivity, dynamic computations (e.g., the EcoPulse Carbon Calculator), asynchronous updates, and DOM manipulation in the client browser.

### Q18. Why do we use `<!DOCTYPE html>` and the viewport meta tag?
> **Answer**: 
> - `<!DOCTYPE html>` acts as a document type declaration that forces modern browsers to render in standards-compliant mode rather than legacy "quirks mode".
> - `<meta name="viewport" content="width=device-width, initial-scale=1.0">` ensures proper mobile responsiveness by instructing mobile viewports to match device width at a 1:1 scale rather than simulating a zoomed-out 980px desktop screen.

### Q19. What is the difference between a class and an id in HTML/CSS?
> **Answer**: 
> - An `id` must be unique to a single element per page (e.g., `id="calculator"`). In CSS, it is targeted with `#` and carries higher specificity. It is also used as in-page anchor targets.
> - A `class` can be assigned to multiple elements (e.g., `class="tech-card"`). In CSS, it is targeted with `.` and is ideal for reusable component styles.

### Q20. How does `href="#gallery"` connect to a section with `id="gallery"`?
> **Answer**: 
> In HTML, a hash prefix (`#`) within an `href` defines an internal URI fragment identifier. When clicked, the browser scans the current document for an element with matching attribute `id="gallery"` and smoothly scrolls the viewport directly to that element.

### Q21. Why should every meaningful image have alt text?
> **Answer**: 
> 1. **Accessibility**: Screen readers verbalize the `alt` description to visually impaired students.
> 2. **Fallback**: If an asset fails to download or network latency occurs, browsers display the fallback `alt` text.
> 3. **SEO & Indexing**: Web search bots use `alt` text to understand graphical context.

### Q22. What is the difference between an ordered list and an unordered list?
> **Answer**: 
> - An ordered list (`<ol>`) formats items with sequential numerals or letters, indicating a required chronological or algorithmic progression (e.g., Energy Audit steps).
> - An unordered list (`<ul>`) utilizes bullet points, indicating that the sequence of items is arbitrary and does not change semantic meaning (e.g., feature lists).

### Q23. Why do form controls need labels? Does an HTML form automatically save responses?
> **Answer**: 
> - Labels (`<label for="...">`) establish programmatic accessibility associations between text descriptions and inputs for screen readers. Furthermore, clicking on a label automatically focuses/activates the associated control, which improves usability on small touch screens.
> - **No**, HTML forms alone do not persist responses. They require a backend service (Node.js, Python Flask/Django, Firebase, Supabase) or client-side storage (`localStorage`) to retain submitted data.

### Q24. What is the role of a web host? Is a domain name the same as hosting?
> **Answer**: 
> - A **web host** is a remote server infrastructure connected to the internet that stores HTML/CSS/JS files and serves them via HTTP/S protocols upon visitor request.
> - **No**, a domain name is not hosting. The domain (e.g., `rgipt.ac.in`) is an alias resolved by DNS servers to point to the host server's numerical IP address.

### Q25. When does a website need a database? Give one example from your project.
> **Answer**: 
> A website requires a database when user data must be permanently stored, queried, authenticated, or synchronized across multiple concurrent users. In EcoPulse, a database (such as Supabase or MongoDB Atlas) would be required to persist submitted student project proposals and display them in a searchable public campus research repository.

### Q26. What is one JavaScript interaction you implemented, and how does it work?
> **Answer**: 
> - **Feature**: Real-Time Carbon and Financial Savings Calculator.
> - **Mechanism**: The script attaches `input` event listeners to range sliders for monthly energy consumption and solar share percentage. When a user slides a control, the function dynamically computes clean energy production, multiplies it by national grid emission factors (0.82 kg CO2/kWh), calculates tariff savings in INR, estimates equivalent trees planted, and immediately updates the DOM text and `<progress>` bar without reloading the page.

### Q27. How did you test your website on different screen sizes?
> **Answer**: 
> Tested utilizing Chromium Developer Tools Device Mode (`Ctrl+Shift+M`) across breakpoints: Mobile (iPhone SE @ 375px, Pixel 7 @ 412px), Tablet (iPad @ 820px), and Desktop (1080p). Verified fluid CSS Grid reflow, collapsible mobile hamburger navigation, horizontal scrolling wrappers on data tables, and touch-target sizing.

### Q28. What licensing or privacy considerations apply to images and form data on your site?
> **Answer**: 
> - **Media Licensing**: All SVG assets, branding logos, and audio chimes are 100% original custom-created works, eliminating copyright infringement risks.
> - **Form Privacy**: The form avoids collecting sensitive data (such as passwords, credit cards, or private phone numbers). An explicit disclaimer informs users that this is a frontend academic prototype and no personal data is transmitted off-device.

---

## 7. Submission Checklist Verification

- [x] Original provided code studied and backup saved (`original_demo_backup.html`).
- [x] Project source files structured in `WebLab_Project/` with relative paths.
- [x] Meets and exceeds all Section 7 minimum requirements.
- [x] Fully tested locally across multiple resolutions.
- [x] Documentation with complete viva answers included in both `README.txt` and `README.md`.
