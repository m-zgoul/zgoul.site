(function () {
  var gc = document.createElement('script');
  gc.async = true;
  gc.src = 'https://gc.zgo.at/count.js';
  gc.setAttribute('data-goatcounter', 'https://zgoul.goatcounter.com/count');
  document.body.appendChild(gc);

  var key = document.body.getAttribute('data-course');
  var c = (window.COURSES || {})[key];
  var root = document.getElementById('course');
  if (!c) { root.innerHTML = '<p>Course not found.</p>'; return; }

  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (m) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]; }); }

  document.title = c.title + ' | Dr. Moudar Zgoul';
  document.getElementById('c-title').textContent = c.title;
  document.getElementById('c-code').textContent = c.code ? 'Course ' + c.code + ' · The University of Jordan' : 'The University of Jordan';
  document.getElementById('c-summary').textContent = c.summary;

  var list = c.resources || [];
  document.getElementById('c-count').textContent = list.length + (list.length === 1 ? ' resource' : ' resources');

  if (!list.length) { root.innerHTML = '<p class="empty">Resources will be posted here during the semester.</p>'; return; }

  var html = '', current = null;
  list.forEach(function (r) {
    if (r.topic !== current) {
      if (current !== null) html += '</div>';
      current = r.topic;
      html += '<h2 class="topic">' + esc(current || 'Resources') + '</h2><div class="grid">';
    }
    html += '<a class="res" href="' + esc(r.url) + '" target="_blank" rel="noopener">' +
      '<span class="type">' + esc(r.type || 'Resource') + '</span>' +
      '<h3>' + esc(r.title) + '</h3>' +
      (r.desc ? '<p>' + esc(r.desc) + '</p>' : '') +
      '<span class="open">Open &rarr;</span></a>';
  });
  html += '</div>';
  root.innerHTML = html;
})();
