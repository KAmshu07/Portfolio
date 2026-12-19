/* Camera state and follow logic */
import { viewport } from './Canvas.js';
import {
    ZOOM_DURATION, ZOOM_START_SCALE, ZOOM_RANGE, ZOOM_EASE_POWER,
} from '../rendering/RenderConfig.js';

export const camera = { x: 0, y: 0 };

// Intro zoom state
export const introZoom = { scale: 1, active: false, startTime: 0 };

// Intro zoom state progression (call during update, not render)
export function updateIntroZoom(now) {
    if (!introZoom.active) return;
    const elapsed = (now - introZoom.startTime) / ZOOM_DURATION;
    if (elapsed >= 1) { introZoom.active = false; introZoom.scale = 1; }
    else {
        const ease = 1 - Math.pow(1 - elapsed, ZOOM_EASE_POWER);
        introZoom.scale = ZOOM_START_SCALE - ZOOM_RANGE * ease;
    }
}

// Camera lerp speed
const FOLLOW_LERP = 0.08;

// Intro pan constants
const INTRO_PAN_SPEED = 0.0002;
const INTRO_PAN_X_ORIGIN = 0.3;
const INTRO_PAN_X_AMP = 400;
const INTRO_PAN_Y_ORIGIN = 0.25;
const INTRO_PAN_Y_FREQ = 0.7;
const INTRO_PAN_Y_AMP = 300;

/* rightInset — px of viewport hidden behind the info panel. The camera biases left by half of
   it and may overscroll the world edge by the full width, so buildings at the east boundary
   (ENGINE, SYSTEMS) stay in the visible half instead of sitting under the panel.
   dt converts the per-frame lerp into a rate, so follow feel is identical at 30/60/144Hz. */
export function followTarget(targetX, targetY, worldW, worldH, dt, rightInset = 0) {
    const { w, h } = viewport;
    const lerp = 1 - Math.pow(1 - FOLLOW_LERP, dt);
    camera.x += ((targetX + rightInset / 2 - w / 2) - camera.x) * lerp;
    camera.y += ((targetY - h / 2) - camera.y) * lerp;
    camera.x = Math.max(0, Math.min(worldW - w + rightInset, camera.x));
    camera.y = Math.max(0, Math.min(worldH - h, camera.y));
}

export function introPan(worldW, worldH) {
    const t = Date.now() * INTRO_PAN_SPEED;
    camera.x = worldW * INTRO_PAN_X_ORIGIN + Math.sin(t) * INTRO_PAN_X_AMP;
    camera.y = worldH * INTRO_PAN_Y_ORIGIN + Math.cos(t * INTRO_PAN_Y_FREQ) * INTRO_PAN_Y_AMP;
}
