/* Bottom HUD bar and proximity indicator */
import { ctx } from '../core/Canvas.js';
import {
    HUD_BAR_H, HUD_GRADIENT_OFFSET, HUD_LABEL_FONT_SIZE, HUD_HINT_FONT_SIZE,
    HUD_LABEL_Y_OFFSET, HUD_HINT_Y_OFFSET, HUD_DEFAULT_Y_OFFSET,
    PROX_Y_OFFSET, PROX_BOB_SPEED, PROX_BOB_AMP, PROX_SHADOW_BLUR, PROX_HALF_W, PROX_ARROW_H,
    COLOR_GOLD, FONT_PIXEL,
} from './RenderConfig.js';
import { BuildingLabel, UIText } from '../data/enums.js';
import { hasStory } from '../ui/StoryOverlay.js';
import { visitedBuildings } from '../core/GameState.js';

/* ─── Cached HUD gradient (recreated on resize) ─── */
let hudGradient = null;
let hudCachedH = 0;

function getHudGradient(h) {
    if (h !== hudCachedH) {
        hudCachedH = h;
        hudGradient = ctx.createLinearGradient(0, h - HUD_BAR_H - HUD_GRADIENT_OFFSET, 0, h);
        hudGradient.addColorStop(0, 'rgba(15,10,5,0)');
        hudGradient.addColorStop(0.4, 'rgba(15,10,5,0.7)');
        hudGradient.addColorStop(1, 'rgba(15,10,5,0.85)');
    }
    return hudGradient;
}

/* ─── Proximity arrow indicator ─── */
export function drawProximityIndicator(nearB, ox, oy, now) {
    const t = now * 0.001;
    const bx = nearB.x + ox + nearB.w / 2;
    const by = nearB.y + oy - PROX_Y_OFFSET + Math.sin(t * PROX_BOB_SPEED) * PROX_BOB_AMP;
    ctx.shadowColor = COLOR_GOLD;
    ctx.shadowBlur = PROX_SHADOW_BLUR;
    ctx.fillStyle = COLOR_GOLD;
    ctx.beginPath();
    ctx.moveTo(bx - PROX_HALF_W, by);
    ctx.lineTo(bx + PROX_HALF_W, by);
    ctx.lineTo(bx, by + PROX_ARROW_H);
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;
}

/* ─── Bottom HUD bar ─── */
export function drawBottomHUD(nearB, w, h) {
    ctx.fillStyle = getHudGradient(h);
    ctx.fillRect(0, h - HUD_BAR_H - HUD_GRADIENT_OFFSET, w, HUD_BAR_H + HUD_GRADIENT_OFFSET);
    ctx.textAlign = 'center';
    if (nearB) {
        ctx.font = `700 ${HUD_LABEL_FONT_SIZE}px ${FONT_PIXEL}`;
        ctx.fillStyle = COLOR_GOLD;
        ctx.fillText(nearB.label.replaceAll('_', ' '), w / 2, h - HUD_LABEL_Y_OFFSET);
        // nearB exists only while the panel is already open \u2014 the hint line carries what is
        // still available to press here, never an instruction the player has already followed.
        const hints = [];
        if (nearB.label === BuildingLabel.CONTACT) hints.push(UIText.HUD_CONTACT_HINT);
        if (hasStory(nearB.label)) hints.push(UIText.HUD_STORY_HINT);
        if (hints.length) {
            // Gold reads as "there is more here to press" \u2014 the story overlay is the deepest
            // content on the site and a muted grey line was losing it entirely.
            ctx.font = `400 ${HUD_HINT_FONT_SIZE}px ${FONT_PIXEL}`;
            ctx.fillStyle = COLOR_GOLD;
            ctx.fillText(hints.join('  \u2022  '), w / 2, h - HUD_HINT_Y_OFFSET);
        }
    } else {
        ctx.font = `400 ${HUD_HINT_FONT_SIZE}px ${FONT_PIXEL}`;
        ctx.fillStyle = 'rgba(255,255,255,0.4)';
        ctx.fillText(UIText.HUD_DEFAULT_HINT, w / 2, h - HUD_DEFAULT_Y_OFFSET);
    }

    // Progress counter — bottom right
    ctx.font = `400 8px ${FONT_PIXEL}`;
    ctx.fillStyle = 'rgba(238,201,65,0.5)';
    ctx.textAlign = 'right';
    ctx.fillText(visitedBuildings.size + ' / 10 discovered', w - 16, h - HUD_DEFAULT_Y_OFFSET);
}
