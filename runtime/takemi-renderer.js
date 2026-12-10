  const isTakemiTheme = () => ["preset-takemi-default", "p5r-tae-takemi-ethy-opt"].includes(THEME.id);
  /* P5R TAE TAKEMI TITLES v1.4 START */
  const refreshP5RTitles = () => {
    if (!isTakemiTheme()) return;
    const p5rChinese = /^zh(?:-|$)/i.test(document.documentElement.lang || navigator.language || "en");
    const p5rBefore = p5rChinese ? "\u6211\u4eec\u8981\u5728 " : "What shall we build in ";
    const p5rAfter = p5rChinese
      ? " \u6784\u5efa\u4ec0\u4e48\uff1f\u5c0f\u767d\u9f20~"
      : " today, my little guinea pig~?";
    const p5rHomePrompt = document.querySelector(
      '[data-ds-part="home-hero"] > [class~="group/title"]',
    );
    const p5rProjectButton = p5rHomePrompt?.querySelector('button[data-slot="popover-trigger"]');
    if (p5rHomePrompt && p5rProjectButton) {
      const p5rChildren = [...p5rHomePrompt.childNodes];
      const p5rProjectIndex = p5rChildren.indexOf(p5rProjectButton);
      const p5rBeforeNodes = p5rChildren.slice(0, p5rProjectIndex).filter((node) => node.nodeType === 3);
      const p5rAfterNodes = p5rChildren.slice(p5rProjectIndex + 1).filter((node) => node.nodeType === 3);
      if (p5rBeforeNodes.length) {
        if (p5rBeforeNodes[0].nodeValue !== p5rBefore) p5rBeforeNodes[0].nodeValue = p5rBefore;
        for (const node of p5rBeforeNodes.slice(1)) if (node.nodeValue) node.nodeValue = "";
      } else p5rHomePrompt.insertBefore(document.createTextNode(p5rBefore), p5rProjectButton);
      if (p5rAfterNodes.length) {
        if (p5rAfterNodes[0].nodeValue !== p5rAfter) p5rAfterNodes[0].nodeValue = p5rAfter;
        for (const node of p5rAfterNodes.slice(1)) if (node.nodeValue) node.nodeValue = "";
      } else p5rHomePrompt.appendChild(document.createTextNode(p5rAfter));
    }
    const p5rChatTitle = p5rChinese
      ? "\u4eca\u5929\u60f3\u804a\u70b9\u4ec0\u4e48\uff1f\u5c0f\u767d\u9f20~"
      : "What would you like to talk about today, my little guinea pig~?";
    const p5rWorkTitle = p5rChinese
      ? "\u6211\u4eec\u8981\u505a\u70b9\u4ec0\u4e48\uff1f\u5c0f\u767d\u9f20~"
      : "What shall we work on, my little guinea pig~?";
    const p5rWorkTitleNode = document.querySelector(
      'main[data-ds-part="main"] [data-feature="game-source"] > [class~="group/title"]',
    );
    if (p5rWorkTitleNode && p5rWorkTitleNode.textContent !== p5rWorkTitle) {
      p5rWorkTitleNode.textContent = p5rWorkTitle;
    }
    document.querySelectorAll('[data-ds-part="home-hero"] > div:has(> h1[aria-hidden][inert]) h1 > span').forEach((node) => {
      if (!node.childElementCount && node.firstChild?.nodeType === 3 && node.firstChild.nodeValue !== p5rWorkTitle) node.firstChild.nodeValue = p5rWorkTitle;
    });
    document.querySelectorAll('main[data-ds-part="main"] h1 [data-headline]').forEach((node) => {
      if (node.textContent !== p5rChatTitle) node.textContent = p5rChatTitle;
    });
  };

  const refreshP5RSurfaceMarkers = () => {
    if (!isTakemiTheme()) return;
    const p5rRoot = document.documentElement;
    const p5rMain = document.querySelector('main[data-ds-part="main"]');
    const p5rProfilePage = p5rMain?.querySelector(
      '[data-profile-scroll], [class*="_page_1eppv_"]:has(> [class*="_content_1eppv_"]), ' +
      '[class*="_page_"]:has([data-profile-share-card-preview-hover-target]), ' +
      '[class*="_page_"]:has([data-showcase-card-id])',
    );
    if (p5rProfilePage) {
      if (p5rRoot.getAttribute("data-takemi-profile-page") !== "true") {
        p5rRoot.setAttribute("data-takemi-profile-page", "true");
      }
    } else if (p5rRoot.hasAttribute("data-takemi-profile-page")) {
      p5rRoot.removeAttribute("data-takemi-profile-page");
    }
    const p5rActiveSettingsSlug = document.querySelector(
      '[data-settings-panel-slug][aria-current="page"]',
    )?.getAttribute("data-settings-panel-slug") || "";
    const p5rSettingsSlugs = new Map([
      ["appshots", "appshots"],
      ["code-review", "code-review"],
      ["plugins-settings", "plugins"],
      ["usage", "usage"],
      ["keyboard-shortcuts", "shortcuts"],
      ["pets", "pets"],
      ["parental-controls", "family"],
    ]);
    const p5rSettingsTitle = p5rMain?.querySelector('[class*="_shell_"] h1.heading-xl, h1.heading-xl');
    const p5rSettingsTitleText = (p5rSettingsTitle?.textContent || "").trim().toLocaleLowerCase();
    const p5rSettingsPages = new Map([
      ["\u5e94\u7528\u5feb\u7167", "appshots"],
      ["app snapshot", "appshots"],
      ["app snapshots", "appshots"],
      ["代码审查", "code-review"],
      ["code review", "code-review"],
      ["\u63d2\u4ef6", "plugins"],
      ["plugin", "plugins"],
      ["plugins", "plugins"],
      ["\u4f7f\u7528\u60c5\u51b5", "usage"],
      ["usage", "usage"],
      ["\u952e\u76d8\u5feb\u6377\u952e", "shortcuts"],
      ["keyboard shortcuts", "shortcuts"],
      ["\u865a\u62df\u5ba0\u7269", "pets"],
      ["\u6211\u7684\u865a\u62df\u5ba0\u7269", "pets"],
      ["mini \u4e0e\u865a\u62df\u5ba0\u7269", "pets"],
      ["virtual pets", "pets"],
      ["my virtual pets", "pets"],
      ["pets", "pets"],
      ["\u6dfb\u52a0\u5bb6\u5ead\u6210\u5458", "family"],
      ["add family member", "family"],
    ]);
    const p5rSettingsPage = p5rSettingsSlugs.get(p5rActiveSettingsSlug) ||
      p5rSettingsPages.get(p5rSettingsTitleText) || "";
    if (p5rSettingsPage) {
      if (p5rRoot.getAttribute("data-takemi-settings-page") !== p5rSettingsPage) {
        p5rRoot.setAttribute("data-takemi-settings-page", p5rSettingsPage);
      }
    } else if (p5rRoot.hasAttribute("data-takemi-settings-page")) {
      p5rRoot.removeAttribute("data-takemi-settings-page");
    }

    /* Codex 26.10 moved the compact Chat / Work switch into an offset home
       column and removed the former data-feature="game-source" home marker.
       Find the segmented control by geometry and child structure instead of
       translated labels, generated classes, or the retired marker. */
    const p5rPreviousModeSwitch = document.querySelector('[data-takemi-home-mode-switch="true"]');
    let p5rModeSwitch = null;
    const p5rHeader = document.querySelector('header[data-ds-part="header"]');
    const p5rHeaderRect = p5rHeader?.getBoundingClientRect();
    const p5rModeScope = p5rHeader?.querySelector('[class~="@container/home-mode-toggle"], .home-mode-toggle');
    if (p5rModeScope && p5rHeaderRect?.width > 0) {
      const p5rCandidates = [...p5rModeScope.querySelectorAll('[role="group"], [role="tablist"]')]
        .map((node) => {
          const rect = node.getBoundingClientRect();
          /* The current control has two aria-pressed buttons plus two
             decorative grid children, so node.children.length is not a
             reliable action count. */
          const actions = [...node.children].filter((child) => {
            const childRect = child.getBoundingClientRect();
            return child.matches?.('button[aria-pressed], [role="tab"]') &&
              childRect.width > 0 && childRect.height > 0;
          });
          if (actions.length !== 2 || rect.width < 160 || rect.width > 320 ||
              rect.height < 28 || rect.height > 64 ||
              rect.top < p5rHeaderRect.top || rect.bottom > p5rHeaderRect.bottom + 40) return null;
          const actionRects = actions.map((action) => action.getBoundingClientRect());
          const [first, second] = actionRects;
          const textLengths = actions.map((action) => (action.textContent || "").trim().length);
          const isHorizontalPair = Math.abs(first.top - second.top) <= 4 &&
            Math.abs(first.height - second.height) <= 4 &&
            second.left >= first.right - 4 && second.left - first.right <= 12;
          const isBalancedPair = Math.abs(first.width - second.width) <= rect.width * 0.22 &&
            first.width + second.width >= rect.width * 0.72;
          if (!isHorizontalPair || !isBalancedPair ||
              textLengths.some((length) => length < 1 || length > 24)) return null;
          const nativeTargetX = p5rHeaderRect.left + p5rHeaderRect.width * 0.65;
          const score = Math.abs(rect.width - 220) + Math.abs(rect.height - 38) * 2 +
            Math.abs(rect.left + rect.width / 2 - nativeTargetX) * 0.2;
          return { node, score };
        })
        .filter(Boolean)
        .sort((left, right) => left.score - right.score);
      p5rModeSwitch = p5rCandidates[0]?.node || null;
    }
    if (p5rPreviousModeSwitch && p5rPreviousModeSwitch !== p5rModeSwitch) {
      p5rPreviousModeSwitch.removeAttribute("data-takemi-home-mode-switch");
    }
    if (p5rModeSwitch?.getAttribute("data-takemi-home-mode-switch") !== "true") {
      p5rModeSwitch?.setAttribute("data-takemi-home-mode-switch", "true");
    }
  };

  /* The theme already supplies explicit palette, focus, safe-area and task
     mode values.  Pixel-scanning the artwork cannot affect its rendered
     result, but costs a canvas decode/readback during startup. */
  const p5rNeedsArtAnalysis = () => {
    if (!isTakemiTheme()) return true;
    return THEME.colorMode !== "explicit" ||
      typeof ART.focusX !== "number" || typeof ART.focusY !== "number" ||
      !ART.safeArea || ART.safeArea === "auto" ||
      !ART.taskMode || ART.taskMode === "auto";
  };
  /* P5R TAE TAKEMI TITLES v1.4 END */

  const takemiPaintNodes = new Map();
  const takemiTitleNodes = new Map();
  const takemiComposerPaint = new Map();
  const restoreTakemiComposer = (node) => {
    const properties = takemiComposerPaint.get(node);
    if (!properties) return;
    for (const [name, saved] of properties) {
      if (node.style.getPropertyValue(name) !== 'none' || node.style.getPropertyPriority(name) !== 'important') continue;
      if (saved.value) node.style.setProperty(name, saved.value, saved.priority);
      else node.style.removeProperty(name);
    }
    takemiComposerPaint.delete(node);
  };
  const takemiTitleTargets = '[data-ds-part="home-hero"] > div:has(> h1[aria-hidden][inert]) h1 > span, [data-ds-part="home-hero"] > [class~="group/title"], main[data-ds-part="main"] [data-feature="game-source"] > [class~="group/title"], main[data-ds-part="main"] h1 [data-headline]';
  const snapshotTakemiTitles = () => {
    if (typeof document.createTreeWalker !== 'function') return;
    for (const title of queryAll(takemiTitleTargets)) {
      const walker = document.createTreeWalker(title, 4);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (!node.parentElement?.closest('button') && !takemiTitleNodes.has(node)) takemiTitleNodes.set(node, {before: node.nodeValue, after: node.nodeValue});
      }
    }
  };
  const cleanupTakemiSurfaces = () => {
    for (const node of [...takemiComposerPaint.keys()]) restoreTakemiComposer(node);
    for (const [node, attributes] of takemiPaintNodes) for (const name of attributes.keys()) node.removeAttribute?.(name);
    takemiPaintNodes.clear();
    for (const [node, value] of takemiTitleNodes) if (node.nodeValue === value.after) node.nodeValue = value.before;
    takemiTitleNodes.clear();
  };
  const refreshTakemiSurfaces = () => {
    if (!isTakemiTheme()) {cleanupTakemiSurfaces(); return;}
    // Native important filter layers can beat a later stylesheet layer. Keep
    // the root unfiltered and frost only our inner polygon; restore on pause.
    const composers = new Set(queryAll('[data-ds-part="composer"]'));
    for (const node of [...takemiComposerPaint.keys()]) if (!composers.has(node)) restoreTakemiComposer(node);
    for (const node of composers) {
      if (!takemiComposerPaint.has(node)) takemiComposerPaint.set(node, new Map(
        ['backdrop-filter', '-webkit-backdrop-filter'].map(name => [name, {value: node.style.getPropertyValue(name), priority: node.style.getPropertyPriority(name)}]),
      ));
      for (const name of ['backdrop-filter', '-webkit-backdrop-filter']) {
        if (node.style.getPropertyValue(name) !== 'none' || node.style.getPropertyPriority(name) !== 'important') node.style.setProperty(name, 'none', 'important');
      }
    }
    snapshotTakemiTitles();
    refreshP5RTitles();
    refreshP5RSurfaceMarkers();
    for (const [node, value] of takemiTitleNodes) value.after = node.nodeValue;
    const desired = new Map();
    const mark = (node, name, value = 'true') => {
      if (!desired.has(node)) desired.set(node, new Map());
      desired.get(node).set(name, value);
    };
    // These routes do not use the direct-section contract of normal settings.
    const profile = document.querySelector('[data-profile-scroll]');
    if (profile && profile.querySelector('h1[class*="identityHeading-"]')) {
      mark(profile, 'data-takemi-settings-canvas');
      if (profile.parentElement?.classList.contains('bg-surface')) mark(profile.parentElement, 'data-takemi-settings-canvas');
      const page = profile.querySelector(':scope > div[class*="page-"]');
      const content = page?.querySelector(':scope > div[class*="content-"]');
      if (page) mark(page, 'data-takemi-settings-canvas');
      if (content) mark(content, 'data-takemi-settings-card', 'profile');
    }
    const settingsPage = document.documentElement.getAttribute('data-takemi-settings-page');
    if (settingsPage === 'appshots' || settingsPage === 'code-review') {
      for (const group of queryAll('[class~="group/settings"]')) {
        const sections = [...group.querySelectorAll('section')].filter(node => !node.parentElement.closest('section'));
        for (const section of sections) mark(section, 'data-takemi-settings-card');
        if (settingsPage === 'appshots') {
          const wrapper = group.querySelector(':scope > div > div');
          for (const child of wrapper?.children || []) {
            if (!child.matches('section, [aria-hidden], .absolute') && !child.querySelector('section')) mark(child, 'data-takemi-settings-card');
          }
        }
        for (const section of sections) for (const inner of section.querySelectorAll('[class*="--settings-surface-background:initial"]')) mark(inner, 'data-takemi-settings-inner');
      }
    }
    // Dot is an embedded app with its own page paint and bubble wrappers.
    // Keep unknown messaging layouts native unless its actual parts exist.
    const dotRoots = queryAll('.messaging-root.messaging-embedded').filter(node =>
      node.querySelector('.thread-pane, [data-dot-message], [data-composer-markdown]'),
    );
    const dotBubbles = [];
    for (const root of dotRoots) {
      mark(root, 'data-takemi-dot-root');
      for (const pane of root.querySelectorAll('.thread-pane, .messaging-root.messaging-embedded')) mark(pane, 'data-takemi-dot-canvas');
      for (const row of root.querySelectorAll('[data-dot-message]')) {
        const bubble = row.querySelector(':scope > .message-bubble-wrap');
        if (!bubble) continue;
        mark(row, 'data-takemi-dot-row');
        dotBubbles.push(bubble);
        for (const inner of bubble.querySelectorAll('.message-bubble-content, .message-content-line, .message-content-stack, .message-content, .message-body, .message-text, .message-bubble, .message-surface, [data-dot-request-card]')) mark(inner, 'data-takemi-glass-inner');
      }
    }
    const candidates = new Set([...dotBubbles, ...queryAll(
      '[data-ds-part="message"], [data-response-annotation-conversation][data-response-annotation-target], ' +
      '[data-local-conversation-item-target-ids], [data-markdown-text-style="reasoning"], .thread-scroll-container details',
    )].filter(node => !node.closest('[data-app-shell-active-page="false"], [hidden], [contenteditable="true"], .ProseMirror')));
    for (const node of candidates) {
      let parent = node.parentElement, nested = false;
      while (parent) {if (candidates.has(parent)) {nested = true; break;} parent = parent.parentElement;}
      mark(node, nested ? 'data-takemi-glass-nested' : 'data-takemi-glass-owner');
      if (!nested) for (const inner of node.querySelectorAll(
        ':scope > [class~="bg-surface"], :scope > [class~="bg-surface-elevated-secondary"], ' +
        ':scope > [class~="bg-token-main-surface-primary"]',
      )) if (!inner.matches('button, input, textarea, pre, code, [contenteditable], [role="menu"], [role="dialog"]')) mark(inner, 'data-takemi-glass-inner');
    }
    for (const [node, attributes] of takemiPaintNodes) for (const name of attributes.keys()) {
      if (!desired.get(node)?.has(name)) node.removeAttribute?.(name);
    }
    takemiPaintNodes.clear();
    for (const [node, attributes] of desired) {
      for (const [name, value] of attributes) if (node.getAttribute(name) !== value) node.setAttribute(name, value);
      takemiPaintNodes.set(node, attributes);
    }
  };

