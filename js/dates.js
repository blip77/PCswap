(function () {
  var MONTHS = [
    'Leden',
    'Únor',
    'Březen',
    'Duben',
    'Květen',
    'Červen',
    'Červenec',
    'Srpen',
    'Září',
    'Říjen',
    'Listopad',
    'Prosinec',
  ]
  var WEEKDAYS = ['neděle', 'pondělí', 'úterý', 'středa', 'čtvrtek', 'pátek', 'sobota']
  var WEEKDAYS_SHORT = ['Ne', 'Po', 'Út', 'St', 'Čt', 'Pá', 'So']

  var now = new Date()
  now.setHours(12, 0, 0, 0)

  function pad(n) {
    return String(n).padStart(2, '0')
  }

  function addDays(date, days) {
    var next = new Date(date)
    next.setDate(next.getDate() + days)
    return next
  }

  function sameDay(a, b) {
    return (
      a.getFullYear() === b.getFullYear() &&
      a.getMonth() === b.getMonth() &&
      a.getDate() === b.getDate()
    )
  }

  function formatDot(date) {
    return date.getDate() + '. ' + (date.getMonth() + 1) + '. ' + date.getFullYear()
  }

  function formatShort(date) {
    return date.getDate() + '. ' + (date.getMonth() + 1) + '.'
  }

  function mondayOf(date) {
    var d = new Date(date)
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7))
    return d
  }

  function selectedWorkday(date) {
    var d = new Date(date)
    if (d.getDay() === 6) return addDays(d, 2)
    if (d.getDay() === 0) return addDays(d, 1)
    return d
  }

  var selected = selectedWorkday(now)
  var weekStart = mondayOf(now)

  document.querySelectorAll('[data-live="year"]').forEach(function (el) {
    el.textContent = String(now.getFullYear())
  })

  document.querySelectorAll('[data-live="date"]').forEach(function (el) {
    el.textContent = formatDot(addDays(now, Number(el.getAttribute('data-days') || '0')))
  })

  document.querySelectorAll('[data-live="selected-date"]').forEach(function (el) {
    var prefix = el.getAttribute('data-prefix') || ''
    var suffix = el.getAttribute('data-suffix') || ''
    el.textContent = prefix + formatDot(selected) + suffix
  })

  document.querySelectorAll('[data-live="selected-slot"]').forEach(function (el) {
    el.textContent = 'Volné sloty · ' + WEEKDAYS[selected.getDay()] + ' ' + formatShort(selected)
  })

  document.querySelectorAll('[data-live="booking-sum"]').forEach(function (el) {
    el.innerHTML = '890&nbsp;Kč · ' + formatShort(selected) + ' 10:00'
  })

  document.querySelectorAll('[data-live="month-title"]').forEach(function (el) {
    el.textContent = (el.getAttribute('data-prefix') || '') + MONTHS[now.getMonth()] + ' ' + now.getFullYear()
  })

  document.querySelectorAll('[data-live="updated"]').forEach(function (el) {
    var stamp = new Date()
    el.textContent = 'Aktualizováno dnes ' + pad(stamp.getHours()) + ':' + pad(stamp.getMinutes())
  })

  document.querySelectorAll('[data-live="shift-range"]').forEach(function (el) {
    var fri = addDays(weekStart, 4)
    var range =
      weekStart.getMonth() === fri.getMonth()
        ? weekStart.getDate() + '.–' + fri.getDate() + '. ' + (fri.getMonth() + 1) + '. ' + fri.getFullYear()
        : weekStart.getDate() +
          '. ' +
          (weekStart.getMonth() + 1) +
          '.–' +
          fri.getDate() +
          '. ' +
          (fri.getMonth() + 1) +
          '. ' +
          fri.getFullYear()
    el.textContent = 'Rozvrh směn · ' + range
  })

  document.querySelectorAll('[data-live="shift-day"]').forEach(function (el) {
    var day = addDays(weekStart, Number(el.getAttribute('data-offset') || '0'))
    el.textContent = WEEKDAYS_SHORT[day.getDay()] + ' ' + day.getDate() + '.'
  })

  var grid = document.querySelector('[data-live="calendar-grid"]')
  if (grid) {
    var labels = Array.prototype.slice.call(grid.querySelectorAll('.cal-label'))
    grid.textContent = ''
    labels.forEach(function (label) {
      grid.appendChild(label)
    })

    var year = now.getFullYear()
    var month = now.getMonth()
    var start = mondayOf(new Date(year, month, 1))
    var busyA = addDays(selected, 1)
    var busyB = addDays(selected, 4)

    for (var i = 0; i < 42; i++) {
      var day = addDays(start, i)
      if (i >= 7 && day.getMonth() !== month && day.getDay() === 1) break

      var cell = document.createElement('div')
      cell.className = 'cal-day'
      cell.textContent = String(day.getDate())

      var isWeekend = day.getDay() === 0 || day.getDay() === 6
      var otherMonth = day.getMonth() !== month

      if (otherMonth || isWeekend) {
        cell.classList.add('muted')
      } else if (sameDay(day, selected)) {
        cell.classList.add('available', 'selected')
      } else if (sameDay(day, busyA) || sameDay(day, busyB)) {
        cell.classList.add('busy')
      } else {
        cell.classList.add('available')
      }

      grid.appendChild(cell)
    }
  }
})()
