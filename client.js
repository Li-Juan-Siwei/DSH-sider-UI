window.__ModuleLoader__.load({
  id: '@local/dsh-workspace-folder-button',
  factory() {
    const NS = 'workspaceFolderButton'
    const STYLE_ID = 'dsh-workspace-folder-button-style'
    const SECTION_CLASS = 'dsh-workspace-files-section'
    const DIVIDER_CLASS = 'dsh-workspace-files-divider'
    const TOGGLE_CLASS = 'dsh-workspace-files-toggle'
    const PANEL_CLASS = 'dsh-workspace-files'
    const SESSION_PREFIX = 'session:'
    const zh = {
      'browse': '浏览文件',
      'browse.aria': '浏览当前工作区的文件',
      'files.label': '工作区“{name}”的文件',
      'files.loading': '正在读取文件…',
      'files.empty': '此文件夹为空',
      'files.error': '无法读取此文件夹',
      'files.noSession': '该工作区还没有可用于读取文件的会话',
      'files.retry': '重试',
      'files.truncated': '仅显示前 {count} 项',
      'files.preview': '在侧边栏预览文件“{name}”',
      'preview.failed': '无法在侧边栏预览这个文件',
    }
    const en = {
      'browse': 'Browse files',
      'browse.aria': 'Browse files in the current workspace',
      'files.label': 'Files in workspace {name}',
      'files.loading': 'Loading files…',
      'files.empty': 'This folder is empty',
      'files.error': 'Could not read this folder',
      'files.noSession': 'This workspace has no session that can read its files yet',
      'files.retry': 'Retry',
      'files.truncated': 'Showing the first {count} items',
      'files.preview': 'Preview {name} in the sidebar',
      'preview.failed': 'Could not preview this file in the sidebar',
    }
    const CSS = [
      `.${SECTION_CLASS}{box-sizing:border-box;flex:none;display:flex;flex-direction:column;width:100%;min-width:0;padding:2px 0 6px;color:var(--dsw-alias-label-secondary)}`,
      `.${DIVIDER_CLASS}{position:relative;box-sizing:border-box;height:5px}`,
      `.${DIVIDER_CLASS}::before{content:'';position:absolute;left:12px;right:12px;top:50%;height:1px;background:var(--dsw-alias-border-l2,rgba(128,128,128,.24));transform:translateY(-.5px);pointer-events:none}`,
      `.${TOGGLE_CLASS}{box-sizing:border-box;flex:none;display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer}`,
      `.${TOGGLE_CLASS}>svg{display:block;width:16px;height:16px;flex:none}`,
      `.${TOGGLE_CLASS}:hover{color:var(--dsw-alias-label-primary);background-color:var(--dsw-alias-interactive-bg-hover)}`,
      `.${TOGGLE_CLASS}[aria-expanded="true"]{color:var(--dsw-alias-label-secondary)}`,
      `.${TOGGLE_CLASS}:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary);outline-offset:1px}`,
      `.${TOGGLE_CLASS}:disabled{opacity:.45;cursor:default;background:transparent;color:var(--dsw-alias-label-secondary)}`,
      `.${PANEL_CLASS}{display:flex;flex-direction:column;min-width:0;margin:2px 0 4px;color:var(--dsw-alias-label-secondary)}`,
      `.${PANEL_CLASS}[hidden]{display:none}`,
      '.dsh-workspace-file-row,.dsh-workspace-file-message{box-sizing:border-box;display:flex;align-items:center;gap:6px;width:calc(100% - 16px);min-width:0;margin:0 8px;padding-right:8px;font-size:13px;line-height:20px}',
      '.dsh-workspace-file-row{height:28px;border:0;border-radius:var(--dsw-radius-md);background:transparent;color:inherit;font:inherit;font-size:13px;line-height:20px;text-align:left}',
      '.dsh-workspace-file-row[data-kind="directory"],.dsh-workspace-file-row[data-kind="file"]{cursor:pointer}',
      '.dsh-workspace-file-row[data-kind="directory"]:hover,.dsh-workspace-file-row[data-kind="file"]:hover{background-color:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}',
      '.dsh-workspace-file-row:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary);outline-offset:-2px}',
      '.dsh-workspace-file-caret{display:inline-flex;align-items:center;justify-content:center;flex:none;width:12px;height:12px;color:var(--dsw-alias-label-tertiary);transition:transform 120ms var(--ds-ease-in-out,ease)}',
      '.dsh-workspace-file-caret[data-open="true"]{transform:rotate(90deg)}',
      '.dsh-workspace-file-glyph{display:inline-flex;align-items:center;justify-content:center;flex:none;width:14px;height:14px;color:var(--dsw-alias-label-tertiary)}',
      '.dsh-workspace-file-glyph>svg{display:block;width:14px;height:14px}',
      '.dsh-workspace-file-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.dsh-workspace-file-spacer{flex:none;width:12px;height:12px}',
      '.dsh-workspace-file-message{min-height:28px;font-size:12px;line-height:18px;color:var(--dsw-alias-label-tertiary)}',
      '.dsh-workspace-file-message>span{min-width:0;overflow-wrap:anywhere}',
      '.dsh-workspace-file-retry{flex:none;margin-left:auto;padding:0;border:0;background:transparent;color:var(--dsw-alias-link,var(--dsw-alias-state-business-primary));font:inherit;cursor:pointer;text-decoration:underline;text-underline-offset:2px}',
      '.dsh-workspace-file-retry:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary);outline-offset:1px}',
      '@media (prefers-reduced-motion:reduce){.dsh-workspace-file-caret{transition:none}}',
    ].join('\n')
    const ICON_OPEN = [
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true" focusable="false">',
      '<path vector-effect="non-scaling-stroke" d="M12.3994 13.5986H2.04956C1.49728 13.5986 1.04956 13.1509 1.04956 12.5986V3.40137C1.04956 2.84908 1.49728 2.40137 2.04956 2.40137H4.76632C5.01016 2.40137 5.24561 2.49046 5.42836 2.6519L6.94088 3.98799C7.12364 4.14943 7.35908 4.23852 7.60293 4.23852H12.3994C12.9517 4.23852 13.3994 4.68624 13.3994 5.23852V7.16991"/>',
      '<path vector-effect="non-scaling-stroke" d="M2.55911 7.93683C2.67584 7.49906 3.07229 7.19446 3.52536 7.19446H13.6491C14.3061 7.19446 14.7846 7.81725 14.6153 8.45209L13.4411 12.856C13.3244 13.2938 12.9279 13.5984 12.4748 13.5984H2.35113C1.69411 13.5984 1.21562 12.9756 1.38489 12.3407L2.55911 7.93683Z"/>',
      '</svg>',
    ].join('')
    const ICON_CLOSED = [
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true" focusable="false">',
      '<path vector-effect="non-scaling-stroke" d="M1.50439 3.11059C1.50439 2.55831 1.95211 2.1106 2.50439 2.1106H5.43389C5.67773 2.1106 5.91318 2.19969 6.09593 2.36113L7.71649 3.79265C7.89924 3.95409 8.1347 4.04319 8.3785 4.04319H13.4958C14.0481 4.04319 14.4958 4.4909 14.4958 5.04319V12.8894C14.4958 13.4417 14.0481 13.8894 13.4958 13.8894H2.50439C1.95211 13.8894 1.50439 13.4417 1.50439 12.8894V4.04319V3.11059Z"/>',
      '<path vector-effect="non-scaling-stroke" d="M3.63501 7.66614H12.3647"/>',
      '</svg>',
    ].join('')
    const ICON_CARET = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M5.5 4.5C5.5 4.40714 5.52586 4.31612 5.57467 4.23713C5.62349 4.15815 5.69334 4.09431 5.77639 4.05279C5.85945 4.01126 5.95242 3.99368 6.0449 4.00202C6.13738 4.01036 6.22572 4.04429 6.3 4.1L10.967 7.6C11.0291 7.64657 11.0795 7.70697 11.1142 7.77639C11.1489 7.84582 11.167 7.92238 11.167 8C11.167 8.07762 11.1489 8.15418 11.1142 8.22361C11.0795 8.29303 11.0291 8.35343 10.967 8.4L6.3 11.9C6.22572 11.9557 6.13738 11.9896 6.0449 11.998C5.95242 12.0063 5.85945 11.9887 5.77639 11.9472C5.69334 11.9057 5.62349 11.8419 5.57467 11.7629C5.52586 11.6839 5.5 11.5929 5.5 11.5V4.5Z" fill="currentColor"/></svg>'
    // Keep the file glyph's left contour at the same x as the folder glyphs so
    // both columns start on the conversation-title line, not inside it.
    const ICON_FILE = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M2.1 1.9h6.4l3.3 3.3v9H2.1z"/><path d="M8.5 1.9v3.3h3.3"/></svg>'

    const samePath = (left, right) => {
      const normalize = (value) => {
        let key = String(value || '').replaceAll('\\', '/').replace(/\/+$/u, '')
        if (/^[a-zA-Z]:/u.test(key) || key.startsWith('//')) key = key.toLowerCase()
        return key
      }
      return normalize(left) === normalize(right)
    }
    const errorText = (error) => error instanceof Error ? error.message : (error?.message ?? String(error))
    const encodeFileSegment = (segment) => encodeURIComponent(segment).replace(/%3A/giu, ':')
    const sessionFileAddress = (sessionId, filePath) => {
      const normalized = filePath.replaceAll('\\', '/').replace(/^(?:\.\/)+/u, '')
      return `dsh-resource://file/session/${encodeFileSegment(sessionId)}/${normalized.split('/').map(encodeFileSegment).join('/')}`
    }

    // Sidebar top actions: New Session and all pinned panel shortcuts form one
    // icon-only toolbar whose spacing adapts to the pinned count. Kept in this
    // bundle with the profile placement and workspace file browser.
    const sidebarTopActions = (() => {
      const STYLE_ID = 'dsh-sidebar-top-actions-style'
      const NAV_CLASS = 'dsh-sidebar-top-actions'
      const WIDE_CLASS = 'dsh-sidebar-top-actions-wide'
      const CELL_CLASS = 'dsh-sidebar-top-action'
      const BUTTON_CLASS = 'dsh-sidebar-top-button'
      const UNPIN_CLASS = 'dsh-sidebar-top-unpin'
      const ROOT_CLASS = 'dsh-sidebar-top-toolbar-root'
      const SCROLL_REGION_CLASS = 'dsh-sidebar-top-scroll-region'
      const NEW_ROW_CLASS = 'dsh-sidebar-top-new-row'
      const NEW_BUTTON_CLASS = 'dsh-sidebar-top-new-button'
      const NEW_PSEUDO_CLASS = 'dsh-sidebar-top-new-pseudo-icon'
      const NEW_LABEL_CLASS = 'dsh-sidebar-top-new-label'
      const NEW_SHORTCUT_CLASS = 'dsh-sidebar-top-new-shortcut'
      const WITH_NEW_CLASS = 'dsh-sidebar-top-with-new'
      const PROFILE_BRAND_CLASS = 'dsh-sidebar-profile-hidden-brand'
      const PROFILE_FOOTER_CLASS = 'dsh-sidebar-profile-footer'
      const PROFILE_ROW_CLASS = 'dsh-sidebar-profile-row'
      const PROFILE_BUTTON_CLASS = 'dsh-sidebar-profile-button'
      const PROFILE_FIT_CLASS = 'dsh-sidebar-profile-fit-content'
      const PROFILE_MENU_CLASS = 'dsh-sidebar-profile-account-menu'
      const ALL_CLASSES = [
        NAV_CLASS, WIDE_CLASS, CELL_CLASS, BUTTON_CLASS, UNPIN_CLASS,
        ROOT_CLASS, SCROLL_REGION_CLASS, NEW_ROW_CLASS, NEW_BUTTON_CLASS, NEW_PSEUDO_CLASS, NEW_LABEL_CLASS, NEW_SHORTCUT_CLASS,
        WITH_NEW_CLASS,
        PROFILE_BRAND_CLASS, PROFILE_FOOTER_CLASS, PROFILE_ROW_CLASS, PROFILE_BUTTON_CLASS, PROFILE_FIT_CLASS, PROFILE_MENU_CLASS,
      ]
      const CSS = [
        // New Session and all pinned panel shortcuts share one toolbar row below
        // the profile. Their 40px targets are distributed across the content
        // width with equal gaps; the exact count can change as panels are pinned.
        'html body .dsh-sidebar-top-toolbar-root{position:relative!important}',
        'html body .dsh-sidebar-top-toolbar-root>.dsh-sidebar-top-scroll-region{margin-top:0!important}',
        'html body .dsh-sidebar-top-toolbar-root .dsh-sidebar-top-new-row{position:absolute!important;top:var(--dsh-sidebar-top-new-top,66px)!important;left:var(--dsh-sidebar-inline-padding,8px)!important;z-index:2!important;box-sizing:border-box!important;display:flex!important;align-items:center!important;justify-content:center!important;gap:0!important;width:40px!important;min-width:40px!important;max-width:40px!important;height:40px!important;min-height:40px!important;max-height:40px!important;margin:0!important;padding:0!important}',
        'html body .dsh-sidebar-top-toolbar-root .dsh-sidebar-top-new-button{position:relative!important;box-sizing:border-box!important;display:flex!important;flex:0 0 40px!important;align-items:center!important;justify-content:center!important;gap:0!important;width:40px!important;min-width:40px!important;max-width:40px!important;height:40px!important;min-height:40px!important;max-height:40px!important;margin:0!important;padding:0!important;border:0!important;border-radius:var(--dsw-radius-md)!important;background:transparent!important;background-clip:border-box!important;overflow:visible!important;text-align:center!important}',
        'html body .dsh-sidebar-top-toolbar-root .dsh-sidebar-top-new-button::before{flex:none!important;display:block!important}',
        'html body .dsh-sidebar-top-toolbar-root .dsh-sidebar-top-new-button:hover{background-color:var(--dsw-alias-interactive-bg-hover)!important}',
        'html body .dsh-sidebar-top-toolbar-root .dsh-sidebar-top-new-label,html body .dsh-sidebar-top-toolbar-root .dsh-sidebar-top-new-shortcut{display:none!important}',
        // Claude Style draws the plus on button::before and hides the original
        // SVG. Drop the now-empty mask wrappers so that pseudo icon centers alone.
        'html body .dsh-sidebar-top-toolbar-root .dsh-sidebar-top-new-button.dsh-sidebar-top-new-pseudo-icon>*{display:none!important}',
        'html body nav.dsh-sidebar-top-actions.dsh-sidebar-top-actions-wide{display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;align-items:center!important;justify-content:space-between!important;gap:0!important;column-gap:0!important;row-gap:0!important;width:100%!important;min-width:0!important;height:40px!important;min-height:40px!important;max-height:40px!important;margin:0 0 8px 0!important;padding:0!important;box-sizing:border-box!important}',
        // New Session owns the first 40px slot at the left edge of the row.
        // Script measures the current pinned-panel count and sets these two
        // variables so every 40px target keeps the same gap.
        'html body nav.dsh-sidebar-top-actions.dsh-sidebar-top-actions-wide.dsh-sidebar-top-with-new{width:var(--dsh-sidebar-top-nav-width,calc(80% + 8px))!important;margin-left:var(--dsh-sidebar-top-nav-left,calc(20% - 8px))!important}',
        'html body nav.dsh-sidebar-top-actions.dsh-sidebar-top-actions-wide>.dsh-sidebar-top-action{position:relative!important;box-sizing:border-box!important;display:flex!important;flex:0 0 40px!important;flex-direction:row!important;align-items:center!important;justify-content:center!important;width:40px!important;min-width:40px!important;max-width:40px!important;height:40px!important;min-height:40px!important;max-height:40px!important;margin:0!important;padding:0!important;border:0!important;border-radius:var(--dsw-radius-md)!important;background:transparent!important;background-clip:border-box!important;overflow:visible!important}',
        'html body nav.dsh-sidebar-top-actions.dsh-sidebar-top-actions-wide .dsh-sidebar-top-button{position:relative!important;box-sizing:border-box!important;display:inline-flex!important;flex:0 0 40px!important;align-items:center!important;justify-content:center!important;gap:0!important;width:40px!important;min-width:40px!important;max-width:40px!important;height:40px!important;min-height:40px!important;max-height:40px!important;margin:0!important;padding:0!important;border:0!important;border-radius:var(--dsw-radius-md)!important;background:transparent!important;background-clip:border-box!important;overflow:visible!important;text-align:center!important}',
        // Keep only the leading icon of each host button; its title, shortcut,
        // trailing content and any text label are hidden without touching React.
        'html body nav.dsh-sidebar-top-actions.dsh-sidebar-top-actions-wide .dsh-sidebar-top-button>:not(:first-child){display:none!important}',
        'html body nav.dsh-sidebar-top-actions.dsh-sidebar-top-actions-wide .dsh-sidebar-top-button:hover{background-color:var(--dsw-alias-interactive-bg-hover)!important}',
        'html body nav.dsh-sidebar-top-actions.dsh-sidebar-top-actions-wide .dsh-sidebar-top-button[aria-current="page"],html body nav.dsh-sidebar-top-actions.dsh-sidebar-top-actions-wide .dsh-sidebar-top-button[aria-expanded="true"]{background-color:var(--dsw-alias-interactive-bg-hover)!important}',
        // Keep the host's hover/focus unpin action compact and available as a
        // small corner badge instead of letting it cover the main icon.
        'html body nav.dsh-sidebar-top-actions.dsh-sidebar-top-actions-wide .dsh-sidebar-top-unpin{position:absolute!important;top:-2px!important;right:-2px!important;left:auto!important;bottom:auto!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;width:16px!important;min-width:16px!important;max-width:16px!important;height:16px!important;min-height:16px!important;max-height:16px!important;margin:0!important;padding:0!important;border:0!important;border-radius:50%!important;background:transparent!important;color:var(--dsw-alias-label-tertiary)!important;opacity:0!important;pointer-events:none!important;z-index:2!important}',
        'html body nav.dsh-sidebar-top-actions.dsh-sidebar-top-actions-wide .dsh-sidebar-top-unpin>svg{display:block!important;width:10px!important;height:10px!important}',
        'html body nav.dsh-sidebar-top-actions.dsh-sidebar-top-actions-wide>.dsh-sidebar-top-action:hover>.dsh-sidebar-top-unpin,html body nav.dsh-sidebar-top-actions.dsh-sidebar-top-actions-wide>.dsh-sidebar-top-action:focus-within>.dsh-sidebar-top-unpin{opacity:1!important;pointer-events:auto!important}',
        'html body nav.dsh-sidebar-top-actions.dsh-sidebar-top-actions-wide .dsh-sidebar-top-unpin:hover{color:var(--dsw-alias-label-primary)!important}',
        '@media (hover:none){html body nav.dsh-sidebar-top-actions.dsh-sidebar-top-actions-wide .dsh-sidebar-top-unpin{opacity:.65!important;pointer-events:auto!important}}',
        // The account row normally sits in the footer. Keep its React nodes in
        // place, move it visually over the brand row, and hide only the brand
        // button so the fixed sidebar-collapse control stays available.
        'html body .dsh-sidebar-top-toolbar-root .dsh-sidebar-profile-hidden-brand{visibility:hidden!important;pointer-events:none!important}',
        'html body .dsh-sidebar-top-toolbar-root .dsh-sidebar-profile-fit-content{width:max-content!important;max-width:100%!important;min-width:0!important;flex:0 1 auto!important}',
        'html body .dsh-sidebar-top-toolbar-root .dsh-sidebar-profile-footer{position:absolute!important;top:var(--dsh-sidebar-profile-top,6px)!important;left:var(--dsh-sidebar-inline-padding,8px)!important;right:auto!important;z-index:3!important;display:block!important;width:fit-content!important;max-width:calc(100% - var(--dsh-sidebar-inline-padding,8px) - var(--dsh-sidebar-inline-padding,8px))!important;height:40px!important;min-height:0!important;max-height:40px!important;margin:0!important;padding:0!important;border-top:0!important;overflow:visible!important}',
        'html body .dsh-sidebar-top-toolbar-root .dsh-sidebar-profile-row{height:40px!important;min-height:0!important;max-height:40px!important;margin:0!important}',
        'html body .dsh-sidebar-top-toolbar-root .dsh-sidebar-profile-button{height:40px!important;min-height:0!important;max-height:40px!important}',
        // The account menu lives in a body portal. Its old full-width trigger
        // supplied a 244px minimum width; keep that popup width after the
        // trigger itself shrinks to its contents.
        'html body .dsh-sidebar-profile-account-menu{min-width:244px!important}',
      ].join('\n')

      return {
        inject: ['locale'],
        apply(ctx) {
          ctx.effect(() => {
            const style = document.createElement('style')
            style.id = STYLE_ID
            style.textContent = CSS
            document.head.appendChild(style)

            const tagged = new Set()
            const originalTitles = new Map()
            let nav = null
            let profileMenu = null
            let frame = 0
            let disposed = false

            const restoreTitle = (button) => {
              if (!originalTitles.has(button)) return
              const original = originalTitles.get(button)
              if (original === null) button.removeAttribute('title')
              else button.setAttribute('title', original)
              originalTitles.delete(button)
            }

            const untagAll = () => {
              for (const element of tagged) {
                element.classList.remove(...ALL_CLASSES)
                for (const property of ['--dsh-sidebar-top-new-top', '--dsh-sidebar-top-nav-left', '--dsh-sidebar-top-nav-width', '--dsh-sidebar-profile-top']) {
                  if (element.style.getPropertyValue(property) !== '') element.style.removeProperty(property)
                }
                restoreTitle(element)
              }
              tagged.clear()
              nav = null
              profileMenu = null
            }

            const mark = (element, className) => {
              if (element === null || element === undefined) return
              if (!element.classList.contains(className)) element.classList.add(className)
              tagged.add(element)
            }

            const titleButton = (button) => {
              if (!originalTitles.has(button)) originalTitles.set(button, button.getAttribute('title'))
              const label = button.getAttribute('aria-label')
              // Preserve a title deliberately supplied by the host/theme; fill
              // the native tooltip only for buttons that have none.
              if (label && originalTitles.get(button) === null) button.setAttribute('title', label)
            }

            const classTokenEndsWith = (element, suffix) => {
              for (const token of element.classList) {
                if (token.endsWith(`_${suffix}`)) return true
              }
              return false
            }

            const sync = () => {
              frame = 0
              if (disposed) return
              const scrollArea = document.querySelector('[data-sidebar-scrollport]')
              const nextNav = scrollArea === null ? null : scrollArea.querySelector(':scope > nav')
              if (nextNav === null) {
                if (nav !== null) untagAll()
                return
              }
              if (nav !== nextNav) {
                if (nav !== null) untagAll()
                nav = nextNav
              }
              mark(nav, NAV_CLASS)
              mark(nav, WIDE_CLASS)
              const actionCells = Array.from(nav.children).filter(cell => (
                cell.tagName === 'BUTTON' || cell.tagName === 'DIV' || cell.tagName === 'SPAN'
              ) && Array.from(cell.children).some(child => child.tagName === 'BUTTON'))

              const scrollRegion = scrollArea.parentElement
              const root = scrollRegion?.parentElement
              if (root !== null && root !== undefined) {
                mark(root, ROOT_CLASS)
                if (scrollRegion !== null) mark(scrollRegion, SCROLL_REGION_CLASS)
                const logoRow = root.firstElementChild
                const footer = Array.from(root.children).find(child => child.querySelector('[data-slot="settings.launcher"] button') !== null)
                if (footer !== undefined && logoRow !== null && logoRow !== undefined) {
                  const accountButton = footer.querySelector('[data-slot="settings.launcher"] button')
                  const brandButton = logoRow.querySelector(':scope > button:not([data-sidebar-toggle])')
                  if (accountButton !== null && brandButton !== null) {
                    mark(footer, PROFILE_FOOTER_CLASS)
                    mark(accountButton, PROFILE_BUTTON_CLASS)
                    mark(brandButton, PROFILE_BRAND_CLASS)
                    const accountRow = accountButton.closest('[class*="triggerRow"]')
                    if (accountRow !== null && footer.contains(accountRow)) mark(accountRow, PROFILE_ROW_CLASS)
                    for (let element = accountButton; element !== null && element !== root; element = element.parentElement) {
                      mark(element, PROFILE_FIT_CLASS)
                    }
                    const nextProfileMenu = accountButton.getAttribute('aria-expanded') === 'true'
                      ? Array.from(document.querySelectorAll('[role="menu"][data-anchor-side="top"]'))
                        .find(menu => menu.getBoundingClientRect().width > 0) ?? null
                      : null
                    if (profileMenu !== null && profileMenu !== nextProfileMenu) {
                      profileMenu.classList.remove(PROFILE_MENU_CLASS)
                      tagged.delete(profileMenu)
                    }
                    profileMenu = nextProfileMenu
                    if (profileMenu !== null) mark(profileMenu, PROFILE_MENU_CLASS)
                    const logoRect = logoRow.getBoundingClientRect()
                    const footerRect = footer.getBoundingClientRect()
                    if (logoRect.height > 0 && footerRect.height > 0) {
                      const top = Math.round(
                        logoRect.top - root.getBoundingClientRect().top + root.clientTop
                        + logoRect.height / 2 - footerRect.height / 2,
                      )
                      root.style.setProperty('--dsh-sidebar-profile-top', `${top}px`)
                    }
                  }
                }
                const candidate = scrollRegion?.previousElementSibling
                const newButton = candidate !== null && candidate !== undefined && candidate !== logoRow
                  ? candidate.querySelector('button') : null
                if (candidate !== null && candidate !== undefined && candidate !== logoRow && newButton !== null) {
                  mark(nav, WITH_NEW_CLASS)
                  mark(candidate, NEW_ROW_CLASS)
                  mark(newButton, NEW_BUTTON_CLASS)
                  titleButton(newButton)
                  const beforeContent = getComputedStyle(newButton, '::before').content
                  if (beforeContent !== 'none' && beforeContent !== 'normal') mark(newButton, NEW_PSEUDO_CLASS)
                  else if (newButton.classList.contains(NEW_PSEUDO_CLASS)) newButton.classList.remove(NEW_PSEUDO_CLASS)
                  for (const span of newButton.querySelectorAll('span')) {
                    if (classTokenEndsWith(span, 'newSessionLabel')) mark(span, NEW_LABEL_CLASS)
                    else if (classTokenEndsWith(span, 'newSessionShortcut')) mark(span, NEW_SHORTCUT_CLASS)
                  }
                  if (actionCells.length > 0) {
                    const rootStyle = getComputedStyle(root)
                    const innerWidth = root.clientWidth
                      - (Number.parseFloat(rootStyle.paddingLeft) || 0)
                      - (Number.parseFloat(rootStyle.paddingRight) || 0)
                    const gap = Math.max(0, (innerWidth - (actionCells.length + 1) * 40) / actionCells.length)
                    nav.style.setProperty('--dsh-sidebar-top-nav-left', `${gap + 40}px`)
                    nav.style.setProperty('--dsh-sidebar-top-nav-width', `${innerWidth - gap - 40}px`)
                  }
                  const navRect = nav.getBoundingClientRect()
                  const top = Math.round(navRect.top - root.getBoundingClientRect().top + root.clientTop)
                  candidate.style.setProperty('--dsh-sidebar-top-new-top', `${top}px`)
                } else {
                  nav.classList.remove(WITH_NEW_CLASS)
                  nav.style.removeProperty('--dsh-sidebar-top-nav-left')
                  nav.style.removeProperty('--dsh-sidebar-top-nav-width')
                }
              }
              for (const cell of actionCells) {
                const buttons = Array.from(cell.children).filter(child => child.tagName === 'BUTTON')
                if (buttons.length === 0) continue
                mark(cell, CELL_CLASS)
                buttons.forEach((button, index) => {
                  const primary = index === 0
                  mark(button, primary ? BUTTON_CLASS : UNPIN_CLASS)
                  if (!primary) {
                    restoreTitle(button)
                    return
                  }
                  titleButton(button)
                })
              }
            }

            const schedule = () => {
              if (disposed || frame !== 0) return
              frame = requestAnimationFrame(sync)
            }

            const observer = new MutationObserver((records) => {
              // Restore our tags before the next paint when React replaces a
              // className (for example removing quietBars as the pointer enters).
              if (records.some(record => record.type === 'attributes' && record.attributeName === 'class')) {
                if (frame !== 0) {
                  cancelAnimationFrame(frame)
                  frame = 0
                }
                sync()
                return
              }
              schedule()
            })
            const unsubscribeLocale = ctx.locale.subscribe(schedule)
            window.addEventListener('resize', schedule)
            observer.observe(document.body, {
              childList: true,
              subtree: true,
              attributes: true,
              // React rewrites className on pointer entry (quietBars) and on
              // active states, so reassert our injected classes when that happens.
              attributeFilter: ['aria-expanded', 'aria-label', 'class', 'data-sidebar-scrollport'],
            })
            sync()

            return () => {
              disposed = true
              if (frame !== 0) cancelAnimationFrame(frame)
              observer.disconnect()
              unsubscribeLocale()
              window.removeEventListener('resize', schedule)
              untagAll()
              style.remove()
            }
          }, 'sidebar-top-actions: icon toolbar')
        },
      }
    })()

    const headlessConversationHeader = (() => {
      const STYLE_ID = 'dsh-headless-conversation-header-style'
      const CLASS = 'dsh-headless-conversation-header'
      return {
        apply(ctx) {
          ctx.effect(() => {
            const style = document.createElement('style')
            style.id = STYLE_ID
            style.textContent = `.${CLASS}{padding:5px 10px!important}`
            document.head.appendChild(style)

            const tagged = new Set()
            let frame = 0
            let disposed = false

            const sync = () => {
              frame = 0
              if (disposed) return
              const titlebar = document.querySelector('[data-windows-titlebar]')
              const headless = titlebar === null
                || getComputedStyle(titlebar).display === 'none'
                || titlebar.getBoundingClientRect().height === 0
              const next = new Set()
              if (headless) {
                for (const header of document.querySelectorAll('header')) {
                  if (Array.from(header.classList).some(token => token.endsWith('_header'))) next.add(header)
                }
              }
              for (const header of tagged) {
                if (!next.has(header)) {
                  header.classList.remove(CLASS)
                  tagged.delete(header)
                }
              }
              for (const header of next) {
                if (!header.classList.contains(CLASS)) header.classList.add(CLASS)
                tagged.add(header)
              }
            }

            const schedule = () => {
              if (disposed || frame !== 0) return
              frame = requestAnimationFrame(sync)
            }

            const observer = new MutationObserver(schedule)
            observer.observe(document.documentElement, {
              childList: true,
              subtree: true,
              attributes: true,
              attributeFilter: ['class', 'data-windows-titlebar'],
            })
            window.addEventListener('resize', schedule)
            sync()

            return () => {
              disposed = true
              if (frame !== 0) cancelAnimationFrame(frame)
              observer.disconnect()
              window.removeEventListener('resize', schedule)
              for (const header of tagged) header.classList.remove(CLASS)
              tagged.clear()
              style.remove()
            }
          }, 'workspace-folder-button: headless conversation header')
        },
      }
    })()

    return {
      inject: ['workspaces', 'sessions', 'remote', 'remote.workspaceFiles', 'sidebarRight', 'contextMenus', 'locale'],
      apply(ctx) {
        const tr = ctx.locale.bind(NS)
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'workspace-folder-button: dictionaries')
        sidebarTopActions.apply(ctx)
        headlessConversationHeader.apply(ctx)
        ctx.effect(() => {
          const style = document.createElement('style')
          style.id = STYLE_ID
          style.textContent = CSS
          document.head.appendChild(style)

          const section = document.createElement('section')
          section.className = SECTION_CLASS
          const divider = document.createElement('div')
          divider.className = DIVIDER_CLASS
          const toggle = document.createElement('button')
          toggle.type = 'button'
          toggle.className = TOGGLE_CLASS
          toggle.setAttribute('aria-expanded', 'false')
          toggle.innerHTML = ICON_CLOSED
          const panel = document.createElement('div')
          panel.className = PANEL_CLASS
          panel.setAttribute('role', 'group')
          panel.hidden = true
          section.append(divider, panel)

          let browser = null
          let view = null
          let activeSessionId = null
          let activeWorkspaceId = null
          let expanded = true
          let frame = 0
          let disposed = false

          const selectedSession = () => {
            const sessions = ctx.sessions.list.getSnapshot().byId
            return Object.values(sessions).find(session => (session?.retainedBy?.mainView ?? 0) > 0) ?? null
          }

          const workspaceOf = (workspaceId) => ctx.workspaces.list.getSnapshot().items.find(
            item => item.workspaceId === workspaceId,
          )

          const workspaceForSession = (session) => {
            if (session === null || session === undefined) return null
            const items = ctx.workspaces.list.getSnapshot().items
            return items.find(workspace => (workspace.sessionIds || []).includes(session.id))
              ?? items.find(workspace => typeof session.cwd === 'string' && samePath(workspace.path, session.cwd))
              ?? null
          }

          const pickSessionId = (workspace, preferredId) => {
            const sessions = ctx.sessions.list.getSnapshot().byId
            if (preferredId !== undefined) {
              const preferred = sessions[preferredId]
              if (preferred !== undefined && typeof preferred.cwd === 'string' && samePath(preferred.cwd, workspace.path)) return preferredId
            }
            let fallback
            for (const id of workspace.sessionIds || []) {
              const session = sessions[id]
              if (session !== undefined && typeof session.cwd === 'string' && samePath(session.cwd, workspace.path)) return id
              if (fallback === undefined) fallback = id
            }
            return fallback
          }

          // The entry glyph follows an 8px inset, a 12px caret/spacer, and the
          // label gap. Place that glyph on the conversation-title line by
          // cancelling those lead-ins from the row padding and label gap;
          // deeper directories keep their own 14px tree indentation.
          const indentEntry = (row, depth) => {
            row.style.paddingLeft = `calc(var(--dsh-workspace-indent, 0px) + var(--dsh-sidebar-row-padding, 12px) + var(--dsh-sidebar-label-gap, 6px) - 18px + ${depth * 14}px)`
          }
          const indentMessage = (row, depth) => {
            row.style.paddingLeft = `calc(var(--dsh-workspace-indent, 0px) + var(--dsh-sidebar-row-padding, 12px) + var(--dsh-sidebar-label-gap, 6px) + ${depth * 14}px)`
          }

          const appendMessage = (parent, depth, text, detail, retryPath) => {
            const message = document.createElement('div')
            message.className = 'dsh-workspace-file-message'
            indentMessage(message, depth)
            message.title = detail || ''
            const label = document.createElement('span')
            label.textContent = text
            message.appendChild(label)
            if (retryPath !== undefined) {
              const retry = document.createElement('button')
              retry.type = 'button'
              retry.className = 'dsh-workspace-file-retry'
              retry.setAttribute('data-dsh-workspace-file-retry', retryPath)
              retry.textContent = tr('files.retry')
              message.appendChild(retry)
            }
            parent.appendChild(message)
          }

          const appendDirectory = (parent, mode, dirPath, depth) => {
            const state = mode.dirs.get(dirPath)
            if (state === undefined || state.status === 'loading') {
              appendMessage(parent, depth, tr('files.loading'))
              return
            }
            if (state.status === 'error') {
              appendMessage(parent, depth, state.friendly ? state.message : tr('files.error'), state.message, state.retry === false ? undefined : dirPath)
              return
            }
            if (state.entries.length === 0) {
              appendMessage(parent, depth, tr('files.empty'))
              return
            }
            const entries = state.entries.slice().sort((left, right) => {
              const leftDir = left.type === 'directory' ? 0 : 1
              const rightDir = right.type === 'directory' ? 0 : 1
              if (leftDir !== rightDir) return leftDir - rightDir
              return String(left.name).localeCompare(String(right.name), undefined, { numeric: true, sensitivity: 'base' })
            })
            for (const entry of entries) {
              const path = dirPath === '' ? entry.name : `${dirPath}/${entry.name}`
              const directoryEntry = entry.type === 'directory'
              const fileEntry = entry.type === 'file'
              const row = document.createElement(directoryEntry || fileEntry ? 'button' : 'div')
              if (directoryEntry || fileEntry) row.type = 'button'
              row.className = 'dsh-workspace-file-row'
              row.dataset.kind = directoryEntry ? 'directory' : fileEntry ? 'file' : 'other'
              if (fileEntry) {
                row.setAttribute('data-dsh-workspace-file-path', path)
                row.setAttribute('aria-label', tr('files.preview', { name: entry.name }))
              }
              row.title = path
              indentEntry(row, depth)
              const isExpanded = directoryEntry && mode.expanded.has(path)
              if (directoryEntry) {
                row.setAttribute('data-dsh-workspace-file-dir', path)
                row.setAttribute('aria-expanded', isExpanded ? 'true' : 'false')
                const caret = document.createElement('span')
                caret.className = 'dsh-workspace-file-caret'
                caret.dataset.open = isExpanded ? 'true' : 'false'
                caret.innerHTML = ICON_CARET
                row.appendChild(caret)
              } else {
                const spacer = document.createElement('span')
                spacer.className = 'dsh-workspace-file-spacer'
                row.appendChild(spacer)
              }
              const glyph = document.createElement('span')
              glyph.className = 'dsh-workspace-file-glyph'
              glyph.innerHTML = directoryEntry ? (isExpanded ? ICON_OPEN : ICON_CLOSED) : ICON_FILE
              row.appendChild(glyph)
              const name = document.createElement('span')
              name.className = 'dsh-workspace-file-name'
              name.textContent = entry.name
              row.appendChild(name)
              parent.appendChild(row)
              if (isExpanded) appendDirectory(parent, mode, path, depth + 1)
            }
            if (state.truncated) appendMessage(parent, depth, tr('files.truncated', { count: state.entries.length }))
          }

          const renderMode = (mode) => {
            if (disposed || mode !== view) return
            const workspace = workspaceOf(mode.workspaceId)
            if (workspace === undefined) return
            panel.setAttribute('aria-label', tr('files.label', { name: workspace.title || workspace.path }))
            const fragment = document.createDocumentFragment()
            appendDirectory(fragment, mode, '', 0)
            panel.replaceChildren(fragment)
          }

          const loadDirectory = async (mode, dirPath) => {
            if (disposed || mode !== view) return
            const workspace = workspaceOf(mode.workspaceId)
            if (workspace === undefined) return
            const sessionId = mode.sessionId ?? pickSessionId(workspace)
            if (sessionId === undefined) {
              mode.dirs.set(dirPath, { status: 'error', message: tr('files.noSession'), friendly: true, retry: false })
              renderMode(mode)
              return
            }
            mode.sessionId = sessionId
            mode.dirs.set(dirPath, { status: 'loading' })
            renderMode(mode)
            let result
            try {
              result = await ctx.remote.workspaceFiles.list(sessionId, dirPath === '' ? workspace.path : dirPath, mode.controller.signal)
            } catch (error) {
              if (disposed || mode.controller.signal.aborted || mode !== view) return
              mode.dirs.set(dirPath, { status: 'error', message: errorText(error) })
              renderMode(mode)
              return
            }
            if (disposed || mode.controller.signal.aborted || mode !== view) return
            if (result?.ok === true) {
              mode.dirs.set(dirPath, {
                status: 'ready',
                entries: Array.isArray(result.value?.entries) ? result.value.entries : [],
                truncated: result.value?.truncated === true,
              })
            } else {
              mode.dirs.set(dirPath, { status: 'error', message: result?.error?.message || tr('files.error') })
            }
            renderMode(mode)
          }

          const toggleDirectory = (mode, dirPath) => {
            if (mode.expanded.has(dirPath)) {
              mode.expanded.delete(dirPath)
              renderMode(mode)
              return
            }
            mode.expanded.add(dirPath)
            const state = mode.dirs.get(dirPath)
            if (state === undefined || (state.status === 'error' && state.retry !== false)) {
              void loadDirectory(mode, dirPath)
            } else {
              renderMode(mode)
            }
          }

          const openPreview = (mode, filePath) => {
            const workspace = workspaceOf(mode.workspaceId)
            if (workspace === undefined) return
            const sessionId = mode.sessionId ?? pickSessionId(workspace)
            if (sessionId === undefined) {
              ctx.contextMenus.notify(tr('preview.failed'), false)
              return
            }
            try {
              ctx.sidebarRight.openResource(sessionFileAddress(sessionId, filePath))
            } catch (_error) {
              // The on-screen session's right sidebar may not be available.
              ctx.contextMenus.notify(tr('preview.failed'), false)
            }
          }

          const onPanelClick = (event, mode) => {
            if (!(event.target instanceof Element)) return
            event.preventDefault()
            event.stopPropagation()
            const retry = event.target.closest('[data-dsh-workspace-file-retry]')
            if (retry !== null) {
              void loadDirectory(mode, retry.getAttribute('data-dsh-workspace-file-retry') || '')
              return
            }
            const file = event.target.closest('[data-dsh-workspace-file-path]')
            if (file !== null) {
              openPreview(mode, file.getAttribute('data-dsh-workspace-file-path') || '')
              return
            }
            const directory = event.target.closest('[data-dsh-workspace-file-dir]')
            if (directory === null) return
            const dirPath = directory.getAttribute('data-dsh-workspace-file-dir') || ''
            toggleDirectory(mode, dirPath)
            for (const next of panel.querySelectorAll('[data-dsh-workspace-file-dir]')) {
              if (next.getAttribute('data-dsh-workspace-file-dir') === dirPath) {
                next.focus({ preventScroll: true })
                break
              }
            }
          }

          const dropView = () => {
            if (view !== null) {
              view.controller.abort()
              view = null
            }
          }

          const openView = (workspace, preferredSessionId) => {
            dropView()
            const mode = {
              workspaceId: workspace.workspaceId,
              sessionId: pickSessionId(workspace, preferredSessionId),
              expanded: new Set(),
              dirs: new Map(),
              controller: new AbortController(),
              locale: ctx.locale.getSnapshot().active,
            }
            view = mode
            void loadDirectory(mode, '')
          }

          const togglePanel = (event) => {
            event.preventDefault()
            event.stopPropagation()
            if (activeWorkspaceId === null) return
            expanded = !expanded
            if (expanded && view === null) {
              const workspace = workspaceOf(activeWorkspaceId)
              if (workspace !== null) openView(workspace, activeSessionId)
            }
            schedule()
          }

          const onDocumentClick = (event) => {
            if (!(event.target instanceof Element) || event.target.closest(`.${SECTION_CLASS}`) !== null) return
            const row = event.target.closest('[role="treeitem"][data-row-key^="session:"]')
            if (row === null || event.target.closest('button,a,input,select,textarea') !== null) return
            const sessionId = (row.getAttribute('data-row-key') || '').slice(SESSION_PREFIX.length)
            const session = ctx.sessions.list.getSnapshot().byId[sessionId]
            if (session === undefined) return
            const workspace = workspaceForSession(session)
            if (workspace === null) return
            activeSessionId = sessionId
            if (workspace.workspaceId !== activeWorkspaceId) {
              activeWorkspaceId = workspace.workspaceId
              if (expanded) openView(workspace, sessionId)
              else dropView()
            } else if (expanded && view === null) {
              openView(workspace, sessionId)
            } else if (view !== null) {
              view.sessionId = pickSessionId(workspace, sessionId)
            }
            schedule()
          }

          const placeToggle = (header) => {
            if (header === null || header === undefined) return
            const buttons = Array.from(header.querySelectorAll('button'))
            const sortButton = buttons.find(button => button.classList.contains('dsh-claude-active-shelf-trigger')
              || button.getAttribute('aria-label') === '按日期排列')
            if (sortButton !== undefined) {
              const shelf = sortButton.closest('.dsh-claude-active-shelf-actions')
              if (shelf !== null && header.contains(shelf)) {
                if (toggle.parentElement !== shelf || shelf.firstElementChild !== toggle) shelf.insertBefore(toggle, shelf.firstElementChild)
                return
              }
              if (sortButton.parentElement !== null) {
                if (toggle.parentElement !== sortButton.parentElement || toggle.nextElementSibling !== sortButton) {
                  sortButton.parentElement.insertBefore(toggle, sortButton)
                }
                return
              }
            }
            const viewButton = buttons.find(button => ['视图选项', 'View options'].includes(button.getAttribute('aria-label') || ''))
            if (viewButton?.parentElement !== null && viewButton?.parentElement !== undefined) {
              if (toggle.parentElement !== viewButton.parentElement || toggle.nextElementSibling !== viewButton) {
                viewButton.parentElement.insertBefore(toggle, viewButton)
              }
              return
            }
            if (toggle.parentElement !== null) toggle.remove()
          }

          const scan = () => {
            frame = 0
            if (disposed) return
            const firstRow = document.querySelector('[role="treeitem"][data-row-key^="workspace:"]')
            if (firstRow !== null) {
              const list = firstRow.closest('[role="tree"]')
              const treeBody = list?.parentElement
              const listArea = treeBody?.parentElement
              const root = listArea?.parentElement
              if (root !== null && root !== undefined) browser = { root, listArea }
            }
            if (browser !== null && (!browser.root.isConnected || !browser.listArea.isConnected)) browser = null
            if (browser !== null) {
              if (browser.listArea.nextElementSibling !== section) browser.listArea.insertAdjacentElement('afterend', section)
              else if (section.parentElement !== browser.root) browser.root.append(section)
              placeToggle(browser.listArea.previousElementSibling)
            } else if (toggle.parentElement !== null) {
              toggle.remove()
            }

            const selected = selectedSession()
            if ((selected?.id ?? null) !== activeSessionId) {
              activeSessionId = selected?.id ?? null
            }
            const workspace = workspaceForSession(selected)
            const workspaceId = workspace?.workspaceId ?? null
            if (workspaceId !== activeWorkspaceId || (expanded && view === null && workspace !== null)) {
              activeWorkspaceId = workspaceId
              if (workspace === null) dropView()
              else if (expanded) openView(workspace, activeSessionId)
              else dropView()
            } else if (view !== null && workspace !== null) {
              const sessionId = pickSessionId(workspace, activeSessionId)
              if (sessionId !== undefined && view.sessionId !== sessionId) view.sessionId = sessionId
            }

            toggle.title = tr('browse')
            toggle.setAttribute('aria-label', tr('browse.aria'))
            toggle.disabled = activeWorkspaceId === null
            const open = expanded && view !== null
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false')
            const icon = open ? 'open' : 'closed'
            if (toggle.dataset.icon !== icon) {
              toggle.innerHTML = icon === 'open' ? ICON_OPEN : ICON_CLOSED
              toggle.dataset.icon = icon
            }
            panel.hidden = !expanded || view === null
            if (view !== null) {
              panel.setAttribute('aria-label', tr('files.label', { name: workspaceOf(view.workspaceId)?.title || workspaceOf(view.workspaceId)?.path || '' }))
              const activeLocale = ctx.locale.getSnapshot().active
              if (view.locale !== activeLocale) {
                view.locale = activeLocale
                renderMode(view)
              }
            }
          }

          const schedule = () => {
            if (disposed || frame !== 0) return
            frame = requestAnimationFrame(scan)
          }

          const observer = new MutationObserver(schedule)
          const unsubscribeWorkspaces = ctx.workspaces.list.subscribe(schedule)
          const unsubscribeSessions = ctx.sessions.list.subscribe(schedule)
          const unsubscribeLocale = ctx.locale.subscribe(schedule)
          document.addEventListener('click', onDocumentClick, true)
          toggle.addEventListener('click', togglePanel)
          panel.addEventListener('click', event => { if (view !== null) onPanelClick(event, view) })
          observer.observe(document.body, { childList: true, subtree: true })
          scan()

          return () => {
            disposed = true
            if (frame !== 0) cancelAnimationFrame(frame)
            observer.disconnect()
            unsubscribeWorkspaces()
            unsubscribeSessions()
            unsubscribeLocale()
            document.removeEventListener('click', onDocumentClick, true)
            toggle.removeEventListener('click', togglePanel)
            dropView()
            toggle.remove()
            section.remove()
            style.remove()
          }
        }, 'workspace-folder-button: workspace file browser')
      },
    }
  },
})
