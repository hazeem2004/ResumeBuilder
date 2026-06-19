/* ==========================================
   Aura Resume Builder Core Engine
   ========================================== */

// 1. Standard Sample Preset Data
const sampleResumeData = {
  personal: {
    name: "Johnathan Doe",
    title: "Senior Staff Software Engineer",
    email: "john.doe@example.com",
    phone: "+1 (555) 382-9102",
    location: "Austin, Texas",
    website: "jdoe.dev",
    github: "github.com/johndoe",
    linkedin: "linkedin.com/in/johndoe"
  },
  summary: "Innovative and results-driven Senior Staff Software Engineer with 8+ years of expertise in architecting high-performance web applications, cloud-native services, and responsive user interfaces. Proven track record of scaling enterprise engineering systems, leading cross-functional teams, and reducing page load latencies by over 40% using advanced front-end optimization techniques.",
  experience: [
    {
      jobTitle: "Senior Staff Engineer",
      company: "TechNova Solutions",
      location: "Austin, TX",
      startDate: "Jan 2023",
      endDate: "Present",
      description: "Spearheaded migration of legacy monolith frontend to a modern Next.js & Go microservices architecture, supporting 10M+ daily active users.\nMentored a team of 12 software engineers, establishing CI/CD pipeline automation and strict TypeScript configurations.\nEngineered server-side rendering pipelines that reduced operational resource footprint by 35%."
    },
    {
      jobTitle: "Software Engineer II",
      company: "CreativeLabs Inc.",
      location: "San Francisco, CA",
      startDate: "Jun 2019",
      endDate: "Dec 2022",
      description: "Developed interactive data dashboards using React, Redux, and D3.js, boosting user engagement metrics by 22%.\nCollaborated with UX designers to build an accessible design system complying with WCAG 2.1 AA requirements.\nOptimized core asset delivery via CDN caching and code-splitting, achieving a 98+ Google Lighthouse performance score."
    }
  ],
  education: [
    {
      degree: "B.S. in Computer Science",
      school: "University of Texas at Austin",
      location: "Austin, TX",
      startDate: "2015",
      endDate: "2019",
      description: "Graduated with Honors (GPA: 3.82 / 4.0). Undergrad Teaching Assistant for Data Structures & Algorithms."
    }
  ],
  projects: [
    {
      name: "HyperScale UI",
      description: "Lightweight and accessible design system library focused on extreme accessibility, CSS-variable customizations, and fluid responsive layouts.",
      technologies: "TypeScript, CSS Grid, Webpack",
      link: "github.com/johndoe/hyperscale-ui"
    },
    {
      name: "Chrono Task Runner",
      description: "High-performance build runner written in Rust, compiling scripts and executing build matrices 10x faster than standard JS task runner utilities.",
      technologies: "Rust, WebAssembly, Node.js",
      link: "github.com/johndoe/chrono"
    }
  ],
  skills: [
    {
      category: "Languages",
      list: "JavaScript (ES6+), TypeScript, HTML5/CSS3, Go, Rust, SQL"
    },
    {
      category: "Frameworks & Tools",
      list: "React, Next.js, Node.js, Webpack, Docker, AWS, Git, WebVitals"
    }
  ],
  certifications: [
    {
      name: "AWS Certified Solutions Architect - Professional",
      issuer: "Amazon Web Services",
      date: "2024"
    },
    {
      name: "Certified Kubernetes Administrator (CKA)",
      issuer: "The Linux Foundation",
      date: "2023"
    }
  ]
};

// 2. Default Style Settings
const defaultStylePreferences = {
  template: "modern",
  color: "#2563eb",
  fontFamily: "Inter",
  fontSize: "14",
  spacing: "15",
  margins: "20"
};

// 3. Application State Object
let state = {
  resume: JSON.parse(JSON.stringify(sampleResumeData)), // Deep copy
  styles: JSON.parse(JSON.stringify(defaultStylePreferences))
};

// 4. Utility: Convert Hex to RGBA
function hexToRgba(hex, alpha) {
  let shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
  hex = hex.replace(shorthandRegex, (m, r, g, b) => r + r + g + g + b + b);
  let result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? `rgba(${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}, ${alpha})` : null;
}

// 5. Initializer
document.addEventListener("DOMContentLoaded", () => {
  // Setup accordion items toggling
  setupAccordions();

  // Load from local storage or fallback to sample
  loadStateFromLocalStorage();

  // Synchronize form controls and resume preview
  syncFormFromState();
  applyStylePreferences();
  renderResumePreview();

  // Setup Event Listeners
  setupFormEventListeners();
  setupListButtons();
  setupDesignEventListeners();
  setupNavbarActions();
});

// Setup Accordions click collapse/expand
function setupAccordions() {
  document.querySelectorAll(".accordion-header").forEach(header => {
    header.addEventListener("click", () => {
      const item = header.parentElement;
      const isActive = item.classList.contains("active");

      // We allow multiple sections open, but close clicked one
      if (isActive) {
        item.classList.remove("active");
      } else {
        item.classList.add("active");
      }
    });
  });
}

// Setup standard static input fields event listeners
function setupFormEventListeners() {
  // Personal details inputs
  const personalFields = ['name', 'title', 'email', 'phone', 'location', 'website', 'github', 'linkedin'];
  personalFields.forEach(field => {
    const input = document.getElementById(`input-${field}`);
    if (input) {
      input.addEventListener("input", (e) => {
        state.resume.personal[field] = e.target.value;
        saveStateToLocalStorage();
        renderResumePreview();
      });
    }
  });

  // Summary input
  const summaryInput = document.getElementById("input-summary");
  if (summaryInput) {
    summaryInput.addEventListener("input", (e) => {
      state.resume.summary = e.target.value;
      saveStateToLocalStorage();
      renderResumePreview();
    });
  }
}

// Setup Layout Control inputs (Fonts, Sizes, Colors)
function setupDesignEventListeners() {
  // Template Select
  const selectTemplate = document.getElementById("select-template");
  selectTemplate.addEventListener("change", (e) => {
    state.styles.template = e.target.value;
    // Set paper CSS class
    const paper = document.getElementById("resume-paper");
    paper.className = `paper-page select-template-${e.target.value}`;
    saveStateToLocalStorage();
    renderResumePreview();
  });

  // Color picker
  const colorPicker = document.getElementById("color-theme");
  const colorHexLabel = document.getElementById("color-hex-value");
  colorPicker.addEventListener("input", (e) => {
    const color = e.target.value;
    state.styles.color = color;
    colorHexLabel.textContent = color;
    applyStylePreferences();
    saveStateToLocalStorage();
  });

  // Color preset buttons
  document.querySelectorAll(".preset-color-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const color = btn.getAttribute("data-color");
      state.styles.color = color;
      colorPicker.value = color;
      colorHexLabel.textContent = color;
      applyStylePreferences();
      saveStateToLocalStorage();
    });
  });

  // Font family
  const selectFont = document.getElementById("select-font");
  selectFont.addEventListener("change", (e) => {
    state.styles.fontFamily = e.target.value;
    applyStylePreferences();
    saveStateToLocalStorage();
  });

  // Font Size
  const rangeFontSize = document.getElementById("range-font-size");
  const valFontSize = document.getElementById("val-font-size");
  rangeFontSize.addEventListener("input", (e) => {
    state.styles.fontSize = e.target.value;
    valFontSize.textContent = e.target.value;
    applyStylePreferences();
    saveStateToLocalStorage();
  });

  // Spacing
  const rangeSpacing = document.getElementById("range-spacing");
  const valSpacing = document.getElementById("val-spacing");
  rangeSpacing.addEventListener("input", (e) => {
    state.styles.spacing = e.target.value;
    valSpacing.textContent = e.target.value;
    applyStylePreferences();
    saveStateToLocalStorage();
  });

  // Margins
  const rangeMargins = document.getElementById("range-margins");
  const valMargins = document.getElementById("val-margins");
  rangeMargins.addEventListener("input", (e) => {
    state.styles.margins = e.target.value;
    valMargins.textContent = e.target.value;
    applyStylePreferences();
    saveStateToLocalStorage();
  });
}

// Apply design preferences directly into document CSS variables
function applyStylePreferences() {
  const root = document.documentElement;
  const s = state.styles;
  
  // Font Family configuration mappings
  let fontMap = {
    'Inter': "'Inter', sans-serif",
    'Outfit': "'Outfit', sans-serif",
    'Lora': "'Lora', serif",
    'Playfair Display': "'Playfair Display', serif",
    'Arial': "Arial, Helvetica, sans-serif",
    'Georgia': "Georgia, serif"
  };

  root.style.setProperty('--resume-accent', s.color);
  root.style.setProperty('--resume-accent-light', hexToRgba(s.color, 0.08));
  root.style.setProperty('--resume-font-family', fontMap[s.fontFamily] || s.fontFamily);
  root.style.setProperty('--resume-font-size', `${s.fontSize}px`);
  root.style.setProperty('--resume-spacing', `${s.spacing}px`);
  root.style.setProperty('--resume-margins', `${s.margins}mm`);

  // Handle Playfair Contrast Layout setting for typography mixes
  const paper = document.getElementById("resume-paper");
  if (s.fontFamily === 'Playfair Display') {
    paper.style.setProperty('--resume-font-family', "'Inter', sans-serif");
    paper.classList.add("font-contrast-active");
  } else {
    paper.style.removeProperty('--resume-font-family');
    paper.classList.remove("font-contrast-active");
  }
}

// Setup navbar triggers
function setupNavbarActions() {
  // Load Sample
  document.getElementById("btn-load-sample").addEventListener("click", () => {
    if (confirm("Are you sure you want to load the sample data? This will overwrite your current edits.")) {
      state.resume = JSON.parse(JSON.stringify(sampleResumeData));
      state.styles = JSON.parse(JSON.stringify(defaultStylePreferences));
      saveStateToLocalStorage();
      syncFormFromState();
      applyStylePreferences();
      renderResumePreview();
    }
  });

  // Clear Resume
  document.getElementById("btn-clear").addEventListener("click", () => {
    if (confirm("Are you sure you want to clear your resume?")) {
      state.resume = {
        personal: { name: "", title: "", email: "", phone: "", location: "", website: "", github: "", linkedin: "" },
        summary: "",
        experience: [],
        education: [],
        projects: [],
        skills: [],
        certifications: []
      };
      saveStateToLocalStorage();
      syncFormFromState();
      renderResumePreview();
    }
  });

  // Export JSON
  document.getElementById("btn-export-json").addEventListener("click", () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `aura_resume_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  });

  // Import JSON
  const fileImport = document.getElementById("input-import-json");
  fileImport.addEventListener("change", (e) => {
    const fileReader = new FileReader();
    fileReader.onload = function(event) {
      try {
        const parsed = JSON.parse(event.target.result);
        if (parsed.resume && parsed.styles) {
          state = parsed;
          saveStateToLocalStorage();
          syncFormFromState();
          applyStylePreferences();
          renderResumePreview();
          alert("Resume imported successfully!");
        } else {
          alert("Invalid backup file. Ensure it contains 'resume' and 'styles' objects.");
        }
      } catch (err) {
        alert("Failed to parse JSON file.");
      }
    };
    if (e.target.files.length > 0) {
      fileReader.readAsText(e.target.files[0]);
    }
  });

  // Print PDF Trigger
  document.getElementById("btn-print").addEventListener("click", () => {
    window.print();
  });
}

// 6. Setup dynamic section list buttons (Add items)
function setupListButtons() {
  document.getElementById("btn-add-experience").addEventListener("click", () => {
    state.resume.experience.push({ jobTitle: "", company: "", location: "", startDate: "", endDate: "", description: "" });
    renderListEditors();
    saveStateToLocalStorage();
    renderResumePreview();
  });

  document.getElementById("btn-add-education").addEventListener("click", () => {
    state.resume.education.push({ degree: "", school: "", location: "", startDate: "", endDate: "", description: "" });
    renderListEditors();
    saveStateToLocalStorage();
    renderResumePreview();
  });

  document.getElementById("btn-add-project").addEventListener("click", () => {
    state.resume.projects.push({ name: "", description: "", technologies: "", link: "" });
    renderListEditors();
    saveStateToLocalStorage();
    renderResumePreview();
  });

  document.getElementById("btn-add-skills").addEventListener("click", () => {
    state.resume.skills.push({ category: "", list: "" });
    renderListEditors();
    saveStateToLocalStorage();
    renderResumePreview();
  });

  document.getElementById("btn-add-certification").addEventListener("click", () => {
    state.resume.certifications.push({ name: "", issuer: "", date: "" });
    renderListEditors();
    saveStateToLocalStorage();
    renderResumePreview();
  });
}

// Sync form inputs values from current State
function syncFormFromState() {
  const p = state.resume.personal;
  
  // Set personal details fields
  document.getElementById("input-name").value = p.name || '';
  document.getElementById("input-title").value = p.title || '';
  document.getElementById("input-email").value = p.email || '';
  document.getElementById("input-phone").value = p.phone || '';
  document.getElementById("input-location").value = p.location || '';
  document.getElementById("input-website").value = p.website || '';
  document.getElementById("input-github").value = p.github || '';
  document.getElementById("input-linkedin").value = p.linkedin || '';
  
  // Summary
  document.getElementById("input-summary").value = state.resume.summary || '';

  // Design inputs
  const s = state.styles;
  document.getElementById("select-template").value = s.template;
  document.getElementById("color-theme").value = s.color;
  document.getElementById("color-hex-value").textContent = s.color;
  document.getElementById("select-font").value = s.fontFamily;
  document.getElementById("range-font-size").value = s.fontSize;
  document.getElementById("val-font-size").textContent = s.fontSize;
  document.getElementById("range-spacing").value = s.spacing;
  document.getElementById("val-spacing").textContent = s.spacing;
  document.getElementById("range-margins").value = s.margins;
  document.getElementById("val-margins").textContent = s.margins;

  // Set paper template class
  document.getElementById("resume-paper").className = `paper-page select-template-${s.template}`;

  // Build the list editors
  renderListEditors();
}

// Render input fields for dynamic lists in the Editor Panel
function renderListEditors() {
  // 1. Work Experience List Editor
  const expContainer = document.getElementById("list-experience");
  expContainer.innerHTML = "";
  state.resume.experience.forEach((item, index) => {
    const box = createListItemBox("experience", index, [
      { key: "jobTitle", label: "Job Title", value: item.jobTitle, placeholder: "e.g. Senior Software Engineer" },
      { key: "company", label: "Company Name", value: item.company, placeholder: "e.g. Acme Corp" },
      { key: "location", label: "Location", value: item.location, placeholder: "e.g. London, UK" },
      { key: "startDate", label: "Start Date", value: item.startDate, placeholder: "e.g. Jan 2021" },
      { key: "endDate", label: "End Date", value: item.endDate, placeholder: "e.g. Present or Dec 2022" },
      { key: "description", label: "Description (One bullet per line)", value: item.description, type: "textarea", placeholder: "Bullet details...", fullWidth: true }
    ]);
    expContainer.appendChild(box);
  });

  // 2. Education List Editor
  const eduContainer = document.getElementById("list-education");
  eduContainer.innerHTML = "";
  state.resume.education.forEach((item, index) => {
    const box = createListItemBox("education", index, [
      { key: "degree", label: "Degree / Diploma", value: item.degree, placeholder: "e.g. B.S. in Computer Science" },
      { key: "school", label: "Institution / School", value: item.school, placeholder: "e.g. Stanford University" },
      { key: "location", label: "Location", value: item.location, placeholder: "e.g. Stanford, CA" },
      { key: "startDate", label: "Start Date", value: item.startDate, placeholder: "e.g. 2017" },
      { key: "endDate", label: "End Date", value: item.endDate, placeholder: "e.g. 2021" },
      { key: "description", label: "Details / GPA / Achievements", value: item.description, type: "textarea", placeholder: "e.g. Graduated Summa Cum Laude...", fullWidth: true }
    ]);
    eduContainer.appendChild(box);
  });

  // 3. Projects List Editor
  const projectContainer = document.getElementById("list-projects");
  projectContainer.innerHTML = "";
  state.resume.projects.forEach((item, index) => {
    const box = createListItemBox("projects", index, [
      { key: "name", label: "Project Name", value: item.name, placeholder: "e.g. Aura Resume Website" },
      { key: "link", label: "Project Link / URL", value: item.link, placeholder: "e.g. github.com/username/project" },
      { key: "technologies", label: "Technologies Used", value: item.technologies, placeholder: "e.g. HTML, CSS, JavaScript", fullWidth: true },
      { key: "description", label: "Project Description", value: item.description, type: "textarea", placeholder: "Detail what you built...", fullWidth: true }
    ]);
    projectContainer.appendChild(box);
  });

  // 4. Skills List Editor
  const skillsContainer = document.getElementById("list-skills");
  skillsContainer.innerHTML = "";
  state.resume.skills.forEach((item, index) => {
    const box = createListItemBox("skills", index, [
      { key: "category", label: "Skill Category", value: item.category, placeholder: "e.g. Frontend, Backend, Tools" },
      { key: "list", label: "Skills (Comma separated list)", value: item.list, placeholder: "e.g. React, Next.js, Redux", fullWidth: true }
    ]);
    skillsContainer.appendChild(box);
  });

  // 5. Certifications List Editor
  const certContainer = document.getElementById("list-certifications");
  certContainer.innerHTML = "";
  state.resume.certifications.forEach((item, index) => {
    const box = createListItemBox("certifications", index, [
      { key: "name", label: "Certification / Honor Name", value: item.name, placeholder: "e.g. AWS Certified Solutions Architect" },
      { key: "issuer", label: "Issuing Organization", value: item.issuer, placeholder: "e.g. Amazon Web Services" },
      { key: "date", label: "Year Issued", value: item.date, placeholder: "e.g. 2024" }
    ]);
    certContainer.appendChild(box);
  });
}

// Generate the Editor Input Box wrapper with move/delete controls
function createListItemBox(listName, index, fields) {
  const box = document.createElement("div");
  box.className = "list-item-box";

  // Control Header (Move/Delete)
  const header = document.createElement("div");
  header.className = "item-header-controls";

  // Move Up Button
  const btnUp = document.createElement("button");
  btnUp.className = "btn-icon-only";
  btnUp.type = "button";
  btnUp.title = "Move Up";
  btnUp.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="18 15 12 9 6 15"/></svg>`;
  btnUp.addEventListener("click", () => moveListItem(listName, index, -1));
  if (index === 0) btnUp.style.visibility = "hidden"; // Hide for first item

  // Move Down Button
  const btnDown = document.createElement("button");
  btnDown.className = "btn-icon-only";
  btnDown.type = "button";
  btnDown.title = "Move Down";
  btnDown.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>`;
  btnDown.addEventListener("click", () => moveListItem(listName, index, 1));
  if (index === state.resume[listName].length - 1) btnDown.style.visibility = "hidden"; // Hide for last item

  // Delete Button
  const btnDel = document.createElement("button");
  btnDel.className = "btn-icon-only delete-btn-icon";
  btnDel.type = "button";
  btnDel.title = "Delete Item";
  btnDel.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`;
  btnDel.addEventListener("click", () => deleteListItem(listName, index));

  header.appendChild(btnUp);
  header.appendChild(btnDown);
  header.appendChild(btnDel);
  box.appendChild(header);

  // Form Fields Container
  const grid = document.createElement("div");
  grid.className = "form-grid";
  grid.style.padding = "0"; // inner nesting spacing reset

  fields.forEach(f => {
    const group = document.createElement("div");
    group.className = "form-group";
    if (f.fullWidth) {
      group.className += " full-width";
    }

    const label = document.createElement("label");
    label.textContent = f.label;
    group.appendChild(label);

    let input;
    if (f.type === "textarea") {
      input = document.createElement("textarea");
      input.rows = 3;
    } else {
      input = document.createElement("input");
      input.type = "text";
    }

    input.value = f.value || "";
    input.placeholder = f.placeholder || "";
    
    // Live update event binding
    input.addEventListener("input", (e) => {
      state.resume[listName][index][f.key] = e.target.value;
      saveStateToLocalStorage();
      renderResumePreview();
    });

    group.appendChild(input);
    grid.appendChild(group);
  });

  box.appendChild(grid);
  return box;
}

// Move List Item in State (Up/Down reordering)
function moveListItem(listName, index, direction) {
  const targetIndex = index + direction;
  if (targetIndex < 0 || targetIndex >= state.resume[listName].length) return;

  const temp = state.resume[listName][index];
  state.resume[listName][index] = state.resume[listName][targetIndex];
  state.resume[listName][targetIndex] = temp;

  saveStateToLocalStorage();
  renderListEditors();
  renderResumePreview();
}

// Delete List Item from State
function deleteListItem(listName, index) {
  if (confirm("Are you sure you want to delete this item?")) {
    state.resume[listName].splice(index, 1);
    saveStateToLocalStorage();
    renderListEditors();
    renderResumePreview();
  }
}

// 7. Preview Render Engine (Combines data + CSS Layouts inside the paper sheet)
function renderResumePreview() {
  const paper = document.getElementById("resume-paper");
  const r = state.resume;
  const temp = state.styles.template;

  let html = "";

  // Contact list formatter
  const renderContacts = () => {
    let items = [];
    const isAts = (temp === 'ats');

    if (r.personal.email) {
      items.push(`
        <span class="resume-contact-item">
          ${isAts ? '' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>'}
          <a href="mailto:${r.personal.email}">${r.personal.email}</a>
        </span>
      `);
    }
    if (r.personal.phone) {
      items.push(`
        <span class="resume-contact-item">
          ${isAts ? '' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'}
          <span>${r.personal.phone}</span>
        </span>
      `);
    }
    if (r.personal.location) {
      items.push(`
        <span class="resume-contact-item">
          ${isAts ? '' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>'}
          <span>${r.personal.location}</span>
        </span>
      `);
    }
    if (r.personal.website) {
      items.push(`
        <span class="resume-contact-item">
          ${isAts ? '' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'}
          <a href="https://${r.personal.website}" target="_blank">${r.personal.website}</a>
        </span>
      `);
    }
    if (r.personal.github) {
      items.push(`
        <span class="resume-contact-item">
          ${isAts ? '' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>'}
          <a href="https://${r.personal.github}" target="_blank">${r.personal.github.replace("github.com/", "")}</a>
        </span>
      `);
    }
    if (r.personal.linkedin) {
      items.push(`
        <span class="resume-contact-item">
          ${isAts ? '' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>'}
          <a href="https://${r.personal.linkedin}" target="_blank">${r.personal.linkedin.replace("linkedin.com/in/", "")}</a>
        </span>
      `);
    }
    return items.join("");
  };

  // Content Blocks Formatter
  const renderWorkExperience = () => {
    if (!r.experience || r.experience.length === 0) return "";
    let items = r.experience.map(item => {
      const bulletHtml = item.description 
        ? `<ul>${item.description.split("\n").map(l => l.trim() ? `<li>${l.replace(/^[-\*•]\s*/, '')}</li>` : '').join('')}</ul>`
        : '';
      return `
        <div class="resume-entry-block">
          <div class="resume-entry-header">
            <h3 class="resume-entry-title">${item.jobTitle} <span>@ ${item.company}</span></h3>
            <span class="resume-entry-date">${item.startDate} – ${item.endDate}</span>
          </div>
          ${item.location ? `<div class="resume-entry-subtitle">${item.location}</div>` : ''}
          ${bulletHtml ? `<div class="resume-entry-desc">${bulletHtml}</div>` : ''}
        </div>
      `;
    }).join("");

    return `
      <h2 class="section-title">Experience</h2>
      ${temp === 'creative' ? `<div class="timeline-container">${items}</div>` : items}
    `;
  };

  const renderEducation = () => {
    if (!r.education || r.education.length === 0) return "";
    let items = r.education.map(item => `
      <div class="resume-entry-block">
        <div class="resume-entry-header">
          <h3 class="resume-entry-title">${item.degree}</h3>
          <span class="resume-entry-date">${item.startDate} – ${item.endDate}</span>
        </div>
        <div class="resume-entry-subtitle">${item.school}${item.location ? `, ${item.location}` : ''}</div>
        ${item.description ? `<p class="resume-entry-desc" style="white-space: pre-line;">${item.description}</p>` : ''}
      </div>
    `).join("");

    return `
      <h2 class="section-title">Education</h2>
      ${items}
    `;
  };

  const renderProjects = () => {
    if (!r.projects || r.projects.length === 0) return "";
    let items = r.projects.map(item => `
      <div class="resume-entry-block">
        <div class="resume-entry-header">
          <h3 class="resume-entry-title">${item.name}</h3>
          <span class="resume-entry-date">${item.link ? `<a href="https://${item.link}" target="_blank">${item.link}</a>` : ''}</span>
        </div>
        ${item.technologies ? `<div class="resume-entry-subtitle" style="font-style: normal; font-weight: 500; font-size: 0.8rem; text-transform: uppercase; color: var(--resume-accent); margin-bottom: 0.25rem;">Technologies: ${item.technologies}</div>` : ''}
        <p class="resume-entry-desc">${item.description}</p>
      </div>
    `).join("");

    return `
      <h2 class="section-title">Projects</h2>
      ${items}
    `;
  };

  const renderSkills = () => {
    if (!r.skills || r.skills.length === 0) return "";

    if (temp === 'creative') {
      // Creative renders Skills as dynamic Tag badges instead of categories table
      let badges = r.skills.flatMap(cat => 
        cat.list.split(",").map(s => s.trim()).filter(s => s.length > 0)
      ).map(s => `<span class="creative-skill-badge">${s}</span>`).join("");

      return `
        <h2 class="section-title">Skills</h2>
        <div class="creative-skills-grid">${badges}</div>
      `;
    }

    if (temp === 'modern') {
      // Modern Sidebar list
      let sidebarRows = r.skills.map(cat => `
        <div class="sidebar-skills">
          <h4 class="sidebar-skills-cat">${cat.category}</h4>
          <p class="sidebar-skills-list">${cat.list}</p>
        </div>
      `).join("");

      return `
        <h2 class="section-title">Skills</h2>
        <div style="display: flex; flex-direction: column; gap: 12px;">${sidebarRows}</div>
      `;
    }

    if (temp === 'ats') {
      // Flat list format for ATS tracking compatibility
      let rows = r.skills.map(cat => `
        <div class="skills-row" style="display: block; margin-bottom: 4pt;">
          <span class="skills-cat" style="display: inline; font-weight: bold;">${cat.category}:</span>
          <span class="skills-list" style="display: inline;">${cat.list}</span>
        </div>
      `).join("");

      return `
        <h2 class="section-title">Skills</h2>
        <div class="skills-grid" style="display: block;">${rows}</div>
      `;
    }

    // Classic format table
    let rows = r.skills.map(cat => `
      <div class="skills-row">
        <span class="skills-cat">${cat.category}</span>
        <span class="skills-list">${cat.list}</span>
      </div>
    `).join("");

    return `
      <h2 class="section-title">Skills</h2>
      <div class="skills-grid">${rows}</div>
    `;
  };

  const renderCertifications = () => {
    if (!r.certifications || r.certifications.length === 0) return "";
    let items = r.certifications.map(item => `
      <div class="resume-entry-block" style="margin-bottom: calc(var(--resume-spacing) * 0.75);">
        <div class="resume-entry-header">
          <h3 class="resume-entry-title">${item.name}</h3>
          <span class="resume-entry-date">${item.date}</span>
        </div>
        <div class="resume-entry-subtitle" style="margin-bottom: 0;">${item.issuer}</div>
      </div>
    `).join("");

    return `
      <h2 class="section-title">Certifications</h2>
      ${items}
    `;
  };

  // Compile full template html
  if (temp === "modern") {
    // Two-Column Sidebar Layout
    html = `
      <div class="resume-header">
        <h1>${r.personal.name || 'Your Name'}</h1>
        <div class="job-title">${r.personal.title || 'Professional Title'}</div>
      </div>
      <div class="modern-sidebar">
        <div class="resume-contact-list">
          ${renderContacts()}
        </div>
        ${renderSkills()}
        ${renderCertifications()}
      </div>
      <div class="modern-main">
        ${r.summary ? `<h2 class="section-title">Professional Profile</h2><p class="resume-entry-desc" style="margin-bottom: var(--resume-spacing);">${r.summary}</p>` : ''}
        ${renderWorkExperience()}
        ${renderEducation()}
        ${renderProjects()}
      </div>
    `;
  } else {
    // Standard Single Column (Classic & Creative Layouts)
    html = `
      <div class="resume-header">
        <h1>${r.personal.name || 'Your Name'}</h1>
        <div class="job-title">${r.personal.title || 'Professional Title'}</div>
        <div class="resume-contact-list">
          ${renderContacts()}
        </div>
      </div>
      <div class="resume-body">
        ${r.summary ? `<h2 class="section-title">Summary</h2><p class="resume-entry-desc" style="margin-bottom: var(--resume-spacing);">${r.summary}</p>` : ''}
        ${renderWorkExperience()}
        ${renderEducation()}
        ${renderProjects()}
        ${renderSkills()}
        ${renderCertifications()}
      </div>
    `;
  }

  // Inject output into page
  paper.innerHTML = html;
}

// 8. Storage Helper Operations
function saveStateToLocalStorage() {
  localStorage.setItem("aura_resume_state", JSON.stringify(state));
}

function loadStateFromLocalStorage() {
  const saved = localStorage.getItem("aura_resume_state");
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (parsed.resume && parsed.styles) {
        state = parsed;
      }
    } catch (e) {
      console.error("Failed to parse local storage state", e);
    }
  }
}
