/**
 * EcoPulse — RGIPT Green Tech & Sustainable Computing Initiative
 * External JavaScript Logic: script.js
 *
 * Implements:
 * 1. Dark/Light Theme Switching with LocalStorage Persistence
 * 2. Real-time Live Search & Category Filtering for Tech Cards
 * 3. Interactive Campus Carbon & Financial Savings Calculator
 * 4. Dynamic Form Validation and Front-end Submission Feedback Toast
 * 5. Mobile Navigation Hamburger Menu Toggle
 * 6. Active Navigation Link Highlighting on Scroll (Scroll Spy)
 */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    /* =========================================================================
       1. THEME TOGGLE (Dark / Light Mode)
       ========================================================================= */
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const themeIcon = document.getElementById('themeIcon');
    const themeText = document.getElementById('themeText');
    const htmlElement = document.documentElement;

    // Check saved preference or fallback to system preference
    const savedTheme = localStorage.getItem('ecopulse_theme') || 'light';
    applyTheme(savedTheme);

    function applyTheme(theme) {
        htmlElement.setAttribute('data-theme', theme);
        localStorage.setItem('ecopulse_theme', theme);
        if (theme === 'dark') {
            if (themeIcon) themeIcon.innerHTML = '&#9788;'; // Sun symbol
            if (themeText) themeText.textContent = 'Light Mode';
        } else {
            if (themeIcon) themeIcon.innerHTML = '&#9790;'; // Moon symbol
            if (themeText) themeText.textContent = 'Dark Mode';
        }
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            applyTheme(newTheme);
        });
    }

    /* =========================================================================
       2. MOBILE NAVIGATION HAMBURGER TOGGLE
       ========================================================================= */
    const mobileNavToggle = document.getElementById('mobileNavToggle');
    const navLinks = document.getElementById('navLinks');

    if (mobileNavToggle && navLinks) {
        mobileNavToggle.addEventListener('click', () => {
            const isExpanded = mobileNavToggle.getAttribute('aria-expanded') === 'true';
            mobileNavToggle.setAttribute('aria-expanded', !isExpanded);
            navLinks.classList.toggle('show-mobile');
        });

        // Close mobile menu when a nav link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('show-mobile');
                mobileNavToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    /* =========================================================================
       3. LIVE SEARCH & CATEGORY FILTER FOR CLEAN TECH CARDS
       ========================================================================= */
    const searchInput = document.getElementById('techSearchInput');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const techCards = document.querySelectorAll('.tech-card');
    const noResultsMsg = document.getElementById('noResultsMsg');

    let currentCategory = 'all';
    let searchQuery = '';

    function filterCards() {
        let visibleCount = 0;

        techCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            const cardKeywords = (card.getAttribute('data-keywords') || '').toLowerCase();
            const cardText = card.textContent.toLowerCase();

            const matchesCategory = (currentCategory === 'all' || cardCategory === currentCategory);
            const matchesSearch = (!searchQuery || cardKeywords.includes(searchQuery) || cardText.includes(searchQuery));

            if (matchesCategory && matchesSearch) {
                card.style.display = 'flex';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        if (noResultsMsg) {
            noResultsMsg.style.display = visibleCount === 0 ? 'block' : 'none';
        }
    }

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value.trim().toLowerCase();
            filterCards();
        });
    }

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.getAttribute('data-category');
            filterCards();
        });
    });

    /* =========================================================================
       4. INTERACTIVE CAMPUS CARBON & SAVINGS CALCULATOR
       ========================================================================= */
    const monthlyKwhInput = document.getElementById('monthlyKwhInput');
    const monthlyKwhDisplay = document.getElementById('monthlyKwhDisplay');
    const solarShareInput = document.getElementById('solarShareInput');
    const solarShareDisplay = document.getElementById('solarShareDisplay');
    const gridTariffInput = document.getElementById('gridTariffInput');
    const recalcBtn = document.getElementById('recalcBtn');

    const annualCo2Saved = document.getElementById('annualCo2Saved');
    const annualCostSaved = document.getElementById('annualCostSaved');
    const treesEquivalent = document.getElementById('treesEquivalent');
    const calcEcoScore = document.getElementById('calcEcoScore');
    const scoreText = document.getElementById('scoreText');

    function updateCalculator() {
        const monthlyKwh = parseFloat(monthlyKwhInput.value) || 0;
        const solarShare = parseFloat(solarShareInput.value) || 0;
        const tariffRate = parseFloat(gridTariffInput.value) || 8.5;

        // Update visual labels on sliders
        monthlyKwhDisplay.textContent = monthlyKwh.toLocaleString('en-IN') + ' kWh';
        solarShareDisplay.textContent = solarShare + '%';

        // Calculation:
        // Annual Clean Energy Generated = Monthly kWh * (Solar Share / 100) * 12
        const annualCleanKwh = monthlyKwh * (solarShare / 100) * 12;

        // Grid carbon factor in India is approx 0.82 kg CO2 per kWh
        const metricTonsCo2 = (annualCleanKwh * 0.82) / 1000;

        // Annual Financial Cost Savings in INR
        const costSavedRupees = annualCleanKwh * tariffRate;

        // Trees equivalent: 1 mature tree absorbs ~22 kg CO2 per year
        const trees = Math.round((metricTonsCo2 * 1000) / 22);

        // Sustainability score index (0 - 100)
        let score = Math.min(100, Math.round((solarShare * 0.7) + (monthlyKwh > 5000 ? 25 : 15)));

        // DOM Updates with animations
        if (annualCo2Saved) annualCo2Saved.textContent = metricTonsCo2.toFixed(2);
        if (annualCostSaved) annualCostSaved.textContent = '₹' + Math.round(costSavedRupees).toLocaleString('en-IN');
        if (treesEquivalent) treesEquivalent.textContent = trees.toLocaleString('en-IN');

        if (calcEcoScore) {
            calcEcoScore.value = score;
        }

        if (scoreText) {
            let label = 'Moderate';
            if (score >= 80) label = 'Exemplary Green Campus (A+)';
            else if (score >= 60) label = 'High Efficiency (B+)';
            scoreText.textContent = `Rating: ${label} (${score} / 100)`;
        }
    }

    if (monthlyKwhInput) monthlyKwhInput.addEventListener('input', updateCalculator);
    if (solarShareInput) solarShareInput.addEventListener('input', updateCalculator);
    if (gridTariffInput) gridTariffInput.addEventListener('change', updateCalculator);
    if (recalcBtn) recalcBtn.addEventListener('click', updateCalculator);

    // Initial calculation trigger
    if (monthlyKwhInput) updateCalculator();

    /* =========================================================================
       5. RANGE SLIDER PROFICIENCY DISPLAY
       ========================================================================= */
    const codingSkillRange = document.getElementById('codingSkillRange');
    const skillScoreDisplay = document.getElementById('skillScoreDisplay');

    if (codingSkillRange && skillScoreDisplay) {
        codingSkillRange.addEventListener('input', () => {
            skillScoreDisplay.textContent = `${codingSkillRange.value} / 10`;
        });
    }

    /* =========================================================================
       6. FORM VALIDATION & SUBMISSION DEMONSTRATION
       ========================================================================= */
    const projectForm = document.getElementById('projectForm');
    const sampleDataBtn = document.getElementById('sampleDataBtn');
    const submissionSuccessBox = document.getElementById('submissionSuccessBox');
    const submissionSummaryText = document.getElementById('submissionSummaryText');
    const dismissToastBtn = document.getElementById('dismissToastBtn');

    // Fill Sample Data Helper for testing / lab evaluation
    if (sampleDataBtn) {
        sampleDataBtn.addEventListener('click', () => {
            document.getElementById('studentName').value = 'Arjun Verma';
            document.getElementById('studentEmail').value = 'arjun.26cs@rgipt.ac.in';
            document.getElementById('rollNumber').value = '26CS1018';
            document.getElementById('studySemester').value = '1';
            document.getElementById('engineeringBranch').value = 'cse';
            document.getElementById('projectAbstractText').value = 
                'Developing a lightweight IoT sensor gateway on ESP32 that runs an energy-efficient C++ scheduling routine. The device monitors solar panel degradation across RGIPT hostel rooftops and predicts maintenance cycles to optimize clean energy generation.';
            document.getElementById('codeOfConduct').checked = true;
            
            // Clear any lingering errors
            clearFormErrors();
        });
    }

    function clearFormErrors() {
        document.querySelectorAll('.field-error').forEach(el => el.textContent = '');
    }

    if (projectForm) {
        projectForm.addEventListener('submit', (e) => {
            e.preventDefault();
            clearFormErrors();

            let isValid = true;

            const nameInput = document.getElementById('studentName');
            const emailInput = document.getElementById('studentEmail');
            const rollInput = document.getElementById('rollNumber');
            const branchInput = document.getElementById('engineeringBranch');
            const abstractInput = document.getElementById('projectAbstractText');
            const conductInput = document.getElementById('codeOfConduct');

            // Name validation
            if (!nameInput.value.trim() || nameInput.value.trim().length < 3) {
                document.getElementById('nameError').textContent = 'Please enter a valid full name (minimum 3 characters).';
                isValid = false;
            }

            // Email validation (standard email regex)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                document.getElementById('emailError').textContent = 'Please provide a valid email address (e.g. name@rgipt.ac.in).';
                isValid = false;
            }

            // Roll Number
            if (!rollInput.value.trim()) {
                document.getElementById('rollError').textContent = 'Roll number or student ID is required.';
                isValid = false;
            }

            // Branch
            if (!branchInput.value) {
                document.getElementById('branchError').textContent = 'Please select your academic branch.';
                isValid = false;
            }

            // Abstract
            if (!abstractInput.value.trim() || abstractInput.value.trim().length < 20) {
                document.getElementById('abstractError').textContent = 'Please provide a descriptive synopsis (at least 20 characters).';
                isValid = false;
            }

            // Code of Conduct
            if (!conductInput.checked) {
                document.getElementById('conductError').textContent = 'You must accept the academic declaration.';
                isValid = false;
            }

            if (isValid) {
                // Gather data for success display
                const studentName = nameInput.value.trim();
                const branchText = branchInput.options[branchInput.selectedIndex].text;
                const track = document.querySelector('input[name="projectTrack"]:checked')?.value || 'General';

                if (submissionSummaryText) {
                    submissionSummaryText.innerHTML = `
                        Thank you, <strong>${studentName}</strong>! Your proposal has been registered under the 
                        <strong>${branchText}</strong> department for the <em>${track}</em> track.<br><br>
                        <small><em>Note: This is a front-end lab demonstration. Form data has been verified in the browser and logged to the developer console.</em></small>
                    `;
                }

                if (submissionSuccessBox) {
                    submissionSuccessBox.style.display = 'block';
                    submissionSuccessBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }

                // Log payload to console
                console.log('Project Submission Payload:', {
                    name: studentName,
                    email: emailInput.value.trim(),
                    roll: rollInput.value.trim(),
                    branch: branchText,
                    track: track,
                    abstract: abstractInput.value.trim(),
                    timestamp: new Date().toISOString()
                });

                // Reset form fields
                projectForm.reset();
                if (monthlyKwhInput) updateCalculator();
            }
        });
    }

    if (dismissToastBtn && submissionSuccessBox) {
        dismissToastBtn.addEventListener('click', () => {
            submissionSuccessBox.style.display = 'none';
        });
    }

    /* =========================================================================
       7. ACTIVE NAVIGATION LINK ON SCROLL (SCROLL SPY)
       ========================================================================= */
    const sections = document.querySelectorAll('main section[id]');
    const allNavLinks = document.querySelectorAll('.nav-link[href^="#"]');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 120; // Offset for sticky navbar

        sections.forEach(sec => {
            const top = sec.offsetTop;
            const height = sec.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
                currentSectionId = sec.getAttribute('id');
            }
        });

        allNavLinks.forEach(link => {
            link.classList.remove('active');
            if (currentSectionId && link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    }, { passive: true });

});
