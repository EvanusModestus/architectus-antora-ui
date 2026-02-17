/**
 * Domus Digitalis Enterprise UI
 * Theme Toggle, Focus Mode, and Code Block Enhancements
 */

;(function () {
  'use strict'

  // Cookie helpers
  function getCookie (name) {
    var match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'))
    return match ? match[2] : null
  }

  function setCookie (name, value) {
    document.cookie = name + '=' + value + ';path=/;max-age=31536000;SameSite=Lax'
  }

  // ==========================================================================
  // Theme Toggle
  // ==========================================================================
  var themes = ['dark', 'catppuccin', 'light']

  var themeIcons = {
    dark: '<svg width="16" height="16" viewBox="0 0 24 24" fill="#a6adc8"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    catppuccin: '<svg width="16" height="16" viewBox="0 0 24 24" fill="#f9e2af"><circle cx="12" cy="12" r="10"/><circle cx="8" cy="10" r="1.5" fill="#1e1e2e"/><circle cx="16" cy="10" r="1.5" fill="#1e1e2e"/><ellipse cx="12" cy="14" rx="2" ry="1" fill="#1e1e2e"/></svg>',
    light: '<svg width="16" height="16" viewBox="0 0 24 24" fill="#f59e0b" stroke="#f59e0b"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3" stroke-width="2"/><line x1="12" y1="21" x2="12" y2="23" stroke-width="2"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" stroke-width="2"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" stroke-width="2"/><line x1="1" y1="12" x2="3" y2="12" stroke-width="2"/><line x1="21" y1="12" x2="23" y2="12" stroke-width="2"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" stroke-width="2"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" stroke-width="2"/></svg>'
  }

  var themeLabels = { dark: 'Dark', catppuccin: 'Mocha', light: 'Light' }

  function createThemeToggle () {
    var toggle = document.createElement('div')
    toggle.id = 'themeToggle'
    toggle.style.cssText = 'position:fixed;bottom:24px;right:24px;background:linear-gradient(145deg,#3a3a4c,#2a2a3c);backdrop-filter:blur(12px);padding:10px 16px;border-radius:10px;cursor:pointer;z-index:1001;display:flex;align-items:center;justify-content:center;gap:10px;box-shadow:0 4px 16px rgba(0,0,0,0.4);border:1px solid rgba(255,255,255,0.15);font-family:system-ui;width:100px;transition:all 0.2s ease;'
    toggle.innerHTML = '<span id="themeIcon" style="display:flex;align-items:center;color:#cdd6f4;"></span><span id="themeLabel" style="color:#cdd6f4;font-weight:500;font-size:13px;"></span>'
    document.body.appendChild(toggle)

    var savedTheme = getCookie('antora-theme') || 'dark'

    function applyTheme (theme) {
      document.documentElement.setAttribute('data-theme', theme)
      document.getElementById('themeIcon').innerHTML = themeIcons[theme]
      document.getElementById('themeLabel').textContent = themeLabels[theme]
      setCookie('antora-theme', theme)
    }

    applyTheme(savedTheme)

    toggle.addEventListener('click', function () {
      var current = getCookie('antora-theme') || 'dark'
      var next = themes[(themes.indexOf(current) + 1) % themes.length]
      applyTheme(next)
    })
  }

  // ==========================================================================
  // Focus Mode Toggle
  // ==========================================================================
  var focusIcons = {
    off: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    on: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="9" x2="15" y2="9"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/></svg>'
  }

  function createFocusToggle () {
    var focusToggle = document.createElement('div')
    focusToggle.id = 'focusToggle'
    focusToggle.style.cssText = 'position:fixed;bottom:24px;right:140px;background:linear-gradient(145deg,#3a3a4c,#2a2a3c);backdrop-filter:blur(12px);padding:10px 16px;border-radius:10px;cursor:pointer;z-index:1001;display:flex;align-items:center;justify-content:center;gap:10px;box-shadow:0 4px 16px rgba(0,0,0,0.4);border:1px solid rgba(255,255,255,0.15);font-family:system-ui;width:100px;transition:all 0.2s ease;'
    focusToggle.innerHTML = '<span id="focusIcon" style="display:flex;align-items:center;color:#cdd6f4;">' + focusIcons.off + '</span><span id="focusLabel" style="color:#cdd6f4;font-weight:500;font-size:13px;">Focus</span>'
    document.body.appendChild(focusToggle)

    var focusMode = getCookie('antora-focus') === 'true'

    function applyFocus (enabled) {
      document.body.classList.toggle('focus-mode', enabled)
      document.getElementById('focusIcon').innerHTML = enabled ? focusIcons.on : focusIcons.off
      document.getElementById('focusLabel').textContent = enabled ? 'Exit' : 'Focus'

      if (enabled) {
        focusToggle.style.background = 'linear-gradient(145deg,#0099dd,#0077aa)'
        focusToggle.style.boxShadow = '0 4px 16px rgba(0,119,182,0.5)'
        focusToggle.style.border = '1px solid rgba(0,180,216,0.5)'
      } else {
        focusToggle.style.background = 'linear-gradient(145deg,#3a3a4c,#2a2a3c)'
        focusToggle.style.boxShadow = '0 4px 16px rgba(0,0,0,0.4)'
        focusToggle.style.border = '1px solid rgba(255,255,255,0.15)'
      }

      setCookie('antora-focus', enabled)
    }

    applyFocus(focusMode)

    focusToggle.addEventListener('click', function () {
      focusMode = !focusMode
      applyFocus(focusMode)
    })

    // Keyboard shortcuts: Esc to exit, F to toggle
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && focusMode) {
        focusMode = false
        applyFocus(false)
      }
      if (e.key === 'f' && !e.ctrlKey && !e.metaKey && !e.altKey && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        focusMode = !focusMode
        applyFocus(focusMode)
      }
    })
  }

  // ==========================================================================
  // Code Block Enhancements (Language Badge + Copy Button)
  // ==========================================================================
  function enhanceCodeBlocks () {
    document.querySelectorAll('.listingblock .content').forEach(function (content) {
      content.style.position = 'relative'
      var pre = content.querySelector('pre')
      if (!pre) return

      var toolbar = document.createElement('div')
      toolbar.className = 'code-toolbar'
      toolbar.style.cssText = 'position:absolute;top:8px;right:8px;display:flex;align-items:center;gap:6px;z-index:10;'

      // Language badge
      var code = pre.querySelector('code')
      var lang = ''
      if (code && code.className) {
        var match = code.className.match(/language-(\w+)/)
        if (match) lang = match[1]
      }

      var skipLangs = ['none', 'text', 'plaintext', 'nohighlight', '']
      if (lang && skipLangs.indexOf(lang.toLowerCase()) === -1) {
        var badge = document.createElement('span')
        badge.className = 'lang-badge'
        badge.textContent = lang.toUpperCase()
        badge.style.cssText = 'background:linear-gradient(135deg,#313244,#45475a);color:#cdd6f4;padding:4px 10px;border-radius:4px;font-size:11px;font-weight:600;font-family:system-ui;letter-spacing:0.5px;border:1px solid #585b70;'
        toolbar.appendChild(badge)
      }

      // Copy button
      var btn = document.createElement('button')
      btn.className = 'copy-btn'
      btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>'
      btn.style.cssText = 'background:linear-gradient(135deg,#0077B6,#00B4D8);color:#fff;border:none;border-radius:4px;padding:6px 8px;cursor:pointer;font-size:12px;font-weight:600;display:flex;align-items:center;gap:4px;transition:all 0.2s;'
      toolbar.appendChild(btn)
      content.appendChild(toolbar)

      btn.addEventListener('click', function () {
        var codeEl = pre.querySelector('code') || pre
        navigator.clipboard.writeText(codeEl.textContent).then(function () {
          btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>'
          btn.style.background = 'linear-gradient(135deg,#a6e3a1,#94e2d5)'
          setTimeout(function () {
            btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>'
            btn.style.background = 'linear-gradient(135deg,#0077B6,#00B4D8)'
          }, 1500)
        })
      })
    })
  }

  // ==========================================================================
  // Initialize on DOM ready
  // ==========================================================================
  function init () {
    createThemeToggle()
    createFocusToggle()
    enhanceCodeBlocks()
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
  } else {
    init()
  }
})()
