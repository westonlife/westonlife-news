/* Issue 03: scoped homepage feature only. Original healthspan integration preserved.
 * 2026-12-06: cover and article link update only. Do not touch index.html or counters.
 */
(function(){'use strict';
function install(){const news=document.getElementById('wl-auto');if(!news||document.getElementById('healthspan-club'))return;
const s=document.createElement('section');s.id='healthspan-club';s.lang='zh-CN';s.innerHTML=`<style>#healthspan-club{max-width:1050px;margin:40px auto;background:#faf7f1;color:#2c211f;border-top:5px solid #6b2539;text-align:center;padding:24px;box-sizing:border-box}#healthspan-club a{color:#682037}#healthspan-club .hs-read{display:inline-block;background:#652337;color:white;padding:12px 20px;text-decoration:none}#healthspan-club h2{font-size:clamp(24px,4vw,42px);line-height:1.4}#healthspan-club img{max-width:100%;height:auto}</style><p>Weston Life · 抗衰老俱乐部 · 第三期</p><h2>如何活到100岁？</h2><p>12月6日最新整理 · 来自哈佛大学公共卫生学院营养系主任 Frank B. Hu 教授的长寿科学启示</p><a href="/longevity-20261206.html" aria-label="阅读全文：如何活到100岁"><img src="/antiaging-issue03-20261206.png" alt="抗衰老第三期：如何活到100岁？健康习惯、地中海饮食、橄榄油、咖啡和抗衰老金字塔" loading="lazy"></a><p>蔡皓总结 · 余宏报道转发 · 巧克力豆子整理 · 12月5日</p><footer style="display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;border-top:1px solid #cdbdac;padding:16px 0"><div><img style="width:60px" src="/healthspan03-yu.jpg"><br>本期嘉宾<br>余宏</div><a class="hs-read" href="/longevity-20261206.html">阅读全文</a><div><img style="width:60px" src="/healthspan03-coco.jpg"><br>撰文<br>可可豆子</div></footer><nav>历史文章：<a href="/weston-healthspan-history.html">第一期</a> · <a href="/weston-healthspan.html#article">第二期</a></nav>`;news.insertAdjacentElement('afterend',s);const old=news.querySelector('.wl-editorial');if(old)old.remove();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();})();

/* Weston Life 2026-12-03: load newest independent editorial AFTER preserving the previous club feature.
   Does not touch news sources, older opinions, click counter, or storage. */
(function(){'use strict';
 if(document.getElementById('coco-quantum-js-loader'))return;
 var s=document.createElement('script');s.id='coco-quantum-js-loader';s.src='/coco-quantum-home.js';
 document.head.appendChild(s);
})();

/* 2026-12-05: Add independent latest commentary.
   Original healthspan / quantum loaders ABOVE are unchanged. No counter access. */
(function(){'use strict';
 if(document.getElementById('coco-liang-js-loader-20261205'))return;
 var s=document.createElement('script');s.id='coco-liang-js-loader-20261205';
 s.src='/coco-liang-20261205-home.js?v=20261205';
 document.head.appendChild(s);
})();
