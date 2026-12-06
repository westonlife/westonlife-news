/* Weston Life · Coco's Commentary · 2026-12-05.
   Add the latest opinion beside existing news. No counters, analytics,
   localStorage, cookies, news feeds, article history or page state are modified.
*/
(function () {
  'use strict';
  var ID = 'coco-liang-20261205';
  var news = null;
  var observer = null;
  var card = null;
  function install() {
    news = document.getElementById('wl-auto');
    if (!news || !news.parentNode) return;
    card = document.getElementById(ID);
    if (!card) {
      card = document.createElement('section');
      card.id = ID;
      card.className = 'wl-coco-liang-feature';
      card.setAttribute('aria-label', '巧克力豆子 · 最新时事评论');
      card.innerHTML = [
        '<style>',
        '#'+ID+'{max-width:1080px;margin:24px auto 34px;padding:18px;background:#fbf7f0;color:#263b3b;border:1px solid #ddd2c3;border-top:5px solid #803b43;box-shadow:0 10px 24px #101c2210;box-sizing:border-box;font-family:Georgia,"Songti SC",serif}',
        '#'+ID+' *{box-sizing:border-box}',
        '#'+ID+' .cl-kicker{font:700 12px/1.6 Arial,sans-serif;letter-spacing:.12em;color:#793947;margin:0 0 12px}',
        '#'+ID+' .cl-cover{display:block;overflow:hidden}',
        '#'+ID+' .cl-cover img{width:100%;height:auto;display:block;border:1px solid #d2c4b3}',
        '#'+ID+' .cl-title{font:700 clamp(23px,4.5vw,38px)/1.4 Georgia,"Songti SC",serif;color:#713642;margin:18px 0 9px}',
        '#'+ID+' .cl-sub{font:17px/1.8 Georgia,"Songti SC",serif;color:#394849;margin:0 0 16px}',
        '#'+ID+' .cl-bottom{display:flex;justify-content:space-between;gap:14px;align-items:center;flex-wrap:wrap}',
        '#'+ID+' .cl-read{display:inline-block;padding:11px 22px;background:#713642;color:white;text-decoration:none;border-radius:3px;font:700 16px Arial,sans-serif}',
        '#'+ID+' .cl-old{font:14px/1.4 Arial,sans-serif;color:#713642}',
        '#'+ID+' .cl-note{font:12px/1.6 Arial,sans-serif;color:#716a64;margin:13px 0 0}',
        'html[data-wl-lang="zh"] #'+ID+' [data-cl-en],html[data-wl-lang="en"] #'+ID+' [data-cl-zh]{display:none!important}',
        '@media(max-width:650px){#'+ID+'{margin:14px 12px;padding:12px}#'+ID+' .cl-sub{font-size:15px}}',
        '</style>',
        '<p class="cl-kicker">COCO’S COMMENTARY · 巧克力豆子时事评论 · 2026.12.05</p>',
        '<a class="cl-cover" href="/coco-liang-20261205.html" aria-label="阅读全文：一条华人的生命，只值18个月吗？"><img src="/assets/coco-liang-20261205/liang-editorial-cover.jpg" width="1600" height="900" loading="lazy" alt="原创插画：纽约大桥与集会人群——一条华人的生命，只值18个月吗？"></a>',
        '<h2 class="cl-title" data-cl-zh>一条华人的生命，只值18个月吗？</h2>',
        '<h2 class="cl-title" data-cl-en>Is a Chinese Immigrant’s Life Worth Only 18 Months?</h2>',
        '<p class="cl-sub" data-cl-zh>纽约华人厨师遇袭身亡。18个月的少年司法期限意味着什么？如果死者是白人，社会关注是否会相同？我们追问法律、公平与普通人的生命尊严。</p>',
        '<p class="cl-sub" data-cl-en>A fatal New York subway attack raises urgent questions about juvenile justice, public safety, racial equality and the dignity of everyday lives.</p>',
        '<div class="cl-bottom"><a class="cl-read" href="/coco-liang-20261205.html"><span data-cl-zh>阅读完整时事评论</span><span data-cl-en>Read full commentary</span></a><a class="cl-old" href="/coco-opinions.html"><span data-cl-zh>查看历史评论 →</span><span data-cl-en>Commentary archive →</span></a></div>',
        '<p class="cl-note" data-cl-zh>封面为原创评论插画，非现场照片；涉案人员尚未被最终定罪。18个月不是已作出的判决。</p>',
        '<p class="cl-note" data-cl-en>Original editorial illustration, not event photography. No final conviction; 18 months is not a sentence already imposed.</p>'
      ].join('');
    }
    // The newest opinion stays immediately after the news section.
    // Older opinion and healthspan cards are preserved and simply follow it.
    if (news.nextElementSibling !== card) {
      news.insertAdjacentElement('afterend', card);
    }
    if (!observer) {
      observer = new MutationObserver(function () {
        if (news && card && news.nextElementSibling !== card) {
          news.insertAdjacentElement('afterend', card);
        }
      });
      observer.observe(news.parentNode, { childList: true });
      window.setTimeout(function () { if (observer) observer.disconnect(); observer = null; }, 5000);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install, { once: true });
  else install();
})();
