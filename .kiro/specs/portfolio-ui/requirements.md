# Requirements Document

## Introduction

This document defines the requirements for a modern, professional single-page portfolio website for PLM Engineer "Biswa Prakash Acharya". The portfolio features a dark tech theme with glassmorphism aesthetics, smooth scroll-based animations, fixed sidebar navigation, and responsive design. It operates entirely client-side with no backend dependencies, using a component-based architecture with structured data models.

## Glossary

- **Portfolio_App**: The single-page portfolio web application
- **Sidebar_Navigation**: The fixed vertical navigation component on the left side of the viewport
- **Hero_Section**: The full-screen landing section displaying name, title, and skill tags
- **GlassCard**: A reusable card component with glassmorphism styling (backdrop-blur, semi-transparent background)
- **TypewriterText**: A text component that reveals characters one at a time with a blinking cursor
- **FadeInWrapper**: A wrapper component that triggers fade-in animation when an element enters the viewport
- **AnimatedProgressBar**: A progress bar that animates from 0 to target percentage on scroll into view
- **ScrollRouter**: The component that manages section visibility, active navigation, and smooth scrolling
- **ThemeProvider**: The component that manages dark/light theme state and CSS custom property application
- **PortfolioConfig**: The static data configuration file containing all portfolio content
- **IntersectionObserver**: Browser API used to detect when elements enter the viewport
- **Glassmorphism**: A design style using backdrop-filter blur and semi-transparent backgrounds

## Requirements

### Requirement 1: Page Layout and Structure

**User Story:** As a visitor, I want to see a well-structured single-page portfolio with distinct sections, so that I can easily browse the engineer's professional profile.

#### Acceptance Criteria

1. THE Portfolio_App SHALL render all nine sections in fixed DOM and visual order from top to bottom: Hero, About, Experience, Skills, Tools Built, Projects, Education, Certifications, Contact
2. THE Portfolio_App SHALL use a two-column layout with a fixed-position Sidebar_Navigation on the left and a vertically scrollable main content area on the right
3. WHEN the page loads and no theme preference exists in localStorage, THE Portfolio_App SHALL initialize with dark theme as the default mode
4. THE Portfolio_App SHALL load portfolio content from the PortfolioConfig data structure
5. IF the PortfolioConfig contains valid data as defined by the validation rules in Requirement 16, THEN THE Portfolio_App SHALL render each section with exactly the information defined in the configuration, with no content omitted or added
6. THE Portfolio_App SHALL assign each section a unique identifiable DOM element so that navigation and scroll targeting can reference individual sections

### Requirement 2: Sidebar Navigation

**User Story:** As a visitor, I want a fixed sidebar with navigation icons, so that I can quickly jump to any section of the portfolio.

#### Acceptance Criteria

1. THE Sidebar_Navigation SHALL remain fixed on the left side of the viewport during scrolling
2. THE Sidebar_Navigation SHALL display one icon link for each of the nine portfolio sections
3. WHEN a visitor clicks a navigation icon, THE ScrollRouter SHALL smooth-scroll the viewport to the corresponding section
4. WHILE the visitor scrolls through the page, THE Sidebar_Navigation SHALL highlight exactly one navigation item corresponding to the section that occupies the largest visible area within the viewport, defaulting to the first visible section on tie
5. WHEN a navigation click triggers smooth scroll to a target section, THE ScrollRouter SHALL position the top edge of the target section at the top of the visible viewport
6. WHEN a navigation click completes, THE ScrollRouter SHALL update the URL hash to reflect the current section without triggering a page reload
7. WHEN the page loads with a URL hash matching a valid section identifier, THE ScrollRouter SHALL scroll to the referenced section and THE Sidebar_Navigation SHALL highlight its corresponding navigation item

### Requirement 3: Hero Section

**User Story:** As a visitor, I want to see an impactful landing section with the engineer's name, title, and key skills, so that I get an immediate sense of their professional identity.

#### Acceptance Criteria

1. THE Hero_Section SHALL render as a section with 100vh height, a background image, a dark overlay, and a blur effect
2. WHEN the page loads, THE TypewriterText SHALL animate the engineer's name character by character with a default speed of 80 milliseconds per character
3. WHEN the typewriter animation completes, THE TypewriterText SHALL display the full text with a blinking cursor that toggles visibility at an interval between 400ms and 700ms
4. THE Hero_Section SHALL display the engineer's title and subtitle text from the PortfolioConfig below the animated name
5. THE Hero_Section SHALL display skill tags from the PortfolioConfig as individually styled badges with a visible glow effect using the accent color
6. WHEN a visitor clicks the "Explore" button, THE Hero_Section SHALL smooth-scroll the viewport to the About section
7. THE Hero_Section SHALL provide a "Download Resume" button that opens the resume URL from PortfolioConfig in a new tab with rel="noopener noreferrer" and target="_blank" attributes
8. IF the PortfolioConfig resumeUrl is empty or undefined, THEN THE Hero_Section SHALL hide the "Download Resume" button

### Requirement 4: Scroll-Based Animations

**User Story:** As a visitor, I want smooth fade-in animations as I scroll through the portfolio, so that the browsing experience feels polished and engaging.

#### Acceptance Criteria

1. WHEN a section element enters the viewport with at least 20% visibility for the first time, THE FadeInWrapper SHALL trigger a fade-in animation transitioning from opacity 0 and 30px translate offset to opacity 1 and no transform offset
2. THE FadeInWrapper SHALL support configurable animation direction (up, down, left, right) defaulting to up, delay defaulting to 0ms, and duration defaulting to 600ms
3. WHEN a section has already been animated, THE FadeInWrapper SHALL NOT re-trigger the animation on subsequent scroll passes
4. IF the browser does not support IntersectionObserver, THEN THE Portfolio_App SHALL display all sections with opacity 1 and no transform offset without animations
5. BEFORE a section enters the viewport, THE FadeInWrapper SHALL keep the element in its initial hidden state with opacity 0 and the configured translate offset

### Requirement 5: Glassmorphism Cards

**User Story:** As a visitor, I want content presented in visually appealing glass-effect cards, so that the portfolio has a modern, polished appearance.

#### Acceptance Criteria

1. THE GlassCard SHALL apply a backdrop-filter blur between 10px and 20px and a background with alpha opacity between 0.05 and 0.3 to create the glassmorphism effect
2. THE GlassCard SHALL render a subtle border with alpha opacity between 0.1 and 0.3 to define the card edges against the background
3. WHEN a visitor hovers over a GlassCard, THE GlassCard SHALL display a box-shadow glow using the configured glow color with a transition duration no longer than 300ms
4. WHEN hover ends, THE GlassCard SHALL remove the box-shadow glow and return to its default state with the same transition duration as the hover-on effect
5. THE GlassCard SHALL accept a configurable glow color with a default value of "#00BFFF"
6. IF the browser does not support backdrop-filter, THEN THE GlassCard SHALL display a solid semi-transparent background as a fallback without breaking the card layout

### Requirement 6: Skills Section with Progress Bars

**User Story:** As a visitor, I want to see the engineer's skills with animated progress indicators, so that I can understand their proficiency levels at a glance.

#### Acceptance Criteria

1. THE Skills section SHALL organize skills into categories as defined in the PortfolioConfig, rendering each SkillCategory with its category name as a heading and its skills as individual AnimatedProgressBar components
2. WHEN the Skills section enters the viewport for the first time, THE AnimatedProgressBar SHALL animate each bar's width from 0% to its target percentage over a duration of 600 milliseconds
3. WHEN the progress bar animation is triggered, THE AnimatedProgressBar SHALL stagger animations sequentially with a configurable delay between each bar, defaulting to 100 milliseconds per bar
4. THE AnimatedProgressBar SHALL render the progress bar width as exactly the proficiency percentage of its container, clamped between 0 and 100
5. THE AnimatedProgressBar SHALL display a label showing the skill name to the left of the bar and the numeric proficiency percentage to the right of the bar
6. WHEN the Skills section has already been animated, THE AnimatedProgressBar SHALL NOT re-trigger animations on subsequent scroll passes

### Requirement 7: Theme Toggle

**User Story:** As a visitor, I want to toggle between dark and light themes, so that I can view the portfolio in my preferred color scheme.

#### Acceptance Criteria

1. WHEN a visitor clicks the theme toggle, THE ThemeProvider SHALL switch between dark and light modes
2. WHEN the theme changes, THE ThemeProvider SHALL update all CSS custom properties defined in the ThemeConfig on the document root element to reflect the new color palette
3. WHEN the theme changes, THE ThemeProvider SHALL persist the selected theme value ("dark" or "light") to localStorage under the key "theme-preference"
4. WHEN the page loads and localStorage contains a valid theme value ("dark" or "light") under the key "theme-preference", THE ThemeProvider SHALL apply the stored theme
5. WHEN the theme is toggled twice, THE ThemeProvider SHALL return to the original theme state (round-trip)
6. IF the page loads and localStorage does not contain the key "theme-preference" or contains an invalid value, THEN THE ThemeProvider SHALL apply the dark theme as the default

### Requirement 8: Color Palette and Typography

**User Story:** As a visitor, I want a consistent visual identity with defined colors and fonts, so that the portfolio looks cohesive and professional.

#### Acceptance Criteria

1. THE Portfolio_App SHALL define the dark theme color palette as CSS custom properties: --primary-bg (#020C1B), --secondary-bg (#0A192F), --accent (#00BFFF), --highlight (#64FFDA), --text (#CCD6F6), --text-secondary (#8892B0), --card-bg (rgba(10, 25, 47, 0.7)), --card-border (rgba(0, 191, 255, 0.1))
2. THE Portfolio_App SHALL define a light theme color palette as CSS custom properties with sufficient contrast ratios (minimum 4.5:1 for text, 3:1 for large text) applied when the ThemeProvider is in light mode
3. THE Portfolio_App SHALL use Montserrat font for headings, Inter font for body text, and JetBrains Mono font for code elements and tags
4. IF fonts fail to load, THEN THE Portfolio_App SHALL fall back to system font stack (sans-serif for headings and body, monospace for code) and all text SHALL remain visible and readable with no invisible text or broken layouts

### Requirement 9: Responsive Design

**User Story:** As a visitor, I want the portfolio to look good on any device, so that I can view it on desktop, tablet, or mobile.

#### Acceptance Criteria

1. THE Portfolio_App SHALL adapt its layout for viewport widths at breakpoints: 320px (single-column, full-width content), 768px (single-column with increased padding), 1024px (sidebar visible with main content area), and 1440px (max-width constrained centered layout with sidebar)
2. WHILE the viewport width is below 768px, THE Sidebar_Navigation SHALL collapse to a bottom navigation bar displaying icons for all nine sections
3. THE Portfolio_App SHALL prevent horizontal overflow at all viewport widths from 320px to 2560px, with no content extending beyond the viewport boundary
4. WHILE the viewport width is below 768px, THE Portfolio_App SHALL render body text at a minimum font size of 14px and interactive elements (links, buttons, navigation icons) at a minimum tap target size of 44x44 CSS pixels
5. WHILE the viewport width is 768px or above, THE Portfolio_App SHALL render body text at a minimum font size of 16px
6. THE Portfolio_App SHALL ensure all images and media elements scale proportionally within their containers without cropping or overflow at all breakpoints

### Requirement 10: Experience Section

**User Story:** As a visitor, I want to see the engineer's work history in a timeline format, so that I can understand their career progression.

#### Acceptance Criteria

1. THE Experience section SHALL render each experience item with company name, role, period, responsibilities, and achievements from the PortfolioConfig
2. THE Experience section SHALL present items in reverse chronological order (most recent first) in a timeline layout using GlassCard components
3. WHEN the Experience section enters the viewport, THE FadeInWrapper SHALL animate each timeline item into view with a configurable staggered delay between each item
4. IF the PortfolioConfig contains an empty experience list, THEN THE Experience section SHALL not render the timeline layout

### Requirement 11: Tools Built and Projects Sections

**User Story:** As a visitor, I want to see tools the engineer has built and projects they have worked on, so that I can assess their practical contributions.

#### Acceptance Criteria

1. THE Tools Built section SHALL render each tool in a GlassCard component displaying its name, description, and tech stack tags from the PortfolioConfig
2. THE Projects section SHALL render each project in a GlassCard component displaying its title, description, type indicator, optional link, and tags from the PortfolioConfig
3. WHEN a project has a link defined, THE Projects section SHALL render it as a clickable external link with rel="noopener noreferrer" and target="_blank"
4. IF a project has no link defined, THEN THE Projects section SHALL render the project without a clickable link element
5. WHEN the Tools Built or Projects section enters the viewport, THE FadeInWrapper SHALL animate each card into view with staggered delays
6. IF the PortfolioConfig contains zero tools or zero projects, THEN THE corresponding section SHALL render an empty state without errors

### Requirement 12: Education and Certifications Sections

**User Story:** As a visitor, I want to see the engineer's educational background and certifications, so that I can understand their academic qualifications.

#### Acceptance Criteria

1. THE Education section SHALL render each education item in a GlassCard component with institution, degree, period, and score from the PortfolioConfig
2. THE Certifications section SHALL render each certification as a badge-style element with name and issuer from the PortfolioConfig
3. IF a certification has an icon defined in the PortfolioConfig, THEN THE Certifications section SHALL display the icon alongside the certification name
4. IF a certification has no icon defined, THEN THE Certifications section SHALL render the certification without an icon, maintaining consistent layout with other badges
5. WHEN the Education or Certifications section enters the viewport, THE FadeInWrapper SHALL animate each item into view with staggered delays
6. IF the PortfolioConfig contains an empty education or certifications list, THEN THE corresponding section SHALL not render

### Requirement 13: Contact Section

**User Story:** As a visitor, I want to find contact information easily, so that I can reach out to the engineer.

#### Acceptance Criteria

1. THE Contact section SHALL display location as plain text, email as a clickable mailto link, phone as a clickable tel link, and LinkedIn URL as a clickable external link from the PortfolioConfig
2. THE Contact section SHALL render all external links (LinkedIn) with rel="noopener noreferrer" and target="_blank" attributes
3. IF any contact field (email, phone, or LinkedIn) is empty or undefined in the PortfolioConfig, THEN THE Contact section SHALL omit that field from display without rendering empty elements

### Requirement 14: Performance and Loading

**User Story:** As a visitor, I want the portfolio to load quickly and feel smooth, so that I have a pleasant browsing experience.

#### Acceptance Criteria

1. THE Portfolio_App SHALL apply the loading="lazy" attribute to all img elements outside the Hero_Section (i.e., not visible in the initial viewport)
2. THE Portfolio_App SHALL throttle the scroll event handler to execute at most once per 16ms (one frame at 60fps)
3. THE Portfolio_App SHALL use only CSS transform and opacity properties for animations and SHALL NOT animate layout-triggering properties (top, left, width, height, margin, padding)
4. THE Portfolio_App SHALL apply font-display: swap to all custom font declarations to ensure text remains visible with a fallback font while custom fonts load

### Requirement 15: Error Handling and Graceful Degradation

**User Story:** As a visitor, I want the portfolio to work even when some resources fail to load, so that I can always access the core content.

#### Acceptance Criteria

1. IF the PortfolioConfig fails to load or is malformed, THEN THE Portfolio_App SHALL display a minimal fallback page containing hardcoded name, email, phone, and LinkedIn URL, and SHALL hide all section content that depends on configuration data
2. IF a background image fails to load, THEN THE Portfolio_App SHALL display the primary background color (#020C1B) in place of the image
3. IF a profile image fails to load, THEN THE Portfolio_App SHALL display a placeholder icon or the person's initials in place of the image
4. IF smooth scroll behavior is not supported by the browser, THEN THE ScrollRouter SHALL fall back to instant scrolling so that navigation clicks still move the viewport to the target section
5. IF a single section's data within PortfolioConfig is missing or fails validation, THEN THE Portfolio_App SHALL skip rendering that section and continue rendering all remaining valid sections
6. IF JavaScript fails to execute, THEN THE Portfolio_App SHALL display the page content in its static HTML form without animations or interactive navigation

### Requirement 16: Data Validation

**User Story:** As a developer maintaining the portfolio, I want data validation on the configuration, so that I can catch errors in portfolio content before deployment.

#### Acceptance Criteria

1. THE Portfolio_App SHALL validate that the name field in PortfolioConfig is a non-empty string of at most 200 characters
2. THE Portfolio_App SHALL validate that proficiency values are integers between 0 and 100 inclusive
3. THE Portfolio_App SHALL validate that email fields contain exactly one "@" character followed by a domain containing at least one "." and that the total length does not exceed 254 characters
4. THE Portfolio_App SHALL validate that all URL fields begin with "http://" or "https://" and do not exceed 2048 characters in length
5. THE Portfolio_App SHALL validate that the skillTags list contains between 1 and 20 items and that each tag is a non-empty string of at most 50 characters
6. WHEN the PortfolioConfig is loaded, THE Portfolio_App SHALL execute all validation checks before rendering any section content
7. IF one or more validation checks fail, THEN THE Portfolio_App SHALL report all validation errors to the browser console identifying the field name and the reason for each failure
8. IF one or more validation checks fail, THEN THE Portfolio_App SHALL not render sections that depend on invalid data and SHALL display the fallback page as defined in Requirement 15
