/* Keyboard state — tracks which keys are currently pressed */

export const keys = {};

export function initInput() {
    addEventListener('keydown', e => { keys[e.code] = true; });
    addEventListener('keyup', e => { keys[e.code] = false; });
    // Alt+Tab delivers the keydown but not the keyup — without this, Shift and the modifiers
    // stay latched and the player sprints for the rest of the session.
    addEventListener('blur', releaseAll);
    addEventListener('visibilitychange', () => { if (document.hidden) releaseAll(); });
}

function releaseAll() {
    for (const code in keys) keys[code] = false;
}
