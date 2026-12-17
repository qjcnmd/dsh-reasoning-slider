window.__ModuleLoader__.load({
  id: "reasoning-slider",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.tsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);
var import_react5 = __toESM(require("react"), 1);

// src/client/styles/model-picker.css
var model_picker_default = `.rsm-root {
  min-width: 0;
  position: relative;
  max-width: 240px;
  width: max-content;
  line-height: 1.55;
  --rsm-muted: var(--dsw-alias-interactive-bg-hover);
  /* Harness' "樱粉" accent from the reference screenshots. */
  --rsm-accent: #ec72ad;
  --rsm-accent-ink: color-mix(in srgb, var(--rsm-accent) 82%, #000);
}
.rsm-root,
.rsm-root *,
.rsm-settingRow,
.rsm-settingRow * {
  box-sizing: border-box;
  corner-shape: round;
}

.rsm-root .sg-trigger {
  display: flex;
  align-items: center;
  gap: 5px;
  max-width: 240px;
  height: 26px;
  padding: 0 8px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 400;
  line-height: 20px;
  cursor: pointer;
  transition: background 140ms, color 140ms;
  width: 100%;
  min-width: 0;
}
.rsm-root .sg-trigger:hover:not(:disabled),
.rsm-root .sg-trigger[aria-expanded="true"] {
  background: var(--rsm-muted);
  color: var(--dsw-alias-label-primary);
}
.rsm-root .sg-trigger:disabled {
  opacity: 0.45;
  cursor: default;
}
.rsm-root .sg-trigger:disabled .sg-triggerLabel {
  color: var(--dsw-alias-label-tertiary);
}
.rsm-root .sg-triggerLabel {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--dsw-alias-label-primary);
  font-weight: 400;
}
.rsm-root .sg-triggerEffort {
  flex: none;
  color: var(--dsw-alias-label-tertiary);
  font-weight: 400;
}

.rsm-root > .model-popover {
  position: fixed;
  inset: auto;
  width: min(244px, calc(100vw - 16px));
  margin: 0;
  padding: 0;
  border: 0;
  overflow: visible;
  background: transparent;
  color: inherit;
  opacity: 0;
  transform: translateY(4px) scale(.97);
  transform-origin: bottom right;
  transition: opacity 105ms cubic-bezier(0.4, 0, 1, 1),
    transform 110ms cubic-bezier(0.4, 0, 1, 1),
    display 110ms allow-discrete,
    overlay 110ms allow-discrete;
}
.rsm-root > .model-popover:popover-open {
  opacity: 1;
  transform: translateY(0) scale(1);
  transition: opacity 145ms cubic-bezier(0.16, 1, 0.3, 1),
    transform 165ms cubic-bezier(0.16, 1, 0.3, 1),
    display 165ms allow-discrete,
    overlay 165ms allow-discrete;
}
@starting-style {
  .rsm-root > .model-popover:popover-open {
    opacity: 0;
    transform: translateY(4px) scale(.97);
  }
}

/* iOS-style frosted glass card, on the native top layer so the docked composer never clips it. */
.rsm-root > .model-popover > .sg-card {
  position: relative;
  overflow: hidden;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.73);
  -webkit-backdrop-filter: blur(24px) saturate(185%);
  backdrop-filter: blur(24px) saturate(185%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.9),
    inset 0 0 0 1px rgba(255, 255, 255, 0.48),
    0 14px 36px -8px rgba(15, 23, 42, 0.16),
    0 2px 8px rgba(15, 23, 42, 0.06),
    0 0 0 0.5px rgba(15, 23, 42, 0.09);
  color: var(--dsw-alias-label-primary);
}
.rsm-root > .model-popover > .sg-card[data-color="dark"] {
  background: rgba(28, 30, 40, 0.72);
  --rsm-accent-ink: color-mix(in srgb, var(--rsm-accent) 88%, #fff);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.16),
    inset 0 0 0 1px rgba(255, 255, 255, 0.07),
    0 16px 40px -8px rgba(0, 0, 0, 0.55),
    0 0 0 0.5px rgba(0, 0, 0, 0.4);
}

.rsm-root .sg-menu { position: relative; padding: 0; }
.rsm-root .rsm-status,
.rsm-root .rsm-empty {
  margin: 0;
  padding: 7px 11px 4px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}
.rsm-root .rsm-error {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  margin: 4px 5px 2px;
  padding: 7px 8px;
  border-radius: 9px;
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent);
  color: var(--dsw-alias-state-error-primary);
  font-size: 12px;
  line-height: 18px;
}
.rsm-root .rsm-retry {
  flex: none;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-weight: 500;
  cursor: pointer;
}
.rsm-root .rsm-retry:hover { text-decoration: underline; text-underline-offset: 2px; }

.rsm-root .sg-modelView { padding: 6px 5px 5px; }
.rsm-root .sg-listWrap { position: relative; display: flex; flex-direction: column; }
.rsm-root .sg-listViewport { position: relative; overflow: hidden; }
.rsm-root .sg-groups {
  position: relative;
  max-height: 210px;
  overflow-y: auto;
  overscroll-behavior: contain;
  user-select: none;
  touch-action: none;
}
.rsm-root .sg-groups::-webkit-scrollbar { width: 6px; }
.rsm-root .sg-groups::-webkit-scrollbar-thumb {
  background-color: transparent;
  border: 1.5px solid transparent;
  border-radius: 99px;
  background-clip: padding-box;
}
.rsm-root .sg-groups:hover::-webkit-scrollbar-thumb {
  background-color: var(--dsh-scrollbar-thumb, var(--dsw-alias-scrollbar-bg-l2, rgb(120 120 130 / 38%)));
}

/* Hover-follow glass highlight, aligned inside the scrolling list so it never covers the scrollbar. */
.rsm-root .sg-groups::after {
  content: '';
  position: absolute;
  inset: 0 2px auto;
  height: var(--hover-h, 29px);
  border-radius: 9px;
  background: rgba(15, 23, 42, 0.045);
  translate: 0 var(--hover, 0px);
  opacity: 0;
  pointer-events: none;
  z-index: 0;
  transition: translate 150ms cubic-bezier(0.16, 0.96, 0.3, 1), opacity 120ms;
}
.rsm-root .sg-card[data-color="dark"] .sg-groups::after {
  background: rgba(255, 255, 255, 0.065);
}
.rsm-root .sg-listWrap[data-over="true"]:not([data-held="true"]) .sg-groups::after { opacity: 1; }

/* Feather the scrolled edge rather than pinning an opaque sticky box. */
.rsm-root .sg-groups[data-top="false"][data-bottom="false"] {
  mask-image: linear-gradient(to bottom, transparent, #000 14px, #000 calc(100% - 14px), transparent);
}
.rsm-root .sg-groups[data-top="true"][data-bottom="false"] {
  mask-image: linear-gradient(to bottom, #000 0, #000 calc(100% - 14px), transparent);
}
.rsm-root .sg-groups[data-top="false"][data-bottom="true"] {
  mask-image: linear-gradient(to bottom, transparent, #000 14px, #000 100%);
}

/* Sliding selection pill. Sky is an independent decoration choice; glass still follows app theme. */
.rsm-root .sg-groups[data-has-chosen="true"]::before {
  content: '';
  position: absolute;
  inset: 0 2px auto;
  height: var(--chosen-h, 29px);
  translate: 0 var(--chosen, 0px);
  border-radius: 9px;
  z-index: 1;
  pointer-events: none;
}
.rsm-root .sg-card[data-color="light"][data-sky="day"] .sg-groups[data-has-chosen="true"]::before {
  background: linear-gradient(102deg, rgba(104, 158, 240, 0.16) 0%, rgba(153, 201, 250, 0.15) 54%, rgba(255, 218, 148, 0.28) 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.72), 0 1px 3px rgba(32, 64, 118, 0.06);
}
.rsm-root .sg-card[data-color="light"][data-sky="night"] .sg-groups[data-has-chosen="true"]::before {
  background: linear-gradient(105deg, rgba(46, 68, 148, 0.16) 0%, rgba(92, 72, 168, 0.15) 68%, rgba(242, 214, 140, 0.2) 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.7), 0 1px 3px rgba(24, 34, 84, 0.08);
}
.rsm-root .sg-card[data-color="dark"][data-sky="night"] .sg-groups[data-has-chosen="true"]::before {
  background: linear-gradient(105deg, rgba(54, 82, 168, 0.36) 0%, rgba(106, 86, 188, 0.34) 68%, rgba(255, 236, 178, 0.16) 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.15), 0 1px 4px rgba(0, 0, 0, 0.24);
}
.rsm-root .sg-card[data-color="dark"][data-sky="day"] .sg-groups[data-has-chosen="true"]::before {
  background: linear-gradient(102deg, rgba(84, 148, 240, 0.28) 0%, rgba(132, 188, 250, 0.22) 54%, rgba(255, 214, 138, 0.24) 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.15), 0 1px 4px rgba(0, 0, 0, 0.24);
}
.rsm-root .sg-listWrap[data-ready="true"] .sg-groups::before {
  transition: translate 240ms cubic-bezier(0.18, 0.98, 0.3, 1.07), height 180ms;
}

.rsm-root .sg-group + .sg-group {
  margin-top: 7px;
  padding-top: 5px;
  border-top: 1px solid color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
}
.rsm-root .sg-groupTitle {
  margin: 0;
  padding: 2px 9px 4px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.03em;
}
.rsm-root .sg-groupItems { display: flex; flex-direction: column; gap: 1px; }
.rsm-root .sg-option {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  min-height: 29px;
  padding: 0 9px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 400;
  line-height: 20px;
  scroll-margin-top: 24px;
  transition: color 140ms, scale 140ms;
}
.rsm-root .sg-option:hover,
.rsm-root .sg-option:focus-visible { background: transparent; outline: none; }
.rsm-root .sg-option:focus-visible {
  box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--rsm-accent) 55%, transparent);
}
.rsm-root .sg-option[aria-pressed="true"] { font-weight: 560; }
.rsm-root .sg-option:active { scale: 0.985; }
.rsm-root .sg-option:disabled { cursor: default; opacity: 0.55; }
.rsm-root .sg-option:disabled:active { scale: 1; }
.rsm-root .sg-modelName {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.rsm-root .sg-check {
  flex: none;
  display: inline-flex;
  color: var(--dsw-alias-label-primary);
  pointer-events: none;
}
.rsm-root .sg-check path {
  stroke-dasharray: 24;
  stroke-dashoffset: 0;
  animation: rsm-draw-check 260ms cubic-bezier(0.2, 0.9, 0.3, 1) both;
}
@keyframes rsm-draw-check {
  from { stroke-dashoffset: 24; opacity: 0.3; }
  to { stroke-dashoffset: 0; opacity: 1; }
}

/* =========================================================
   Celestial Effort Slider (Night = N1, Day = T4+K4, Brisk Flow)
   ========================================================= */
.rsm-root .sg-effortDivider {
  border-top: 1px solid color-mix(in srgb, var(--dsw-alias-label-primary) 7.5%, transparent);
}
.rsm-root .effort {
  width: 100%;
  box-sizing: border-box;
  padding: 9px 11px 10px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 5px;
  --bed: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
  --dur-near: 4.2s;
  --dur-far: 8.4s;
  --dur-stars-near: 6.8s;
  --dur-stars-far: 13s;
}
.rsm-root .effort-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 16px;
  padding: 0 2px;
}
.rsm-root .effort-caption {
  font-size: 11.5px;
  color: var(--dsw-alias-label-tertiary);
}
.rsm-root .effort-title {
  font-size: 12px;
  font-weight: 500;
  line-height: 1.3;
  color: var(--rsm-accent-ink);
  font-variant-numeric: tabular-nums;
  animation: rsm-effort-appear 180ms ease-out;
}
@keyframes rsm-effort-appear {
  from { opacity: 0.2; translate: 0 2px; }
}
.rsm-root .effort[data-kbd="true"]:has(input:focus-visible) .effort-title {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.rsm-root .effort-slider {
  position: relative;
  display: block;
  height: 30px;
  touch-action: none;
  user-select: none;
  cursor: grab;
}
.rsm-root .effort-slider[data-down="true"] { cursor: grabbing; }
.rsm-root .effort-slider[data-disabled="true"] { opacity: 0.45; cursor: default; }
.rsm-root .effort[data-locked="true"] .effort-slider[data-disabled="true"] { opacity: 0.92; }
.rsm-root .effort-slider input {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: 0;
  opacity: 0;
  pointer-events: none;
}
.rsm-root .effort-slider > * { pointer-events: none; }

.rsm-root .effort-lane {
  position: absolute;
  top: 50%;
  left: 0;
  width: 100%;
  height: 21px;
  translate: 0 -50%;
  overflow: hidden;
  border-radius: 20px;
  background: var(--bed);
  container-type: inline-size;
}
.rsm-root .effort-paint { position: relative; width: calc(100% - 12px); height: 100%; overflow: hidden; }
.rsm-root .effort-paint > div { position: relative; height: 100%; width: 222px; overflow: hidden; }
.rsm-root .effort-cover {
  position: absolute;
  inset: 0;
  background: var(--bed);
  pointer-events: none;
  will-change: transform;
}

.rsm-root .effort-tick {
  position: absolute;
  top: 50%;
  translate: -50% -50%;
  width: 3px;
  height: 3px;
  border-radius: 12px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 25%, transparent);
  transition: background 140ms;
}
.rsm-root .effort-tick[data-past="true"] {
  background: #ffffffd6;
  box-shadow: 0 0 0 1px #ffffff55;
}
.rsm-root .effort-knob-track {
  position: absolute;
  top: 50%;
  left: 12px;
  width: calc(100% - 24px);
  height: 23px;
  pointer-events: none;
  will-change: transform;
}
.rsm-root .effort-knob {
  position: absolute;
  top: 50%;
  left: 0;
  transform: translate3d(-50%, -50%, 0);
  display: grid;
  place-items: center;
  border-radius: 50%;
  width: 23px;
  height: 23px;
  background: transparent;
  transition: scale 180ms cubic-bezier(0.2, 0.85, 0.3, 1), box-shadow 200ms;
}
.rsm-root .effort-knob-svg { width: 100%; height: 100%; display: block; overflow: visible; }
.rsm-root .effort-slider:not([data-disabled="true"]):hover .effort-knob { scale: 1.06; }
.rsm-root .effort-slider[data-down="true"] .effort-knob { scale: 1.1; }

/* Parallax layers advance only at the highest active tier. */
.rsm-root .effort-parallax-far,
.rsm-root .effort-parallax-near { position: absolute; inset: 0; will-change: transform; }
.rsm-root .effort-strip {
  position: absolute;
  top: 0;
  left: 0;
  width: 660px;
  height: 21px;
  will-change: transform;
}
.rsm-root .effort-strip-art { display: block; width: 100%; height: 100%; }
.rsm-root .effort-drift-far { animation: rsm-train-flow var(--dur-far) linear infinite; animation-play-state: paused; }
.rsm-root .effort-drift-near { animation: rsm-train-flow var(--dur-near) linear infinite; animation-play-state: paused; }
.rsm-root .effort-drift-stars-far { animation: rsm-train-flow var(--dur-stars-far) linear infinite; animation-play-state: paused; }
.rsm-root .effort-drift-stars-near { animation: rsm-train-flow var(--dur-stars-near) linear infinite; animation-play-state: paused; }
.rsm-root .effort[data-max="true"] :is(.effort-drift-far, .effort-drift-near, .effort-drift-stars-far, .effort-drift-stars-near) {
  animation-play-state: running;
}
@keyframes rsm-train-flow {
  from { transform: translate3d(0, 0, 0); }
  to { transform: translate3d(-220px, 0, 0); }
}

/* Night: layered mountain ridges and a moon whose phase follows the selected effort. */
.rsm-root .effort-horizon em {
  position: absolute;
  background: #ffffff;
  border-radius: 50%;
  opacity: 0.62;
  box-shadow: 0 0 3px rgba(255, 252, 232, 0.7);
}
/* One quarter of the stars twinkle. Animating all 78 star layers separately
   costs more than the rest of the slider combined on the Electron renderer. */
.rsm-root .effort-horizon em:nth-child(4n+1) {
  animation: rsm-twinkle 2.2s ease-in-out infinite alternate;
}
@keyframes rsm-twinkle {
  from { opacity: 0.28; }
  to { opacity: 1; }
}
/* Do not compete with the pointer while a drag is being painted. Both resume
   as soon as the pointer is released. */
.rsm-root .effort[data-drag="true"] :is(.effort-drift-far, .effort-drift-near, .effort-drift-stars-far, .effort-drift-stars-near, .effort-horizon em) {
  animation-play-state: paused;
}
.rsm-root .effort[data-sky="night"] .effort-paint { background: linear-gradient(180deg, #32467c, #7e7bb0 92%); }

/* Day: blue morning fading into golden hour, with drifting cloud banks. */
.rsm-root .effort[data-sky="day"] .effort-paint {
  background: linear-gradient(105deg, #689ef0 0%, #99c9fa 52%, #ffe0a8 100%);
}
.rsm-root .effort-golden-hour .effort-golden-wash {
  position: absolute;
  inset: 0;
}
.rsm-root .effort-cloud-near { top: 2px; }
.rsm-root .effort[data-sky="day"] .effort-knob {
  background: radial-gradient(circle at 50% 50%, #ffe694 0%, #fff4cc 36%, #ffffff 74%, #f8f9fc 100%);
}

/* Settings row, following the appearance segmented control in the reference. */
.rsm-settingRow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px 16px;
  width: 100%;
  min-height: 48px;
  padding: 16px 0;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 14px;
  font-weight: 400;
  line-height: 22px;
  --rsm-accent: #ec72ad;
  --rsm-accent-ink: color-mix(in srgb, var(--rsm-accent) 82%, #000);
}
.rsm-settingRow[data-color="dark"] { --rsm-accent-ink: color-mix(in srgb, var(--rsm-accent) 88%, #fff); }
.rsm-settingTitle { min-width: 0; }
.rsm-segmented {
  display: flex;
  padding: 2px;
  border-radius: 9px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);
}
.rsm-segmentedOption {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 26px;
  padding: 0 12px;
  border-radius: 7px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12.5px;
  font-weight: 400;
  line-height: 20px;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  transition: background 140ms, color 140ms;
}
.rsm-segmentedOption > input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}
.rsm-segmentedOption:has(input:checked) {
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  box-shadow: 0 1px 2px rgb(0 0 0 / 10%), 0 0 0 1px rgb(0 0 0 / 5%);
}
.rsm-settingRow[data-color="dark"] .rsm-segmentedOption:has(input:checked) {
  background: #32323a;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 6%), 0 1px 2px rgb(0 0 0 / 26%);
}
.rsm-segmentedOption:has(input:focus-visible) {
  outline: 2px solid color-mix(in srgb, var(--rsm-accent) 70%, transparent);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .rsm-root .sg-groups::before,
  .rsm-root .effort *,
  .rsm-root > .model-popover {
    animation: none !important;
    transition: none !important;
  }
  .rsm-root .sg-option,
  .rsm-segmentedOption {
    transition: none !important;
  }
}
`;

// src/client/ModelPicker.tsx
var import_react3 = __toESM(require("react"), 1);

// src/client/EffortSlider.tsx
var import_react = __toESM(require("react"), 1);
var INSET = 12;
var TILE = 220;
var clamp = (value) => Math.min(1, Math.max(0, value));
var offsetAlong = (ratio) => `calc(${INSET}px + (100% - ${2 * INSET}px) * ${ratio})`;
var BASE_STARS_FAR = Array.from({ length: 14 }, (_, i) => ({
  x: (i * 53 + 11) % TILE,
  y: 2.2 + i * 31 % 10,
  size: (i % 4 === 0 ? 1.05 : 0.72) * 2,
  delay: -(i * 0.37)
}));
var BASE_STARS_NEAR = Array.from({ length: 12 }, (_, i) => ({
  x: (i * 71 + 19) % TILE,
  y: 2.5 + i * 43 % 13,
  size: (i % 3 === 0 ? 1.3 : 0.9) * 2,
  delay: -(i * 0.29)
}));
function tiledRidgePath(points) {
  const [first, ...rest] = points;
  if (first === void 0) return "";
  const segs = [`M 0 21 V ${first[1]}`];
  for (let tile = 0; tile < 3; tile++) {
    const ox = tile * TILE;
    for (const [x, y] of rest) {
      segs.push(`L ${ox + x} ${y}`);
    }
  }
  segs.push("V 21 Z");
  return segs.join(" ");
}
function tiledCloudPath(puffs, startY) {
  let d = `M 0 21 V ${startY}`;
  for (let tile = 0; tile < 3; tile++) {
    const ox = tile * TILE;
    d += " " + puffs.replace(/X(\d+(?:\.\d+)?)/g, (_, n) => String(ox + Number(n)));
  }
  return d + " V 21 Z";
}
var FAR_MOUNTAIN_D = tiledRidgePath([
  [0, 14],
  [24, 10],
  [50, 13],
  [78, 8],
  [108, 13],
  [136, 9.5],
  [166, 13.5],
  [194, 9],
  [220, 14]
]);
var NEAR_MOUNTAIN_D = tiledRidgePath([
  [0, 16.5],
  [18, 11.5],
  [38, 15.5],
  [62, 8.5],
  [88, 15.5],
  [114, 10.5],
  [142, 16],
  [170, 7.8],
  [196, 14.5],
  [220, 16.5]
]);
var FAR_CLOUD_D = tiledCloudPath(
  "C X10 16 X15 10.5 X26 10.5 C X34 10.5 X39 5.5 X51 6 C X62 6.5 X67 11.5 X78 12.5 C X88 13.5 X94 15 X106 15 C X118 15 X124 9.5 X136 9.5 C X146 9.5 X152 5 X165 6 C X177 7 X182 12 X194 13.5 C X204 14.8 X212 16 X220 16",
  16
);
var NEAR_CLOUD_D = tiledCloudPath(
  "C X12 17 X18 12 X30 12.5 C X40 13 X46 8 X60 8.5 C X72 9 X78 14 X92 15 C X104 16 X112 11.5 X126 11.5 C X138 11.5 X144 7.5 X158 8 C X170 8.5 X176 13.5 X190 14.5 C X202 15.5 X210 17 X220 17",
  17
);
function sphericalMoonPath(illumination, cx = 12, cy = 12, r = 10.6) {
  const p = clamp(illumination);
  const topY = cy - r;
  const botY = cy + r;
  const k = 1 - 2 * p;
  if (Math.abs(k) < 5e-3) return `M ${cx},${topY} A ${r},${r} 0 0,1 ${cx},${botY} L ${cx},${topY} Z`;
  const rx = Math.max(0.05, r * Math.abs(k));
  const sweep = p < 0.5 ? 0 : 1;
  return `M ${cx},${topY} A ${r},${r} 0 0,1 ${cx},${botY} A ${rx.toFixed(3)},${r} 0 0,${sweep} ${cx},${topY} Z`;
}
function useAnimatedRatio(target, immediate, currentRef) {
  const [visual, setVisual] = (0, import_react.useState)(target);
  const rafRef = (0, import_react.useRef)(0);
  (0, import_react.useEffect)(() => {
    cancelAnimationFrame(rafRef.current);
    if (immediate) return;
    const reduced = typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || Math.abs(target - currentRef.current) < 8e-4) {
      currentRef.current = target;
      setVisual(target);
      return;
    }
    const startVal = currentRef.current;
    const delta = target - startVal;
    const duration = Math.min(320, Math.max(170, 175 + Math.abs(delta) * 145));
    const startTime = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3.2);
      const next = startVal + delta * eased;
      currentRef.current = next;
      setVisual(next);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        currentRef.current = target;
        setVisual(target);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, immediate]);
  return immediate || visual !== currentRef.current ? currentRef.current : visual;
}
function MoonSphere({ ratio }) {
  const rawId = (0, import_react.useId)();
  const id = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const p = 0.14 + 0.86 * clamp(ratio);
  const litD = sphericalMoonPath(p);
  const craterOpacity = Math.max(0, (p - 0.28) / 0.72) * 0.22;
  const glowOpacity = 0.08 + clamp(ratio) * 0.45;
  return /* @__PURE__ */ import_react.default.createElement("svg", { className: "effort-knob-svg", viewBox: "0 0 24 24", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement("defs", null, /* @__PURE__ */ import_react.default.createElement("radialGradient", { id: `${id}-dark`, cx: "35%", cy: "32%", r: "72%" }, /* @__PURE__ */ import_react.default.createElement("stop", { offset: "0%", stopColor: "#313968" }), /* @__PURE__ */ import_react.default.createElement("stop", { offset: "68%", stopColor: "#1d2246" }), /* @__PURE__ */ import_react.default.createElement("stop", { offset: "100%", stopColor: "#131733" })), /* @__PURE__ */ import_react.default.createElement("radialGradient", { id: `${id}-lit`, cx: "62%", cy: "38%", r: "68%" }, /* @__PURE__ */ import_react.default.createElement("stop", { offset: "0%", stopColor: "#fffef8" }), /* @__PURE__ */ import_react.default.createElement("stop", { offset: "58%", stopColor: "#fff3c6" }), /* @__PURE__ */ import_react.default.createElement("stop", { offset: "100%", stopColor: "#edd188" })), /* @__PURE__ */ import_react.default.createElement("clipPath", { id: `${id}-clip` }, /* @__PURE__ */ import_react.default.createElement("path", { "data-moon-shape": "", d: litD }))), /* @__PURE__ */ import_react.default.createElement("g", { transform: "rotate(-18 12 12)" }, /* @__PURE__ */ import_react.default.createElement("circle", { cx: "12", cy: "12", r: "10.6", fill: `url(#${id}-dark)` }), /* @__PURE__ */ import_react.default.createElement(
    "circle",
    {
      cx: "12",
      cy: "12",
      r: "10.25",
      "data-moon-ring": "",
      fill: "none",
      stroke: `rgba(220,230,255,${(0.22 + glowOpacity * 0.25).toFixed(3)})`,
      strokeWidth: "0.7"
    }
  ), /* @__PURE__ */ import_react.default.createElement("path", { "data-moon-shape": "", d: litD, fill: `url(#${id}-lit)` }), /* @__PURE__ */ import_react.default.createElement("g", { "data-moon-craters": "", clipPath: `url(#${id}-clip)`, opacity: craterOpacity.toFixed(3) }, /* @__PURE__ */ import_react.default.createElement("circle", { cx: "9.2", cy: "9.4", r: "2.7", fill: "#c9ab67" }), /* @__PURE__ */ import_react.default.createElement("circle", { cx: "15.3", cy: "14.6", r: "2.2", fill: "#c9ab67" }), /* @__PURE__ */ import_react.default.createElement("circle", { cx: "14.2", cy: "8.1", r: "1.4", fill: "#c9ab67" }), /* @__PURE__ */ import_react.default.createElement("circle", { cx: "8.6", cy: "15.2", r: "1.3", fill: "#c9ab67" }))));
}
function NightTrack() {
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "effort-horizon" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "effort-parallax-far" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "effort-strip effort-drift-stars-far" }, [0, 1, 2].map((tile) => BASE_STARS_FAR.map((s, i) => /* @__PURE__ */ import_react.default.createElement(
    "em",
    {
      key: `${tile}-${i}`,
      style: {
        left: `${tile * TILE + s.x}px`,
        top: `${s.y}px`,
        width: `${s.size}px`,
        height: `${s.size}px`,
        animationDelay: `${s.delay}s`
      }
    }
  )))), /* @__PURE__ */ import_react.default.createElement("div", { className: "effort-strip effort-drift-far" }, /* @__PURE__ */ import_react.default.createElement("svg", { className: "effort-strip-art", viewBox: "0 0 660 21", preserveAspectRatio: "none" }, /* @__PURE__ */ import_react.default.createElement("path", { d: FAR_MOUNTAIN_D, fill: "#1f2c5b88" })))), /* @__PURE__ */ import_react.default.createElement("div", { className: "effort-parallax-near" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "effort-strip effort-drift-stars-near" }, [0, 1, 2].map((tile) => BASE_STARS_NEAR.map((s, i) => /* @__PURE__ */ import_react.default.createElement(
    "em",
    {
      key: `${tile}-${i}`,
      style: {
        left: `${tile * TILE + s.x}px`,
        top: `${s.y}px`,
        width: `${s.size}px`,
        height: `${s.size}px`,
        animationDelay: `${s.delay}s`
      }
    }
  )))), /* @__PURE__ */ import_react.default.createElement("div", { className: "effort-strip effort-drift-near" }, /* @__PURE__ */ import_react.default.createElement("svg", { className: "effort-strip-art", viewBox: "0 0 660 21", preserveAspectRatio: "none" }, /* @__PURE__ */ import_react.default.createElement("path", { d: NEAR_MOUNTAIN_D, fill: "#0e1836d6" })))));
}
function DayTrack() {
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "effort-golden-hour" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "effort-golden-wash" }), /* @__PURE__ */ import_react.default.createElement("div", { className: "effort-parallax-far" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "effort-strip effort-drift-far effort-cloud-far" }, /* @__PURE__ */ import_react.default.createElement("svg", { className: "effort-strip-art", viewBox: "0 0 660 21", preserveAspectRatio: "none" }, /* @__PURE__ */ import_react.default.createElement("path", { d: FAR_CLOUD_D, fill: "rgba(255,250,242,0.72)" })))), /* @__PURE__ */ import_react.default.createElement("div", { className: "effort-parallax-near" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "effort-strip effort-drift-near effort-cloud-near" }, /* @__PURE__ */ import_react.default.createElement("svg", { className: "effort-strip-art", viewBox: "0 0 660 21", preserveAspectRatio: "none" }, /* @__PURE__ */ import_react.default.createElement("path", { d: NEAR_CLOUD_D, fill: "rgba(255,253,248,0.9)" })))));
}
function EffortSlider({ variants, selectedIndex, disabled, sky, onCommit }) {
  const gesture = (0, import_react.useRef)(null);
  const sliderRef = (0, import_react.useRef)(null);
  const previewFrame = (0, import_react.useRef)(0);
  const pendingPreview = (0, import_react.useRef)(null);
  const movingRef = (0, import_react.useRef)(false);
  const [preview, setPreview] = (0, import_react.useState)(null);
  const [dragMax, setDragMax] = (0, import_react.useState)(false);
  const [moving, setMoving] = (0, import_react.useState)(false);
  const [kbdFocus, setKbdFocus] = (0, import_react.useState)(false);
  const noEffort = variants.length === 0;
  const singleTier = variants.length === 1;
  const lockedFull = noEffort || singleTier;
  const lastIndex = Math.max(1, variants.length - 1);
  const safeSelected = noEffort ? 0 : Math.min(variants.length - 1, Math.max(0, selectedIndex));
  const targetRatio = lockedFull ? 1 : preview ?? safeSelected / lastIndex;
  const ratioRef = (0, import_react.useRef)(targetRatio);
  const visualRatio = useAnimatedRatio(targetRatio, moving, ratioRef);
  const index = lockedFull ? 0 : Math.min(variants.length - 1, Math.max(0, Math.round(targetRatio * lastIndex)));
  const isMax = lockedFull || !moving && preview === null && safeSelected === variants.length - 1 || (moving ? dragMax : visualRatio >= 0.995);
  const isDisabled = Boolean(disabled) || lockedFull;
  (0, import_react.useEffect)(() => () => cancelAnimationFrame(previewFrame.current), []);
  const applyVisuals = (value) => {
    const slider = sliderRef.current;
    if (!slider) return;
    const intensity = clamp(value);
    const cover = slider.querySelector(".effort-cover");
    const paint = slider.querySelector(".effort-paint");
    const knob = slider.querySelector(".effort-knob");
    const knobTrack = slider.querySelector(".effort-knob-track");
    if (!cover || !paint || !knob || !knobTrack) return;
    cover.style.transform = `translate3d(${offsetAlong(intensity)}, 0, 0)`;
    knobTrack.style.transform = `translate3d(${(intensity * 100).toFixed(3)}%, -50%, 0)`;
    knob.style.boxShadow = sky === "night" ? `0 2px 6px rgba(10, 16, 44, 0.34), 0 0 ${(2 + 11 * intensity).toFixed(2)}px rgba(255, 240, 186, ${(0.06 + 0.48 * intensity).toFixed(3)})` : `0 2px 6px rgba(28, 48, 86, 0.2), 0 0 0 0.5px rgba(28, 48, 86, 0.08), 0 0 ${(3 + 6 * intensity).toFixed(2)}px rgba(255, 214, 112, ${(0.2 + 0.42 * intensity).toFixed(3)})`;
    const far = slider.querySelector(".effort-parallax-far");
    const near = slider.querySelector(".effort-parallax-near");
    if (far) far.style.transform = `translate3d(${(intensity * -10).toFixed(3)}px, 0, 0)`;
    if (near) near.style.transform = `translate3d(${(intensity * -24).toFixed(3)}px, 0, 0)`;
    if (sky === "day") {
      paint.style.backgroundSize = `calc(12px + (100cqw - 24px) * ${intensity.toFixed(5)}) 100%`;
      const wash = slider.querySelector(".effort-golden-wash");
      const cloudFar = slider.querySelector(".effort-cloud-far");
      const cloudNear = slider.querySelector(".effort-cloud-near");
      if (wash) wash.style.background = `radial-gradient(ellipse at ${(16 + 190 * intensity).toFixed(2)}px 52%, rgba(255, 232, 162, ${(0.32 + 0.52 * intensity).toFixed(3)}), transparent 55%)`;
      if (cloudFar) cloudFar.style.opacity = (0.68 - 0.18 * intensity).toFixed(3);
      if (cloudNear) cloudNear.style.opacity = (0.88 - 0.14 * intensity).toFixed(3);
      return;
    }
    paint.style.removeProperty("background-size");
    const horizon = slider.querySelector(".effort-horizon");
    const starsFar = slider.querySelector(".effort-drift-stars-far");
    const starsNear = slider.querySelector(".effort-drift-stars-near");
    if (horizon) {
      horizon.style.background = `radial-gradient(circle at ${(12 + 198 * intensity).toFixed(2)}px 50%, rgba(255, 243, 198, ${(0.08 + 0.24 * intensity).toFixed(3)}), transparent 42%), linear-gradient(180deg, rgba(10, 14, 52, ${(0.28 + 0.72 * intensity).toFixed(3)}), rgba(44, 34, 108, ${(0.25 + 0.72 * intensity).toFixed(3)}))`;
    }
    const starsOpacity = (0.36 + 0.64 * intensity).toFixed(3);
    if (starsFar) starsFar.style.opacity = starsOpacity;
    if (starsNear) starsNear.style.opacity = starsOpacity;
    const moon = slider.querySelector(".effort-knob-svg");
    if (moon) {
      const phase = 0.14 + 0.86 * intensity;
      const litPath = sphericalMoonPath(phase);
      moon.querySelectorAll("[data-moon-shape]").forEach((path) => path.setAttribute("d", litPath));
      const glow = 0.08 + intensity * 0.45;
      moon.querySelector("[data-moon-ring]")?.setAttribute("stroke", `rgba(220,230,255,${(0.22 + glow * 0.25).toFixed(3)})`);
      moon.querySelector("[data-moon-craters]")?.setAttribute("opacity", (Math.max(0, (phase - 0.28) / 0.72) * 0.22).toFixed(3));
    }
  };
  (0, import_react.useLayoutEffect)(() => {
    applyVisuals(visualRatio);
  });
  (0, import_react.useEffect)(() => {
    const node = sliderRef.current;
    if (!node) return;
    const onWheel = (event) => {
      if (isDisabled || event.deltaY === 0) return;
      event.preventDefault();
      const next = Math.min(variants.length - 1, Math.max(0, index + (event.deltaY < 0 ? 1 : -1)));
      if (next !== index) onCommit(next);
    };
    node.addEventListener("wheel", onWheel, { passive: false });
    return () => node.removeEventListener("wheel", onWheel);
  }, [isDisabled, index, variants.length, onCommit]);
  const cancelScheduledPreview = () => {
    cancelAnimationFrame(previewFrame.current);
    previewFrame.current = 0;
    pendingPreview.current = null;
  };
  const schedulePreview = (value) => {
    pendingPreview.current = value;
    if (previewFrame.current !== 0) return;
    previewFrame.current = requestAnimationFrame(() => {
      previewFrame.current = 0;
      const next = pendingPreview.current;
      pendingPreview.current = null;
      if (next === null) return;
      ratioRef.current = next;
      applyVisuals(next);
      const nextTier = lockedFull ? 1 : Math.round(next * lastIndex) / lastIndex;
      setPreview((previous) => previous !== null && Math.abs(previous - nextTier) < 1e-4 ? previous : nextTier);
      const atMax = next >= 0.995;
      setDragMax((previous) => previous === atMax ? previous : atMax);
    });
  };
  const readRatio = (event) => {
    const active = gesture.current;
    if (!active) return visualRatio;
    return clamp((event.clientX - active.left - active.shift) / active.width);
  };
  const start = (event) => {
    if (isDisabled || !event.isPrimary || event.button !== 0) return;
    event.preventDefault();
    setKbdFocus(false);
    const node = event.currentTarget;
    node.setPointerCapture(event.pointerId);
    node.querySelector("input")?.focus({ preventScroll: true });
    const rect = node.getBoundingClientRect();
    const width = Math.max(1, rect.width - 2 * INSET);
    const left = rect.left + INSET;
    const delta = event.clientX - left - width * visualRatio;
    const onThumb = Math.abs(delta) <= INSET + 4;
    gesture.current = { left, width, shift: onThumb ? delta : 0, origin: event.clientX };
    movingRef.current = false;
    if (onThumb) {
      const current = clamp(visualRatio);
      setPreview(current);
      setDragMax(current >= 0.995);
    } else {
      const snapped = Math.round(readRatio(event) * lastIndex) / lastIndex;
      setPreview(snapped);
      setDragMax(snapped >= 0.995);
    }
  };
  const reset = () => {
    gesture.current = null;
    movingRef.current = false;
    cancelScheduledPreview();
    setMoving(false);
    setDragMax(false);
    setPreview(null);
  };
  const finish = (event) => {
    if (!gesture.current) return;
    const next = Math.min(variants.length - 1, Math.max(0, Math.round(readRatio(event) * lastIndex)));
    reset();
    if (!isDisabled && next !== safeSelected) onCommit(next);
  };
  return /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "effort",
      "data-sky": sky,
      "data-kbd": kbdFocus,
      "data-max": isMax,
      "data-locked": lockedFull,
      "data-no-effort": noEffort
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "effort-head" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "effort-caption" }, noEffort ? "无档位" : "推理强度"), !noEffort && /* @__PURE__ */ import_react.default.createElement("span", { key: variants[index], className: "effort-title" }, variants[index])),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        ref: sliderRef,
        className: "effort-slider",
        "data-down": preview !== null,
        "data-drag": moving,
        "data-disabled": isDisabled,
        onPointerDown: start,
        onPointerMove: (event) => {
          if (!gesture.current || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
          if (!movingRef.current) {
            if (Math.abs(event.clientX - gesture.current.origin) < 2) return;
            movingRef.current = true;
            setMoving(true);
          }
          schedulePreview(readRatio(event));
        },
        onPointerUp: finish,
        onLostPointerCapture: reset,
        onPointerCancel: reset,
        onKeyDown: (event) => {
          setKbdFocus(true);
          if (event.key === "Escape") reset();
        },
        onBlur: () => setKbdFocus(false)
      },
      !noEffort && /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "range",
          min: 0,
          max: variants.length - 1,
          value: index,
          disabled: lockedFull,
          "aria-disabled": isDisabled,
          "aria-label": "推理强度",
          "aria-valuetext": variants[index],
          onKeyUp: () => setKbdFocus(true),
          onChange: (event) => {
            if (!isDisabled) onCommit(Number(event.target.value));
          }
        }
      ),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "effort-lane", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "effort-paint" }, sky === "night" ? /* @__PURE__ */ import_react.default.createElement(NightTrack, null) : /* @__PURE__ */ import_react.default.createElement(DayTrack, null)), /* @__PURE__ */ import_react.default.createElement("div", { className: "effort-cover" })),
      !noEffort && variants.map((label, i) => {
        const tickRatio = singleTier ? 1 : i / lastIndex;
        return /* @__PURE__ */ import_react.default.createElement(
          "span",
          {
            key: label,
            className: "effort-tick",
            "aria-hidden": "true",
            "data-past": tickRatio < visualRatio - 0.02,
            "data-current": i === index,
            style: { left: offsetAlong(tickRatio) }
          }
        );
      }),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "effort-knob-track", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "effort-knob" }, sky === "night" ? /* @__PURE__ */ import_react.default.createElement(MoonSphere, { ratio: visualRatio }) : null))
    )
  );
}

// src/client/preferences.ts
var import_react2 = require("react");

// src/client/sky.ts
var SKY_PREFERENCES = [
  { id: "auto", label: "自动" },
  { id: "day", label: "白天" },
  { id: "night", label: "星空" }
];
function parseSkyPreference(value) {
  return value === "day" || value === "night" ? value : "auto";
}
function resolveSky(preference, colorScheme) {
  if (preference === "auto") return colorScheme === "dark" ? "night" : "day";
  return preference;
}

// src/client/preferences.ts
var STORAGE_KEY = "reasoning-slider.model-picker-style.v1";
var listeners = /* @__PURE__ */ new Set();
function readPreference() {
  if (typeof localStorage === "undefined") return "auto";
  try {
    return parseSkyPreference(localStorage.getItem(STORAGE_KEY));
  } catch {
    return "auto";
  }
}
function subscribePreference(listener) {
  listeners.add(listener);
  const onStorage = (event) => {
    if (event.key === null || event.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}
function useSkyPreference() {
  return (0, import_react2.useSyncExternalStore)(subscribePreference, readPreference, () => "auto");
}
function setSkyPreference(value) {
  const next = parseSkyPreference(value);
  if (typeof localStorage !== "undefined") {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
    }
  }
  for (const listener of [...listeners]) listener();
}

// src/client/ModelPicker.tsx
var NO_EFFORTS = [];
var modelFocusOrder = [".sg-option[aria-pressed=true]:not(:disabled)", ".sg-option:not(:disabled)"];
function navigateList(key, buttons) {
  if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(key) || buttons.length === 0) return false;
  const index = buttons.indexOf(document.activeElement);
  let next = index;
  if (key === "Home") next = 0;
  else if (key === "End") next = buttons.length - 1;
  else if (index < 0) next = key === "ArrowDown" ? 0 : buttons.length - 1;
  else next = (index + (key === "ArrowDown" ? 1 : -1) + buttons.length) % buttons.length;
  buttons[next]?.focus();
  return true;
}
function syncChosenPill(list) {
  const row = list.querySelector(".sg-option[aria-pressed=true]");
  if (!row || row.offsetHeight === 0) {
    list.dataset.hasChosen = "false";
    return;
  }
  list.dataset.hasChosen = "true";
  list.style.setProperty("--chosen", `${row.offsetTop}px`);
  list.style.setProperty("--chosen-h", `${row.offsetHeight}px`);
}
function CheckIcon() {
  return /* @__PURE__ */ import_react3.default.createElement("svg", { viewBox: "0 0 24 24", width: "14", height: "14", fill: "none", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" }, /* @__PURE__ */ import_react3.default.createElement("path", { d: "M20 6 9 17l-5-5" }));
}
function ModelPicker({
  directory,
  available,
  locked,
  useTheme,
  subscribeConnectionReset
}) {
  const preference = useSkyPreference();
  const colorScheme = useTheme((snapshot) => snapshot.active.colorScheme === "dark" ? "dark" : "light");
  const sky = resolveSky(preference, colorScheme);
  const [state, setState] = (0, import_react3.useState)(() => directory.store.getSnapshot());
  const [open, setOpen] = (0, import_react3.useState)(false);
  const [previewIndex, setPreviewIndex] = (0, import_react3.useState)(null);
  const popupId = (0, import_react3.useId)();
  const rootRef = (0, import_react3.useRef)(null);
  const popup = (0, import_react3.useRef)(null);
  const trigger = (0, import_react3.useRef)(null);
  const listWrap = (0, import_react3.useRef)(null);
  const groupsRef = (0, import_react3.useRef)(null);
  (0, import_react3.useEffect)(() => {
    const update = () => setState(directory.store.getSnapshot());
    update();
    return directory.store.subscribe(update);
  }, [directory]);
  const reload = () => {
    if (!available) return;
    void Promise.resolve(directory.load()).catch(() => {
    });
  };
  (0, import_react3.useEffect)(() => {
    if (available) reload();
  }, [available, directory]);
  (0, import_react3.useEffect)(() => subscribeConnectionReset(() => {
    directory.resetConnected?.();
    reload();
  }), [directory, available, subscribeConnectionReset]);
  const placePopover = (node) => {
    const rect = trigger.current?.getBoundingClientRect();
    if (!rect) return;
    const measured = node.offsetWidth || parseFloat(getComputedStyle(node).width) || 244;
    const width = Math.min(measured, window.innerWidth - 16);
    node.style.left = `${Math.min(Math.max(8, rect.right - width), window.innerWidth - width - 8)}px`;
    node.style.bottom = `${window.innerHeight - rect.top + 8}px`;
  };
  (0, import_react3.useEffect)(() => {
    const node = popup.current;
    if (!node) return;
    const onBeforeToggle = (event) => {
      if (event.newState === "open") placePopover(node);
    };
    const onToggle = (event) => {
      const nextOpen = event.newState === "open";
      if (nextOpen) placePopover(node);
      setOpen(nextOpen);
      if (!nextOpen) setPreviewIndex(null);
    };
    node.addEventListener("beforetoggle", onBeforeToggle);
    node.addEventListener("toggle", onToggle);
    return () => {
      node.removeEventListener("beforetoggle", onBeforeToggle);
      node.removeEventListener("toggle", onToggle);
    };
  }, []);
  (0, import_react3.useLayoutEffect)(() => {
    if (open && popup.current) placePopover(popup.current);
  }, [open, state.groups]);
  (0, import_react3.useEffect)(() => {
    if (!open) return;
    const onResize = () => {
      if (popup.current) placePopover(popup.current);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);
  (0, import_react3.useEffect)(() => {
    if (!open) return;
    const menu = popup.current;
    if (!menu) return;
    for (const selector of modelFocusOrder) {
      const target = menu.querySelector(selector);
      if (target) {
        target.focus({ preventScroll: true });
        break;
      }
    }
    return () => {
      if (trigger.current && menu.contains(document.activeElement)) {
        trigger.current.focus({ preventScroll: true });
      }
    };
  }, [open]);
  (0, import_react3.useLayoutEffect)(() => {
    if (!open) return;
    const root = listWrap.current;
    const list = groupsRef.current;
    if (!root || !list) return;
    let drag = null;
    let coastFrame = 0;
    let alignFrame = 0;
    let readyFrame = 0;
    let dragged = false;
    delete root.dataset.ready;
    const center = (row) => row.offsetTop + row.offsetHeight / 2 - list.clientHeight / 2;
    const updateEdges = () => {
      list.dataset.top = String(list.scrollTop <= 2);
      list.dataset.bottom = String(list.scrollTop + list.clientHeight >= list.scrollHeight - 2);
    };
    const clearDrag = () => {
      drag = null;
      delete root.dataset.held;
    };
    const onPointerDown = (event) => {
      if (event.button !== 0 || !event.isPrimary) return;
      cancelAnimationFrame(coastFrame);
      dragged = false;
      if (!(event.target instanceof Element) || !event.target.closest(".sg-option")) return;
      drag = { pointerId: event.pointerId, start: event.clientY, top: list.scrollTop, speed: 0, time: event.timeStamp, y: event.clientY };
    };
    const onPointerMove = (event) => {
      const row = event.target instanceof Element ? event.target.closest(".sg-option") : null;
      if (row) {
        list.style.setProperty("--hover", `${row.offsetTop}px`);
        list.style.setProperty("--hover-h", `${row.offsetHeight}px`);
        root.dataset.over = "true";
      } else {
        delete root.dataset.over;
      }
      if (!drag || event.pointerId !== drag.pointerId) return;
      if (event.pointerType === "mouse" && (event.buttons & 1) === 0) {
        clearDrag();
        dragged = false;
        return;
      }
      if (!dragged) {
        if (Math.abs(event.clientY - drag.start) < 4) return;
        dragged = true;
        list.setPointerCapture(event.pointerId);
        root.dataset.held = "true";
      }
      list.scrollTop = drag.top + drag.start - event.clientY;
      drag.speed = (drag.y - event.clientY) / Math.max(8, event.timeStamp - drag.time);
      drag.time = event.timeStamp;
      drag.y = event.clientY;
    };
    const onPointerEnd = (event) => {
      if (!drag || event.pointerId !== drag.pointerId) return;
      const stateSnapshot = drag;
      clearDrag();
      if (dragged && event.type === "pointerup" && event.timeStamp - stateSnapshot.time < 70) {
        let speed = Math.max(-32, Math.min(32, stateSnapshot.speed * 14));
        const coast = () => {
          list.scrollTop += speed;
          speed *= 0.86;
          if (Math.abs(speed) > 0.6) coastFrame = requestAnimationFrame(coast);
        };
        coast();
      }
    };
    const onLostCapture = () => clearDrag();
    const onClickCapture = (event) => {
      if (dragged && event.detail > 0) {
        event.preventDefault();
        event.stopPropagation();
      }
      dragged = false;
    };
    const onPointerLeave = () => delete root.dataset.over;
    const onWheel = () => {
      cancelAnimationFrame(coastFrame);
      onPointerLeave();
    };
    list.addEventListener("pointerdown", onPointerDown, true);
    list.addEventListener("pointermove", onPointerMove, true);
    list.addEventListener("lostpointercapture", onLostCapture);
    window.addEventListener("pointerup", onPointerEnd);
    window.addEventListener("pointercancel", onPointerEnd);
    list.addEventListener("click", onClickCapture, true);
    list.addEventListener("wheel", onWheel, true);
    list.addEventListener("pointerleave", onPointerLeave);
    list.addEventListener("scroll", updateEdges);
    const selectedRow = list.querySelector(".sg-option[aria-pressed=true]");
    if (selectedRow) list.scrollTop = center(selectedRow);
    updateEdges();
    syncChosenPill(list);
    alignFrame = requestAnimationFrame(() => {
      if (selectedRow) list.scrollTop = center(selectedRow);
      updateEdges();
      syncChosenPill(list);
      readyFrame = requestAnimationFrame(() => {
        root.dataset.ready = "true";
      });
    });
    return () => {
      cancelAnimationFrame(coastFrame);
      cancelAnimationFrame(alignFrame);
      cancelAnimationFrame(readyFrame);
      list.removeEventListener("pointerdown", onPointerDown, true);
      list.removeEventListener("pointermove", onPointerMove, true);
      list.removeEventListener("lostpointercapture", onLostCapture);
      window.removeEventListener("pointerup", onPointerEnd);
      window.removeEventListener("pointercancel", onPointerEnd);
      list.removeEventListener("click", onClickCapture, true);
      list.removeEventListener("wheel", onWheel, true);
      list.removeEventListener("pointerleave", onPointerLeave);
      list.removeEventListener("scroll", updateEdges);
      list.style.removeProperty("--hover");
      list.style.removeProperty("--hover-h");
      delete root.dataset.held;
      delete root.dataset.ready;
      delete root.dataset.over;
    };
  }, [open, state.groups]);
  const current = state.current;
  let currentChoice = null;
  for (const group of state.groups) {
    for (const model of group.models) {
      if (current && current.provider === group.id && current.model === model.id) currentChoice = { group, model };
    }
  }
  const selectedKey = currentChoice && current ? `${current.provider}\0${current.model}` : "";
  (0, import_react3.useEffect)(() => {
    setPreviewIndex(null);
  }, [selectedKey, open]);
  (0, import_react3.useLayoutEffect)(() => {
    if (!open || !groupsRef.current) return;
    syncChosenPill(groupsRef.current);
  }, [open, selectedKey]);
  if (!available) return null;
  const reasoning = currentChoice?.model.reasoning;
  const efforts = reasoning?.efforts ?? NO_EFFORTS;
  const effectiveEffort = current?.reasoningEffort ?? reasoning?.defaultEffort;
  let effortLabel;
  if (reasoning === void 0) {
    effortLabel = void 0;
  } else if (effectiveEffort !== void 0) {
    effortLabel = efforts.find((level) => level.id === effectiveEffort)?.name ?? String(effectiveEffort);
  } else if (efforts.length > 0) {
    effortLabel = efforts[Math.floor(efforts.length / 2)]?.name;
  } else {
    effortLabel = void 0;
  }
  const resolvedEffortIndex = efforts.findIndex((level) => level.id === effectiveEffort);
  const resolvedIndex = resolvedEffortIndex < 0 ? efforts.length > 0 ? Math.floor(efforts.length / 2) : 0 : resolvedEffortIndex;
  const sliderIndex = previewIndex ?? resolvedIndex;
  const variants = efforts.map((level) => level.name);
  const busy = state.status === "selecting";
  const switchingDisabled = busy || Boolean(locked);
  const chooseModel = (choice) => {
    if (switchingDisabled) return;
    if (current && current.provider === choice.group.id && current.model === choice.model.id) return;
    const targetReasoning = choice.model.reasoning;
    const targetEfforts = targetReasoning?.efforts ?? NO_EFFORTS;
    let effort;
    if (current?.reasoningEffort && targetEfforts.some((level) => level.id === current?.reasoningEffort)) {
      effort = current.reasoningEffort;
    } else if (targetReasoning?.defaultEffort !== void 0) {
      effort = targetReasoning.defaultEffort;
    } else if (targetEfforts.length > 0) {
      effort = targetEfforts[Math.floor(targetEfforts.length / 2)]?.id;
    }
    const selection = { provider: choice.group.id, model: choice.model.id };
    if (effort !== void 0) selection.reasoningEffort = effort;
    void Promise.resolve(directory.select(selection)).catch(() => {
    });
  };
  const chooseEffort = async (position) => {
    if (switchingDisabled || !current) return;
    const index = Math.round(position);
    const effort = efforts[index];
    if (effort === void 0 || effectiveEffort === effort.id) return;
    setPreviewIndex(index);
    try {
      await directory.select({ provider: current.provider, model: current.model, reasoningEffort: effort.id });
    } catch {
    } finally {
      setPreviewIndex(null);
    }
  };
  const closePopover = (restoreFocus) => {
    const node = popup.current;
    if (!node?.matches(":popover-open")) return;
    node.hidePopover();
    if (restoreFocus) trigger.current?.focus({ preventScroll: true });
  };
  const onRootKeyDown = (event) => {
    if (!open) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closePopover(true);
      return;
    }
    if (event.target instanceof HTMLInputElement) return;
    const list = groupsRef.current;
    if (!list) return;
    if (navigateList(event.key, [...list.querySelectorAll(".sg-option:not(:disabled)")])) {
      event.preventDefault();
    }
  };
  const modelLabel = currentChoice ? currentChoice.model.name ?? currentChoice.model.id : "选择模型";
  const groups = state.groups;
  const multipleProviders = groups.length > 1;
  const loadingEl = state.status === "loading" ? /* @__PURE__ */ import_react3.default.createElement("div", { className: "rsm-status" }, "正在刷新模型列表…") : null;
  const errorEl = state.error !== null ? /* @__PURE__ */ import_react3.default.createElement("div", { className: "rsm-error", role: "alert" }, /* @__PURE__ */ import_react3.default.createElement("span", null, "模型操作失败：", state.error), /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "rsm-retry", onClick: reload }, "重试")) : null;
  const emptyEl = state.status === "ready" && groups.length === 0 ? /* @__PURE__ */ import_react3.default.createElement("div", { className: "rsm-empty" }, "没有可用的模型。") : null;
  return /* @__PURE__ */ import_react3.default.createElement(
    "div",
    {
      ref: rootRef,
      className: "rsm-root",
      onKeyDown: onRootKeyDown,
      "data-has-model": currentChoice !== null
    },
    /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        ref: trigger,
        type: "button",
        className: "sg-trigger",
        disabled: locked === true,
        "aria-haspopup": "dialog",
        "aria-expanded": open,
        "aria-controls": popupId,
        title: effortLabel === void 0 ? modelLabel : `${modelLabel} · ${effortLabel}`,
        popoverTarget: popupId,
        onClick: () => {
          if (!open) reload();
        }
      },
      /* @__PURE__ */ import_react3.default.createElement("span", { className: "sg-triggerLabel" }, modelLabel),
      effortLabel !== void 0 && /* @__PURE__ */ import_react3.default.createElement("span", { className: "sg-triggerEffort" }, effortLabel)
    ),
    /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        ref: popup,
        id: popupId,
        popover: "auto",
        className: "model-popover",
        "aria-hidden": !open,
        "data-open": open ? "true" : "false"
      },
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "sg-card", "data-sky": sky, "data-color": colorScheme }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "sg-menu", role: "dialog", "aria-label": "模型与推理强度" }, loadingEl, errorEl, /* @__PURE__ */ import_react3.default.createElement("div", { className: "sg-modelView" }, /* @__PURE__ */ import_react3.default.createElement("div", { ref: listWrap, className: "sg-listWrap" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "sg-listViewport" }, /* @__PURE__ */ import_react3.default.createElement("div", { ref: groupsRef, className: "sg-groups" }, groups.map((group) => /* @__PURE__ */ import_react3.default.createElement("section", { key: group.id, className: "sg-group", "aria-label": group.name }, multipleProviders && /* @__PURE__ */ import_react3.default.createElement("div", { className: "sg-groupTitle" }, group.name ?? group.id), /* @__PURE__ */ import_react3.default.createElement("div", { className: "sg-groupItems" }, group.models.map((model) => {
        const isSelected = currentChoice?.group.id === group.id && currentChoice.model.id === model.id;
        return /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            key: model.id,
            type: "button",
            "aria-pressed": isSelected,
            disabled: switchingDisabled,
            title: busy ? "对话进行中，暂不可切换模型" : model.description ?? model.name ?? model.id,
            className: "sg-option",
            onClick: () => chooseModel({ group, model })
          },
          /* @__PURE__ */ import_react3.default.createElement("span", { className: "sg-modelName" }, model.name ?? model.id),
          isSelected && /* @__PURE__ */ import_react3.default.createElement("span", { className: "sg-check" }, /* @__PURE__ */ import_react3.default.createElement(CheckIcon, null))
        );
      })))))))), emptyEl, currentChoice !== null && reasoning !== void 0 && /* @__PURE__ */ import_react3.default.createElement("div", { className: "sg-effortDivider" }, /* @__PURE__ */ import_react3.default.createElement(
        EffortSlider,
        {
          variants,
          selectedIndex: sliderIndex,
          disabled: switchingDisabled,
          sky,
          onCommit: (index) => {
            void chooseEffort(index);
          }
        }
      ))))
    )
  );
}

// src/client/ModelPickerStyleSetting.tsx
var import_react4 = __toESM(require("react"), 1);
function ModelPickerStyleSetting({ useTheme }) {
  const preference = useSkyPreference();
  const colorScheme = useTheme((snapshot) => snapshot.active.colorScheme === "dark" ? "dark" : "light");
  const sky = resolveSky(preference, colorScheme);
  const id = (0, import_react4.useId)();
  const titleId = `${id}-title`;
  const radioName = `reasoning-slider-model-picker-style-${id}`;
  return /* @__PURE__ */ import_react4.default.createElement("div", { className: "rsm-settingRow", "data-color": colorScheme, "data-sky": sky }, /* @__PURE__ */ import_react4.default.createElement("span", { id: titleId, className: "rsm-settingTitle" }, "模型选择器"), /* @__PURE__ */ import_react4.default.createElement("div", { className: "rsm-segmented", role: "radiogroup", "aria-labelledby": titleId }, SKY_PREFERENCES.map((option) => {
    const inputId = `${id}-${option.id}`;
    return /* @__PURE__ */ import_react4.default.createElement("label", { key: option.id, htmlFor: inputId, className: "rsm-segmentedOption" }, /* @__PURE__ */ import_react4.default.createElement(
      "input",
      {
        id: inputId,
        type: "radio",
        name: radioName,
        value: option.id,
        checked: preference === option.id,
        onChange: () => setSkyPreference(option.id)
      }
    ), /* @__PURE__ */ import_react4.default.createElement("span", null, option.label));
  })));
}

// src/client/index.tsx
var PLUGIN_ID = "reasoning-slider";
var STYLE_SELECTOR = `style[data-plugin-css="${PLUGIN_ID}"]`;
var inject = ["slots", "modelDirectories", "remote.session", "theme"];
function PickerSeat({
  sessionId,
  locked,
  useTheme,
  modelDirectories,
  sessions,
  subscribeConnectionReset
}) {
  const directory = (0, import_react5.useMemo)(() => modelDirectories.directoryFor(sessionId), [modelDirectories, sessionId]);
  const available = sessions?.subagentAddress === void 0 || sessions.subagentAddress(sessionId) === void 0;
  return /* @__PURE__ */ import_react5.default.createElement(
    ModelPicker,
    {
      directory,
      available,
      locked,
      useTheme,
      subscribeConnectionReset
    }
  );
}
var SliderErrorBoundary = class extends import_react5.Component {
  state = { failed: false };
  retryTimer;
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(_error, _info) {
    clearTimeout(this.retryTimer);
    this.retryTimer = setTimeout(() => this.setState({ failed: false }), 1500);
  }
  componentDidUpdate(previousProps) {
    if (previousProps.sessionId !== this.props.sessionId && this.state.failed) this.setState({ failed: false });
  }
  componentWillUnmount() {
    clearTimeout(this.retryTimer);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
};
function installStyles(ctx) {
  if (typeof document === "undefined") return;
  const stale = document.querySelector(STYLE_SELECTOR);
  stale?.remove();
  const tag = document.createElement("style");
  tag.dataset.plugin = PLUGIN_ID;
  tag.dataset.pluginCss = PLUGIN_ID;
  tag.textContent = model_picker_default;
  ctx.effect(() => {
    document.head.appendChild(tag);
    return () => tag.remove();
  }, "reasoning-slider: picker styles");
}
function apply(ctx) {
  const slots = ctx.get("slots");
  const modelDirectories = ctx.get("modelDirectories") ?? ctx.get("models");
  if (slots === void 0 || modelDirectories === void 0) return;
  installStyles(ctx);
  const sessions = ctx.get("sessions");
  const subscribeConnectionReset = (listener) => ctx.on("connection/reset", listener);
  slots.inject("conversation.input.model", () => slots.register(
    { name: "conversation.input.model", priority: -1 },
    (props) => /* @__PURE__ */ import_react5.default.createElement(SliderErrorBoundary, { sessionId: props.sessionId }, /* @__PURE__ */ import_react5.default.createElement(
      PickerSeat,
      {
        sessionId: props.sessionId,
        locked: props.locked,
        useTheme: props.useTheme,
        modelDirectories,
        sessions,
        subscribeConnectionReset
      }
    ))
  ));
  slots.inject("settings.general.item", () => slots.register(
    {
      name: "settings.general.item",
      id: "reasoning-slider.model-picker-style",
      order: 12,
      label: "模型选择器风格"
    },
    (props) => /* @__PURE__ */ import_react5.default.createElement(ModelPickerStyleSetting, { useTheme: props.useTheme })
  ));
}

    return module.exports;
  },
});
