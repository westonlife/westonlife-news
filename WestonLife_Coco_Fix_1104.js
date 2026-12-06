/* Issue 03: scoped homepage feature only. Original healthspan integration preserved. */
(function(){'use strict';
function install(){const news=document.getElementById('wl-auto');if(!news||document.getElementById('healthspan-club'))return;
const s=document.createElement('section');s.id='healthspan-club';s.lang='zh-CN';s.innerHTML=`<style>#healthspan-club{max-width:1050px;margin:40px auto;background:#faf7f1;color:#2c211f;border-top:5px solid #6b2539;text-align:center;padding:24px;box-sizing:border-box}#healthspan-club a{color:#682037}#healthspan-club .hs-read{display:inline-block;background:#652337;color:white;padding:12px 20px;text-decoration:none}#healthspan-club h2{font-size:clamp(24px,4vw,42px);line-height:1.4}#healthspan-club img{max-width:100%;height:auto}</style><p>Weston Life · 抗衰老俱乐部 · 第三期</p><h2>从脑健康到健康寿命<br>以做药的严谨对待抗衰老</h2><p>12月3日清晨 · 余宏在 Weston 提供脑部抗衰与认知功能保护的解读</p><a href="/weston-healthspan-issue03.html"><img src="/healthspan03-cover.jpg" alt="第三期封面"></a><p>从细胞代谢到脑健康，探索健康寿命与循证医学。</p><footer style="display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;border-top:1px solid #cdbdac;padding:16px 0"><div><img style="width:60px" src="/healthspan03-yu.jpg"><br>本期嘉宾<br>余宏</div><a class="hs-read" href="/weston-healthspan-issue03.html">阅读全文</a><div><img style="width:60px" src="/healthspan03-coco.jpg"><br>撰文<br>可可豆子</div></footer><nav>历史文章：<a href="/weston-healthspan-history.html">第一期</a> · <a href="/weston-healthspan.html#article">第二期</a></nav>`;news.insertAdjacentElement('afterend',s);const old=news.querySelector('.wl-editorial');if(old)old.remove();}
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
