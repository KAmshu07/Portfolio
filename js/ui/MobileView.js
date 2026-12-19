/* Mobile portfolio — the same chapters the village holds, as a scrollable page.
   The game needs a keyboard; the content does not. Both read from data/content.js, so copy
   is never written twice. */
import { interactables } from '../data/content.js';
import { projectStories } from '../data/projectStories.js';
import { DomId } from '../data/enums.js';

const view = document.getElementById(DomId.MOBILE_VIEW);
const sections = document.getElementById(DomId.MOBILE_SECTIONS);

/* CSS owns the breakpoint — mobile.css flips this container to flex under 768px, so there is
   no second copy of the threshold to drift. */
export function isMobileView() {
    return getComputedStyle(view).display !== 'none';
}

function storyHtml(label) {
    const story = projectStories[label];
    if (!story) return '';
    const chapters = story.chapters.map(ch =>
        `<div class="mobile-chapter">
            <h4>${ch.heading}</h4>
            <p>${ch.text}</p>
        </div>`
    ).join('');
    return `<details class="mobile-story">
        <summary>How it was built — ${story.subtitle}</summary>
        ${chapters}
    </details>`;
}

export function renderMobileView() {
    sections.innerHTML = interactables.map(item =>
        `<section class="mobile-section">
            <div class="info-panel-inner">${item.content}</div>
            ${storyHtml(item.label)}
        </section>`
    ).join('');
}
