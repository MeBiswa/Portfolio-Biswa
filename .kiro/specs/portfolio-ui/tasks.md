# Implementation Plan: Portfolio UI

## Overview

Implement a modern, professional single-page portfolio for PLM Engineer "Biswa Prakash Acharya" using vanilla JavaScript (ES modules), CSS custom properties, and a component-based architecture. The project uses Vite as the build tool, with a dark tech theme featuring glassmorphism, scroll-based animations, and responsive design. All sections are data-driven from the existing `portfolio-config.js`.

## Tasks

- [x] 1. Implement shared reusable components
  - [x] 1.1 Create the GlassCard component
    - Create `js/components/glass-card.js` exporting a `createGlassCard(props)` function
    - Apply backdrop-filter blur (10-20px), semi-transparent background, and border with alpha opacity (0.1-0.3)
    - Add hover event listeners for box-shadow glow effect with configurable `glowColor` (default `#00BFFF`) and transition ≤300ms
    - On hover end, remove glow and restore default state
    - Include fallback for browsers without backdrop-filter support (solid semi-transparent background)
    - Accept `title`, `glowColor`, `borderRadius` (default 12), and `children` as props
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6_

  - [x] 1.2 Create the FadeInWrapper component
    - Create `js/components/fade-in-wrapper.js` exporting a `wrapWithFadeIn(element, options)` function
    - Use IntersectionObserver with threshold of 0.2 (20% visibility) to trigger animation
    - Support configurable direction (up, down, left, right), delay (default 0ms), duration (default 600ms)
    - Ensure one-shot animation: once triggered, never re-trigger on subsequent scroll passes
    - Keep element in initial hidden state (opacity 0, configured translate offset) before viewport entry
    - If IntersectionObserver is not supported, immediately show element with opacity 1 and no transform
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

  - [x] 1.3 Create the TypewriterText component
    - Create `js/components/typewriter-text.js` exporting a `createTypewriterText(props)` function
    - Reveal text character by character at configurable speed (default 80ms per character)
    - Support `startDelay` (default 0ms) and `cursor` (default true) options
    - After completion, display full text with blinking cursor (toggle visibility at 400-700ms interval)
    - Return a DOM element and a `startTyping()` method
    - _Requirements: 3.2, 3.3_

  - [x] 1.4 Create the AnimatedProgressBar component
    - Create `js/components/animated-progress-bar.js` exporting a `createProgressBar(props)` function
    - Accept `label`, `percentage` (0-100), `color`, and `animationDelay` props
    - Clamp percentage between 0 and 100
    - Animate width from 0% to target percentage over 600ms when triggered
    - Display skill name label on the left and numeric percentage on the right
    - Add glow effect matching accent color during animation
    - _Requirements: 6.2, 6.3, 6.4, 6.5_

  - [ ]* 1.5 Write property tests for shared components
    - **Property 6: Progress Bar Bounds** — For any proficiency value, rendered width is clamped to [0%, 100%]
    - **Property 13: GlassCard Hover Round-Trip** — hover → unhover produces state identical to initial
    - **Property 7: Typewriter Completeness** — For any non-empty text, animation eventually displays all characters in order
    - **Validates: Requirements 6.4, 16.2, 5.2, 5.3, 3.2, 3.3**

- [x] 2. Implement data validation module
  - [x] 2.1 Create the data validation module
    - Create `js/data-validator.js` exporting a `validateConfig(config)` function
    - Validate `name` is non-empty string, max 200 characters
    - Validate `proficiency` values are integers between 0 and 100 inclusive
    - Validate `email` contains exactly one "@" followed by domain with at least one ".", max 254 characters
    - Validate all URL fields start with "http://" or "https://", max 2048 characters
    - Validate `skillTags` has 1-20 items, each non-empty string max 50 characters
    - Return an object with `valid: boolean` and `errors: Array<{field, reason}>` 
    - Log all validation errors to console identifying field name and reason
    - _Requirements: 16.1, 16.2, 16.3, 16.4, 16.5, 16.6, 16.7_

  - [ ]* 2.2 Write property tests for data validation
    - **Property 12: Configuration Validation** — non-empty strings pass name validation, integers [0,100] pass proficiency, valid emails pass, valid URLs pass, lists with ≥1 item pass skillTags
    - **Validates: Requirements 16.1, 16.2, 16.3, 16.4, 16.5**

- [x] 3. Implement sidebar navigation and scroll routing
  - [x] 3.1 Implement sidebar navigation rendering
    - Create `js/components/sidebar-nav.js` exporting a `renderSidebar(navItems, activeId)` function
    - Render one icon link per section (9 sections) inside `#sidebar .sidebar__nav-list`
    - Use SVG icons or text-based icons for each section (Hero, About, Experience, Skills, Tools, Projects, Education, Certifications, Contact)
    - Highlight exactly one navigation item as active with a visual indicator
    - Add click handlers that trigger smooth scroll to target section
    - Ensure minimum tap target size of 44x44px for accessibility
    - _Requirements: 2.1, 2.2, 2.3, 2.4_

  - [x] 3.2 Implement scroll spy and smooth scroll routing
    - Create `js/scroll-router.js` exporting `setupScrollSpy(sections, navItems)` and `smoothScrollToSection(targetId, offset)` functions
    - Throttle scroll handler to max once per 16ms (requestAnimationFrame)
    - Update active nav item based on which section's top edge is at or above current scroll position
    - Implement smooth scroll that positions target section at top of viewport
    - Update URL hash on navigation without page reload via `history.pushState`
    - On page load with URL hash, scroll to referenced section and highlight nav item
    - Fall back to instant scroll if smooth scroll is not supported
    - _Requirements: 2.3, 2.4, 2.5, 2.6, 2.7, 14.2, 15.4_

  - [ ]* 3.3 Write property tests for navigation logic
    - **Property 1: Navigation Active Count Invariant** — For any scroll position, exactly one nav item is active
    - **Property 4: Scroll Target Accuracy** — smooth scroll target = section top offset minus configured offset
    - **Validates: Requirements 2.4, 2.2, 2.3, 2.5**

- [x] 4. Checkpoint - Ensure core components work
  - Ensure all tests pass, ask the user if questions arise.

- [x] 5. Implement Hero section
  - [x] 5.1 Create the Hero section renderer
    - Create `js/sections/hero-section.js` exporting a `renderHeroSection(heroData)` function
    - Render 100vh section with background image, dark overlay, and blur effect
    - Use TypewriterText component to animate the engineer's name
    - Display title, subtitle, and skill tags as glowing badges using accent color
    - Add "Explore" button that smooth-scrolls to About section
    - Add "Download Resume" button that opens `resumeUrl` in new tab with `rel="noopener noreferrer" target="_blank"`
    - Hide "Download Resume" button if `resumeUrl` is empty or undefined
    - Handle background image load failure: display primary background color as fallback
    - _Requirements: 3.1, 3.2, 3.4, 3.5, 3.6, 3.7, 3.8, 15.2_

- [x] 6. Implement About section
  - [x] 6.1 Create the About section renderer
    - Create `js/sections/about-section.js` exporting a `renderAboutSection(aboutData)` function
    - Display profile image with fallback to placeholder/initials on load failure
    - Render description text and stats items using GlassCard component
    - Apply FadeInWrapper for scroll animation
    - Apply `loading="lazy"` to profile image (below the fold)
    - _Requirements: 1.5, 15.3, 14.1_

- [x] 7. Implement Experience section
  - [x] 7.1 Create the Experience section renderer
    - Create `js/sections/experience-section.js` exporting a `renderExperienceSection(experienceData)` function
    - Render each item with company, role, period, responsibilities, and achievements in a timeline layout
    - Use GlassCard components for each timeline entry
    - Present items in reverse chronological order (most recent first)
    - Apply FadeInWrapper with staggered delay for each timeline item
    - If experience list is empty, do not render the timeline layout
    - _Requirements: 10.1, 10.2, 10.3, 10.4_

- [x] 8. Implement Skills section
  - [x] 8.1 Create the Skills section renderer
    - Create `js/sections/skills-section.js` exporting a `renderSkillsSection(skillsData)` function
    - Organize skills into categories with category name as heading
    - Render each skill using AnimatedProgressBar component
    - Use IntersectionObserver to trigger progress bar animation on first viewport entry
    - Stagger animations with configurable delay (default 100ms per bar)
    - Do not re-trigger animations on subsequent scroll passes
    - _Requirements: 6.1, 6.2, 6.3, 6.5, 6.6_

  - [ ]* 8.2 Write property test for progress bar stagger timing
    - **Property 14: Progress Bar Stagger Timing** — For N skill elements with delay D, bar at index i animates at time i × D
    - **Validates: Requirements 6.3**

- [x] 9. Implement Tools Built and Projects sections
  - [x] 9.1 Create the Tools Built section renderer
    - Create `js/sections/tools-section.js` exporting a `renderToolsSection(toolsData)` function
    - Render each tool in a GlassCard with name, description, and tech stack tags
    - Apply FadeInWrapper with staggered delay for card animations
    - If tools list is empty, render empty state without errors
    - _Requirements: 11.1, 11.5, 11.6_

  - [x] 9.2 Create the Projects section renderer
    - Create `js/sections/projects-section.js` exporting a `renderProjectsSection(projectsData)` function
    - Render each project in a GlassCard with title, description, type indicator, optional link, and tags
    - Render project links as external links with `rel="noopener noreferrer" target="_blank"`
    - If a project has no link, render without clickable link element
    - Apply FadeInWrapper with staggered delay
    - If projects list is empty, render empty state without errors
    - _Requirements: 11.2, 11.3, 11.4, 11.5, 11.6_

- [x] 10. Implement Education, Certifications, and Contact sections
  - [x] 10.1 Create the Education section renderer
    - Create `js/sections/education-section.js` exporting a `renderEducationSection(educationData)` function
    - Render each item in a GlassCard with institution, degree, period, and score
    - Apply FadeInWrapper with staggered delay
    - If education list is empty, do not render the section
    - _Requirements: 12.1, 12.5, 12.6_

  - [x] 10.2 Create the Certifications section renderer
    - Create `js/sections/certifications-section.js` exporting a `renderCertificationsSection(certData)` function
    - Render each certification as a badge-style element with name and issuer
    - Display icon alongside name if icon is defined; maintain consistent layout when icon is absent
    - Apply FadeInWrapper with staggered delay
    - If certifications list is empty, do not render the section
    - _Requirements: 12.2, 12.3, 12.4, 12.5, 12.6_

  - [x] 10.3 Create the Contact section renderer
    - Create `js/sections/contact-section.js` exporting a `renderContactSection(contactData)` function
    - Display location as plain text, email as `mailto:` link, phone as `tel:` link, LinkedIn as external link
    - All external links use `rel="noopener noreferrer" target="_blank"`
    - Omit any field that is empty or undefined without rendering empty elements
    - _Requirements: 13.1, 13.2, 13.3_

  - [ ]* 10.4 Write property tests for section rendering
    - **Property 5: Data-Driven Rendering Completeness** — For any valid PortfolioConfig, rendered output contains exactly the config information
    - **Property 10: External Link Security Attributes** — All external links include rel="noopener noreferrer" and target="_blank"
    - **Validates: Requirements 1.5, 6.1, 11.1, 11.2, 13.1, 13.2**

- [x] 11. Checkpoint - Verify all sections render correctly
  - Ensure all tests pass, ask the user if questions arise.

- [x] 12. Implement responsive design
  - [x] 12.1 Implement responsive CSS for all breakpoints
    - Update `css/responsive.css` with media queries at 320px, 768px, 1024px, and 1440px breakpoints
    - Below 768px: collapse sidebar to bottom navigation bar with icons for all 9 sections
    - Below 768px: minimum body text 14px, interactive elements min 44x44px tap targets
    - At/above 768px: minimum body text 16px, sidebar fixed on left
    - At 1440px+: max-width constrained centered layout with sidebar
    - Ensure no horizontal overflow at any viewport width from 320px to 2560px
    - Scale images and media proportionally within containers without cropping
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 9.6_

  - [ ]* 12.2 Write property tests for responsive behavior
    - **Property 8: Responsive Sidebar Collapse** — Below 768px sidebar collapses, at/above 768px it stays fixed
    - **Property 9: No Horizontal Overflow** — At any viewport width, no horizontal scrollbar appears
    - **Validates: Requirements 9.2, 9.3**

- [x] 13. Wire up the main application entry point
  - [x] 13.1 Implement the main app initialization in `js/app.js`
    - Import and initialize ThemeProvider (already exists in `js/theme-provider.js`)
    - Import and call `validateConfig` on PortfolioConfig before rendering
    - If validation fails, display fallback page with hardcoded name, email, phone, LinkedIn and hide sections
    - If validation passes, render all 9 sections in fixed order: Hero, About, Experience, Skills, Tools, Projects, Education, Certifications, Contact
    - Set up scroll spy and sidebar navigation
    - Add theme toggle button with click handler calling `toggleTheme()`
    - Handle page load with URL hash — scroll to referenced section
    - If a single section's data fails validation, skip that section and render remaining
    - Wrap initialization in DOMContentLoaded event listener
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 15.1, 15.5, 15.6, 16.6, 16.8_

  - [x] 13.2 Add performance optimizations
    - Ensure all `img` elements outside Hero use `loading="lazy"`
    - Ensure all animations use only `transform` and `opacity` (already in CSS)
    - Verify `font-display: swap` is applied via Google Fonts URL (already configured)
    - Ensure scroll handler uses requestAnimationFrame throttle
    - _Requirements: 14.1, 14.2, 14.3, 14.4_

  - [ ]* 13.3 Write property tests for app initialization
    - **Property 3: Theme Toggle Round-Trip** — Toggling theme twice returns to original state, preference persisted to localStorage
    - **Property 11: Section Order Invariant** — Rendered sections always appear in fixed order
    - **Validates: Requirements 7.1, 7.3, 7.4, 7.5, 1.1**

- [x] 14. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties from the design document
- Unit tests validate specific examples and edge cases
- The project uses vanilla JavaScript (ES modules) with no framework — all components return DOM elements
- CSS is already scaffolded with theme variables, base styles, and animation utility classes
- The existing `theme-provider.js` and `portfolio-config.js` should be used as-is
- Vite is the build tool for development server and production builds

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "1.2", "1.3", "1.4", "2.1"] },
    { "id": 1, "tasks": ["1.5", "2.2", "3.1", "3.2"] },
    { "id": 2, "tasks": ["3.3", "5.1", "6.1", "7.1", "8.1"] },
    { "id": 3, "tasks": ["8.2", "9.1", "9.2", "10.1", "10.2", "10.3"] },
    { "id": 4, "tasks": ["10.4", "12.1"] },
    { "id": 5, "tasks": ["12.2", "13.1"] },
    { "id": 6, "tasks": ["13.2", "13.3"] }
  ]
}
```
