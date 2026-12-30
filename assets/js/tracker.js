/* ===== تسجيل التقدم (بيشتغل بس لو المستخدم مسجل دخول) ===== */
(function () {
  if (!window.NTU) return;
  var p = new URLSearchParams(location.search);
  var s = p.get('s'), l = p.get('l');
  var page = (location.pathname.split('/').pop() || '').toLowerCase();

  NTU.auth.onAuthStateChanged(function (u) {
    if (!u) return;
    NTU.touch();
    if (page === 'lesson.html' && s && l) NTU.lessonOpened(s, l);
  });

  /* كويز: بيظهر ملخص فيه "N صح من M" — أو الامتحان: "N / M" */
  function readScore() {
    var scoreCard = document.querySelector('.q-card.score .big');
    if (scoreCard) {
      var txt = (scoreCard.textContent || '').trim();
      var m = txt.match(/(\d+)\s*%/);
      if (m) return { pct: parseInt(m[1], 10), raw: txt };
    }
    var examSum = document.querySelector('.exam-sum .big');
    if (examSum) {
      var t = (examSum.textContent || '').trim();
      var mm = t.match(/(\d+)\s*\/\s*(\d+)/);
      if (mm) return { score: parseInt(mm[1], 10), total: parseInt(mm[2], 10) };
    }
    return null;
  }

  function readSummaryText() {
    var el = document.querySelector('.q-card.score p');
    if (!el) return null;
    var m = (el.textContent || '').match(/(\d+)\s*صح\s*من\s*(\d+)/);
    if (m) return { score: parseInt(m[1], 10), total: parseInt(m[2], 10) };
    return null;
  }

  var lastSent = '';
  function maybeSend() {
    var u = NTU.auth.currentUser;
    if (!u) return;
    var sig = document.body.innerText.length; // cheap change detector
    var res = readSummaryText();
    if (!res) {
      var sc = readScore();
      if (sc && sc.score !== undefined) res = sc;
    }
    if (!res || !res.total) return;
    var key = page + '|' + res.score + '/' + res.total;
    if (key === lastSent) return;
    lastSent = key;

    if (page === 'quiz.html' && s && l) NTU.quizDone(s, l, res.score, res.total);
    else if (page.indexOf('exam-') === 0) NTU.examDone(page.replace('.html', ''), res.score, res.total);
    else if (page === 'exam.html') NTU.examDone('exam-' + (s || 'general'), res.score, res.total);
  }

  var target = document.getElementById('quiz') || document.body;
  new MutationObserver(function () { setTimeout(maybeSend, 60); })
    .observe(target, { childList: true, subtree: true });
})();
