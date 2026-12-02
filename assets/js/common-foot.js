// 各頁共用頁尾
document.addEventListener('DOMContentLoaded', function () {
  var el = document.getElementById('foot'); if (!el) return;
  var c = (window.SITE || {}).contact || {}, e = window.U ? window.U.esc : function (s) { return s; };
  el.innerHTML = '<img src="assets/img/logo-192.png" alt="協會 logo">' +
    '<div><h4>' + e(c.org) + '</h4><p>聯絡處：' + e(c.address) + '</p><p>承辦人：' + e(c.person) + '</p>' +
    '<p>電子信箱：<a href="mailto:' + e(c.email) + '">' + e(c.email) + '</a></p>' +
    '<p class="small">本會秉持「熱忱、溝通、關懷」之宗旨，以促進兒童及青少年福利、照顧弱勢學生為工作目標。<br>網站照片均為歷年捐贈儀式紀錄，不刊登受贈學生個人資料。</p></div>' +
    '<div><p><a href="index.html#donate">我要捐款</a></p><p><a href="report.html">匯款回報</a></p><p><a href="history.html">歷年足跡</a></p><p><a href="donors.html">芳名錄</a></p><p><a href="report.html#privacy">個資告知</a></p></div>';
});
