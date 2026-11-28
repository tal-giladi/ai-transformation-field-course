/* Site-only conveniences for the docsify site: an interactive quiz built from each page's
 * *.quiz.yaml, "mark lesson complete", sidebar ticks and a progress/resume box on the home page.
 * Progress is stored in this browser only (localStorage).
 * Content files stay plain markdown/YAML and never depend on this file, so the Academy import
 * is unaffected: it reads the .quiz.yaml files itself. Adapted from the ai-native-org course. */
(function () {
  var KEY = 'ai-transformation-field-progress-v1';
  var LESSON = /lessons\/module-\d\d\/lesson-\d\d\.md$/;
  var MODULE_QUIZ = /assessments\/module-\d\d-quiz\.md$/;

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || { done: {}, quiz: {}, last: null }; }
    catch (e) { return { done: {}, quiz: {}, last: null }; }
  }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function routeOf(file) { return '#/' + file.replace(/\.md$/, ''); }

  function renderQuiz(container, questions, quizId) {
    var wrap = document.createElement('section');
    wrap.className = 'quiz';
    wrap.innerHTML = '<h2 id="check-yourself">' + (MODULE_QUIZ.test(quizId) ? 'Questions' : 'Check yourself') + '</h2>';
    questions.forEach(function (q, qi) {
      var div = document.createElement('div');
      div.className = 'quiz-q';
      var name = quizId + '-' + q.id;
      div.innerHTML = '<p class="quiz-stem"><strong>' + (qi + 1) + '.</strong> ' + esc(q.question) + '</p>' +
        q.options.map(function (o, oi) {
          return '<label class="quiz-opt"><input type="radio" name="' + esc(name) + '" value="' + oi + '"> ' + esc(o) + '</label>';
        }).join('') + '<div class="quiz-expl" hidden></div>';
      wrap.appendChild(div);
    });
    var btn = document.createElement('button');
    btn.className = 'quiz-submit';
    btn.textContent = 'Submit answers';
    var result = document.createElement('p');
    result.className = 'quiz-result';
    var prev = document.createElement('p');
    prev.className = 'quiz-prev';
    function showBest() {
      var best = load().quiz[quizId];
      prev.textContent = best != null ? 'Best score so far: ' + best + '%' : '';
    }
    btn.addEventListener('click', function () {
      var right = 0;
      questions.forEach(function (q, qi) {
        var div = wrap.querySelectorAll('.quiz-q')[qi];
        var picked = div.querySelector('input:checked');
        var ok = picked && +picked.value === q.correct;
        if (ok) right++;
        div.classList.remove('ok', 'bad');
        div.classList.add(ok ? 'ok' : 'bad');
        var ex = div.querySelector('.quiz-expl');
        ex.hidden = false;
        ex.innerHTML = (ok ? '✅ Correct. ' : '❌ Correct answer: <em>' + esc(q.options[q.correct]) + '</em>. ') + esc(q.explanation);
      });
      var pct = Math.round(100 * right / questions.length);
      result.textContent = right + ' / ' + questions.length + ' (' + pct + '%) — ' +
        (pct >= 70 ? 'passed' : 'below the 70% pass mark; review and try again');
      var s = load();
      s.quiz[quizId] = Math.max(s.quiz[quizId] || 0, pct);
      save(s);
      showBest();
    });
    wrap.appendChild(btn);
    wrap.appendChild(result);
    wrap.appendChild(prev);
    showBest();
    return wrap;
  }

  function doneButton(file) {
    var bar = document.createElement('div');
    bar.className = 'progress-bar';
    var b = document.createElement('button');
    b.className = 'mark-done';
    function label() { b.textContent = load().done[file] ? '✅ Completed — click to undo' : 'Mark lesson complete'; }
    b.addEventListener('click', function () {
      var st = load();
      if (st.done[file]) delete st.done[file]; else st.done[file] = new Date().toISOString().slice(0, 10);
      save(st);
      label();
      decorateSidebar();
    });
    label();
    bar.appendChild(b);
    return bar;
  }

  function sidebarLessons() {
    var out = [];
    document.querySelectorAll('.sidebar-nav a').forEach(function (a) {
      var href = (a.getAttribute('href') || '').replace(/^#\//, '').replace(/\?.*$/, '');
      if (/^lessons\/module-\d\d\/lesson-\d\d/.test(href)) out.push({ a: a, file: href.replace(/(\.md)?$/, '.md') });
    });
    return out;
  }

  function decorateSidebar() {
    var s = load();
    sidebarLessons().forEach(function (l) { l.a.classList.toggle('lesson-done', !!s.done[l.file]); });
  }

  function resumeBox(container) {
    var s = load();
    var total = sidebarLessons().length || 118;
    var n = Object.keys(s.done).length;
    var div = document.createElement('div');
    div.className = 'resume-box';
    div.innerHTML = '<p><strong>Your progress:</strong> ' + n + ' / ' + total +
      ' lessons completed (saved in this browser only).</p>' +
      (s.last ? '<p><a href="' + esc(routeOf(s.last)) + '">▶ Resume where you stopped</a></p>' : '');
    var h1 = container.querySelector('h1');
    if (h1 && h1.nextSibling) container.insertBefore(div, h1.nextSibling); else container.insertBefore(div, container.firstChild);
  }

  window.CourseShellPlugin = function (hook, vm) {
    hook.doneEach(function () {
      var section = document.querySelector('.markdown-section');
      var file = vm.route.file || '';
      if (!section) return;
      var isLesson = LESSON.test(file);
      if (isLesson) { var s = load(); s.last = file; save(s); }
      if (file === 'README.md') resumeBox(section);
      if (isLesson || MODULE_QUIZ.test(file)) {
        // Lessons: quiz goes before References. Module quizzes: before "Revisit by topic".
        var anchor = null;
        section.querySelectorAll('h2').forEach(function (h) {
          if (!anchor && /^(References|Revisit by topic)$/.test(h.textContent.trim())) anchor = h;
        });
        var place = function (el) { if (anchor) section.insertBefore(el, anchor); else section.appendChild(el); };
        fetch(file.replace(/\.md$/, '.quiz.yaml'))
          .then(function (r) { return r.ok ? r.text() : null; })
          .then(function (t) {
            var qs = t && window.jsyaml ? window.jsyaml.load(t) : null;
            if (Array.isArray(qs) && qs.length) place(renderQuiz(section, qs, file));
          })
          .catch(function () {})
          .then(function () { if (isLesson) place(doneButton(file)); });
      }
      decorateSidebar();
    });
    hook.ready(decorateSidebar);
  };
})();
