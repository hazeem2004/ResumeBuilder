# Aura Resume Builder

A premium, interactive web-based Resume Builder application that runs entirely in the browser. Designed with sleek design aesthetics (glassmorphism panels, dark-mode editor workspace) and custom high-fidelity styling parameters.

## ✨ Features
- **Real-Time Synchronized Preview**: See modifications instantly as you type.
- **Three Premium Templates**:
  - **Modern Professional**: Clean split-pane layout with sidebar details and structured main columns.
  - **Minimalist Classic**: Traditional centered header layout with horizontal lines, ideal for standard or corporate roles.
  - **Creative Tech**: Full-width header banner, custom vertical timelines for experience blocks, and pill badges for technical skills.
- **Style Customizer**: Alter color themes, adjust typography families (Inter, Outfit, Lora, Playfair), configure page margins, line spacing, and base font size.
- **State Persistence**: Edits are automatically saved to the browser's `localStorage` to avoid data loss.
- **Backup & Import**: Import and export your resume contents to/from a `.json` backup file.
- **Print-to-PDF**: Print stylesheets (`@media print`) format the layout for perfect margin alignment and prevent section cutoffs when downloading or printing.

## 🚀 How to Run
1. Clone this repository:
   ```bash
   git clone https://github.com/hazeem2004/ResumeBuilder.git
   ```
2. Run a local web server (e.g. Python's built-in module):
   ```bash
   python -m http.server 8000
   ```
3. Open **`http://localhost:8000`** in your browser.
