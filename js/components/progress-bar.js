// AnimatedProgressBar Component
// Validates: Requirements 5.1, 5.2, 5.3, 5.4

const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Creates an animated progress bar element.
 * @param {Object} props
 * @param {string} props.label - The skill name to display
 * @param {number} props.percentage - Proficiency level (clamped 0-100)
 * @param {string} [props.color='var(--accent)'] - Bar fill color (unused by premium gradient, kept for API compatibility)
 * @param {number} [props.animationDelay=0] - Staggered animation delay in ms, applied after the card is visible
 * @returns {HTMLElement} The progress bar container element
 */
export function createProgressBar(props) {
  const { label, percentage, animationDelay = 0 } = props;

  // Clamp percentage between 0 and 100
  const clampedPercentage = Math.max(0, Math.min(100, Number(percentage) || 0));

  const container = document.createElement('div');
  container.className = 'progress-bar';
  container.dataset.percentage = String(clampedPercentage);
  container.dataset.delay = String(animationDelay);

  // Label row: skill name only (no visible percentage)
  const labelEl = document.createElement('span');
  labelEl.className = 'progress-bar__label';

  const nameEl = document.createElement('span');
  nameEl.textContent = label;
  labelEl.appendChild(nameEl);

  // Track with ARIA progressbar semantics
  const track = document.createElement('div');
  track.className = 'progress-bar__track progress-bar__track--premium';
  track.setAttribute('role', 'progressbar');
  track.setAttribute('aria-label', label);
  track.setAttribute('aria-valuemin', '0');
  track.setAttribute('aria-valuemax', '100');
  track.setAttribute('aria-valuenow', String(clampedPercentage));

  const fill = document.createElement('div');
  fill.className = 'progress-bar__fill progress-bar__fill--premium';
  fill.setAttribute('data-percentage', String(clampedPercentage));
  if (clampedPercentage >= 80) {
    fill.classList.add('high-proficiency');
  }
  fill.style.width = '0%';

  track.appendChild(fill);
  container.append(labelEl, track);
  return container;
}

function fillBar(bar, extraDelay) {
  const fill = bar.querySelector('.progress-bar__fill');
  const target = Number(bar.dataset.percentage);

  // A single, short fill is kept even with reduced motion (common on managed
  // Windows PCs); only the looping shimmer is disabled via CSS in that case.
  const reduced = prefersReducedMotion();
  const duration = reduced ? 700 : 1400;
  const delay = (reduced ? 0 : extraDelay) + Number(bar.dataset.delay || 0);
  clearTimeout(bar._timer);
  bar._timer = setTimeout(() => {
    fill.style.transition = `width ${duration}ms cubic-bezier(0.22, 1, 0.36, 1)`;
    fill.style.width = `${target}%`;
    bar.classList.add('progress-bar--filled');
  }, delay);
}

function resetBar(bar) {
  const fill = bar.querySelector('.progress-bar__fill');
  clearTimeout(bar._timer);
  fill.style.transition = 'none';
  fill.style.width = '0%';
  bar.classList.remove('progress-bar--filled');
}

/**
 * Observes each skill card. When a card is mostly visible, its bars fill in
 * (after the card's own fade-in delay). When it fully leaves the viewport the
 * bars reset, so the animation replays every time the section is revisited.
 */
export function initProgressBarObserver() {
  const groups = document.querySelectorAll('.skills-category__bars');

  // Fallback: no IntersectionObserver, just show final values
  if (!('IntersectionObserver' in window)) {
    groups.forEach((g) => g.querySelectorAll('.progress-bar').forEach((b) => fillBar(b, 0)));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const group = entry.target;
        const bars = group.querySelectorAll('.progress-bar');
        if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
          if (group.dataset.state === 'filled') return;
          group.dataset.state = 'filled';
          // Wait for the card's fade-in (its transition-delay + ~500ms) before filling
          const wrapper = group.closest('.fade-in-up');
          const fadeDelay = wrapper ? parseFloat(wrapper.style.transitionDelay) || 0 : 0;
          bars.forEach((bar) => fillBar(bar, fadeDelay + 450));
        } else if (!entry.isIntersecting && group.dataset.state === 'filled') {
          group.dataset.state = '';
          bars.forEach(resetBar);
        }
      });
    },
    { threshold: [0, 0.4] }
  );

  groups.forEach((g) => observer.observe(g));
}
