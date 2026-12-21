// ==== Touch screens (2026-12-18) ====
// The plan already answers to fingers through OrbitControls and the page's own
// handlers: one finger turns, two fingers pinch to zoom and slide to move, a
// tap picks a stand, and the walkthrough has its own drag / tap / pinch.
// This file only finishes that for a tablet or a large touch screen:
//   - the page itself never zooms or rubber-bands under the fingers
//     (pinch or double tap on a button, a card or the list)
//   - every control a finger has to hit is at least 44 px
//   - a long press does not select text or open the system menu
// Nothing changes for a mouse. The low strip the site embeds on a phone
// (under 431 px high) keeps its own compact sizes, they were tuned to fit.
(() => {
  if (window.CX_EDIT) return;
  const css = document.createElement('style');
  css.textContent = `
    html { overscroll-behavior: none; }
    /* scrolling inside the list and the cards stays, pinch and double-tap zoom of the page do not */
    html, body { touch-action: pan-x pan-y; }
    body { -webkit-tap-highlight-color: transparent; }
    @media (any-pointer: coarse) {
      body { -webkit-touch-callout: none; -webkit-user-select: none; user-select: none; }
      input, textarea { -webkit-user-select: text; user-select: text; }
    }
    @media (any-pointer: coarse) and (min-height: 431px) {
      #xlBtn, #cxTourBtn, #btnResetView, #wtExit, #hallWalk, #popup-walk, #popup-cta, #popup-route, #popup-share, #wtHelpOk,
      #xlSearch, #xlChips button, #wtJump button, #uxw1Mini button, .xl-nums button, #hallCard button, #cxStory .nav, #cxStory .go {
        min-height: 44px !important; box-sizing: border-box;
      }
      #cxTourBtn, #xlSearch { height: 44px !important; }
      #xlChips button { padding-left: 12px !important; padding-right: 12px !important; }
      #xlClose, #popupClose, #hallClose, #wtMapToggle, #cxSound, .xl-nums button, #uxw1Mini button, #cxStory .nav {
        min-width: 44px !important; min-height: 44px !important;
      }
      #xlClose, #popupClose, #hallClose, #wtMapToggle, #cxSound { width: 44px !important; height: 44px !important; }
      #wtMapToggle { border-radius: 22px !important; }
      .xl-row { min-height: 48px; }
    }
  `;
  document.head.appendChild(css);

  // Safari on iPad / iPhone still pinch-zooms the page through its own gesture events.
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(t =>
    document.addEventListener(t, ev => ev.preventDefault(), { passive: false }));
  // A trackpad pinch (or Ctrl + wheel) over a button or a card zoomed the whole page; over the 3D it already zooms the plan.
  window.addEventListener('wheel', ev => { if (ev.ctrlKey && !(ev.target && ev.target.tagName === 'CANVAS')) ev.preventDefault(); }, { passive: false });
  // A long press on a button or on the 3D opened the system menu on touch screens (Windows, Android).
  let lastTouch = 0;
  window.addEventListener('pointerdown', ev => { if (ev.pointerType === 'touch' || ev.pointerType === 'pen') lastTouch = performance.now(); }, { capture: true, passive: true });
  window.addEventListener('contextmenu', ev => {
    if (performance.now() - lastTouch < 1500 && !(ev.target && /^(INPUT|TEXTAREA)$/.test(ev.target.tagName))) ev.preventDefault();
  });
})();
