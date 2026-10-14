// ROCIs Apps site behaviour.
// Security notes: no inline handlers, no globals, and no innerHTML with dynamic
// data — all user-visible text is written with textContent / createElement.

export function initSite() {
  const $ = <T extends HTMLElement = HTMLElement>(sel: string, root: ParentNode = document) =>
    root.querySelector<T>(sel);
  const $$ = <T extends HTMLElement = HTMLElement>(sel: string, root: ParentNode = document) =>
    Array.from(root.querySelectorAll<T>(sel));
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const storage = {
    get(key: string): string | null {
      try {
        return localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    set(key: string, value: string): void {
      try {
        localStorage.setItem(key, value);
      } catch {
        /* storage blocked */
      }
    },
  };

  // --- Theme ---------------------------------------------------------------
  const THEMES = ['light', 'dark', 'amoled'];
  const THEME_NAMES: Record<string, string> = { light: 'Light', dark: 'Dark', amoled: 'AMOLED black' };
  const themeToggle = $('#theme-toggle');

  const getSavedTheme = () => {
    const saved = storage.get('theme');
    if (saved && THEMES.includes(saved)) return saved;
    const t = root.getAttribute('data-theme') || 'dark';
    return THEMES.includes(t) ? t : 'dark';
  };

  const currentTheme = () => {
    const t = root.getAttribute('data-theme') || getSavedTheme();
    return THEMES.includes(t) ? t : 'dark';
  };

  const labelThemeToggle = () => {
    if (!themeToggle) return;
    const t = currentTheme();
    const next = THEMES[(THEMES.indexOf(t) + 1) % THEMES.length];
    themeToggle.setAttribute('aria-label', `Theme: ${THEME_NAMES[t]}. Switch to ${THEME_NAMES[next]}`);
    themeToggle.title = `Theme: ${THEME_NAMES[t]}`;
  };

  // Ensure root data-theme is synchronized on every initSite
  const activeTheme = getSavedTheme();
  root.setAttribute('data-theme', activeTheme);

  // --- App simulator (declared early so the theme toggle can sync it) ------
  const simScreen = $('#sim-screen');
  const swatches = $$<HTMLButtonElement>('.swatch[data-sim-theme]');
  let simThemePinned = false;

  const setSimTheme = (theme: string) => {
    if (!simScreen || !THEMES.includes(theme)) return;
    simScreen.setAttribute('data-theme', theme);
    swatches.forEach((s) => s.setAttribute('aria-pressed', String(s.dataset.simTheme === theme)));
  };

  if (themeToggle) {
    labelThemeToggle();
    // Avoid double attaching if re-run
    themeToggle.onclick = () => {
      const next = THEMES[(THEMES.indexOf(currentTheme()) + 1) % THEMES.length];
      root.setAttribute('data-theme', next);
      storage.set('theme', next);
      labelThemeToggle();
      if (!simThemePinned) setSimTheme(next);
    };
  }

  setSimTheme(currentTheme());
  swatches.forEach((s) => {
    s.onclick = () => {
      simThemePinned = true;
      if (s.dataset.simTheme) setSimTheme(s.dataset.simTheme);
    };
  });

  const simTasks = $('#sim-tasks');
  const ring = document.querySelector<SVGCircleElement>('.ring-value');
  const simPercent = $('#sim-percent');
  const simDone = $('#sim-done');
  const simLeft = $('#sim-left');
  const circumference = ring ? 2 * Math.PI * ring.r.baseVal.value : 0;

  const updateSimulator = () => {
    if (!simTasks) return;
    const items = $$<HTMLButtonElement>('.check-row', simTasks);
    const done = items.filter((b) => b.getAttribute('aria-pressed') === 'true').length;
    const pct = items.length ? Math.round((done / items.length) * 100) : 0;
    if (simDone) simDone.textContent = String(done);
    if (simLeft) simLeft.textContent = String(items.length - done);
    if (simPercent) simPercent.textContent = String(pct);
    if (ring) {
      ring.style.strokeDasharray = `${circumference}`;
      ring.style.strokeDashoffset = `${circumference - (pct / 100) * circumference}`;
    }
  };

  const toggleCheck = (btn: HTMLElement) => {
    btn.setAttribute('aria-pressed', String(btn.getAttribute('aria-pressed') !== 'true'));
  };

  if (simTasks) {
    simTasks.onclick = (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('.check-row');
      if (!btn) return;
      toggleCheck(btn);
      updateSimulator();
    };
    updateSimulator();
  }

  // --- Mobile navigation ---------------------------------------------------
  const navToggle = $('#nav-toggle');
  const navLinks = $('#nav-links');

  const setNav = (open: boolean) => {
    if (!navToggle || !navLinks) return;
    navLinks.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };

  if (navToggle && navLinks) {
    navToggle.onclick = () => setNav(navToggle.getAttribute('aria-expanded') !== 'true');
    navLinks.onclick = (e) => {
      if ((e.target as HTMLElement).closest('a')) setNav(false);
    };
    document.onkeydown = (e) => {
      if (e.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        setNav(false);
        navToggle.focus();
      }
    };
  }

  // --- Screenshot gallery: tabs ---------------------------------------------
  const tabs = $$<HTMLButtonElement>('[role="tab"][data-app]');

  const selectTab = (tab: HTMLButtonElement, focus = false) => {
    tabs.forEach((t) => {
      const selected = t === tab;
      t.setAttribute('aria-selected', String(selected));
      t.tabIndex = selected ? 0 : -1;
      const controlsId = t.getAttribute('aria-controls');
      if (controlsId) {
        const panel = document.getElementById(controlsId);
        if (panel) panel.hidden = !selected;
      }
    });
    if (focus) tab.focus();
  };

  tabs.forEach((tab, i) => {
    tab.onclick = () => selectTab(tab);
    tab.onkeydown = (e) => {
      let next: HTMLButtonElement | null = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) {
        e.preventDefault();
        selectTab(next, true);
      }
    };
  });

  $$<HTMLButtonElement>('[data-show-gallery]').forEach((btn) => {
    btn.onclick = () => {
      const tab = tabs.find((t) => t.dataset.app === btn.dataset.showGallery);
      if (tab) selectTab(tab);
      const section = $('#screenshots');
      if (section) section.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    };
  });

  // --- Screenshot gallery: lightbox (native <dialog>) ------------------------
  const lightbox = document.querySelector<HTMLDialogElement>('#lightbox');
  const lbImg = document.querySelector<HTMLImageElement>('#lb-img');
  const lbTitle = $('#lb-title');
  const lbDesc = $('#lb-desc');
  const lbCount = $('#lb-count');
  let lbItems: HTMLElement[] = [];
  let lbIndex = 0;

  const showShot = (index: number) => {
    if (!lbItems.length || !lbImg) return;
    lbIndex = (index + lbItems.length) % lbItems.length;
    const shot = lbItems[lbIndex];
    const img = shot.querySelector<HTMLImageElement>('img');
    if (!img) return;
    lbImg.src = shot.dataset.full || img.currentSrc || img.src;
    lbImg.alt = img.alt;
    if (lbTitle) lbTitle.textContent = shot.querySelector('.shot-caption strong')?.textContent || '';
    if (lbDesc) lbDesc.textContent = shot.querySelector('.shot-caption span')?.textContent || '';
    if (lbCount) lbCount.textContent = `${lbIndex + 1} / ${lbItems.length}`;
  };

  if (lightbox && typeof lightbox.showModal === 'function') {
    $$('.shot').forEach((shot) => {
      shot.onclick = () => {
        lbItems = $$('.shot', shot.closest('[role="tabpanel"]') || document);
        showShot(lbItems.indexOf(shot));
        lightbox.showModal();
      };
    });

    const lbClose = $('#lb-close');
    if (lbClose) lbClose.onclick = () => lightbox.close();
    const lbPrev = $('#lb-prev');
    if (lbPrev) lbPrev.onclick = () => showShot(lbIndex - 1);
    const lbNext = $('#lb-next');
    if (lbNext) lbNext.onclick = () => showShot(lbIndex + 1);

    lightbox.onclick = (e) => {
      if (e.target === lightbox) lightbox.close();
    };
    lightbox.onkeydown = (e) => {
      if (e.key === 'ArrowLeft') showShot(lbIndex - 1);
      else if (e.key === 'ArrowRight') showShot(lbIndex + 1);
    };
  }

  // --- Contact: copy email ---------------------------------------------------
  const copyBtn = document.querySelector<HTMLButtonElement>('#copy-email');
  const toast = $('#toast');
  let toastTimer: ReturnType<typeof setTimeout> | undefined;

  if (copyBtn) {
    copyBtn.onclick = async () => {
      const email = copyBtn.dataset.email || '';
      try {
        await navigator.clipboard.writeText(email);
        if (toast) {
          toast.classList.add('is-visible');
          clearTimeout(toastTimer);
          toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2800);
        }
      } catch {
        const address = $('.email-address');
        if (address) window.getSelection()?.selectAllChildren(address);
      }
    };
  }

  // --- Side projects: copy a command ([data-copy]) ---------------------------
  $$<HTMLButtonElement>('[data-copy]').forEach((btn) => {
    btn.onclick = async () => {
      try {
        if (btn.dataset.copy) await navigator.clipboard.writeText(btn.dataset.copy);
        if (toast) {
          const label = toast.querySelector('span');
          if (label && btn.dataset.copyDone) label.textContent = btn.dataset.copyDone;
          toast.classList.add('is-visible');
          clearTimeout(toastTimer);
          toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2800);
        }
      } catch {
        const cmd = btn.closest('.run-block')?.querySelector('.run-cmd');
        if (cmd) window.getSelection()?.selectAllChildren(cmd);
      }
    };
  });

  // --- Platform-aware hero CTAs ---------------------------------------------
  const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.rocisapps.tasks';
  const WEB_URL = 'https://tasks.rocisapps.com';
  const ctaPrimary = document.querySelector<HTMLAnchorElement>('#cta-primary');
  const ctaSecondary = document.querySelector<HTMLAnchorElement>('#cta-secondary');

  if (ctaPrimary && ctaSecondary && /Android/i.test(navigator.userAgent)) {
    ctaPrimary.href = PLAY_URL;
    const lbl1 = ctaPrimary.querySelector('.cta-label');
    if (lbl1) lbl1.textContent = 'Get it on Google Play';
    ctaSecondary.href = WEB_URL;
    const lbl2 = ctaSecondary.querySelector('.cta-label');
    if (lbl2) lbl2.textContent = 'Open the web app';
  }

  // --- Interactive demo: plain-language task parsing -------------------------
  const MAX_INPUT = 120;
  const demoInput = document.querySelector<HTMLInputElement>('#demo-input');
  const demoTitle = $('#demo-title');
  const demoDue = $('#demo-due');
  const demoSubtasks = $('#demo-subtasks');
  const demoCta = document.querySelector<HTMLAnchorElement>('#demo-cta');
  const chips = $$<HTMLButtonElement>('.chip[data-sample]');
  const checkIcon = document.querySelector<HTMLTemplateElement>('#tpl-check');

  const WEEKDAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

  const SUBTASKS = [
    { match: /\b(essay|paper|thesis|article)\b/, steps: [
      'Pick a thesis and gather sources',
      'Outline sections and topic sentences',
      'Write the full first draft',
      'Check citations, proofread and submit'
    ] },
    { match: /\b(lab|report|experiment)\b/, steps: [
      'Tabulate raw data and compute errors',
      'Plot figures and fit lines',
      'Write method, results and discussion',
      'Format appendix and submit'
    ] },
    { match: /\b(exam|midterm|final|quiz|test)\b/, steps: [
      'Summarise lecture slides and readings',
      'Do two past papers under time',
      'Build a one-page formula sheet',
      'Final active-recall review'
    ] },
    { match: /\b(problem set|pset|homework|math|algebra|calculus|physics)\b/, steps: [
      'Solve the theory questions',
      'Work through the applied problems',
      'Check answers against the solutions guide',
      'Scan pages into one PDF and submit'
    ] },
    { match: /\b(presentation|slides|talk)\b/, steps: [
      'Draft the storyline and key message',
      'Build the slides',
      'Rehearse twice with a timer',
      'Export and upload the final deck'
    ] }
  ];
  const DEFAULT_STEPS = [
    'Read the brief and grading rubric',
    'Split the work into milestones',
    'Finish a first draft',
    'Polish and hand in'
  ];

  const parseTask = (input: string) => {
    const raw = String(input || '').slice(0, MAX_INPUT).trim();
    if (!raw) return { title: 'Untitled task', due: 'Today, 11:59 PM', steps: DEFAULT_STEPS };

    let title = raw;
    let day = 'Tomorrow';
    let time = '11:59 PM';

    const timeMatch = raw.match(/\b(?:at\s+)?((?:1[0-2]|0?[1-9])(?::[0-5]\d)?\s*(?:am|pm)|(?:[01]?\d|2[0-3]):[0-5]\d)\b/i);
    if (timeMatch) {
      time = timeMatch[1].toUpperCase().replace(/\s+/g, '');
      if (/[AP]M$/.test(time)) {
        time = time.replace(/^(\d{1,2})(?::(\d{2}))?([AP]M)$/, (_, h, mm, ap) => `${h}:${mm || '00'} ${ap}`);
      }
      title = title.replace(timeMatch[0], ' ');
    }

    const dayPatterns: [RegExp, string][] = [
      [/\btoday\b/i, 'Today'],
      [/\btonight\b/i, 'Tonight'],
      [/\btomorrow\b/i, 'Tomorrow'],
      [/\bnext\s+week\b/i, 'Next week']
    ];
    WEEKDAYS.forEach((d) => {
      dayPatterns.push([new RegExp(`\\bnext\\s+${d}\\b`, 'i'), `Next ${cap(d)}`]);
      dayPatterns.push([new RegExp(`\\b(?:on\\s+)?${d}\\b`, 'i'), cap(d)]);
    });
    for (const [re, label] of dayPatterns) {
      if (re.test(title)) {
        day = label;
        title = title.replace(re, ' ');
        break;
      }
    }

    title = title
      .replace(/\s{2,}/g, ' ')
      .replace(/\b(at|on|due|by|for)\s*$/i, '')
      .trim();
    if (!title) title = raw;

    const lower = raw.toLowerCase();
    const found = SUBTASKS.find((s) => s.match.test(lower));
    return { title: cap(title), due: `${day}, ${time}`, steps: found ? found.steps : DEFAULT_STEPS };
  };

  const renderDemo = (task: { title: string; due: string; steps: string[] }) => {
    if (demoTitle) demoTitle.textContent = task.title;
    if (demoDue) demoDue.textContent = task.due;

    if (demoSubtasks) {
      const items = task.steps.map((step) => {
        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'check-row';
        btn.setAttribute('aria-pressed', 'false');
        const box = document.createElement('span');
        box.className = 'check-box';
        box.setAttribute('aria-hidden', 'true');
        if (checkIcon) box.appendChild(checkIcon.content.cloneNode(true));
        const label = document.createElement('span');
        label.className = 'check-label';
        label.textContent = step;
        btn.append(box, label);
        li.appendChild(btn);
        return li;
      });
      demoSubtasks.replaceChildren(...items);
    }

    if (demoCta) {
      const params = new URLSearchParams({
        intent: 'academic_plan',
        draftTitle: task.title.slice(0, MAX_INPUT),
        draftDue: task.due,
        draftSubtasks: task.steps.join('||')
      });
      demoCta.href = `${WEB_URL}/?${params.toString()}`;
    }
  };

  if (demoInput) {
    demoInput.oninput = () => {
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.sample === demoInput.value)));
      renderDemo(parseTask(demoInput.value));
    };

    chips.forEach((chip) => {
      chip.onclick = () => {
        if (chip.dataset.sample) {
          demoInput.value = chip.dataset.sample;
          chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
          renderDemo(parseTask(chip.dataset.sample));
        }
      };
    });

    if (demoSubtasks) {
      demoSubtasks.onclick = (e) => {
        const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('.check-row');
        if (btn) toggleCheck(btn);
      };
    }

    renderDemo(parseTask(demoInput.value));
  }

  // --- Launch countdown ----------------------------------------------------
  const launch = $('#launch');
  if (launch && launch.dataset.launch) {
    const target = Date.parse(launch.dataset.launch);
    const label = $('#launch-label');
    const time = $('#launch-time');
    const DAY = 86400000;
    let timer = 0;

    const unit = (value: number, name: string) => {
      const span = document.createElement('span');
      span.className = 'launch-unit';
      const num = document.createElement('strong');
      num.textContent = String(value).padStart(2, '0');
      const txt = document.createElement('small');
      txt.textContent = name;
      span.append(num, txt);
      return span;
    };

    const tick = () => {
      const left = target - Date.now();
      if (!time || !label) return;
      if (left <= 0) {
        launch.classList.add('is-live');
        time.replaceChildren();
        label.textContent = left > -DAY
          ? 'Full release rolling out today on Google Play'
          : 'Now on Google Play, out of beta';
        if (left <= -DAY) clearInterval(timer);
        return;
      }
      const d = Math.floor(left / DAY);
      const h = Math.floor((left % DAY) / 3600000);
      const m = Math.floor((left % 3600000) / 60000);
      label.textContent = 'Full release on Google Play in';
      time.replaceChildren(unit(d, 'days'), unit(h, 'hrs'), unit(m, 'min'));
      time.setAttribute('aria-label', `${d} days, ${h} hours, ${m} minutes`);
    };

    if (!Number.isNaN(target)) {
      tick();
      timer = window.setInterval(tick, 30000);
    }
  }
}

// Auto-run on DOM ready and Astro client transitions
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', initSite);
  document.addEventListener('astro:page-load', initSite);
  document.addEventListener('astro:after-swap', () => {
    try {
      const allowed = ['light', 'dark', 'amoled'];
      const saved = localStorage.getItem('theme');
      const theme = saved && allowed.includes(saved) ? saved : 'dark';
      document.documentElement.setAttribute('data-theme', theme);
    } catch {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  });
}
