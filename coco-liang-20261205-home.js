/* Weston Life | Coco commentary update 2026-12-13
 * Replaces ONLY the existing newest commentary card created by this file.
 * No writes to index.html, counter.js, news, healthspan, archive or storage.
 * index.html already loads WestonLife_Coco_Fix_1104.js, which loads this filename.
 */
(function(){'use strict';
  var ID='coco-liang-20261205'; // preserve existing card ID for compatibility
  var STYLE_ID='wl-coco-warren-20261212-css';
  function install(){
    var news=document.getElementById('wl-auto');
    if(!news||!news.parentNode)return;
    var card=document.getElementById(ID);
    if(!card){card=document.createElement('section');card.id=ID;}
    card.className='wl-coco-warren-feature';
    card.setAttribute('aria-label','巧克力豆子时事评论：黄仁勋与沃伦议员');
    if(!document.getElementById(STYLE_ID)){
      var style=document.createElement('style');style.id=STYLE_ID;
      style.textContent=`
#${ID}{max-width:1080px;margin:24px auto 34px;padding:20px;background:#fffaf3;color:#263b3b;border:1px solid #ded0be;border-top:5px solid #9a3d3e;box-shadow:0 10px 24px #101c2210;box-sizing:border-box;font-family:Georgia,'Songti SC',serif}
#${ID} *{box-sizing:border-box}#${ID} a{text-decoration:none}
#${ID} .cw-kicker{font:700 13px Arial,sans-serif;letter-spacing:.10em;color:#803b43;margin:0 0 13px}
#${ID} .cw-title{font:700 clamp(24px,4.5vw,43px)/1.35 Georgia,'Songti SC',serif;color:#74323d;margin:13px 0 17px}
#${ID} .cw-portraits{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px;margin-bottom:15px}
#${ID} .cw-person{background:#ede5db;border-radius:9px;overflow:hidden;text-align:center;min-width:0}
#${ID} .cw-person img{width:100%;height:180px;object-fit:contain;display:block;background:#efe9e0}
#${ID} .cw-person figcaption{font:700 14px/1.4 Arial,sans-serif;padding:9px 3px;color:#293e45}
#${ID} .cw-cover{display:block}#${ID} .cw-cover img{display:block;width:100%;height:auto;border-radius:6px}
#${ID} .cw-points{padding:0 0 0 23px;line-height:1.8;font-size:16px;margin:13px 0 16px}
#${ID} .cw-action{display:inline-block;padding:12px 24px;background:#723b43;color:white!important;font:700 17px Arial,sans-serif;border-radius:5px}
#${ID} .cw-history{font:13px Arial,sans-serif;color:#703a45;margin-left:13px}
#${ID} .cw-note{font:12px/1.6 Arial,sans-serif;color:#6c6b66;margin:14px 0 0}
@media(max-width:640px){#${ID}{margin:14px 12px;padding:12px}#${ID} .cw-portraits{gap:7px}#${ID} .cw-person img{height:120px}#${ID} .cw-person figcaption{font-size:12px}#${ID} .cw-points{font-size:14px}#${ID} .cw-history{display:block;margin:12px 0}}
      `;document.head.appendChild(style);
    }
    card.innerHTML=`
      <p class="cw-kicker">WESTON LIFE · 可可豆子时事评论 · 2026年12月12日</p>
      <h2 class="cw-title">证据在哪里？作为股东的损失，沃伦议员，你来付吗？</h2>
      <div class="cw-portraits" aria-label="三张不同来源的人物肖像，非同场合影">
        <figure class="cw-person"><img src="https://s201.q4cdn.com/141608511/files/images/founders/nvidia-jensenhuang-headshots-js0400-c-w-lightened2x2.png" alt="黄仁勋，NVIDIA公司官方肖像" loading="lazy" referrerpolicy="no-referrer"><figcaption>黄仁勋</figcaption></figure>
        <figure class="cw-person"><img src="https://www.banking.senate.gov/imo/media/image/Warren_Official_Portrait.jpg" alt="伊丽莎白·沃伦，美国参议员官方肖像" loading="lazy" referrerpolicy="no-referrer"><figcaption>伊丽莎白·沃伦</figcaption></figure>
        <figure class="cw-person"><img src="/assets/coco_portrait_original.jpeg" alt="Weston Life 可可豆子原版头像" loading="lazy"><figcaption>巧克力豆子</figcaption></figure>
      </div>
      <a class="cw-cover" href="/coco_warren_nvidia_20261212.html" aria-label="打开黄仁勋与沃伦议员评论全文">
        <img src="/coco_warren_nvidia_cover.png" alt="证据在哪里？作为股东的损失，沃伦议员，你来付吗？四个评论要点" loading="lazy">
      </a>
      <ul class="cw-points">
        <li>严重指控：证据和法律依据在哪里？</li>
        <li>国会公开言论的市场影响，该如何回应？</li>
        <li>监督与公司治理，应当如何划清边界？</li>
        <li>是否对华裔企业家采取了不同标准？</li>
      </ul>
      <a class="cw-action" href="/coco_warren_nvidia_20261212.html">点击阅读完整评论 · 七个问题</a>
      <a class="cw-history" href="/coco-opinions.html">历史时事评论 →</a>
      <p class="cw-note">这是署名评论，不是法院判决。人物照片来源不同，并非三人同场合影；前两张人物肖像需联网加载。关于歧视和股东损失的讨论均为待核实的问题，不视为已证实结论。</p>`;
    // Keep the existing latest-comment slot immediately following the news section.
    if(news.nextElementSibling!==card)news.insertAdjacentElement('afterend',card);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();
