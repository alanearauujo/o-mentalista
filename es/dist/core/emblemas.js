"use strict";
/* ===== Emblemas (objetos, não retratos) ===== */
const ICON = {
    tea: '<path d="M10 20h22v8a11 11 0 0 1-22 0z"/><path d="M32 22h4a4 4 0 0 1 0 8h-4"/><path d="M6 40h32"/><path d="M17 8c-2 3 2 5 0 8M24 8c-2 3 2 5 0 8"/>',
    cross: '<path d="M10 6c4 14 24 14 28 0"/><path d="M24 20v22M17 28h14"/>',
    book: '<path d="M24 12c-5-4-12-4-17-2v28c5-2 12-2 17 2 5-4 12-4 17-2V10c-5-2-12-2-17 2z"/><path d="M24 12v28"/>',
    flame: '<path d="M24 42c-8 0-13-6-13-13 0-8 7-11 8-20 5 4 7 8 6 13 2-2 3-4 3-6 5 4 9 9 9 14 0 7-5 12-13 12z"/>',
    laptop: '<rect x="10" y="12" width="28" height="18" rx="2"/><path d="M5 36h38"/>',
    fish: '<path d="M6 24c8-10 22-10 30 0-8 10-22 10-30 0z"/><path d="M36 24l7-7v14z"/><circle cx="14" cy="22" r="1.5"/>',
    clip: '<rect x="11" y="9" width="26" height="33" rx="2"/><path d="M19 9V6h10v3M17 20h14M17 27h14M17 34h9"/>',
    star: '<path d="M24 6l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z"/>',
    rose: '<path d="M24 22c-6 0-8-5-6-9 2 3 4 3 6 0 2 3 4 3 6 0 2 4 0 9-6 9z"/><path d="M24 22v20M24 32c-5-1-8-4-8-7M24 30c4 0 7-3 7-6"/>',
    eye: '<path d="M4 24c8-12 32-12 40 0-8 12-32 12-40 0z"/><circle cx="24" cy="24" r="6"/>',
    shield: '<path d="M24 5l16 6v11c0 10-7 17-16 21C15 39 8 32 8 22V11z"/><path d="M17 23l5 5 9-10"/>',
    smile: '<circle cx="24" cy="24" r="17" style="stroke:var(--mark)"/><path d="M18 18v5M30 18v5M16 29c4 6 12 6 16 0" style="stroke:var(--mark)"/>',
    mic: '<rect x="18" y="5" width="12" height="22" rx="6"/><path d="M12 22a12 12 0 0 0 24 0M24 34v8M17 42h14"/>',
    building: '<path d="M6 42h36M9 42V18h30v24M6 18l18-11 18 11M15 24v12M24 24v12M33 24v12"/>',
    glass: '<circle cx="20" cy="20" r="11"/><path d="M28 28l13 13"/>',
    people: '<circle cx="17" cy="16" r="6"/><circle cx="32" cy="18" r="5"/><path d="M5 40c1-9 6-13 12-13s11 4 12 13M28 40c1-7 3-11 8-11s7 4 8 11"/>',
    lock: '<rect x="11" y="21" width="26" height="20" rx="3"/><path d="M16 21v-6a8 8 0 0 1 16 0v6"/>'
};
const ico = k => `<svg viewBox="0 0 48 48" class="ico" aria-hidden="true">${ICON[k]}</svg>`;
