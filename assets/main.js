/* 个人主页2 · 交互脚本
   - 滚动渐显 (IntersectionObserver)
   - 相册灯箱 (点击放大)
   - 图片淡入 (lazy load)
   - 当前页导航高亮
   - 页脚年份
   纯原生 JS，零依赖。 */
(function () {
  'use strict';

  /* 1) 滚动渐显 */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* 2) 图片懒加载淡入 */
  var imgs = document.querySelectorAll('.album-card img');
  imgs.forEach(function (img) {
    if (img.complete) { img.classList.add('loaded'); }
    else {
      img.addEventListener('load', function () { img.classList.add('loaded'); });
      img.addEventListener('error', function () { img.classList.add('loaded'); });
    }
  });

  /* 3) 相册灯箱 */
  var lb = document.getElementById('lightbox');
  if (lb) {
    var lbImg = lb.querySelector('img');
    var lbClose = lb.querySelector('.lightbox__close');
    function open(src, alt) { lbImg.src = src; lbImg.alt = alt || ''; lb.classList.add('open'); document.body.style.overflow = 'hidden'; }
    function close() { lb.classList.remove('open'); lbImg.src = ''; document.body.style.overflow = ''; }
    document.querySelectorAll('.album-card img').forEach(function (img) {
      img.addEventListener('click', function () { open(img.currentSrc || img.src, img.alt); });
    });
    lbClose.addEventListener('click', close);
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  /* 4) 当前页导航高亮 */
  var path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__links a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) a.classList.add('active');
  });

  /* 5) 页脚年份 */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
