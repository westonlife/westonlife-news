(() => {
  'use strict';

  const publishedAt = Date.parse('2026-12-08T02:34:59Z');
  const expiresAt = publishedAt + 48 * 60 * 60 * 1000;
  if (!Number.isFinite(publishedAt) || Date.now() >= expiresAt) return;

  const cardId = 'wl-xianhua-feature';
  let timer;

  function makeCard() {
    const card = document.createElement('article');
    card.id = cardId;
    card.lang = 'zh-Hans';
    card.setAttribute('aria-labelledby', 'wl-xianhua-headline');
    card.innerHTML = `
      <style>
        #wl-xianhua-feature { margin: 18px 0 24px; border-block: 2px solid #52694d; background: #fffdf8; padding: clamp(14px,2.8vw,32px); color: #223127; font: 400 16px/1.65 -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif; }
        #wl-xianhua-feature h2, #wl-xianhua-feature blockquote, #wl-xianhua-feature h3 { font-family: "Songti SC","Noto Serif CJK SC",STSong,Georgia,serif; }
        #wl-xianhua-feature h2 { margin: 0 0 6px; font-size: clamp(30px,4.5vw,54px); line-height: 1.2; color: #23372b; }
        #wl-xianhua-feature a { color: inherit; }
        #wl-xianhua-feature a:focus-visible { outline: 3px solid #87533b; outline-offset: 3px; }
        #wl-xianhua-feature h2 a { text-decoration: none; }
        #wl-xianhua-feature blockquote { margin: 0 0 18px; font-size: clamp(17px,2.3vw,23px); line-height: 1.58; }
        #wl-xianhua-feature cite { white-space: nowrap; font-style: normal; color: #52634e; font-size: .84em; }
        #wl-xianhua-feature .xh-layout { display: grid; grid-template-columns: minmax(0,1.5fr) minmax(0,1fr); gap: clamp(14px,2.8vw,34px); align-items: start; }
        #wl-xianhua-feature .xh-cover { display: grid; grid-template-columns: minmax(0,.848fr) minmax(0,.635fr); gap: 5px; align-items: start; }
        #wl-xianhua-feature .xh-cover a { display: block; }
        #wl-xianhua-feature .xh-cover img { display: block; width: 100%; height: auto; object-fit: contain; }
        #wl-xianhua-feature aside { background: #f0f1e9; padding: clamp(12px,2vw,24px); border-top: 3px solid #7d8a6c; }
        #wl-xianhua-feature aside h3 { margin: 0 0 8px; font-size: clamp(18px,2.3vw,25px); line-height: 1.4; color: #354732; }
        #wl-xianhua-feature aside p { margin: .5em 0 0; font-size: clamp(15px,1.35vw,17px); line-height: 1.7; overflow-wrap: anywhere; }
        #wl-xianhua-feature .xh-signature { text-align: right; color: #465841; }
        #wl-xianhua-feature .xh-excerpt { margin: 17px 0 5px; max-width: 46em; font-size: clamp(16px,1.7vw,19px); line-height: 1.8; }
        #wl-xianhua-feature .xh-read { display: inline-block; padding-block: 4px; color: #315348; font-weight: 600; text-decoration: underline; text-underline-offset: .23em; }
        @media (min-width: 355px) and (max-width: 650px) {
          #wl-xianhua-feature .xh-layout { grid-template-columns: minmax(0,.65fr) minmax(0,1fr); gap: 10px; }
          #wl-xianhua-feature .xh-cover { grid-template-columns: 1fr; gap: 5px; }
          #wl-xianhua-feature aside { padding: 10px; }
        }
        @media (max-width: 354px) {
          #wl-xianhua-feature .xh-layout { grid-template-columns: 1fr; }
        }
      </style>
      <h2 id="wl-xianhua-headline"><a href="/xianhua.html">我不答应</a></h2>
      <blockquote>抛掉实验室的白大褂，我愿挺身而出，为了那自由的梦想 <cite>——宪华</cite></blockquote>
      <div class="xh-layout">
        <div class="xh-cover">
          <a href="/xianhua.html"><img src="/xianhua-lab.jpg" width="1320" height="1556" alt="身穿白大褂、戴着护目镜在实验室工作的男子"></a>
          <a href="/xianhua.html#poster-full" aria-label="放大查看活动海报"><img src="/xianhua-poster.webp" width="526" height="829" alt="12 月 12 日 National Jacky Liang Day 活动海报"></a>
        </div>
        <aside aria-labelledby="wl-xianhua-suggestions">
          <h3 id="wl-xianhua-suggestions">应中的序</h3>
          <p>无论受害者是谁，我们都严厉谴责暴力。一个人走在纽约街头，理应能平安回家。</p>
          <p>我们同样谴责纽约警方和司法部门应对暴力不力。案子查到了哪一步？谁将为伤害负责？受害者和家属有权得到答复。</p>
          <p>华裔一次次遭到袭击，社区不能再等。警方必须逐案查清是否有人因华裔身份成为目标，并拿出保护街坊的具体办法。要我们习惯在自家门口担惊受怕，我不答应。</p>
          <p class="xh-signature">——应中</p>
        </aside>
      </div>
      <p class="xh-excerpt">一个为建设和维系这个国家付出如此之多的群体，理应享有完全的尊严、法律下的平等保护，以及在街头安全行走的基本权利。</p>
      <a class="xh-read" href="/xianhua.html">阅读中英全文 →</a>`;
    return card;
  }

  function sync() {
    clearTimeout(timer);
    const now = Date.now();
    const card = document.getElementById(cardId);
    if (now >= expiresAt) {
      card?.remove();
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('pageshow', sync);
      return;
    }
    if (now >= publishedAt && !card) {
      document.querySelector('#wl-auto > .wl-masthead')?.after(makeCard());
    }
    const nextChange = now < publishedAt ? publishedAt : expiresAt;
    timer = setTimeout(sync, Math.min(nextChange - now, 2147483647));
  }

  document.addEventListener('visibilitychange', sync);
  window.addEventListener('pageshow', sync);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', sync, { once: true });
  } else {
    sync();
  }
})();
