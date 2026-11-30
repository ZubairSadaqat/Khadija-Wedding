(function(){
  /* ===== EDIT EVENT DETAILS HERE ===== */
  var EVENTS = [
    {id:'mehndi', name:'Mehndi', day:'Saturday, 9 January 2027',  date:'20270109', venue:'Shab Deg Marquee',       map:'https://maps.app.goo.gl/SHaqCha5SUL75Qq58'},
    {id:'barat',  name:'Barat',  day:'Monday, 11 January 2027',   date:'20270111', venue:'Grand Marquee Defence', map:'https://maps.app.goo.gl/3pYHus3ifBwYsjq2A'},
    {id:'walima', name:'Walima', day:'Tuesday, 12 January 2027',  date:'20270112', venue:'Daffodils Marquee',     map:'https://maps.app.goo.gl/GyjTFqoJL555VUVH8'}
  ];
  var TIME_LABEL = '7–10 PM PKT';
  var START_UTC = 'T140000Z';   /* 7 PM Pakistan time */
  var END_UTC   = 'T170000Z';   /* 10 PM Pakistan time */
  var COUNTDOWN_TO = '2027-01-09T19:00:00+05:00';
  var MUSIC_FILE = '';          /* example: 'music.mp3' (put the file beside index.html) */

  function $(id){ return document.getElementById(id); }
  function icon(n){ return '<svg class="icon" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }

  /* Event cards */
  $('cards').innerHTML = EVENTS.map(function(e,i){
    return '<article class="card reveal ' + e.id + '" id="' + e.id + '">' +
      '<svg class="corner" viewBox="0 0 370 345" aria-hidden="true"><use href="#spray"/></svg>' +
      '<p class="eyebrow">0' + (i+1) + ' / The ' + e.name + '</p><h3>' + e.name + '</h3>' +
      '<ul><li>' + icon('cal') + e.day + '</li><li>' + icon('clock') + TIME_LABEL + '</li><li>' + icon('pin') + e.venue + '</li></ul>' +
      '<div class="actions"><a class="btn solid" href="' + e.map + '" target="_blank" rel="noopener">Get Directions</a>' +
      '<button class="btn" type="button" data-cal="' + i + '">Add to Calendar</button></div></article>';
  }).join('');

  /* Popup */
  var popup = $('popup'), list = $('popupList');
  function showPopup(title, items){
    $('popupTitle').textContent = title;
    list.innerHTML = '';
    items.forEach(function(it){
      var a = document.createElement('a');
      a.className = 'btn';
      a.textContent = it.label;
      a.href = it.href;
      if (it.download) a.download = it.download; else { a.target = '_blank'; a.rel = 'noopener'; }
      a.addEventListener('click', function(){ setTimeout(closePopup, 150); });
      list.appendChild(a);
    });
    if (popup.showModal) popup.showModal(); else popup.setAttribute('open','');
  }
  function closePopup(){ if (popup.close) popup.close(); else popup.removeAttribute('open'); }
  $('popupClose').addEventListener('click', closePopup);
  popup.addEventListener('click', function(ev){ if (ev.target === popup) closePopup(); });

  $('dirBtn').addEventListener('click', function(){
    showPopup('Get Directions', EVENTS.map(function(e){ return {label: e.name + ' · ' + e.venue, href: e.map}; }));
  });

  /* Add to calendar: Google Calendar or .ics file (iPhone / Outlook) */
  $('cards').addEventListener('click', function(ev){
    var b = ev.target.closest('[data-cal]');
    if (!b) return;
    var e = EVENTS[b.getAttribute('data-cal')];
    var title = e.name + ': Khadija & Kaleem';
    var start = e.date + START_UTC, end = e.date + END_UTC;
    var google = 'https://calendar.google.com/calendar/render?action=TEMPLATE' +
      '&text=' + encodeURIComponent(title) + '&dates=' + start + '/' + end +
      '&location=' + encodeURIComponent(e.venue) + '&details=' + encodeURIComponent('Directions: ' + e.map);
    var ics = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Wedding Invitation//EN','BEGIN:VEVENT',
      'UID:' + e.id + '-' + e.date + '@wedding-invitation','DTSTAMP:20261130T000000Z',
      'DTSTART:' + start,'DTEND:' + end,'SUMMARY:' + title,'LOCATION:' + e.venue,
      'DESCRIPTION:Directions: ' + e.map,'END:VEVENT','END:VCALENDAR'].join('\r\n');
    showPopup('Add to Calendar', [
      {label:'Google Calendar', href:google},
      {label:'iPhone / Outlook', href:'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics), download:e.id + '.ics'}
    ]);
  });

  /* Open invitation */
  $('openBtn').addEventListener('click', function(){ $('invitation').scrollIntoView(); });

  /* Countdown */
  var target = new Date(COUNTDOWN_TO).getTime(), tick;
  function pad(n){ return String(n).padStart(2,'0'); }
  function update(){
    var left = target - Date.now();
    if (left <= 0){
      $('timer').hidden = true; $('timer').style.display = 'none';
      $('celebrate').hidden = false;
      $('countTitle').textContent = 'Let’s Celebrate';
      clearInterval(tick); return;
    }
    var s = Math.floor(left / 1000);
    $('d').textContent = pad(Math.floor(s / 86400));
    $('h').textContent = pad(Math.floor(s / 3600) % 24);
    $('m').textContent = pad(Math.floor(s / 60) % 60);
    $('s').textContent = pad(s % 60);
  }
  tick = setInterval(update, 1000); update();

  /* Scroll animation */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window){
    document.documentElement.classList.add('js');
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting){ en.target.classList.add('show'); io.unobserve(en.target); }
      });
    }, {threshold:0.12});
    items.forEach(function(el){ io.observe(el); });
  }

  /* Music (off by default) */
  if (MUSIC_FILE){
    var audio = new Audio(MUSIC_FILE), mb = $('musicBtn');
    audio.loop = true; audio.preload = 'none'; mb.hidden = false;
    mb.addEventListener('click', function(){ if (audio.paused) audio.play().catch(function(){}); else audio.pause(); });
    audio.addEventListener('play',  function(){ mb.setAttribute('aria-pressed','true'); });
    audio.addEventListener('pause', function(){ mb.setAttribute('aria-pressed','false'); });
  }
})();
