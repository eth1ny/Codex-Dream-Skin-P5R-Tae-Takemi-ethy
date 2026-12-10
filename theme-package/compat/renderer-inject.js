// Canonical cross-platform renderer. Run tools/sync-runtime-assets.mjs after editing.
((cssText, artDataUrl, themeConfig) => {
  const SELECTOR_CONTRACT = {"schema":"codex-dream-skin-selectors/1","selectors":[{"key":"native-window-backdrop","selector":".macos-window-backdrop","tier":"L2","scope":"all","required":false},{"key":"native-surface-backing","selector":"[data-app-shell-surface-backing]","tier":"L2","scope":"all","required":false},{"key":"shell-main","selector":"main:is(.main-surface, [data-app-shell-main-surface], [class*=\"_MainContentSurface_\"])","tier":"L1","scope":"all","required":true},{"key":"left-panel","selector":"aside.app-shell-left-panel","tier":"L1","scope":"all","required":true},{"key":"header-tint","selector":"header:is(.app-header-tint, [data-app-shell-header-edge-scroll], [data-app-shell-titlebar], [class*=\"_Header_\"])","tier":"L1","scope":"all","required":true},{"key":"main-content-top-fade","selector":":is(.app-shell-main-content-top-fade, [data-app-shell-main-content-top-fade]:not(:has(*)), [class*=\"_MainContentTopFade_\"])","tier":"L2","scope":"all","required":false},{"key":"home-icon","selector":"[data-testid=\"home-icon\"]","tier":"L1","scope":"home","required":true},{"key":"home-route","selector":"[role=\"main\"]:has([data-testid=\"home-icon\"])","tier":"L1","scope":"home","required":true},{"key":"home-route-css","selector":"[role=\"main\"]","tier":"L1","scope":"home","required":true},{"key":"work-home-route","selector":"[data-rail-home-surface=\"home\"] main[data-app-shell-main-surface] [role=\"main\"]","tier":"L2","scope":"home","required":false},{"key":"home-banners","selector":".home-banners","tier":"L2","scope":"home","required":false},{"key":"composer-chrome","selector":":is(.composer-surface-chrome, [class*=\"_ComposerLayoutRoot_\"], [data-composer-surface-variant][data-composer-radius-variant])","tier":"L2","scope":"home+thread","required":false},{"key":"composer-toolbar","selector":":is(.composer-surface-chrome [class*=\"_footer_\"], [class*=\"_ComposerLayoutRoot_\"] [class*=\"_ComposerLayoutFooter_\"], [data-composer-surface-variant][data-composer-radius-variant] :is([data-composer-footer-responsive], [class*=\"_ComposerLayoutFooter_\"], [class*=\"_footer_\"]))","tier":"L2","scope":"home+thread","required":false},{"key":"home-utility","selector":":is([class*=\"_homeUtilityBar_\"], [class*=\"_ComposerHomeUtilityBar_\"])","tier":"L2","scope":"home","required":false},{"key":"game-source","selector":"[data-feature=\"game-source\"]","tier":"L2","scope":"home","required":false},{"key":"home-suggestions","selector":".group\\/home-suggestions","tier":"L2","scope":"home","required":false},{"key":"project-selector","selector":".group\\/project-selector","tier":"L2","scope":"home config","required":false},{"key":"markdown","selector":":is([class*=\"_markdown\"], [data-markdown-text-style=\"assistant-message\"])","tier":"L2","scope":"thread","required":false},{"key":"thread-surface","selector":".thread-scroll-container","tier":"L2","scope":"thread","required":false},{"key":"message","selector":":is([data-message-author-role], [data-local-conversation-user-anchor], [data-local-conversation-final-assistant])","tier":"L2","scope":"thread","required":false},{"key":"settings-panel","selector":"[data-settings-panel-slug=\"general-settings\"]","tier":"L2","scope":"settings","required":false},{"key":"appearance-radio","selector":"input[name=\"appearance-theme\"]","tier":"L2","scope":"settings","required":false},{"key":"overlay-menu","selector":"[role=\"menu\"]","tier":"L2","scope":"overlay","required":false},{"key":"overlay-dialog","selector":"[role=\"dialog\"]","tier":"L2","scope":"overlay","required":false},{"key":"overlay-popper","selector":"[data-radix-popper-content-wrapper]","tier":"L2","scope":"overlay","required":false}],"stableTestids":["app-shell-header-context-menu-surface","home-icon","theme-preview"]};
  const STATE_KEY = "__CODEX_DREAM_SKIN_STATE__";
  const DISABLED_KEY = "__CODEX_DREAM_SKIN_DISABLED__";
  const STYLE_REGISTRY_KEY = "__CODEX_DREAM_SKIN_STYLE_SHEETS__";
  const STYLE_ID = "codex-dream-skin-style";
  const SHELL_ATTR = "data-dream-shell";
  const PART_ATTR = "data-ds-part";
  const COMPOSER_BORDER_BRIDGES = [
    "border-color", "border-top-color", "border-right-color", "border-bottom-color",
    "border-left-color", "border-width", "border-top-width", "border-right-width",
    "border-bottom-width", "border-left-width", "border-style", "border-top-style",
    "border-right-style", "border-bottom-style", "border-left-style",
  ].map((property) => ({
    property,
    variable: `--ds-community-composer-${property}`,
  })).filter(({ variable }) => cssText.includes(`${variable}:`));
  const ROOT_ATTRS = [
    "data-dream-skin", SHELL_ATTR, "data-dream-upload-alpha",
    "data-dream-art-wide", "data-dream-art-safe", "data-dream-task-mode",
    "data-dream-art-safe-area", "data-dream-art-task-mode", "data-dream-art-aspect",
    "data-dream-art-ready", "data-dream-appearance",
    "data-takemi-theme", "data-takemi-profile-page", "data-takemi-settings-page", "data-takemi-home-mode-switch",
  ];
  const initialRoute = new URLSearchParams(String(location.search || ""))
    .get("initialRoute") || "";
  const pathname = String(location.pathname || "");
  const excludedPetSurface = location.protocol === "app:" && (
    pathname.endsWith("/avatar-overlay-composition-surface.html") ||
    initialRoute === "/avatar-overlay" || initialRoute.startsWith("/avatar-overlay/")
  );
  if (excludedPetSurface) {
    const previous = window[STATE_KEY];
    if (typeof previous?.cleanup === "function") previous.cleanup();
    window[DISABLED_KEY] = true;
    return;
  }
  const VERSION = __DREAM_SKIN_VERSION_JSON__;
  const STYLE_REVISION = __DREAM_SKIN_STYLE_REVISION_JSON__;
  const PAYLOAD_REVISION = __DREAM_SKIN_PAYLOAD_REVISION_JSON__;
  const THEME = themeConfig && typeof themeConfig === "object" ? themeConfig : {};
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


  // Only adapt declarations in the already validated community layer. Keep
  // foregrounds, borders and element opacity intact. Relative colors preserve
  // authored RGB/alpha (including percentages); local preferences replace alpha
  // rather than multiplying it. Opaque legacy literals use the same 30% default
  // as public background tokens. Explicit `transparent` remains an empty layer.
  const communityOffset = THEME.communityCssOffset;
  if (Number.isSafeInteger(communityOffset) && communityOffset >= 0 && communityOffset < cssText.length) {
    const communityCss = cssText.slice(communityOffset).replace(/^@layer dreamskin-community \{\r?\n[\s\S]*?^\}/gm, (block) =>
      block.replace(
      /(^[ \t]*background-color:\s*)([^;]+?)(\s*!important;)/gm,
      (declaration, prefix, color, suffix) => {
        const value = color.trim();
        if (value.toLowerCase() === "transparent") return declaration;
        const hasAlpha = /^#(?:[0-9a-f]{4}|[0-9a-f]{8})$/i.test(value)
          || /^rgba\(/i.test(value) || /^var\(/i.test(value);
        return `${prefix}rgb(from ${value} r g b / var(--ds-user-surface-alpha, ${hasAlpha ? "alpha" : "0.70"}))${suffix}`;
      },
      ),
    );
    cssText = cssText.slice(0, communityOffset) + communityCss;
  }
  // Cache structural :has() predicates as element markers. Chromium otherwise
  // re-evaluates these stylesheet conditions during every native hover update.
  const liveAppearancePredicates = new Set([
    ':has(> .w-90.rounded-xl > .h-toolbar)', ':has([role="tooltip"][id])',
    ':has([data-ds-part="composer"]:focus-within)', ':has([data-ds-part="home"])',
  ]);
  const CSS_PREDICATES = [{"selector":":has([role=\"main\"])","attribute":"data-dream-has-0","branches":[{"selector":"[role=\"main\"]","relation":"descendant"}],"replacement":":is(:where([data-dream-has-0]), :is(* [role=\"main\"]):not(*))"},{"selector":":has(main:is(.main-surface, [data-app-shell-main-surface], [class*=\"_MainContentSurface_\"]))","attribute":"data-dream-has-1","branches":[{"selector":"main:is(.main-surface, [data-app-shell-main-surface], [class*=\"_MainContentSurface_\"])","relation":"descendant"}],"replacement":":is(:where([data-dream-has-1]), :is(* main:is(.main-surface, [data-app-shell-main-surface], [class*=\"_MainContentSurface_\"])):not(*))"},{"selector":":has(main:is(.main-surface, [data-app-shell-main-surface], [class*=\"_MainContentSurface_\"]):not([data-app-shell-active-page=\"false\"], [data-app-shell-active-page=\"false\"] *) [role=\"main\"])","attribute":"data-dream-has-2","branches":[{"selector":"main:is(.main-surface, [data-app-shell-main-surface], [class*=\"_MainContentSurface_\"]):not([data-app-shell-active-page=\"false\"], [data-app-shell-active-page=\"false\"] *) [role=\"main\"]","relation":"descendant"}],"replacement":":is(:where([data-dream-has-2]), :is(* main:is(.main-surface, [data-app-shell-main-surface], [class*=\"_MainContentSurface_\"]):not([data-app-shell-active-page=\"false\"], [data-app-shell-active-page=\"false\"] *) [role=\"main\"]):not(*))"},{"selector":":has([data-testid=\"home-icon\"])","attribute":"data-dream-has-3","branches":[{"selector":"[data-testid=\"home-icon\"]","relation":"descendant"}],"replacement":":is(:where([data-dream-has-3]), :is(* [data-testid=\"home-icon\"]):not(*))"},{"selector":":has(> .home-banners)","attribute":"data-dream-has-4","branches":[{"selector":".home-banners","relation":"child"}],"replacement":":is(:where([data-dream-has-4]), :is(* > .home-banners):not(*))"},{"selector":":has([data-ds-part=\"main\"])","attribute":"data-dream-has-5","branches":[{"selector":"[data-ds-part=\"main\"]","relation":"descendant"}],"replacement":":is(:where([data-dream-has-5]), :is(* [data-ds-part=\"main\"]):not(*))"},{"selector":":has([data-ds-part=\"main\"], [data-ds-part=\"home\"])","attribute":"data-dream-has-6","branches":[{"selector":"[data-ds-part=\"main\"]","relation":"descendant"},{"selector":"[data-ds-part=\"home\"]","relation":"descendant"}],"replacement":":is(:where([data-dream-has-6]), :is(* [data-ds-part=\"main\"], * [data-ds-part=\"home\"]):not(*))"},{"selector":":has(:is([class*=\"_homeUtilityBar_\"], [class*=\"_ComposerHomeUtilityBar_\"]))","attribute":"data-dream-has-7","branches":[{"selector":":is([class*=\"_homeUtilityBar_\"], [class*=\"_ComposerHomeUtilityBar_\"])","relation":"descendant"}],"replacement":":is(:where([data-dream-has-7]), :is(* :is([class*=\"_homeUtilityBar_\"], [class*=\"_ComposerHomeUtilityBar_\"])):not(*))"},{"selector":":has(input[type=\"text\"])","attribute":"data-dream-has-8","branches":[{"selector":"input[type=\"text\"]","relation":"descendant"}],"replacement":":is(:where([data-dream-has-8]), :is(* input[type=\"text\"]):not(*))"},{"selector":":has(> input[type=\"text\"])","attribute":"data-dream-has-9","branches":[{"selector":"input[type=\"text\"]","relation":"child"}],"replacement":":is(:where([data-dream-has-9]), :is(* > input[type=\"text\"]):not(*))"},{"selector":":has([data-codex-composer-root])","attribute":"data-dream-has-10","branches":[{"selector":"[data-codex-composer-root]","relation":"descendant"}],"replacement":":is(:where([data-dream-has-10]), :is(* [data-codex-composer-root]):not(*))"},{"selector":":has(*)","attribute":"data-dream-has-11","branches":[{"selector":"*","relation":"descendant"}],"replacement":":is(:where([data-dream-has-11]), :is(* *):not(*))"},{"selector":":has(> .horizontal-scroll-fade-mask .group\\/project-selector)","attribute":"data-dream-has-12","branches":[{"selector":".horizontal-scroll-fade-mask .group\\/project-selector","relation":"child"}],"replacement":":is(:where([data-dream-has-12]), :is(* > .horizontal-scroll-fade-mask .group\\/project-selector):not(*))"},{"selector":":has(> [data-mention-list-scroll-area])","attribute":"data-dream-has-13","branches":[{"selector":"[data-mention-list-scroll-area]","relation":"child"}],"replacement":":is(:where([data-dream-has-13]), :is(* > [data-mention-list-scroll-area]):not(*))"},{"selector":":has(> [data-anchor-positioning])","attribute":"data-dream-has-14","branches":[{"selector":"[data-anchor-positioning]","relation":"child"}],"replacement":":is(:where([data-dream-has-14]), :is(* > [data-anchor-positioning]):not(*))"},{"selector":":has(~ [role=\"dialog\"] [data-testid=\"image-preview-dismiss-area\"] table)","attribute":"data-dream-has-15","branches":[{"selector":"[role=\"dialog\"] [data-testid=\"image-preview-dismiss-area\"] table","relation":"sibling"}],"replacement":":is(:where([data-dream-has-15]), :is(* ~ [role=\"dialog\"] [data-testid=\"image-preview-dismiss-area\"] table):not(*))"},{"selector":":has([data-testid=\"image-preview-dismiss-area\"] table)","attribute":"data-dream-has-16","branches":[{"selector":"[data-testid=\"image-preview-dismiss-area\"] table","relation":"descendant"}],"replacement":":is(:where([data-dream-has-16]), :is(* [data-testid=\"image-preview-dismiss-area\"] table):not(*))"},{"selector":":has(table)","attribute":"data-dream-has-17","branches":[{"selector":"table","relation":"descendant"}],"replacement":":is(:where([data-dream-has-17]), :is(* table):not(*))"},{"selector":":has(> .w-90.rounded-xl > .h-toolbar)","attribute":"data-dream-has-18","branches":[{"selector":".w-90.rounded-xl > .h-toolbar","relation":"child"}],"replacement":":is(:where([data-dream-has-18]), :is(* > .w-90.rounded-xl > .h-toolbar):not(*))"},{"selector":":has([role=\"tooltip\"][id])","attribute":"data-dream-has-19","branches":[{"selector":"[role=\"tooltip\"][id]","relation":"descendant"}],"replacement":":is(:where([data-dream-has-19]), :is(* [role=\"tooltip\"][id]):not(*))"},{"selector":":has([data-ds-part=\"composer\"]:focus-within)","attribute":"data-dream-has-20","branches":[{"selector":"[data-ds-part=\"composer\"]:focus-within","relation":"descendant"}],"replacement":":is(:where([data-dream-has-20]), :is(* [data-ds-part=\"composer\"]:focus-within):not(*))"},{"selector":":has([data-ds-part=\"home\"])","attribute":"data-dream-has-21","branches":[{"selector":"[data-ds-part=\"home\"]","relation":"descendant"}],"replacement":":is(:where([data-dream-has-21]), :is(* [data-ds-part=\"home\"]):not(*))"},{"selector":":has(> [data-projects-header=\"true\"])","attribute":"data-dream-has-22","branches":[{"selector":"[data-projects-header=\"true\"]","relation":"child"}],"replacement":":is(:where([data-dream-has-22]), :is(* > [data-projects-header=\"true\"]):not(*))"},{"selector":":has(> [data-projects-rows=\"true\"])","attribute":"data-dream-has-23","branches":[{"selector":"[data-projects-rows=\"true\"]","relation":"child"}],"replacement":":is(:where([data-dream-has-23]), :is(* > [data-projects-rows=\"true\"]):not(*))"},{"selector":":has(section)","attribute":"data-dream-has-24","branches":[{"selector":"section","relation":"descendant"}],"replacement":":is(:where([data-dream-has-24]), :is(* section):not(*))"},{"selector":":has(> div > .text-lg + .text-sm)","attribute":"data-dream-has-25","branches":[{"selector":"div > .text-lg + .text-sm","relation":"child"}],"replacement":":is(:where([data-dream-has-25]), :is(* > div > .text-lg + .text-sm):not(*))"},{"selector":":has(> button.absolute[data-dismissible]:is(:hover, :focus-visible))","attribute":"data-dream-has-26","branches":[{"selector":"button.absolute[data-dismissible]:is(:hover, :focus-visible)","relation":"child"}],"replacement":":is(:where([data-dream-has-26]), :is(* > button.absolute[data-dismissible]:is(:hover, :focus-visible)):not(*))"},{"selector":":has(> h1 [data-headline])","attribute":"data-dream-has-27","branches":[{"selector":"h1 [data-headline]","relation":"child"}],"replacement":":is(:where([data-dream-has-27]), :is(* > h1 [data-headline]):not(*))"},{"selector":":has([data-automation-card])","attribute":"data-dream-has-28","branches":[{"selector":"[data-automation-card]","relation":"descendant"}],"replacement":":is(:where([data-dream-has-28]), :is(* [data-automation-card]):not(*))"},{"selector":":has(h1.heading-lg)","attribute":"data-dream-has-29","branches":[{"selector":"h1.heading-lg","relation":"descendant"}],"replacement":":is(:where([data-dream-has-29]), :is(* h1.heading-lg):not(*))"},{"selector":":has(.text-codex-description)","attribute":"data-dream-has-30","branches":[{"selector":".text-codex-description","relation":"descendant"}],"replacement":":is(:where([data-dream-has-30]), :is(* .text-codex-description):not(*))"},{"selector":":has(> h1[aria-hidden][inert])","attribute":"data-dream-has-31","branches":[{"selector":"h1[aria-hidden][inert]","relation":"child"}],"replacement":":is(:where([data-dream-has-31]), :is(* > h1[aria-hidden][inert]):not(*))"},{"selector":":has(> :is([class~=\"@container/home-mode-toggle\"], .home-mode-toggle))","attribute":"data-dream-has-32","branches":[{"selector":":is([class~=\"@container/home-mode-toggle\"], .home-mode-toggle)","relation":"child"}],"replacement":":is(:where([data-dream-has-32]), :is(* > :is([class~=\"@container/home-mode-toggle\"], .home-mode-toggle)):not(*))"},{"selector":":has(> button[aria-pressed]:nth-of-type(2))","attribute":"data-dream-has-33","branches":[{"selector":"button[aria-pressed]:nth-of-type(2)","relation":"child"}],"replacement":":is(:where([data-dream-has-33]), :is(* > button[aria-pressed]:nth-of-type(2)):not(*))"},{"selector":":has(> button[aria-pressed]:nth-of-type(3))","attribute":"data-dream-has-34","branches":[{"selector":"button[aria-pressed]:nth-of-type(3)","relation":"child"}],"replacement":":is(:where([data-dream-has-34]), :is(* > button[aria-pressed]:nth-of-type(3)):not(*))"},{"selector":":has([class~=\"group/settings\"])","attribute":"data-dream-has-35","branches":[{"selector":"[class~=\"group/settings\"]","relation":"descendant"}],"replacement":":is(:where([data-dream-has-35]), :is(* [class~=\"group/settings\"]):not(*))"},{"selector":":has(> h1.heading-xl)","attribute":"data-dream-has-36","branches":[{"selector":"h1.heading-xl","relation":"child"}],"replacement":":is(:where([data-dream-has-36]), :is(* > h1.heading-xl):not(*))"},{"selector":":has(> [class~=\"@container/settings-row\"])","attribute":"data-dream-has-37","branches":[{"selector":"[class~=\"@container/settings-row\"]","relation":"child"}],"replacement":":is(:where([data-dream-has-37]), :is(* > [class~=\"@container/settings-row\"]):not(*))"},{"selector":":has([role=\"tab\"])","attribute":"data-dream-has-38","branches":[{"selector":"[role=\"tab\"]","relation":"descendant"}],"replacement":":is(:where([data-dream-has-38]), :is(* [role=\"tab\"]):not(*))"},{"selector":":has(h1.heading-xl)","attribute":"data-dream-has-39","branches":[{"selector":"h1.heading-xl","relation":"descendant"}],"replacement":":is(:where([data-dream-has-39]), :is(* h1.heading-xl):not(*))"},{"selector":":has(> div > section)","attribute":"data-dream-has-40","branches":[{"selector":"div > section","relation":"child"}],"replacement":":is(:where([data-dream-has-40]), :is(* > div > section):not(*))"},{"selector":":has(video[src*=\"appshot-demo-\"])","attribute":"data-dream-has-41","branches":[{"selector":"video[src*=\"appshot-demo-\"]","relation":"descendant"}],"replacement":":is(:where([data-dream-has-41]), :is(* video[src*=\"appshot-demo-\"]):not(*))"},{"selector":":has([data-avatar-id])","attribute":"data-dream-has-42","branches":[{"selector":"[data-avatar-id]","relation":"descendant"}],"replacement":":is(:where([data-dream-has-42]), :is(* [data-avatar-id]):not(*))"},{"selector":":has(> [data-avatar-id])","attribute":"data-dream-has-43","branches":[{"selector":"[data-avatar-id]","relation":"child"}],"replacement":":is(:where([data-dream-has-43]), :is(* > [data-avatar-id]):not(*))"},{"selector":":has([role=\"switch\"])","attribute":"data-dream-has-44","branches":[{"selector":"[role=\"switch\"]","relation":"descendant"}],"replacement":":is(:where([data-dream-has-44]), :is(* [role=\"switch\"]):not(*))"},{"selector":":has(> [role=\"switch\"])","attribute":"data-dream-has-45","branches":[{"selector":"[role=\"switch\"]","relation":"child"}],"replacement":":is(:where([data-dream-has-45]), :is(* > [role=\"switch\"]):not(*))"},{"selector":":has(> header[class*=\"_header_\"] h1)","attribute":"data-dream-has-46","branches":[{"selector":"header[class*=\"_header_\"] h1","relation":"child"}],"replacement":":is(:where([data-dream-has-46]), :is(* > header[class*=\"_header_\"] h1):not(*))"},{"selector":":has(> [data-markdown-text-style=\"assistant-message\"])","attribute":"data-dream-has-47","branches":[{"selector":"[data-markdown-text-style=\"assistant-message\"]","relation":"child"}],"replacement":":is(:where([data-dream-has-47]), :is(* > [data-markdown-text-style=\"assistant-message\"]):not(*))"},{"selector":":has([data-composer-utility-rail])","attribute":"data-dream-has-48","branches":[{"selector":"[data-composer-utility-rail]","relation":"descendant"}],"replacement":":is(:where([data-dream-has-48]), :is(* [data-composer-utility-rail]):not(*))"},{"selector":":has(input[data-browser-sidebar-address-input])","attribute":"data-dream-has-49","branches":[{"selector":"input[data-browser-sidebar-address-input]","relation":"descendant"}],"replacement":":is(:where([data-dream-has-49]), :is(* input[data-browser-sidebar-address-input]):not(*))"}]
    .filter((item) => cssText.includes(item.selector) && !liveAppearancePredicates.has(item.selector));
  for (const { selector, replacement } of CSS_PREDICATES) {
    cssText = cssText.replaceAll(selector, replacement);
  }
  const ART = THEME.art && typeof THEME.art === "object" ? THEME.art : {};
  const ART_METADATA = THEME.artMetadata && typeof THEME.artMetadata === "object"
    ? THEME.artMetadata : null;
  const ANALYSIS_CACHE_KEY = "__CODEX_DREAM_SKIN_ANALYSIS_CACHE__";
  const THEME_VARIABLES = [
    "--ds-sidebar-alpha", "--ds-message-alpha", "--ds-message-focused-alpha",
    "--ds-composer-alpha", "--ds-composer-focused-alpha", "--ds-base-text", "--ds-base-muted",
    "--ds-wallpaper-overlay", "--ds-caret-color", "--ds-composer-override-color",
    "--ds-menu-override-color", "--ds-composer-override-blur", "--ds-menu-override-blur",
    "--ds-menu-override-alpha",
    "--ds-upload-panel-alpha", "--ds-upload-bg-alpha", "--ds-upload-panel-alt-alpha",
    "--ds-user-surface-alpha", "--ds-art-bg-alpha", "--ds-art-panel-alpha",
    "--ds-bg", "--ds-panel", "--ds-panel-2", "--ds-green", "--ds-lime", "--ds-on-accent",
    "--ds-cyan", "--ds-purple", "--ds-text", "--ds-muted", "--ds-line",
    "--ds-bg-rgb", "--ds-panel-rgb", "--ds-panel-2-rgb", "--ds-accent-rgb",
    "--ds-accent-alt-rgb", "--ds-secondary-rgb", "--ds-highlight-rgb",
    "--ds-text-rgb", "--ds-muted-rgb", "--ds-line-rgb",
    "--dream-art-focus-x", "--dream-art-focus-y", "--dream-art-position",
    "--dream-skin-focus-x", "--dream-skin-focus-y", "--dream-skin-art-position",
    "--dream-skin-name", "--dream-skin-tagline", "--dream-skin-project-prefix",
    "--dream-skin-project-label", "--dream-skin-brand-subtitle", "--dream-skin-status",
    "--dream-skin-quote", "--dream-skin-art",
    "--ds-theme-color-background", "--ds-theme-color-panel",
    "--ds-theme-color-panel-alt", "--ds-theme-color-accent",
    "--ds-theme-color-accent-alt", "--ds-theme-color-secondary",
    "--ds-theme-color-highlight", "--ds-theme-color-text",
    "--ds-theme-color-muted", "--ds-theme-color-line",
    "--ds-theme-font-family", "--ds-theme-font-scale",
    "--ds-theme-surface-radius", "--ds-theme-surface-opacity",
    "--ds-theme-surface-blur", "--ds-theme-surface-border-alpha",
    "--ds-theme-surface-shadow", "--ds-theme-image-focus-x",
    "--ds-theme-image-focus-y", "--ds-theme-image-zoom",
    "--ds-theme-image-dim", "--ds-theme-image-task-intensity",
    "--ds-theme-density-scale", "--ds-theme-motion-level",
  ];
  const appearancePresets = __DREAM_SKIN_APPEARANCE_PRESETS_JSON__;
  const legacyPreset = THEME.userAppearancePresetEditable !== true
    && typeof THEME.userAppearancePreset === "string"
    && Object.hasOwn(appearancePresets, THEME.userAppearancePreset)
    ? appearancePresets[THEME.userAppearancePreset] : null;
  const appearanceOverrides = legacyPreset?.appearanceOverrides ?? THEME.userAppearanceOverrides ?? {};
  const overrideColor = (value) => typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value) ? value : null;
  const overrideNumber = (value, maximum = 100) => typeof value === "number"
    && Number.isFinite(value) && value >= 0 && value <= maximum ? value : null;
  const selectorByKey = new Map(SELECTOR_CONTRACT.selectors.map((entry) => [entry.key, entry]));
  const stableTestidSelector = (testid) => SELECTOR_CONTRACT.stableTestids?.includes(testid)
    ? `[data-testid="${testid}"]` : null;
  const installToken = {};
  const existingAnalysisCache = window[ANALYSIS_CACHE_KEY];
  const analysisCache = existingAnalysisCache && typeof existingAnalysisCache.get === "function" &&
    typeof existingAnalysisCache.set === "function" ? existingAnalysisCache : new Map();
  window[ANALYSIS_CACHE_KEY] = analysisCache;
  let artAnalysis = typeof THEME.artKey === "string" ? analysisCache.get(THEME.artKey) ?? null : null;
  let analysisTimer = null;
  let rootObserver = null;
  let partObserver = null;
  let bodyReadyHandler = null;
  let styleMode = null;
  let styleNode = null;
  let styleSheet = null;
  const now = () => typeof performance === "object" && typeof performance.now === "function"
    ? performance.now() : Date.now();
  const metrics = {
    ensureCalls: 0,
    rootPasses: 0,
    routePasses: 0,
    layoutReads: 0,
    attributeWrites: 0,
    styleWrites: 0,
    styleRepairs: 0,
    partPasses: 0,
    partWrites: 0,
    predicatePasses: 0,
    predicateWrites: 0,
    predicateMs: 0,
    navigationEvents: 0,
    safetyPasses: 0,
    analysisRuns: 0,
    analysisCacheHits: artAnalysis ? 1 : 0,
    firstEnsureMs: null,
    analysisMs: null,
  };

  const previous = window[STATE_KEY];
  if (typeof previous?.cleanup === "function") previous.cleanup();
  window[DISABLED_KEY] = false;

  const existingStyleRegistry = window[STYLE_REGISTRY_KEY];
  const styleRegistry = existingStyleRegistry instanceof Set ? existingStyleRegistry : new Set();
  window[STYLE_REGISTRY_KEY] = styleRegistry;
  const artUrl = (() => {
    const comma = artDataUrl.indexOf(",");
    const mime = /^data:([^;,]+)/.exec(artDataUrl)?.[1] || "image/png";
    const binary = atob(artDataUrl.slice(comma + 1));
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
    return URL.createObjectURL(new Blob([bytes], { type: mime }));
  })();

  const cssString = (value) => JSON.stringify(String(value ?? ""));

  const setStyleProperty = (root, name, value) => {
    if (root.style.getPropertyValue(name) !== value) {
      root.style.setProperty(name, value);
      metrics.styleWrites += 1;
    }
  };

  const setAttribute = (root, name, value) => {
    const normalized = String(value);
    if (root.getAttribute(name) !== normalized) {
      root.setAttribute(name, normalized);
      metrics.attributeWrites += 1;
    }
  };

  const parseRgb = (value) => {
    if (!value || value === "transparent") return null;
    const hex = String(value).trim().match(/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i);
    if (hex) {
      const digits = hex[1];
      const rgbHex = digits.length <= 4
        ? digits.slice(0, 3).split("").map((digit) => `${digit}${digit}`).join("")
        : digits.slice(0, 6);
      const alphaHex = digits.length === 4
        ? `${digits[3]}${digits[3]}`
        : digits.length === 8 ? digits.slice(6, 8) : "ff";
      const number = Number.parseInt(rgbHex, 16);
      return {
        r: number >> 16,
        g: (number >> 8) & 255,
        b: number & 255,
        alpha: Number.parseInt(alphaHex, 16) / 255,
      };
    }
    const m = String(value).trim().match(
      /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i,
    );
    if (!m) return null;
    return {
      r: Number(m[1]),
      g: Number(m[2]),
      b: Number(m[3]),
      alpha: m[4] === undefined ? 1 : Math.min(1, Math.max(0, Number(m[4]))),
    };
  };

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  const rgbString = (value) => {
    const rgb = parseRgb(value);
    return rgb ? [rgb.r, rgb.g, rgb.b]
      .map((channel) => Math.round(clamp(channel, 0, 255)))
      .join(" ") : null;
  };

  const rgbToHex = ({ r, g, b }) => `#${[r, g, b]
    .map((value) => clamp(Math.round(value), 0, 255).toString(16).padStart(2, "0"))
    .join("")}`;

  const relativeLuminance = ({ r, g, b }) => {
    const channels = [r, g, b].map((value) => {
      const normalized = clamp(value, 0, 255) / 255;
      return normalized <= 0.04045
        ? normalized / 12.92
        : ((normalized + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  };

  const compositeColor = (value, background, alphaOverride = null) => {
    const foreground = parseRgb(value);
    if (!foreground) return background;
    const alpha = clamp(alphaOverride ?? foreground.alpha ?? 1, 0, 1);
    return {
      r: clamp(foreground.r, 0, 255) * alpha + background.r * (1 - alpha),
      g: clamp(foreground.g, 0, 255) * alpha + background.g * (1 - alpha),
      b: clamp(foreground.b, 0, 255) * alpha + background.b * (1 - alpha),
    };
  };

  const readableAccentInk = (accent, panel, panelAlpha = 0.94) => {
    // Match the composer background alpha and compare both possible backdrop
    // extremes so artwork cannot flip the decision.
    const luminances = [0, 255].map((backdrop) => {
      const surface = compositeColor(
        panel,
        { r: backdrop, g: backdrop, b: backdrop },
        panelAlpha,
      );
      return relativeLuminance(compositeColor(accent, surface));
    });
    const whiteContrast = Math.min(...luminances.map((value) => 1.05 / (value + 0.05)));
    const blackContrast = Math.min(...luminances.map((value) => (value + 0.05) / 0.05));
    return whiteContrast >= blackContrast ? "rgb(255 255 255)" : "rgb(0 0 0)";
  };

  const rgbToHsl = ({ r, g, b }) => {
    const values = [r, g, b].map((value) => value / 255);
    const max = Math.max(...values);
    const min = Math.min(...values);
    const lightness = (max + min) / 2;
    if (max === min) return { h: 0, s: 0, l: lightness };
    const delta = max - min;
    const saturation = lightness > 0.5 ? delta / (2 - max - min) : delta / (max + min);
    let hue;
    if (max === values[0]) hue = (values[1] - values[2]) / delta + (values[1] < values[2] ? 6 : 0);
    else if (max === values[1]) hue = (values[2] - values[0]) / delta + 2;
    else hue = (values[0] - values[1]) / delta + 4;
    return { h: hue * 60, s: saturation, l: lightness };
  };

  const hslToRgb = ({ h, s, l }) => {
    const hue = ((h % 360) + 360) % 360 / 360;
    if (s === 0) {
      const neutral = Math.round(l * 255);
      return { r: neutral, g: neutral, b: neutral };
    }
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    const channel = (offset) => {
      let t = hue + offset;
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    return { r: channel(1 / 3) * 255, g: channel(0) * 255, b: channel(-1 / 3) * 255 };
  };

  const detectShellAppearance = () => {
    const root = document.documentElement;
    const nativeTheme = root?.getAttribute("data-theme");
    if (nativeTheme === "dark" || nativeTheme === "light") return nativeTheme;
    if (root?.classList?.contains("electron-dark")) return "dark";
    if (root?.classList?.contains("electron-light")) return "light";
    try { return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"; } catch {}
    return "light";
  };

  const makeAdaptivePalette = (sample, shell) => {
    const source = sample || { r: 108, g: 126, b: 136 };
    const hsl = rgbToHsl(source);
    const hue = hsl.s < 0.12 ? 214 : hsl.h;
    const saturation = clamp(hsl.s, 0.38, 0.72);
    const accent = hslToRgb({ h: hue, s: saturation, l: shell === "light" ? 0.42 : 0.66 });
    const accentAlt = hslToRgb({ h: hue + 12, s: saturation * 0.82, l: shell === "light" ? 0.52 : 0.73 });
    const secondary = hslToRgb({ h: hue - 24, s: saturation * 0.64, l: shell === "light" ? 0.56 : 0.62 });
    const highlight = hslToRgb({ h: hue + 24, s: saturation * 0.76, l: shell === "light" ? 0.36 : 0.58 });
    const neutral = (lightness, chroma = 0.08) => rgbToHex(hslToRgb({ h: hue, s: chroma, l: lightness }));
    return shell === "light" ? {
      background: neutral(0.965, 0.07),
      panel: neutral(0.987, 0.035),
      panelAlt: neutral(0.945, 0.09),
      accent: rgbToHex(accent),
      accentAlt: rgbToHex(accentAlt),
      secondary: rgbToHex(secondary),
      highlight: rgbToHex(highlight),
      text: neutral(0.13, 0.10),
      muted: neutral(0.42, 0.08),
      line: `rgba(${Math.round(accent.r)}, ${Math.round(accent.g)}, ${Math.round(accent.b)}, .24)`,
    } : {
      background: neutral(0.055, 0.045),
      panel: neutral(0.085, 0.04),
      panelAlt: neutral(0.125, 0.05),
      accent: rgbToHex(accent),
      accentAlt: rgbToHex(accentAlt),
      secondary: rgbToHex(secondary),
      highlight: rgbToHex(highlight),
      text: neutral(0.93, 0.025),
      muted: neutral(0.69, 0.03),
      line: `rgba(${Math.round(accent.r)}, ${Math.round(accent.g)}, ${Math.round(accent.b)}, .28)`,
    };
  };

  const resolvedShell = () => {
    if (appearanceOverrides.shell === "light" || appearanceOverrides.shell === "dark") return appearanceOverrides.shell;
    if (appearanceOverrides.shell === "auto") return detectShellAppearance();
    if (THEME.appearance === "light" || THEME.appearance === "dark") return THEME.appearance;
    // Image luminance may tune accents and scrims, but auto appearance follows
    // Codex/ChatGPT (or the OS fallback) so a bright wallpaper cannot flip a
    // native dark session back to a light shell after analysis.
    return detectShellAppearance();
  };

  const applyTheme = (root, shell) => {
    const declaredColors = THEME.colors && typeof THEME.colors === "object" ? THEME.colors : {};
    const legacyPalette = THEME.palette && typeof THEME.palette === "object" ? THEME.palette : {};
    // macOS themes use the full `colors` contract; older Windows themes used
    // `palette.accent`. Accept both while keeping one renderer source.
    const colors = Object.keys(declaredColors).length ? declaredColors : legacyPalette;
    const hasExplicitKeyList = Array.isArray(THEME.explicitColorKeys);
    const explicit = new Set(hasExplicitKeyList ? THEME.explicitColorKeys : []);
    if (!hasExplicitKeyList && (THEME.colorMode === "explicit" || !Object.hasOwn(THEME, "colorMode"))) {
      for (const key of Object.keys(declaredColors)) explicit.add(key);
    }
    if (typeof legacyPalette.accent === "string") explicit.add("accent");
    const explicitAlpha = (name) => {
      const value = declaredColors[name];
      if (!explicit.has(name) || typeof value !== "string") return null;
      const source = value.trim();
      const supplied = /^#(?:[0-9a-f]{4}|[0-9a-f]{8})$/i.test(source)
        || /^rgba?\(\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+\s*\)$/i.test(source);
      return supplied ? parseRgb(source)?.alpha ?? null : null;
    };
    // Preferences are supplied by the local injector, never by the theme ZIP.
    // Transparency is the visible wallpaper percentage (30 => alpha .70).
    const transparencyEnabled = Boolean(legacyPreset) || THEME.transparencyEnabled !== false;
    const followTheme = !legacyPreset && THEME.followTheme === true;
    const configuredGeneral = legacyPreset?.transparency ?? THEME.userTransparency;
    const general = overrideNumber(configuredGeneral);
    const userAlpha = !transparencyEnabled ? 1 : followTheme || general === null ? null : (100 - general) / 100;
    const panelAlpha = userAlpha ?? explicitAlpha("panel") ?? 0.70;
    const backgroundAlpha = userAlpha ?? explicitAlpha("background") ?? panelAlpha;
    const panelAltAlpha = userAlpha ?? explicitAlpha("panelAlt") ?? panelAlpha;
    const surfaces = legacyPreset?.surfaceTransparency ?? THEME.userSurfaceTransparency ?? {};
    const surfaceAlphas = {};
    const enabled = [];
    for (const key of ["sidebar", "message", "composer", "messageFocused", "composerFocused"]) {
      const ordinary = key.replace("Focused", "");
      const configured = followTheme ? null : overrideNumber(surfaces[key]) ?? overrideNumber(surfaces[ordinary]);
      const alpha = !transparencyEnabled ? 1 : configured === null ? null : (100 - configured) / 100;
      surfaceAlphas[key] = alpha;
      if (key === "message" && alpha === 0) enabled.push("message-clear");
      if (key === "messageFocused" && alpha === 0) enabled.push("message-focused-clear");
      const variable = `--ds-${key.replace("Focused", "-focused")}-alpha`;
      if (alpha !== null) {
        setStyleProperty(root, variable, String(alpha));
        enabled.push(key);
      } else root.style.removeProperty(variable);
    }
    for (const surface of ["composer", "menu"]) {
      const color = overrideColor(appearanceOverrides[`${surface}Color`]);
      const blur = overrideNumber(appearanceOverrides[`${surface}Blur`], 60);
      if (color) {
        enabled.push(`${surface}-color`);
        setStyleProperty(root, `--ds-${surface}-override-color`, rgbString(color));
      }
      if (blur !== null) {
        enabled.push(`${surface}-blur`);
        if (surface === "composer" && blur > 0) enabled.push("composer-frost");
        setStyleProperty(root, `--ds-${surface}-override-blur`, blur === 0 ? "none" : `blur(${blur}px)`);
      }
    }
    const menuTransparency = overrideNumber(appearanceOverrides.menuTransparency);
    if (menuTransparency !== null || !transparencyEnabled) {
      enabled.push("menu-alpha");
      setStyleProperty(root, "--ds-menu-override-alpha", String(!transparencyEnabled ? 1 : (100 - menuTransparency) / 100));
    }
    const overlay = overrideColor(appearanceOverrides.overlayColor);
    const overlayOpacity = overrideNumber(appearanceOverrides.overlayOpacity);
    if (overlay || overlayOpacity !== null) {
      enabled.push("wallpaper");
      setStyleProperty(root, "--ds-wallpaper-overlay", `rgb(${rgbString(overlay ?? "#000000")} / ${(overlayOpacity ?? 35) / 100})`);
    }
    const caret = overrideColor(appearanceOverrides.caretColor);
    if (caret) {
      enabled.push("caret");
      setStyleProperty(root, "--ds-caret-color", caret);
    }
    if (overrideColor(appearanceOverrides.textColor)) enabled.push("text");
    if (overrideColor(appearanceOverrides.mutedColor)) enabled.push("muted");
    const borderOpacity = overrideNumber(appearanceOverrides.borderOpacity);
    if (borderOpacity !== null) enabled.push("border");
    if (enabled.length) setAttribute(root, "data-dream-appearance", enabled.join(" "));
    else root.removeAttribute("data-dream-appearance");
    if (userAlpha !== null) setStyleProperty(root, "--ds-user-surface-alpha", String(userAlpha));
    else root.style.removeProperty("--ds-user-surface-alpha");
    // Preserve authored spatial scrims when no opacity was explicitly requested.
    // Public surfaces still use the default 30% transparency above.
    const artPanelAlpha = userAlpha ?? explicitAlpha("panel");
    const artBackgroundAlpha = userAlpha ?? explicitAlpha("background") ?? artPanelAlpha;
    const uploadAlphas = {
      "--ds-art-panel-alpha": artPanelAlpha,
      "--ds-art-bg-alpha": artBackgroundAlpha,
      "--ds-upload-panel-alpha": panelAlpha,
      "--ds-upload-bg-alpha": backgroundAlpha,
      "--ds-upload-panel-alt-alpha": panelAltAlpha,
    };
    for (const [name, alpha] of Object.entries(uploadAlphas)) {
      if (alpha !== null) setStyleProperty(root, name, String(alpha));
      else root.style.removeProperty(name);
    }
    if (Object.values(uploadAlphas).some((alpha) => alpha !== null)) {
      setAttribute(root, "data-dream-upload-alpha", "true");
    } else root.removeAttribute("data-dream-upload-alpha");

    const adaptive = makeAdaptivePalette(artAnalysis?.accentRgb, shell);
    const legacyLight = (THEME.appearance === undefined || THEME.appearance === "auto")
      && THEME.colorMode !== "explicit" && shell === "light";
    const structural = new Set(["background", "panel", "panelAlt", "text", "muted"]);
    const pick = (name) => {
      const allowExplicit = explicit.has(name) && !(legacyLight && structural.has(name));
      return allowExplicit && typeof colors[name] === "string" ? colors[name] : adaptive[name];
    };
    const accentOverride = overrideColor(appearanceOverrides.accentColor);
    const accent = accentOverride ?? pick("accent");
    const accentAlt = accentOverride ?? (explicit.has("accentAlt") ? pick("accentAlt") : (explicit.has("accent") ? accent : adaptive.accentAlt));
    const themeLine = explicit.has("line") && typeof colors.line === "string" ? colors.line : adaptive.line;
    const variables = {
      "--ds-bg": pick("background"),
      "--ds-panel": pick("panel"),
      "--ds-panel-2": pick("panelAlt"),
      "--ds-green": accent,
      "--ds-lime": accentAlt,
      "--ds-cyan": pick("secondary"),
      "--ds-purple": pick("highlight"),
      "--ds-text": overrideColor(appearanceOverrides.textColor) ?? pick("text"),
      "--ds-muted": overrideColor(appearanceOverrides.mutedColor) ?? pick("muted"),
      "--ds-line": borderOpacity === null ? themeLine : `rgb(${rgbString(themeLine)} / ${borderOpacity / 100})`,
    };

    for (const [name, value] of Object.entries(variables)) {
      if (typeof value === "string" && value) setStyleProperty(root, name, value);
    }
    if (overrideColor(appearanceOverrides.textColor)) setStyleProperty(root, "--ds-base-text", pick("text"));
    if (overrideColor(appearanceOverrides.mutedColor)) setStyleProperty(root, "--ds-base-muted", pick("muted"));
    if (accentOverride || explicit.has("accent")) {
      const accentInk = readableAccentInk(
        accent,
        overrideColor(appearanceOverrides.composerColor) ?? variables["--ds-panel"],
        surfaceAlphas.composer ?? panelAlpha,
      );
      if (accentInk) setStyleProperty(root, "--ds-on-accent", accentInk);
    }
    const publicColors = {
      "--ds-theme-color-background": `rgb(${rgbString(variables["--ds-bg"])} / ${backgroundAlpha})`,
      "--ds-theme-color-panel": `rgb(${rgbString(variables["--ds-panel"])} / ${panelAlpha})`,
      "--ds-theme-color-panel-alt": `rgb(${rgbString(variables["--ds-panel-2"])} / ${panelAltAlpha})`,
      "--ds-theme-color-accent": variables["--ds-green"],
      "--ds-theme-color-accent-alt": variables["--ds-lime"],
      "--ds-theme-color-secondary": variables["--ds-cyan"],
      "--ds-theme-color-highlight": variables["--ds-purple"],
      "--ds-theme-color-text": variables["--ds-text"],
      "--ds-theme-color-muted": variables["--ds-muted"],
      "--ds-theme-color-line": variables["--ds-line"],
    };
    for (const [name, value] of Object.entries(publicColors)) {
      if (typeof value === "string" && value) setStyleProperty(root, name, value);
    }
    setStyleProperty(root, "--ds-theme-surface-radius", "12px");
    setStyleProperty(root, "--ds-theme-surface-opacity", "1");
    setStyleProperty(root, "--ds-theme-surface-blur", "0px");
    setStyleProperty(root, "--ds-theme-font-family", "system");
    setStyleProperty(root, "--ds-theme-font-scale", "1");
    setStyleProperty(root, "--ds-theme-surface-border-alpha", String(borderOpacity === null ? 0.14 : borderOpacity / 100));
    setStyleProperty(root, "--ds-theme-surface-shadow", "soft");
    setStyleProperty(root, "--ds-theme-image-zoom", "1");
    setStyleProperty(root, "--ds-theme-image-dim", "0");
    setStyleProperty(root, "--ds-theme-image-task-intensity", "0.35");
    setStyleProperty(root, "--ds-theme-density-scale", "standard");
    setStyleProperty(root, "--ds-theme-motion-level", "standard");
    const rgbVariables = {
      "--ds-bg-rgb": variables["--ds-bg"],
      "--ds-panel-rgb": variables["--ds-panel"],
      "--ds-panel-2-rgb": variables["--ds-panel-2"],
      "--ds-accent-rgb": variables["--ds-green"],
      "--ds-accent-alt-rgb": variables["--ds-lime"],
      "--ds-secondary-rgb": variables["--ds-cyan"],
      "--ds-highlight-rgb": variables["--ds-purple"],
      "--ds-text-rgb": variables["--ds-text"],
      "--ds-muted-rgb": variables["--ds-muted"],
      "--ds-line-rgb": variables["--ds-line"],
    };
    for (const [name, value] of Object.entries(rgbVariables)) {
      const rgb = rgbString(value);
      if (rgb) setStyleProperty(root, name, rgb);
    }
    setStyleProperty(root, "--dream-skin-name", cssString(THEME.name || "Codex Dream Skin"));
    setStyleProperty(root, "--dream-skin-tagline", cssString(THEME.tagline || "Make something wonderful."));
    setStyleProperty(root, "--dream-skin-quote", cssString(THEME.quote || "MAKE SOMETHING WONDERFUL"));
    setStyleProperty(root, "--dream-skin-brand-subtitle", cssString(
      THEME.brandSubtitle || "CODEX DREAM SKIN",
    ));
    setStyleProperty(root, "--dream-skin-status", cssString(THEME.statusText || "DREAM SKIN ONLINE"));
    setStyleProperty(root, "--dream-skin-project-prefix", cssString(THEME.projectPrefix || "选择项目 · "));
    setStyleProperty(root, "--dream-skin-project-label", cssString(THEME.projectLabel || "◉  选择项目"));
  };

  const applyArtMetadata = (root) => {
    const profile = artAnalysis || ART_METADATA;
    const inferredSafe = profile?.safeArea || "center";
    const safeArea = ART.safeArea && ART.safeArea !== "auto" ? ART.safeArea : inferredSafe;
    const canonicalSafe = ["left", "right", "center", "none"].includes(safeArea)
      ? safeArea : "center";
    const focusX = typeof ART.focusX === "number" ? ART.focusX
      : profile?.focusX ?? (safeArea === "left" ? 0.72 : safeArea === "right" ? 0.28 : 0.5);
    const focusY = typeof ART.focusY === "number" ? ART.focusY : profile?.focusY ?? 0.5;
    const taskMode = ART.taskMode && ART.taskMode !== "auto"
      ? ART.taskMode : profile?.taskMode || "ambient";
    const wide = profile?.wide || profile?.aspect === "wide" || profile?.aspect === "ultrawide";
    const aspect = profile?.aspect || "unknown";
    const focusXValue = `${(clamp(focusX, 0, 1) * 100).toFixed(2)}%`;
    const focusYValue = `${(clamp(focusY, 0, 1) * 100).toFixed(2)}%`;

    setAttribute(root, "data-dream-art-wide", wide ? "true" : "false");
    setAttribute(root, "data-dream-art-safe", canonicalSafe);
    setAttribute(root, "data-dream-task-mode", taskMode);
    setAttribute(root, "data-dream-art-safe-area", safeArea);
    setAttribute(root, "data-dream-art-task-mode", taskMode);
    setAttribute(root, "data-dream-art-aspect", aspect);
    setAttribute(root, "data-dream-art-ready", artAnalysis ? "true" : "false");
    setStyleProperty(root, "--dream-art-focus-x", focusXValue);
    setStyleProperty(root, "--dream-art-focus-y", focusYValue);
    setStyleProperty(root, "--dream-art-position", `${focusXValue} ${focusYValue}`);
    setStyleProperty(root, "--dream-skin-focus-x", focusXValue);
    setStyleProperty(root, "--dream-skin-focus-y", focusYValue);
    setStyleProperty(root, "--dream-skin-art-position", `${focusXValue} ${focusYValue}`);
    setStyleProperty(root, "--ds-theme-image-focus-x", String(Number(focusX.toFixed(4))));
    setStyleProperty(root, "--ds-theme-image-focus-y", String(Number(focusY.toFixed(4))));
  };

  const analyzeArt = () => new Promise((resolve) => {
    const startedAt = now();
    metrics.analysisRuns += 1;
    if (typeof window.Image !== "function" || !document?.createElement) {
      metrics.analysisMs = Number((now() - startedAt).toFixed(3));
      resolve(null);
      return;
    }
    const image = new window.Image();
    let settled = false;
    const finish = (value) => {
      if (settled) return;
      settled = true;
      if (analysisTimer) clearTimeout(analysisTimer);
      analysisTimer = null;
      metrics.analysisMs = Number((now() - startedAt).toFixed(3));
      resolve(value);
    };
    analysisTimer = setTimeout(() => finish(null), 6000);
    image.onerror = () => finish(null);
    image.onload = () => {
      try {
        const ratio = image.naturalWidth / image.naturalHeight;
        if (!Number.isFinite(ratio) || ratio <= 0) throw new Error("Invalid image dimensions");
        const maxDimension = 96;
        const width = Math.max(16, Math.round(ratio >= 1 ? maxDimension : maxDimension * ratio));
        const height = Math.max(16, Math.round(ratio >= 1 ? maxDimension / ratio : maxDimension));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext?.("2d", { willReadFrequently: true });
        if (!context) throw new Error("Canvas is unavailable");
        context.drawImage(image, 0, 0, width, height);
        const data = context.getImageData(0, 0, width, height).data;
        const samples = new Array(width * height);
        const bins = Array.from({ length: 24 }, () => ({ weight: 0, r: 0, g: 0, b: 0 }));
        let lightTotal = 0;
        let count = 0;

        for (let y = 0; y < height; y += 1) {
          for (let x = 0; x < width; x += 1) {
            const offset = (y * width + x) * 4;
            if (data[offset + 3] < 32) continue;
            const rgb = { r: data[offset], g: data[offset + 1], b: data[offset + 2] };
            const light = (0.2126 * rgb.r + 0.7152 * rgb.g + 0.0722 * rgb.b) / 255;
            const hsl = rgbToHsl(rgb);
            samples[y * width + x] = { light, saturation: hsl.s };
            lightTotal += light;
            count += 1;
            if (hsl.s >= 0.16 && hsl.l >= 0.16 && hsl.l <= 0.86) {
              const bin = bins[Math.min(23, Math.floor(hsl.h / 15))];
              const weight = hsl.s * (1 - Math.abs(hsl.l - 0.52) * 0.85);
              bin.weight += weight;
              bin.r += rgb.r * weight;
              bin.g += rgb.g * weight;
              bin.b += rgb.b * weight;
            }
          }
        }
        if (!count) throw new Error("Image has no visible pixels");
        const brightness = lightTotal / count;
        const information = (start, end) => {
          let total = 0;
          let totalSquared = 0;
          let edges = 0;
          let edgeCount = 0;
          let pixels = 0;
          for (let y = 0; y < height; y += 1) {
            for (let x = start; x < end; x += 1) {
              const sample = samples[y * width + x];
              if (!sample) continue;
              total += sample.light;
              totalSquared += sample.light * sample.light;
              pixels += 1;
              const previous = x > start ? samples[y * width + x - 1] : null;
              const above = y > 0 ? samples[(y - 1) * width + x] : null;
              if (previous) { edges += Math.abs(sample.light - previous.light); edgeCount += 1; }
              if (above) { edges += Math.abs(sample.light - above.light); edgeCount += 1; }
            }
          }
          const mean = pixels ? total / pixels : 0;
          const variance = pixels ? Math.max(0, totalSquared / pixels - mean * mean) : 1;
          return Math.sqrt(variance) * 0.58 + (edgeCount ? edges / edgeCount : 1) * 0.42;
        };
        const zoneWidth = Math.max(1, Math.floor(width * 0.38));
        const leftInformation = information(0, zoneWidth);
        const rightInformation = information(width - zoneWidth, width);
        let safeArea = "center";
        if (leftInformation < rightInformation * 0.86) safeArea = "left";
        else if (rightInformation < leftInformation * 0.86) safeArea = "right";

        let saliencyTotal = 0;
        let saliencyX = 0;
        let saliencyY = 0;
        for (let y = 0; y < height; y += 1) {
          for (let x = 0; x < width; x += 1) {
            const sample = samples[y * width + x];
            if (!sample) continue;
            const previous = x > 0 ? samples[y * width + x - 1] : null;
            const above = y > 0 ? samples[(y - 1) * width + x] : null;
            const edge = (previous ? Math.abs(sample.light - previous.light) : 0) +
              (above ? Math.abs(sample.light - above.light) : 0);
            const weight = 0.01 + Math.abs(sample.light - brightness) * 0.48 +
              sample.saturation * 0.34 + edge * 0.28;
            saliencyTotal += weight;
            saliencyX += (x + 0.5) / width * weight;
            saliencyY += (y + 0.5) / height * weight;
          }
        }
        let focusX = saliencyTotal ? saliencyX / saliencyTotal : 0.5;
        let focusY = saliencyTotal ? saliencyY / saliencyTotal : 0.5;
        if (safeArea === "left") focusX = Math.max(0.64, focusX);
        if (safeArea === "right") focusX = Math.min(0.36, focusX);
        focusX = clamp(focusX, 0.12, 0.88);
        focusY = clamp(focusY, 0.18, 0.82);

        const accentBin = bins.reduce((best, candidate) => candidate.weight > best.weight ? candidate : best, bins[0]);
        const accentRgb = accentBin.weight > 0 ? {
          r: accentBin.r / accentBin.weight,
          g: accentBin.g / accentBin.weight,
          b: accentBin.b / accentBin.weight,
        } : null;
        const aspect = ratio >= 2.25 ? "ultrawide" : ratio >= 1.45 ? "wide"
          : ratio >= 1.08 ? "landscape" : ratio >= 0.9 ? "square" : "portrait";
        finish({
          width: image.naturalWidth,
          height: image.naturalHeight,
          ratio,
          wide: ratio >= 1.75,
          aspect,
          brightness,
          shell: brightness >= 0.58 ? "light" : "dark",
          safeArea,
          focusX,
          focusY,
          taskMode: ratio >= 2.25 ? "banner" : "ambient",
          accentRgb,
        });
      } catch {
        finish(null);
      }
    };
    image.src = artUrl;
  });

  const installStyle = () => {
    try {
      if (!("adoptedStyleSheets" in document) || typeof CSSStyleSheet !== "function") {
        throw new Error("Constructable stylesheets are unavailable");
      }
      const sheet = new CSSStyleSheet();
      if (typeof sheet.replaceSync !== "function") throw new Error("replaceSync is unavailable");
      sheet.replaceSync(cssText);
      const retained = [...document.adoptedStyleSheets]
        .filter((candidate) => !styleRegistry.has(candidate));
      document.adoptedStyleSheets = [...retained, sheet];
      styleRegistry.clear();
      styleRegistry.add(sheet);
      document.getElementById(STYLE_ID)?.remove();
      styleSheet = sheet;
      styleMode = "adopted";
      return;
    } catch {
      styleSheet = null;
    }

    styleNode = document.getElementById(STYLE_ID) || document.createElement("style");
    styleNode.id = STYLE_ID;
    styleNode.textContent = cssText;
    if (!styleNode.parentElement) (document.head || document.documentElement).appendChild(styleNode);
    styleMode = "style";
  };

  const ensureStyle = () => {
    if (styleMode === "adopted" && styleSheet) {
      const current = [...document.adoptedStyleSheets];
      if (!current.includes(styleSheet)) {
        document.adoptedStyleSheets = [...current, styleSheet];
        metrics.styleRepairs += 1;
      }
      return;
    }
    if (styleNode && document.getElementById(STYLE_ID) !== styleNode) {
      document.getElementById(STYLE_ID)?.remove();
      (document.head || document.documentElement).appendChild(styleNode);
      metrics.styleRepairs += 1;
    }
  };

  installStyle();

  const applyRootState = (root) => {
    metrics.rootPasses += 1;
    ensureStyle();
    const shell = resolvedShell();
    setAttribute(root, "data-dream-skin", "active");
    if (isTakemiTheme()) setAttribute(root, "data-takemi-theme", "true");
    else root.removeAttribute("data-takemi-theme");
    setAttribute(root, SHELL_ATTR, shell);
    setStyleProperty(root, "--dream-skin-art", `url("${artUrl}")`);
    applyTheme(root, shell);
    applyArtMetadata(root);
    return shell;
  };

  // Codex 26.930 retains previous routes in the DOM. Their anchors must not
  // select the active scope or receive public theme-part markers.
  const queryAll = (selector) => {
    if (!selector) return [];
    try {
      return [...document.querySelectorAll(selector)]
        .filter((node) => !node.closest?.('[data-app-shell-active-page="false"]'));
    } catch { return []; }
  };
  const selectorHit = (key) => queryAll(selectorByKey.get(key)?.selector).length > 0;
  const stableTestidHit = (testid) => queryAll(stableTestidSelector(testid)).length > 0;

  const partNodes = new Set();
  const composerBorderRestores = new Map();
  const selectorNodes = (key) => queryAll(selectorByKey.get(key)?.selector);
  const genericNodes = (selector) => queryAll(selector)
    .filter((node) => node && typeof node.setAttribute === "function");
  const genericInputNodes = () => genericNodes(
    'textarea, [contenteditable="true"], [role="textbox"]',
  ).filter((node) => !node.closest?.('[role="dialog"], [aria-modal="true"]'));
  const resolvedMainNode = () => {
    const exact = selectorNodes("shell-main")[0];
    if (exact) return exact;
    for (const input of genericInputNodes()) {
      const main = input.closest?.('main, [role="main"]');
      if (main && typeof main.setAttribute === "function") return main;
    }
    return genericNodes('main, [role="main"]')
      .find((node) => !node.closest?.('[role="dialog"], [aria-modal="true"]')) ?? null;
  };
  const fallbackMainNodes = () => selectorNodes("shell-main").length
    ? [] : [resolvedMainNode()].filter(Boolean);
  const fallbackSidebarNodes = () => {
    if (selectorNodes("left-panel").length) return [];
    const main = resolvedMainNode();
    const mainParent = main?.parentElement;
    if (!main || !mainParent) return [];
    const candidate = genericNodes('aside, nav[aria-label]')
      .filter((node) => !main.contains?.(node))
      .filter((node) => !node.closest?.('[role="dialog"], [aria-modal="true"]'))
      .find((node) => node.parentElement === mainParent
        || node.parentElement?.parentElement === mainParent
        || node.parentElement === mainParent.parentElement);
    return candidate ? [candidate] : [];
  };
  const fallbackComposerNodes = () => selectorNodes("composer-chrome").length
    ? [] : (() => {
      const main = resolvedMainNode();
      for (const input of genericInputNodes()) {
        if (main && !main.contains?.(input)) continue;
        const layoutRoot = input.closest?.('[class*="_ComposerLayoutRoot_"]');
        if (layoutRoot && (!main || main.contains?.(layoutRoot))) return [layoutRoot];
        const semanticOwner = input.closest?.(
          '.composer-surface-chrome, [data-composer-surface-variant][data-composer-radius-variant], ' +
          '[class*="_ComposerLayoutRoot_"]',
        );
        if (semanticOwner && (!main || main.contains?.(semanticOwner))) return [semanticOwner];
        const ownerSelector =
          '[data-testid*="composer" i], [data-testid*="prompt" i], ' +
          '[class*="composer" i], [class*="prompt" i]';
        const nearest = input.closest?.(ownerSelector);
        if (!nearest || (main && !main.contains?.(nearest))) continue;
        let owner = nearest;
        for (let parent = nearest.parentElement; parent && parent !== main;
          parent = parent.parentElement) {
          if (parent.matches?.(ownerSelector)) owner = parent;
        }
        return [owner];
      }
      return [];
    })();
  const fallbackComposerToolbarNodes = (composerNodes) => {
    if (selectorNodes("composer-toolbar").length || !composerNodes.length) return [];
    return genericNodes(
      '[data-composer-footer-responsive], [class*="_ComposerLayoutFooter_"], [class*="_footer_"]',
    ).filter((node) => composerNodes.some((composer) =>
      composer !== node && composer.contains?.(node)));
  };
  const addPart = (desired, part, nodes) => {
    for (const node of nodes) {
      if (node && typeof node.setAttribute === "function" && !desired.has(node)) {
        desired.set(node, part);
      }
    }
  };
  const restoreComposerBorders = (node) => {
    const saved = composerBorderRestores.get(node);
    if (!saved) return;
    for (const [property, { value, priority }] of saved) {
      if (value) node.style.setProperty(property, value, priority);
      else node.style.removeProperty(property);
      metrics.styleWrites += 1;
    }
    composerBorderRestores.delete(node);
  };
  const refreshComposerBorders = (composerNodes) => {
    if (isTakemiTheme()) {
      for (const node of [...composerBorderRestores.keys()]) restoreComposerBorders(node);
      return;
    }
    const desired = new Set(COMPOSER_BORDER_BRIDGES.length ? composerNodes : []);
    for (const node of composerBorderRestores.keys()) {
      if (!desired.has(node)) restoreComposerBorders(node);
    }
    for (const node of desired) {
      if (!node?.style || composerBorderRestores.has(node)) continue;
      const saved = new Map();
      for (const { property, variable } of COMPOSER_BORDER_BRIDGES) {
        saved.set(property, {
          value: node.style.getPropertyValue(property),
          priority: node.style.getPropertyPriority(property),
        });
        const localColor = property.endsWith("color") && overrideNumber(appearanceOverrides.borderOpacity) !== null;
        node.style.setProperty(property, localColor ? "var(--ds-line)" : `var(${variable})`, "important");
        metrics.styleWrites += 1;
      }
      composerBorderRestores.set(node, saved);
    }
  };
  const resolvedMessageNodes = () => selectorNodes("message").map((node) => {
    if (!node?.hasAttribute?.("data-local-conversation-user-anchor")) return node;
    const bubble = node.querySelector?.(
      '[class*="max-w-"][class*="rounded-2xl"][class*="text-start"]',
    );
    if (bubble) return bubble;
    if (node.querySelector?.(
      'button[data-composer-attachment-pill][data-slot="popover-trigger"][aria-haspopup="dialog"]',
    ) && !node.querySelector?.("[data-user-message-bubble]")) return null;
    return node;
  });
  const refreshParts = () => {
    metrics.partPasses += 1;
    const desired = new Map();
    addPart(desired, "root", [document.documentElement]);
    addPart(desired, "sidebar", [...selectorNodes("left-panel"), ...fallbackSidebarNodes()]);
    addPart(desired, "header", selectorNodes("header-tint"));
    // Route-specific parts win when a generic shell collapses home and main
    // onto the same element.
    addPart(desired, "home", [...selectorNodes("home-route"), ...selectorNodes("work-home-route")]);
    addPart(desired, "main", [...selectorNodes("shell-main"), ...fallbackMainNodes()]);
    addPart(desired, "project-list", selectorNodes("project-selector"));
    addPart(desired, "thread", selectorNodes("thread-surface"));
    addPart(desired, "message", resolvedMessageNodes());
    const composerNodes = [...selectorNodes("composer-chrome"), ...fallbackComposerNodes()];
    addPart(desired, "composer", composerNodes);
    addPart(desired, "composer-toolbar", [
      ...selectorNodes("composer-toolbar"), ...fallbackComposerToolbarNodes(composerNodes),
    ]);
    addPart(desired, "dialog", selectorNodes("overlay-dialog"));
    if (isTakemiTheme()) {
      addPart(desired, "menu", queryAll('[role="menu"]'));
      addPart(desired, "tooltip", queryAll('[role="tooltip"]'));
    }
    const homeHero = selectorNodes("game-source")[0] ??
      selectorNodes("home-icon")[0]?.parentElement;
    addPart(desired, "home-hero", homeHero ? [homeHero] : []);

    for (const node of partNodes) {
      if (!desired.has(node)) {
        node.removeAttribute?.(PART_ATTR);
        metrics.partWrites += 1;
      }
    }
    partNodes.clear();
    for (const [node, part] of desired) {
      if (node.getAttribute?.(PART_ATTR) !== part) {
        node.setAttribute(PART_ATTR, part);
        metrics.partWrites += 1;
      }
      partNodes.add(node);
    }
    refreshComposerBorders(composerNodes);
  };

  const predicateNodes = CSS_PREDICATES.map(() => new Set());
  const refreshPredicates = () => {
    if (!CSS_PREDICATES.length) return;
    const startedAt = now();
    metrics.predicatePasses += 1;
    CSS_PREDICATES.forEach(({ selector, attribute, branches }, index) => {
      // Find the rare landmarks first. Running an unanchored :has() query over
      // every element repeats subtree searches, even when the landmark is absent.
      const candidates = new Set();
      for (const branch of branches) {
        for (const leaf of document.querySelectorAll(branch.selector)) {
          if (branch.relation === "sibling" || branch.relation === "adjacent") {
            for (let ancestor = leaf; ancestor; ancestor = ancestor.parentElement) {
              for (let sibling = ancestor.previousElementSibling; sibling; sibling = sibling.previousElementSibling) {
                candidates.add(sibling);
              }
            }
          } else {
            for (let ancestor = leaf.parentElement; ancestor; ancestor = ancestor.parentElement) candidates.add(ancestor);
          }
        }
      }
      // Native editor contents never own these structural skin surfaces.
      // Their mutation observer normalizes unexpected attribute writes.
      const desired = new Set([...candidates].filter((node) =>
        !node.closest?.('[contenteditable="true"], .ProseMirror') && node.matches(selector)));
      const previous = predicateNodes[index];
      for (const node of previous) {
        if (!desired.has(node)) {
          node.removeAttribute(attribute);
          metrics.predicateWrites += 1;
        }
      }
      for (const node of desired) {
        if (node.getAttribute(attribute) !== "true") {
          node.setAttribute(attribute, "true");
          metrics.predicateWrites += 1;
        }
      }
      predicateNodes[index] = desired;
    });
    metrics.predicateMs += now() - startedAt;
  };
  const removePredicates = () => {
    CSS_PREDICATES.forEach(({ attribute }, index) => {
      // Sets retain detached owners so cleanup also restores removed routes.
      const nodes = new Set([...predicateNodes[index], ...document.querySelectorAll(`[${attribute}]`)]);
      for (const node of nodes) node.removeAttribute(attribute);
      predicateNodes[index].clear();
    });
  };

  const removeParts = () => {
    for (const node of [...composerBorderRestores.keys()]) restoreComposerBorders(node);
    for (const node of partNodes) node.removeAttribute?.(PART_ATTR);
    partNodes.clear();
    for (const node of document.querySelectorAll(`[${PART_ATTR}]`)) node.removeAttribute?.(PART_ATTR);
  };

  const scopeMatches = (scope, baseState, overlay) => {
    const active = new Set([baseState]);
    if (baseState !== "settings") active.add("all");
    if (overlay) active.add("overlay");
    const tokens = String(scope || "all").toLowerCase().match(/[a-z]+/g) || ["all"];
    return tokens.some((token) => token !== "config" && active.has(token));
  };

  const detectScope = () => {
    const overlay = selectorHit("overlay-menu") || selectorHit("overlay-dialog") ||
      selectorHit("overlay-popper");
    const workHome = selectorHit("work-home-route");
    let baseState = "thread";
    if (selectorHit("settings-panel") || selectorHit("appearance-radio") ||
      stableTestidHit("theme-preview")) baseState = "settings";
    else if (workHome || selectorHit("home-icon") || selectorHit("home-route")) baseState = "home";
    else if (!selectorHit("shell-main") && !queryAll('main, [role="main"]').length) baseState = "settings";
    const missingL1 = SELECTOR_CONTRACT.selectors
      .filter((entry) => entry.tier === "L1" && entry.required &&
        scopeMatches(entry.scope, baseState, overlay) && !selectorHit(entry.key)
        // Work supplies a complete semantic home route instead of the legacy
        // icon + ancestor pair. Other required shell/readiness checks remain.
        && !(workHome && (entry.key === "home-icon" || entry.key === "home-route")))
      .map((entry) => entry.key);
    return {
      state: overlay ? "overlay" : baseState,
      baseState,
      overlay,
      // Settings replaces (or partially replaces) the app shell on macOS and
      // can retain a shell on Windows.  It is therefore always an L0 scope;
      // never treat the absence of the home/thread L1 anchors as a failure.
      level: baseState === "settings" || missingL1.length ? "L0" : "L1",
      missingL1,
    };
  };

  const refreshScope = () => {
    metrics.routePasses += 1;
    const scope = detectScope();
    const state = window[STATE_KEY];
    if (state?.installToken === installToken) state.scope = scope;
    return scope;
  };

  const ensure = ({ root: rootPass = true, scope: scopePass = false, parts: partPass = false } = {}) => {
    if (window[DISABLED_KEY]) return;
    const root = document.documentElement;
    if (!root) return;
    metrics.ensureCalls += 1;
    if (rootPass) applyRootState(root);
    if (partPass) {
      refreshParts();
      refreshPredicates();
      refreshTakemiSurfaces();
    }
    if (scopePass) refreshScope();
  };

  const cleanup = () => {
    const state = window[STATE_KEY];
    if (state?.installToken !== installToken) return false;
    window[DISABLED_KEY] = true;
    const root = document.documentElement;
    for (const name of ROOT_ATTRS) root?.removeAttribute(name);
    cleanupTakemiSurfaces();
    for (const attribute of [...(root?.attributes || [])]) {
      if (attribute.name.startsWith("data-dream-")) root.removeAttribute(attribute.name);
    }
    for (const name of THEME_VARIABLES) root?.style.removeProperty(name);
    for (const property of [...(root?.style || [])]) {
      if (property.startsWith("--dream-") || property.startsWith("--ds-")) {
        root.style.removeProperty(property);
      }
    }
    removeParts();
    removePredicates();
    state?.rootObserver?.disconnect();
    state?.partObserver?.disconnect();
    if (bodyReadyHandler && typeof document.removeEventListener === "function") {
      document.removeEventListener("DOMContentLoaded", bodyReadyHandler);
    }
    if (state?.timer) clearInterval(state.timer);
    if (state?.scheduler?.timeout) clearTimeout(state.scheduler.timeout);
    if (analysisTimer) clearTimeout(analysisTimer);
    if (state?.mediaHandler && state?.mediaQuery) {
      try { state.mediaQuery.removeEventListener("change", state.mediaHandler); } catch {}
    }
    if (state?.navigationHandler && state?.navigation) {
      try { state.navigation.removeEventListener("navigate", state.navigationHandler); } catch {}
    }
    if (styleSheet) {
      try {
        document.adoptedStyleSheets = [...document.adoptedStyleSheets]
          .filter((candidate) => candidate !== styleSheet);
      } catch {}
      styleRegistry.delete(styleSheet);
    }
    styleNode?.remove();
    if (document.getElementById(STYLE_ID) === styleNode) document.getElementById(STYLE_ID)?.remove();
    if (styleRegistry.size === 0) delete window[STYLE_REGISTRY_KEY];
    if (state?.artUrl) URL.revokeObjectURL(state.artUrl);
    delete window[STATE_KEY];
    return true;
  };

  const scheduler = { timeout: null, root: false, scope: false, parts: false };
  const flushScheduledEnsure = () => {
    if (scheduler.timeout) clearTimeout(scheduler.timeout);
    scheduler.timeout = null;
    const pending = { root: scheduler.root, scope: scheduler.scope, parts: scheduler.parts };
    scheduler.root = false;
    scheduler.scope = false;
    scheduler.parts = false;
    ensure(pending);
  };
  const scheduleEnsure = ({ root = false, scope = false, parts = false } = {}, delay = 64) => {
    scheduler.root ||= root;
    scheduler.scope ||= scope;
    scheduler.parts ||= parts;
    if (scheduler.timeout) return;
    scheduler.timeout = setTimeout(flushScheduledEnsure, delay);
  };
  if (typeof MutationObserver === "function") {
    rootObserver = new MutationObserver(() => scheduleEnsure({ root: true }));
    // SPA route changes are observable as DOM mutations even when Chromium's
    // Navigation API emits no event. Keep verification scope and public parts
    // derived from the same post-mutation tree.
    const predicateClass = /main-surface|_MainContentSurface_|home-banners|_homeUtilityBar_|_ComposerHomeUtilityBar_|horizontal-scroll-fade-mask|group\/project-selector/;
    partObserver = new MutationObserver((records) => {
      const changed = records.some((record) => {
        if (record.type !== "attributes") return true;
        const current = record.target.getAttribute(record.attributeName);
        if (record.oldValue === current) return false;
        if (record.attributeName !== "class") return true;
        const structuralClasses = (value) => String(value || "").split(/\s+/)
          .filter((token) => predicateClass.test(token)).sort().join(" ");
        return structuralClasses(record.oldValue) !== structuralClasses(current);
      });
      if (changed) scheduleEnsure({ scope: true, parts: true }, 80);
    });
  }

  let mediaQuery = null;
  let mediaHandler = null;
  try {
    mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    mediaHandler = () => scheduleEnsure({ root: true });
  } catch {}

  const navigationApi = window.navigation && typeof window.navigation.addEventListener === "function"
    ? window.navigation : null;
  const navigationHandler = navigationApi ? () => {
    metrics.navigationEvents += 1;
    scheduleEnsure({ scope: true, parts: true }, 180);
  } : null;

  window[STATE_KEY] = {
    ensure,
    cleanup,
    rootObserver,
    partObserver,
    timer: null,
    scheduler,
    mediaQuery,
    mediaHandler,
    navigation: navigationApi,
    navigationHandler,
    artUrl,
    installToken,
    styleMode,
    styleNode,
    styleSheet,
    styleRevision: STYLE_REVISION,
    analysis: artAnalysis,
    artMetadata: ART_METADATA,
    scope: null,
    selectorsSchema: SELECTOR_CONTRACT.schema,
    metrics,
    version: VERSION,
    themeId: THEME.id || "custom",
    revision: PAYLOAD_REVISION,
    detectShellAppearance,
  };
  const firstEnsureStartedAt = now();
  ensure({ root: true, parts: true });
  const initialScope = refreshScope();
  metrics.firstEnsureMs = Number((now() - firstEnsureStartedAt).toFixed(3));

  const observeAttributes = (node) => {
    if (!rootObserver || !node) return;
    rootObserver.observe(node, {
      attributes: true,
      attributeFilter: ["class", "data-theme", "data-appearance", "data-color-mode", "lang"],
    });
  };
  const observePartTree = (node) => {
    if (!partObserver || !node) return;
    partObserver.observe(node, {
      childList: true, subtree: true,
      attributes: true, attributeOldValue: true,
      attributeFilter: [
        "class", "role", "data-testid", "data-app-shell-main-surface",
        "data-app-shell-active-page", "data-rail-home-surface", "data-codex-composer-root", "type",
        "data-mention-list-scroll-area",
      ],
    });
  };
  observeAttributes(document.documentElement);
  const observeBody = () => {
    observeAttributes(document.body);
    observePartTree(document.body);
  };
  if (document.body) observeBody();
  else if (typeof document.addEventListener === "function") {
    bodyReadyHandler = () => {
      if (!window[DISABLED_KEY]) {
        observeBody();
        scheduleEnsure({ scope: true, parts: true }, 0);
      }
    };
    document.addEventListener("DOMContentLoaded", bodyReadyHandler, { once: true });
  }
  const timer = setInterval(() => {
    metrics.safetyPasses += 1;
    ensure({ root: true });
  }, 30000);
  window[STATE_KEY].timer = timer;
  if (mediaHandler && mediaQuery && typeof mediaQuery.addEventListener === "function") {
    mediaQuery.addEventListener("change", mediaHandler);
  }
  if (navigationHandler && navigationApi) {
    navigationApi.addEventListener("navigate", navigationHandler);
  }
  const analysisPromise = artAnalysis || !p5rNeedsArtAnalysis() ? Promise.resolve(null) : analyzeArt();
  window[STATE_KEY].analysisTimer = analysisTimer;
  analysisPromise.then((analysis) => {
    const state = window[STATE_KEY];
    if (!analysis || state?.installToken !== installToken || window[DISABLED_KEY]) return;
    artAnalysis = analysis;
    state.analysis = analysis;
    if (typeof THEME.artKey === "string") {
      analysisCache.set(THEME.artKey, analysis);
      while (analysisCache.size > 8) analysisCache.delete(analysisCache.keys().next().value);
    }
    ensure({ root: true });
  }).catch(() => {});
  return {
    installed: true,
    version: VERSION,
    themeId: THEME.id || "custom",
    revision: PAYLOAD_REVISION,
    shell: resolvedShell(),
    scope: initialScope,
    styleMode,
    analysis: artAnalysis,
  };
})(__DREAM_SKIN_CSS_JSON__, __DREAM_SKIN_ART_JSON__, __DREAM_SKIN_THEME_JSON__)
