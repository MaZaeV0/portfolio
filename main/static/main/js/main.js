;(function () {
  /* ======= SCROLL REVEAL ======= */
  var revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var delay = parseFloat(entry.target.dataset.delay) || 0
          if (delay) {
            entry.target.style.transitionDelay = delay + 's'
          }
          entry.target.classList.add('active')
          revealObserver.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.15 }
  )

  document.querySelectorAll('.reveal-up, .reveal-right, .reveal-text').forEach(function (el) {
    revealObserver.observe(el)
  })

  /* ======= TECH WORDS HOVER ======= */
  document.querySelectorAll('.tech-word').forEach(function (el) {
    el.addEventListener('mouseenter', function () {
      var word = el.dataset.word
      var tooltip = document.createElement('span')
      tooltip.className = 'tech-tooltip'
      tooltip.textContent = word
      tooltip.style.cssText =
        'position:fixed;pointer-events:none;color:#ea80b0;font-size:13px;font-family:-apple-system,sans-serif;background:#1a1a1a;padding:4px 12px;border-radius:4px;border:1px solid #333;z-index:999;transform:translate(-50%,-100%);margin-top:-8px;transition:opacity 0.15s'
      document.body.appendChild(tooltip)
      el._tooltip = tooltip
    })

    el.addEventListener('mousemove', function (e) {
      if (el._tooltip) {
        el._tooltip.style.left = e.clientX + 'px'
        el._tooltip.style.top = e.clientY - 10 + 'px'
      }
    })

    el.addEventListener('mouseleave', function () {
      if (el._tooltip) {
        el._tooltip.remove()
        el._tooltip = null
      }
    })
  })

  /* ======= PARALLAX HERO SHAPE ======= */
  var heroShape = document.querySelector('.hero-shape')
  if (heroShape) {
    document.addEventListener('mousemove', function (e) {
      var x = (e.clientX / window.innerWidth - 0.5) * 20
      var y = (e.clientY / window.innerHeight - 0.5) * 20
      heroShape.style.transform = 'translate(-50%,-50%) translate(' + x + 'px,' + y + 'px)'
    })
  }

  /* ======= SMOOTH SCROLL ======= */
  document.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault()
      var target = document.querySelector(link.getAttribute('href'))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    })
  })

  /* ======= NAV HIGHLIGHT ON SCROLL ======= */
  var sections = document.querySelectorAll('.chapter')
  var navLinks = document.querySelectorAll('.nav-link')

  if (sections.length && navLinks.length) {
    var navObserver = new IntersectionObserver(
      function () {
        var current = ''
        sections.forEach(function (sec) {
          var top = sec.getBoundingClientRect().top
          if (top < 300) {
            current = sec.getAttribute('id') || ''
          }
        })
        navLinks.forEach(function (link) {
          link.classList.remove('active')
          if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active')
          }
        })
      },
      { threshold: 0.3 }
    )

    sections.forEach(function (s) {
      navObserver.observe(s)
    })
  }
})()
