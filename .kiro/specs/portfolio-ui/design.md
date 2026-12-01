# Design Document: Portfolio UI

## Overview

This feature implements a modern, professional single-page portfolio website for a PLM Engineer named "Biswa Prakash Acharya". The UI follows a dark tech-themed design with glassmorphism aesthetics, smooth animations, and a fixed sidebar navigation. The portfolio showcases professional experience, skills, tools built, projects, education, certifications, and contact information across distinct scrollable sections.

The design emphasizes visual impact through a carefully crafted color palette (deep navy backgrounds with cyan/teal accents), smooth scroll-based animations (fade-in, hover glow, typing effects), and responsive layout that adapts gracefully from desktop to mobile. The architecture follows a component-based approach where each section is an independent, self-contained module that renders based on structured data models.

The portfolio operates entirely client-side with no backend dependencies, using static data defined in configuration files. This ensures fast load times, easy deployment to static hosting platforms, and straightforward maintenance.

## Architecture

```mermaid
graph TD
    subgraph "Application Shell"
        App[App Root]
        Router[Scroll Router]
        ThemeProvider[Theme Provider]
    end

    subgraph "Navigation"
        Sidebar[Sidebar Navigation]
        NavIcons[Icon Links]
    end

    subgraph "Content Sections"
        Hero[Hero Section]
        About[About Section]
        Experience[Experience Section]
        Skills[Skills Section]
        Tools[Tools Built Section]
        Projects[Projects Section]
        Education[Education Section]
        Certs[Certifications Section]
        Contact[Contact Section]
    end

    subgraph "Shared Components"
        Card[GlassCard]
        Badge[SkillBadge]
        Timeline[TimelineItem]
        ProgressBar[AnimatedProgressBar]
        TypeWriter[TypewriterText]
        FadeIn[FadeInWrapper]
    end

    subgraph "Data Layer"
        Config[Portfolio Data Config]
        Theme[Theme Constants]
        Assets[Static Assets]
    end

    App --> ThemeProvider
    ThemeProvider --> Router
    Router --> Sidebar
    Router --> Hero
    Router --> About
    Router --> Experience
    Router --> Skills
    Router --> Tools
    Router --> Projects
    Router --> Education
    Router --> Certs
    Router --> Contact

    Sidebar --> NavIcons
    Hero --> TypeWriter
    Hero --> FadeIn
    About --> Card
    Experience --> Timeline
    Experience --> Card
    Skills --> Badge
    Skills --> ProgressBar
    Tools --> Card
    Projects --> Card
    Education --> Card
    Certs --> Badge
    Contact --> Card

    Hero --> Config
    About --> Config
    Experience --> Config
    Skills --> Config
    Tools --> Config
    Projects --> Config
    Education --> Config
    Certs --> Config
    Contact --> Config
    ThemeProvider --> Theme
```

## Sequence Diagrams

### Page Load & Initialization

```mermaid
sequenceDiagram
    participant Browser
    participant App
    participant ThemeProvider
    participant ScrollRouter
    participant Sections
    participant IntersectionObserver

    Browser->>App: Load page
    App->>ThemeProvider: Initialize theme (dark default)
    ThemeProvider->>App: Theme context ready
    App->>ScrollRouter: Mount router
    ScrollRouter->>Sections: Render all sections
    ScrollRouter->>IntersectionObserver: Register section observers
    IntersectionObserver-->>ScrollRouter: Section visibility callbacks
    ScrollRouter-->>Browser: Page rendered
    Browser->>IntersectionObserver: User scrolls
    IntersectionObserver->>Sections: Trigger fade-in animation
    IntersectionObserver->>ScrollRouter: Update active nav item
    ScrollRouter->>App: Highlight active sidebar link
```

### Navigation Click

```mermaid
sequenceDiagram
    participant User
    participant Sidebar
    participant ScrollRouter
    participant TargetSection

    User->>Sidebar: Click nav icon (e.g., Skills)
    Sidebar->>ScrollRouter: Navigate to section ID
    ScrollRouter->>TargetSection: Smooth scroll to element
    ScrollRouter->>Sidebar: Update active indicator
    TargetSection->>TargetSection: Trigger entry animation
```

### Theme Toggle

```mermaid
sequenceDiagram
    participant User
    participant ThemeToggle
    participant ThemeProvider
    participant AllComponents
    participant LocalStorage

    User->>ThemeToggle: Click toggle
    ThemeToggle->>ThemeProvider: Toggle theme (dark ↔ light)
    ThemeProvider->>LocalStorage: Persist preference
    ThemeProvider->>AllComponents: Broadcast new theme vars
    AllComponents->>AllComponents: Re-render with new colors
```

## Components and Interfaces

### Component 1: App (Root)

**Purpose**: Application root that provides theme context and layout structure.

```pascal
STRUCTURE AppProps
  // No external props - root component
END STRUCTURE

INTERFACE App
  METHOD render(): HTMLElement
  METHOD getThemeContext(): ThemeContext
END INTERFACE
```

**Responsibilities**:
- Initialize theme provider
- Render sidebar and content sections
- Manage global layout (sidebar + main content area)

### Component 2: Sidebar Navigation

**Purpose**: Fixed left navigation with icon links for smooth-scrolling to sections.

```pascal
STRUCTURE NavItem
  id: String
  icon: IconType
  label: String
  targetSectionId: String
END STRUCTURE

INTERFACE SidebarNavigation
  METHOD render(items: List<NavItem>, activeId: String): HTMLElement
  METHOD handleNavClick(targetId: String): VOID
  METHOD updateActiveItem(sectionId: String): VOID
END INTERFACE
```

**Responsibilities**:
- Display navigation icons vertically
- Highlight active section based on scroll position
- Smooth-scroll to target section on click
- Remain fixed on left side of viewport

### Component 3: Hero Section

**Purpose**: Full-screen landing section with name, title, skill tags, and call-to-action buttons.

```pascal
STRUCTURE HeroData
  name: String
  title: String
  skillTags: List<String>
  subtitle: String
  backgroundImage: URL
  resumeUrl: URL
END STRUCTURE

INTERFACE HeroSection
  METHOD render(data: HeroData): HTMLElement
  METHOD startTypingAnimation(): VOID
  METHOD handleExploreClick(): VOID
  METHOD handleDownloadResume(): VOID
END INTERFACE
```

**Responsibilities**:
- Render full-screen hero with background image, dark overlay, and blur
- Animate name with typewriter effect
- Display skill tags as glowing badges
- Provide Explore and Download Resume buttons

### Component 4: GlassCard

**Purpose**: Reusable card component with glassmorphism styling.

```pascal
STRUCTURE GlassCardProps
  title: String (optional)
  glowColor: Color (default: "#00BFFF")
  borderRadius: Number (default: 12)
  children: HTMLElement
END STRUCTURE

INTERFACE GlassCard
  METHOD render(props: GlassCardProps): HTMLElement
  METHOD handleHover(): VOID
  METHOD handleHoverEnd(): VOID
END INTERFACE
```

**Responsibilities**:
- Apply glassmorphism effect (backdrop-blur, semi-transparent background)
- Add hover glow effect with configurable color
- Render children content within styled container

### Component 5: AnimatedProgressBar

**Purpose**: Skill progress indicator that animates on scroll into view.

```pascal
STRUCTURE ProgressBarProps
  label: String
  percentage: Number (0-100)
  color: Color
  animationDelay: Number (milliseconds)
END STRUCTURE

INTERFACE AnimatedProgressBar
  METHOD render(props: ProgressBarProps): HTMLElement
  METHOD triggerAnimation(): VOID
  METHOD resetAnimation(): VOID
END INTERFACE
```

**Responsibilities**:
- Display labeled progress bar
- Animate width from 0 to target percentage on visibility
- Apply glow effect matching accent color

### Component 6: FadeInWrapper

**Purpose**: Wrapper component that triggers fade-in animation when element enters viewport.

```pascal
STRUCTURE FadeInProps
  direction: Enum(UP, DOWN, LEFT, RIGHT)
  delay: Number (milliseconds)
  duration: Number (milliseconds, default: 600)
  children: HTMLElement
END STRUCTURE

INTERFACE FadeInWrapper
  METHOD render(props: FadeInProps): HTMLElement
  METHOD onIntersect(isVisible: Boolean): VOID
END INTERFACE
```

**Responsibilities**:
- Observe element visibility via IntersectionObserver
- Apply CSS transform + opacity animation on entry
- Support configurable direction, delay, and duration

### Component 7: TypewriterText

**Purpose**: Text component with typing animation effect.

```pascal
STRUCTURE TypewriterProps
  text: String
  speed: Number (ms per character, default: 80)
  startDelay: Number (milliseconds, default: 0)
  cursor: Boolean (default: true)
END STRUCTURE

INTERFACE TypewriterText
  METHOD render(props: TypewriterProps): HTMLElement
  METHOD startTyping(): VOID
  METHOD pauseTyping(): VOID
END INTERFACE
```

**Responsibilities**:
- Reveal text character by character
- Show blinking cursor during and after typing
- Support configurable speed and start delay

## Data Models

### Portfolio Configuration

```pascal
STRUCTURE PortfolioConfig
  personal: PersonalInfo
  hero: HeroData
  about: AboutData
  experience: List<ExperienceItem>
  skills: List<SkillCategory>
  toolsBuilt: List<ToolItem>
  projects: List<ProjectItem>
  education: List<EducationItem>
  certifications: List<CertificationItem>
  contact: ContactInfo
END STRUCTURE

STRUCTURE PersonalInfo
  name: String
  title: String
  location: String
  email: String
  phone: String
  linkedin: URL
  resumeUrl: URL
END STRUCTURE

STRUCTURE AboutData
  profileImage: URL
  description: String
  stats: List<StatItem>
END STRUCTURE

STRUCTURE StatItem
  label: String
  value: String
END STRUCTURE

STRUCTURE ExperienceItem
  company: String
  role: String
  period: String
  responsibilities: List<String>
  achievements: List<String>
END STRUCTURE

STRUCTURE SkillCategory
  category: String
  skills: List<SkillItem>
END STRUCTURE

STRUCTURE SkillItem
  name: String
  proficiency: Number (0-100)
END STRUCTURE

STRUCTURE ToolItem
  name: String
  description: String
  techStack: List<String>
  icon: IconType (optional)
END STRUCTURE

STRUCTURE ProjectItem
  title: String
  description: String
  type: Enum(PUBLICATION, PROJECT)
  link: URL (optional)
  tags: List<String>
END STRUCTURE

STRUCTURE EducationItem
  institution: String
  degree: String
  period: String
  score: String
END STRUCTURE

STRUCTURE CertificationItem
  name: String
  issuer: String
  icon: IconType (optional)
END STRUCTURE

STRUCTURE ContactInfo
  location: String
  email: String
  phone: String
  linkedin: URL
END STRUCTURE
```

**Validation Rules**:
- `name` must be non-empty string
- `proficiency` must be integer between 0 and 100
- `email` must match valid email pattern
- `period` must follow "YYYY-YYYY" or "MMM YYYY – Present" format
- All URLs must be valid HTTP/HTTPS URLs
- `skillTags` list must contain at least 1 item

### Theme Configuration

```pascal
STRUCTURE ThemeConfig
  mode: Enum(DARK, LIGHT)
  colors: ColorPalette
  fonts: FontConfig
  spacing: SpacingConfig
  borderRadius: RadiusConfig
END STRUCTURE

STRUCTURE ColorPalette
  primaryBg: Color        // #020C1B
  secondaryBg: Color      // #0A192F
  accent: Color           // #00BFFF
  highlight: Color        // #64FFDA
  text: Color             // #CCD6F6
  textSecondary: Color    // #8892B0
  cardBg: Color           // rgba(10, 25, 47, 0.7)
  cardBorder: Color       // rgba(0, 191, 255, 0.1)
END STRUCTURE

STRUCTURE FontConfig
  heading: String         // "Montserrat"
  body: String            // "Inter"
  mono: String            // "JetBrains Mono"
END STRUCTURE

STRUCTURE SpacingConfig
  sectionPadding: String  // "100px 0"
  cardPadding: String     // "24px"
  gap: String             // "16px"
END STRUCTURE

STRUCTURE RadiusConfig
  card: Number            // 12
  badge: Number           // 8
  button: Number          // 8
END STRUCTURE
```

## Algorithmic Pseudocode

### Scroll-Based Navigation Algorithm

```pascal
ALGORITHM updateActiveNavigation(sections, scrollPosition)
INPUT: sections: List<SectionElement>, scrollPosition: Number
OUTPUT: activeSectionId: String

BEGIN
  activeSectionId ← sections[0].id
  
  FOR each section IN sections DO
    // INVARIANT: activeSectionId holds the last section whose top
    // is above or at the current scroll position
    sectionTop ← section.offsetTop - NAVBAR_OFFSET
    
    IF scrollPosition >= sectionTop THEN
      activeSectionId ← section.id
    END IF
  END FOR
  
  RETURN activeSectionId
END
```

**Preconditions:**
- `sections` is a non-empty ordered list of DOM section elements
- `scrollPosition` is a non-negative number representing current vertical scroll offset
- Each section has a unique `id` attribute

**Postconditions:**
- Returns the `id` of the section currently in view
- The returned id corresponds to the last section whose top edge is at or above the scroll position

**Loop Invariants:**
- `activeSectionId` always contains a valid section id from the input list
- All sections processed so far that are above scroll position have been considered

### Intersection Observer Animation Trigger

```pascal
ALGORITHM handleIntersection(entries, animationState)
INPUT: entries: List<IntersectionEntry>, animationState: Map<ElementId, Boolean>
OUTPUT: updated animationState

BEGIN
  FOR each entry IN entries DO
    elementId ← entry.target.id
    
    IF entry.isIntersecting AND NOT animationState[elementId] THEN
      // Element entered viewport for the first time
      entry.target.classList.add("animate-in")
      animationState[elementId] ← TRUE
    END IF
  END FOR
  
  RETURN animationState
END
```

**Preconditions:**
- `entries` is a valid list of IntersectionObserver entries
- `animationState` is initialized with all observable element IDs set to FALSE

**Postconditions:**
- Elements that enter the viewport get animation class added exactly once
- `animationState` reflects which elements have been animated

**Loop Invariants:**
- Once `animationState[id]` is TRUE, it never reverts to FALSE (one-shot animation)

### Typewriter Animation Algorithm

```pascal
ALGORITHM typewriterEffect(text, speed, onComplete)
INPUT: text: String, speed: Number (ms), onComplete: Callback
OUTPUT: progressively displayed text

BEGIN
  currentIndex ← 0
  displayText ← ""
  
  PROCEDURE tick()
    IF currentIndex < LENGTH(text) THEN
      displayText ← displayText + text[currentIndex]
      currentIndex ← currentIndex + 1
      renderText(displayText + CURSOR_CHAR)
      SCHEDULE tick() AFTER speed MILLISECONDS
    ELSE
      renderText(displayText + BLINKING_CURSOR)
      CALL onComplete()
    END IF
  END PROCEDURE
  
  CALL tick()
END
```

**Preconditions:**
- `text` is a non-empty string
- `speed` is a positive integer (milliseconds per character)
- `onComplete` is a valid callback function

**Postconditions:**
- After completion, full text is displayed with blinking cursor
- `onComplete` callback is invoked exactly once after all characters rendered
- Total animation duration = LENGTH(text) * speed milliseconds

**Loop Invariants:**
- `currentIndex` monotonically increases from 0 to LENGTH(text)
- `displayText` always equals text[0..currentIndex-1]

### Smooth Scroll Navigation Algorithm

```pascal
ALGORITHM smoothScrollToSection(targetId, offset)
INPUT: targetId: String, offset: Number (pixels for fixed header)
OUTPUT: viewport scrolled to target section

BEGIN
  targetElement ← document.getElementById(targetId)
  
  IF targetElement IS NULL THEN
    RETURN // Target section not found
  END IF
  
  targetPosition ← targetElement.getBoundingClientRect().top + window.scrollY - offset
  
  window.scrollTo(
    top: targetPosition,
    behavior: "smooth"
  )
  
  // Update URL hash without triggering scroll
  history.pushState(NULL, "", "#" + targetId)
END
```

**Preconditions:**
- `targetId` corresponds to an existing DOM element
- `offset` is a non-negative number (typically sidebar width or header height)

**Postconditions:**
- Viewport smoothly scrolls to position target section at top of visible area
- URL hash is updated to reflect current section
- No page reload occurs

### Theme Toggle Algorithm

```pascal
ALGORITHM toggleTheme(currentTheme, themeConfig)
INPUT: currentTheme: Enum(DARK, LIGHT), themeConfig: Map<ThemeMode, ColorPalette>
OUTPUT: newTheme applied to document

BEGIN
  IF currentTheme = DARK THEN
    newTheme ← LIGHT
  ELSE
    newTheme ← DARK
  END IF
  
  palette ← themeConfig[newTheme]
  
  // Apply CSS custom properties
  FOR each (property, value) IN palette DO
    document.documentElement.style.setProperty("--" + property, value)
  END FOR
  
  // Persist preference
  localStorage.setItem("theme-preference", newTheme)
  
  RETURN newTheme
END
```

**Preconditions:**
- `currentTheme` is a valid theme mode (DARK or LIGHT)
- `themeConfig` contains color palettes for both modes

**Postconditions:**
- All CSS custom properties updated to new theme colors
- Theme preference persisted to localStorage
- Returned value is the opposite of input theme

### Skill Progress Bar Animation Algorithm

```pascal
ALGORITHM animateProgressBars(skillElements, staggerDelay)
INPUT: skillElements: List<ProgressBarElement>, staggerDelay: Number (ms)
OUTPUT: all progress bars animated sequentially

BEGIN
  FOR i FROM 0 TO LENGTH(skillElements) - 1 DO
    // INVARIANT: all bars at index < i have their animation scheduled
    element ← skillElements[i]
    targetWidth ← element.dataset.percentage + "%"
    delay ← i * staggerDelay
    
    SCHEDULE AFTER delay MILLISECONDS:
      element.style.width ← targetWidth
      element.style.opacity ← 1
      element.classList.add("glow-active")
    END SCHEDULE
  END FOR
END
```

**Preconditions:**
- `skillElements` is a non-empty list of progress bar DOM elements
- Each element has a `data-percentage` attribute with value 0-100
- `staggerDelay` is a positive number

**Postconditions:**
- All progress bars animate to their target width
- Animations are staggered by `staggerDelay` milliseconds
- Total animation time = (LENGTH(skillElements) - 1) * staggerDelay + transition duration

**Loop Invariants:**
- All elements at index < i have animation scheduled at time i * staggerDelay

## Key Functions with Formal Specifications

### Function: initializePortfolio()

```pascal
PROCEDURE initializePortfolio()
  INPUT: none (reads from PortfolioConfig)
  OUTPUT: fully rendered and interactive portfolio page
```

**Preconditions:**
- DOM is fully loaded (DOMContentLoaded event fired)
- PortfolioConfig data is available and valid
- Required fonts (Montserrat, Inter, JetBrains Mono) are loaded

**Postconditions:**
- All sections rendered with correct data
- IntersectionObservers registered for all animatable elements
- Sidebar navigation functional with correct section links
- Theme initialized (dark mode default, or from localStorage)
- Typewriter animation started on hero section

### Function: renderSection(sectionId, data)

```pascal
PROCEDURE renderSection(sectionId, data)
  INPUT: sectionId: String, data: SectionData
  OUTPUT: HTMLElement representing the section
```

**Preconditions:**
- `sectionId` is a valid section identifier
- `data` matches the expected structure for that section type
- Parent container element exists in DOM

**Postconditions:**
- Section element created with correct ID attribute
- All child components rendered with provided data
- FadeIn wrappers applied to animatable children
- Section is hidden (opacity: 0) until intersection triggers animation

### Function: createGlassCard(props)

```pascal
PROCEDURE createGlassCard(props)
  INPUT: props: GlassCardProps
  OUTPUT: HTMLElement with glassmorphism styling
```

**Preconditions:**
- `props.children` is a valid renderable element
- `props.glowColor` is a valid CSS color value
- `props.borderRadius` is a positive number

**Postconditions:**
- Card element has backdrop-filter: blur applied
- Card has semi-transparent background
- Hover event listeners attached for glow effect
- Border radius matches props or default (12px)

### Function: setupScrollSpy(sections, navItems)

```pascal
PROCEDURE setupScrollSpy(sections, navItems)
  INPUT: sections: List<SectionElement>, navItems: List<NavItemElement>
  OUTPUT: scroll event listener registered
```

**Preconditions:**
- `sections` contains all portfolio section elements in DOM order
- `navItems` contains corresponding navigation link elements
- Each section has a unique ID matching a navItem's targetSectionId

**Postconditions:**
- Scroll event listener registered on window (throttled to 100ms)
- Active nav item highlighted based on current scroll position
- Only one nav item active at any time

## Example Usage

```pascal
// Example 1: Initialize the portfolio application
SEQUENCE
  WAIT FOR document.DOMContentLoaded
  config ← LOAD PortfolioConfig FROM "./data/portfolio-data"
  theme ← LOAD ThemePreference FROM localStorage OR DEFAULT DARK
  
  initializePortfolio()
  applyTheme(theme)
  setupScrollSpy(getAllSections(), getNavItems())
END SEQUENCE

// Example 2: Render a skill category card
SEQUENCE
  skillCategory ← {
    category: "PLM & Tools",
    skills: [
      { name: "Windchill", proficiency: 90 },
      { name: "ACL Configuration", proficiency: 85 },
      { name: "Workflow Design", proficiency: 80 }
    ]
  }
  
  card ← createGlassCard({
    title: skillCategory.category,
    glowColor: "#00BFFF",
    children: renderSkillBars(skillCategory.skills)
  })
  
  wrapWithFadeIn(card, direction: UP, delay: 200)
  appendToSection("skills", card)
END SEQUENCE

// Example 3: Handle navigation click
SEQUENCE
  user clicks navItem with targetSectionId = "experience"
  smoothScrollToSection("experience", offset: 0)
  updateActiveNavItem("experience")
END SEQUENCE

// Example 4: Theme toggle interaction
SEQUENCE
  user clicks theme toggle button
  currentTheme ← getThemeFromState()
  newTheme ← toggleTheme(currentTheme, THEME_CONFIG)
  updateToggleIcon(newTheme)
END SEQUENCE
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Navigation Active Count Invariant

*For any* scroll position within the page, exactly one navigation item in the Sidebar_Navigation is marked as active, and it corresponds to the section whose top edge is at or above the current scroll position.

**Validates: Requirements 2.4, 2.2**

### Property 2: Animation One-Shot Idempotency

*For any* section element and any sequence of intersection events (entering and leaving viewport multiple times), the fade-in animation triggers at most once. Once an element's animation state is set to TRUE, subsequent intersection events do not re-trigger the animation.

**Validates: Requirements 4.1, 4.3**

### Property 3: Theme Toggle Round-Trip

*For any* initial theme state, toggling the theme twice returns to the original theme state. Additionally, for any theme toggle action, the new preference is persisted to localStorage, and loading the page with that stored preference restores the same theme.

**Validates: Requirements 7.1, 7.3, 7.4, 7.5**

### Property 4: Scroll Target Accuracy

*For any* valid section ID and offset value, the smooth scroll target position is calculated as the section element's top offset minus the configured offset value. The resulting scroll position places the target section at the top of the visible viewport.

**Validates: Requirements 2.3, 2.5**

### Property 5: Data-Driven Rendering Completeness

*For any* valid PortfolioConfig data, the rendered output for each section contains exactly the information defined in the configuration — including experience items (company, role, period, responsibilities, achievements), tool items (name, description, tech stack), project items (title, description, type, tags), education items (institution, degree, period, score), certification items (name, issuer), and contact info (location, email, phone, LinkedIn).

**Validates: Requirements 1.5, 6.1, 6.5, 10.1, 11.1, 11.2, 12.1, 12.2, 13.1**

### Property 6: Progress Bar Bounds

*For any* SkillItem with a proficiency value p, the rendered progress bar width is clamped to [0%, 100%] of its container width. Values outside this range are clamped to the nearest bound.

**Validates: Requirements 6.4, 16.2**

### Property 7: Typewriter Completeness

*For any* non-empty text string t and positive speed value, the typewriter animation eventually displays all characters of t in order. At tick N, exactly the first N characters are visible. After completion, the full text is stable and visible with a blinking cursor.

**Validates: Requirements 3.2, 3.3**

### Property 8: Responsive Sidebar Collapse

*For any* viewport width below 768px, the Sidebar_Navigation collapses from its fixed left position to a bottom navigation or hamburger menu. For any viewport width at or above 768px, the Sidebar_Navigation remains fixed on the left.

**Validates: Requirements 9.2**

### Property 9: No Horizontal Overflow

*For any* viewport width, the Portfolio_App content does not produce horizontal overflow (no horizontal scrollbar appears).

**Validates: Requirements 9.3**

### Property 10: External Link Security Attributes

*For any* rendered external link (project links, LinkedIn, contact links), the anchor element includes rel="noopener noreferrer" and target="_blank" attributes.

**Validates: Requirements 11.3, 13.2**

### Property 11: Section Order Invariant

*For any* valid PortfolioConfig, the rendered sections always appear in the fixed order: Hero, About, Experience, Skills, Tools Built, Projects, Education, Certifications, Contact.

**Validates: Requirements 1.1**

### Property 12: Configuration Validation

*For any* input to the PortfolioConfig validator: non-empty strings pass name validation, integers in [0,100] pass proficiency validation, valid email patterns pass email validation, valid HTTP/HTTPS strings pass URL validation, and lists with at least one item pass skillTags validation. Invalid inputs are correctly rejected.

**Validates: Requirements 16.1, 16.2, 16.3, 16.4, 16.5**

### Property 13: GlassCard Hover Round-Trip

*For any* GlassCard component, applying a hover event activates the glow effect with the configured color, and ending the hover restores the card to its default state (no glow). The sequence hover → unhover produces a state identical to the initial state.

**Validates: Requirements 5.2, 5.3**

### Property 14: Progress Bar Stagger Timing

*For any* list of N skill elements with stagger delay D, bar at index i has its animation scheduled at time i × D milliseconds. Bars animate in sequential order.

**Validates: Requirements 6.3**

## Error Handling

### Error Scenario 1: Missing Portfolio Data

**Condition**: PortfolioConfig file fails to load or is malformed
**Response**: Display a minimal fallback page with name and contact info hardcoded
**Recovery**: Log error to console; show user-friendly message suggesting page refresh

### Error Scenario 2: Font Loading Failure

**Condition**: Google Fonts or custom fonts fail to load
**Response**: Fall back to system font stack (sans-serif for body, monospace for code)
**Recovery**: Apply fallback fonts via CSS font-family cascade; no visual breakage

### Error Scenario 3: IntersectionObserver Unsupported

**Condition**: Browser does not support IntersectionObserver API
**Response**: Skip animations; show all sections in their final (visible) state immediately
**Recovery**: Check for API availability on init; if absent, add `animate-in` class to all elements

### Error Scenario 4: Smooth Scroll Not Supported

**Condition**: Browser does not support `scroll-behavior: smooth`
**Response**: Fall back to instant scroll (jump to section)
**Recovery**: Use `scrollIntoView()` with polyfill or instant behavior as fallback

### Error Scenario 5: Image Load Failure

**Condition**: Background image or profile image fails to load
**Response**: Display solid background color (primaryBg) or avatar placeholder
**Recovery**: Use CSS background-color as fallback; `<img>` tags use alt text and placeholder

## Testing Strategy

### Unit Testing Approach

- Test each component renders correctly given valid props
- Test theme toggle produces correct CSS variable output
- Test navigation highlight logic with various scroll positions
- Test typewriter produces correct output at each tick
- Test progress bar clamps values to 0-100 range
- Test data validation for PortfolioConfig structure

### Property-Based Testing Approach

**Property Test Library**: fast-check

- **Navigation Active Count**: For any scroll position, exactly one nav item is active
- **Progress Bar Bounds**: For any proficiency value, rendered width is clamped to [0%, 100%]
- **Theme Round-Trip**: Toggling theme twice returns to original state
- **Section Order**: Rendered sections maintain the same order as the data config
- **Animation One-Shot**: For any sequence of intersection events, each element animates at most once

### Integration Testing Approach

- Test smooth scroll from nav click reaches correct section
- Test full page load with complete PortfolioConfig renders all sections
- Test theme persistence survives page reload (localStorage integration)
- Test responsive breakpoints at 320px, 768px, 1024px, 1440px viewport widths
- Test keyboard navigation through sidebar links

## Performance Considerations

- **Lazy Loading**: Images below the fold should use `loading="lazy"` attribute
- **Throttled Scroll Handler**: Scroll spy uses requestAnimationFrame or 100ms throttle to avoid layout thrashing
- **CSS Animations Over JS**: Prefer CSS transitions/animations over JavaScript-driven animations for GPU acceleration
- **Font Display Swap**: Use `font-display: swap` to prevent invisible text during font loading
- **Minimal Repaints**: Animations use `transform` and `opacity` only (compositor-friendly properties)
- **Asset Optimization**: Background images compressed and served in modern formats (WebP with JPEG fallback)
- **Bundle Size**: Keep JavaScript minimal; most visual effects achieved through CSS

## Security Considerations

- **No User Input**: Portfolio is static with no forms that accept user input (except contact link)
- **External Links**: All external links (LinkedIn, etc.) use `rel="noopener noreferrer"` and `target="_blank"`
- **Content Security**: No dynamic content injection; all data is statically defined
- **HTTPS**: Deploy with HTTPS enforcement for asset integrity
- **Subresource Integrity**: External CDN resources (fonts, icons) should use SRI hashes where possible

## Dependencies

- **Fonts**: Google Fonts (Montserrat, Inter, JetBrains Mono)
- **Icons**: Lucide Icons or similar icon library for sidebar navigation
- **CSS**: Custom CSS with CSS custom properties (no framework required, or optionally Tailwind CSS)
- **Animations**: CSS transitions + IntersectionObserver API (no animation library needed)
- **Build Tool**: Vite or similar for development server and production build
- **Hosting**: Any static hosting (Netlify, Vercel, GitHub Pages)
