/* Weston Life | 波士顿美食. Independent, additive feature after the existing tournament. */
(function () {
  'use strict';
  var id = 'wl-boston-food';
  var asset = '/assets/boston-food/gong-palace-20261209/';

  function mount() {
    if (document.getElementById(id)) return true;
    var tournament = document.getElementById('wl-guandan-invite-2026');
    if (!tournament) return false;
    var section = document.createElement('section');
    section.id = id;
    section.setAttribute('aria-labelledby', 'wlbf-title');
    section.innerHTML = `
      <style>
        #wl-boston-food{box-sizing:border-box;max-width:1040px;margin:30px auto;padding:28px;background:#fbf7ef;border:1px solid #ded3c3;border-top:5px solid #8a4938;border-radius:16px;color:#2f352c;font-family:Georgia,"Songti SC","Noto Serif CJK SC",serif;text-align:left}
        #wl-boston-food *{box-sizing:border-box}
        #wl-boston-food .wlbf-heading{display:flex;align-items:center;justify-content:space-between;gap:18px;margin:0 0 22px}
        #wl-boston-food .wlbf-kicker{font:10px/1.5 Arial,sans-serif;letter-spacing:2px;color:#8a4938;margin:0 0 7px}
        #wl-boston-food h2{font-size:29px;line-height:1.3;margin:0;font-weight:600;letter-spacing:2px}
        #wl-boston-food .wlbf-edition{font:11px/1.5 Arial,sans-serif;letter-spacing:1px;color:#7c766b;white-space:nowrap}
        #wl-boston-food .wlbf-feature{display:grid;grid-template-columns:1.1fr 1fr;gap:28px;align-items:center}
        #wl-boston-food .wlbf-images{display:grid;grid-template-columns:.9fr 1.1fr;gap:9px;min-width:0;height:292px}
        #wl-boston-food .wlbf-images img{display:block;width:100%;height:100%;object-fit:cover;border-radius:5px;margin:0}
        #wl-boston-food .wlbf-images .wlbf-george{object-position:center 26%}
        #wl-boston-food .wlbf-images .wlbf-duck{object-position:50% 72%}
        #wl-boston-food .wlbf-place{font:11px/1.6 Arial,sans-serif;letter-spacing:2px;text-transform:uppercase;color:#8a4938;margin:0 0 11px}
        #wl-boston-food h3{font-size:38px;line-height:1.2;margin:0 0 7px;font-weight:600;letter-spacing:3px}
        #wl-boston-food .wlbf-name{font:16px/1.5 Georgia,serif;margin:0 0 15px;color:#655c50}
        #wl-boston-food .wlbf-copy{font-size:15px;line-height:1.9;margin:0 0 12px;color:#625d52}
        #wl-boston-food .wlbf-address{font:12px/1.6 Arial,sans-serif;color:#756e61;margin:0 0 18px;overflow-wrap:anywhere}
        #wl-boston-food .wlbf-link{display:inline-flex;align-items:center;gap:18px;padding:11px 19px;border-radius:3px;background:#733f32;color:#fffaf0!important;font-size:14px;line-height:1.5;text-decoration:none!important;border:1px solid #733f32;transition:background .18s}
        #wl-boston-food .wlbf-link:hover{background:#573126}
        #wl-boston-food .wlbf-link:focus-visible{outline:3px solid #9f7752;outline-offset:4px}
        #wl-boston-food .wlbf-en{display:none}
        html[data-wl-lang="en"] #wl-boston-food .wlbf-zh{display:none}
        html[data-wl-lang="en"] #wl-boston-food .wlbf-en{display:inline}
        @media(max-width:700px){#wl-boston-food{margin:22px 12px;padding:20px}#wl-boston-food .wlbf-feature{grid-template-columns:1fr;gap:23px}#wl-boston-food .wlbf-images{height:260px}#wl-boston-food h2{font-size:25px}#wl-boston-food h3{font-size:33px}#wl-boston-food .wlbf-edition{font-size:10px}#wl-boston-food .wlbf-copy{font-size:15px}}
        @media(prefers-reduced-motion:reduce){#wl-boston-food .wlbf-link{transition:none}}
      </style>
      <div class="wlbf-heading">
        <div><p class="wlbf-kicker">WESTON LIFE · BOSTON FOOD</p><h2 id="wlbf-title"><span class="wlbf-zh">波士顿美食</span><span class="wlbf-en">Boston Food</span></h2></div>
        <span class="wlbf-edition">CAMBRIDGE · 01</span>
      </div>
      <div class="wlbf-feature">
        <div class="wlbf-images">
          <img class="wlbf-george" src="${asset}george-watercolor.webp" alt="尚宫厨老板 George 的水彩肖像" width="1086" height="1448" loading="lazy" decoding="async">
          <img class="wlbf-duck" src="${asset}roast-duck.jpg" alt="尚宫厨烤鸭、薄饼与配菜实拍" width="1152" height="1536" loading="lazy" decoding="async">
        </div>
        <div>
          <p class="wlbf-place">Kendall Square · Cambridge</p>
          <h3>尚宫厨</h3>
          <p class="wlbf-name">Gong Palace &amp; Bar</p>
          <p class="wlbf-copy"><span class="wlbf-zh">一只烤鸭，一笼小笼，和一桌老朋友。跟着 George 的笑容，走进剑桥这一席相聚的烟火气。</span><span class="wlbf-en">Roast duck, xiaolongbao, and friends around the table. Meet owner George and take a look inside Gong Palace &amp; Bar.</span></p>
          <p class="wlbf-address">11 Broad Canal Way, Cambridge, MA</p>
          <a class="wlbf-link" href="/boston-food/gong-palace.html"><span class="wlbf-zh">走进尚宫厨</span><span class="wlbf-en">Explore Gong Palace</span><span aria-hidden="true">→</span></a>
        </div>
      </div>`;
    tournament.insertAdjacentElement('afterend', section);
    return true;
  }

  function init() {
    if (mount()) return;
    // Accommodate a delayed existing tournament module without changing it.
    var observer = new MutationObserver(function () {
      if (mount()) observer.disconnect();
    });
    observer.observe(document.body, {childList: true, subtree: true});
    window.setTimeout(function () { observer.disconnect(); }, 15000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
