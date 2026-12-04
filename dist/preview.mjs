// ../../packages/i18n/dist/index.js
function normalizeLocale(input, fallback = "zh-CN") {
  const normalized = input?.trim().replaceAll("_", "-").toLowerCase();
  if (!normalized) return fallback;
  return normalized === "zh" || normalized.startsWith("zh-") ? "zh-CN" : "en";
}
function formatMessage(template, values = {}) {
  return template.replaceAll(/\{([a-zA-Z0-9_]+)\}/g, (match, key) => {
    const value = values[key];
    return value === void 0 ? match : String(value);
  });
}
function createTranslator(locale2, catalog) {
  const messages = catalog[locale2];
  return (key, values) => formatMessage(messages[key], values);
}

// src/panel-i18n.ts
var ORCA_MESSAGES = {
  "zh-CN": {
    "app.title": "FaFa",
    "app.subtitle": "\u5FAE\u4FE1\u516C\u4F17\u53F7\u8349\u7A3F\u53D1\u5E03\u5DE5\u5177\u7BB1",
    "tab.articles": "\u6587\u7AE0",
    "tab.accounts": "\u8D26\u53F7",
    "tab.operations": "\u8BB0\u5F55",
    "action.refresh": "\u5237\u65B0",
    "action.initLibrary": "\u521D\u59CB\u5316\u5185\u5BB9\u5E93",
    "action.openConfig": "\u6253\u5F00\u914D\u7F6E",
    "action.openEditor": "\u5728\u7F16\u8F91\u5668\u6253\u5F00",
    "action.preview": "\u5237\u65B0\u9884\u89C8",
    "action.check": "\u68C0\u67E5\u6587\u7AE0",
    "action.export": "\u5BFC\u51FA",
    "action.exportSaveAs": "\u53E6\u5B58\u4E3A...",
    "action.planDraft": "\u9884\u68C0\u8349\u7A3F",
    "action.pushDraft": "\u786E\u8BA4\u63A8\u9001\u8349\u7A3F",
    "action.confirmPush": "\u786E\u8BA4\u5199\u5165\u5FAE\u4FE1\u8349\u7A3F\u7BB1",
    "action.cancel": "\u53D6\u6D88",
    "action.save": "\u4FDD\u5B58",
    "action.addAccount": "\u65B0\u589E\u8D26\u53F7",
    "action.editAccount": "\u7F16\u8F91",
    "action.probeAccount": "\u63A2\u6D4B\u51ED\u636E",
    "action.removeAccount": "\u5220\u9664",
    "action.confirmRemove": "\u786E\u8BA4\u5220\u9664",
    "action.useAccount": "\u8BBE\u4E3A\u5F53\u524D\u9879\u76EE\u8D26\u53F7",
    "action.installBrowser": "\u5B89\u88C5\u5BFC\u51FA\u6D4F\u89C8\u5668",
    "action.retryExport": "\u91CD\u8BD5\u5BFC\u51FA",
    "action.applyCustomTheme": "\u5E94\u7528\u81EA\u5B9A\u4E49 CSS",
    "project.label": "\u5F53\u524D\u5185\u5BB9\u5E93",
    "project.emptyTitle": "\u672A\u53D1\u73B0 FaFa \u5185\u5BB9\u5E93",
    "project.emptyDescription": "\u6253\u5F00\u5305\u542B fafa.config.yaml \u7684\u5DE5\u4F5C\u533A\uFF0C\u6216\u5728\u5F53\u524D\u805A\u7126\u7684\u5DE5\u4F5C\u533A\u521D\u59CB\u5316\u5185\u5BB9\u5E93\u3002",
    "project.initHint": "\u5F53\u524D\u805A\u7126\u5DE5\u4F5C\u533A\u201C{name}\u201D\u5C1A\u672A\u521D\u59CB\u5316 FaFa \u5185\u5BB9\u5E93\u3002",
    "project.defaults": "\u5DE5\u4F5C\u533A\u9ED8\u8BA4\u6392\u7248",
    "project.theme": "\u9ED8\u8BA4\u4E3B\u9898",
    "project.codeTheme": "\u9ED8\u8BA4\u4EE3\u7801\u9AD8\u4EAE",
    "project.imageCaption": "\u9ED8\u8BA4\u56FE\u7247\u56FE\u6CE8",
    "article.search": "\u7B5B\u9009\u6587\u7AE0",
    "article.searchPlaceholder": "\u6309\u6807\u9898\u6216\u8DEF\u5F84\u641C\u7D22 Markdown...",
    "article.emptyTitle": "\u5185\u5BB9\u5E93\u4E2D\u6682\u65E0 Markdown \u6587\u7AE0",
    "article.emptyDescription": "\u5728\u5185\u5BB9\u76EE\u5F55\u4E0B\u521B\u5EFA\u5E26 front matter \u7684 .md \u6587\u4EF6\u540E\u70B9\u51FB\u5237\u65B0\u3002",
    "article.selected": "\u5F53\u524D\u6587\u7AE0",
    "article.selectPrompt": "\u4ECE\u4E0A\u65B9\u5217\u8868\u9009\u62E9\u4E00\u7BC7\u6587\u7AE0\u4EE5\u68C0\u67E5\u3001\u6392\u7248\u3001\u5BFC\u51FA\u6216\u63A8\u9001\u8349\u7A3F\u3002",
    "article.overrides": "\u5355\u7BC7\u8986\u76D6\uFF08\u5199\u5165 front matter\uFF09",
    "article.theme": "\u6587\u7AE0\u4E3B\u9898",
    "article.customTheme": "\u81EA\u5B9A\u4E49\u4E3B\u9898 CSS \u76F8\u5BF9\u8DEF\u5F84",
    "article.customThemePlaceholder": "\u4F8B\u5982 themes/custom.css",
    "article.codeTheme": "\u4EE3\u7801\u9AD8\u4EAE",
    "article.imageCaption": "\u56FE\u7247\u56FE\u6CE8",
    "article.diagnostics": "\u68C0\u67E5\u7ED3\u679C",
    "article.checkPassed": "\u6821\u9A8C\u901A\u8FC7\uFF080 \u4E2A\u9519\u8BEF\uFF0C{warnings} \u4E2A\u8B66\u544A\uFF09",
    "article.checkFailed": "\u6821\u9A8C\u672A\u901A\u8FC7\uFF08{errors} \u4E2A\u9519\u8BEF\uFF0C{warnings} \u4E2A\u8B66\u544A\uFF09",
    "export.section": "\u5BFC\u51FA\u6587\u6863",
    "export.format": "\u5BFC\u51FA\u683C\u5F0F",
    "export.appearance": "\u5916\u5C42\u9605\u8BFB\u5916\u89C2",
    "export.day": "\u65E5\u95F4",
    "export.night": "\u591C\u95F4",
    "export.formatHtml": "HTML\uFF08\u72EC\u7ACB\u7F51\u9875\uFF09",
    "export.formatPdf": "PDF\uFF08\u6253\u5370\u6587\u6863\uFF09",
    "export.formatPng": "PNG\uFF08\u957F\u56FE\uFF09",
    "export.succeeded": "\u5DF2\u5BFC\u51FA\u5230 {path}",
    "export.savedAs": "\u5DF2\u53E6\u5B58\u4E3A {filename}",
    "export.cancelled": "\u5DF2\u53D6\u6D88\u5BFC\u51FA",
    "export.missingBrowser": "\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u4E8E PDF/PNG \u5BFC\u51FA\u7684 Chromium \u6D4F\u89C8\u5668\u3002",
    "export.browserInstalled": "\u5DF2\u5B89\u88C5\u5BFC\u51FA\u6D4F\u89C8\u5668\uFF08{source}\uFF09\uFF0C\u53EF\u91CD\u65B0\u70B9\u51FB\u5BFC\u51FA\u3002",
    "draft.section": "\u5FAE\u4FE1\u516C\u4F17\u53F7\u8349\u7A3F\u7BB1",
    "draft.boundary": "FaFa \u4EC5\u5199\u5165\u516C\u4F17\u53F7\u8349\u7A3F\u7BB1\uFF0C\u4E0D\u6267\u884C\u6B63\u5F0F\u53D1\u5E03\u3002",
    "draft.account": "\u76EE\u6807\u8D26\u53F7",
    "draft.noAccount": "\u672A\u914D\u7F6E\u516C\u4F17\u53F7\u8D26\u53F7\uFF0C\u8BF7\u5148\u524D\u5F80\u201C\u8D26\u53F7\u201D\u9875\u6DFB\u52A0\u3002",
    "draft.create": "\u65B0\u5EFA\u8349\u7A3F",
    "draft.update": "\u66F4\u65B0\u5DF2\u6709\u8349\u7A3F",
    "draft.planSummary": "\u9884\u68C0\u5B8C\u6210\uFF1A{action} \xB7 \u5F85\u4E0A\u4F20 {uploads} \u4E2A\u7D20\u6750 \xB7 \u590D\u7528 {reused} \u4E2A\u7D20\u6750 \xB7 \u54C8\u5E0C {hash}",
    "draft.confirmTitle": "\u786E\u8BA4\u5199\u5165\u5FAE\u4FE1\u516C\u4F17\u53F7\u8349\u7A3F\u7BB1",
    "draft.confirmBody": "\u5373\u5C06\u4EE5\u8D26\u53F7\u300C{account}\u300D\u6267\u884C\u300C{action}\u300D\uFF08\u6784\u5EFA\u54C8\u5E0C {hash}\uFF0C\u65B0\u4E0A\u4F20 {uploads} \u4E2A\u7D20\u6750\uFF0C\u590D\u7528 {reused} \u4E2A\uFF09\u3002\u4EC5\u4FDD\u5B58\u4E3A\u8349\u7A3F\uFF0C\u4E0D\u4F1A\u6B63\u5F0F\u53D1\u5E03\u3002",
    "draft.pushSucceeded": "\u8349\u7A3F\u5DF2{action}\uFF08media_id: {mediaId}\uFF09",
    "draft.actionCreated": "\u521B\u5EFA",
    "draft.actionUpdated": "\u66F4\u65B0",
    "draft.staleBuild": "\u6E90\u6587\u7A3F\u6216\u7D20\u6750\u5728\u9884\u68C0\u540E\u5DF2\u53D1\u751F\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u9884\u68C0\u786E\u8BA4\u540E\u518D\u63A8\u9001\u3002",
    "draft.confirmationRequired": "\u5199\u5165\u771F\u5B9E\u516C\u4F17\u53F7\u8349\u7A3F\u524D\u5FC5\u987B\u5148\u5B8C\u6210\u9884\u68C0\u5E76\u660E\u786E\u786E\u8BA4\u3002",
    "account.emptyTitle": "\u5C1A\u672A\u914D\u7F6E\u5FAE\u4FE1\u516C\u4F17\u53F7\u8D26\u53F7",
    "account.emptyDescription": "\u6DFB\u52A0\u4E00\u4E2A\u516C\u4F17\u53F7\u8D26\u53F7\u7528\u4E8E\u9884\u68C0\u4E0E\u8349\u7A3F\u6295\u9012\u3002",
    "account.formAddTitle": "\u65B0\u589E\u5FAE\u4FE1\u516C\u4F17\u53F7\u8D26\u53F7",
    "account.formEditTitle": "\u7F16\u8F91\u8D26\u53F7\uFF1A{id}",
    "account.id": "\u8D26\u53F7 ID",
    "account.idPlaceholder": "\u5C0F\u5199\u5B57\u6BCD\u3001\u6570\u5B57\u548C\u8FDE\u5B57\u7B26\uFF0C\u4F8B\u5982 main-wechat",
    "account.name": "\u663E\u793A\u540D\u79F0",
    "account.namePlaceholder": "\u4F8B\u5982 \u4E3B\u516C\u4F17\u53F7",
    "account.appId": "AppID",
    "account.appSecret": "AppSecret",
    "account.appSecretPlaceholder": "\u8F93\u5165\u516C\u4F17\u53F7 AppSecret",
    "account.appSecretKeep": "\u7559\u7A7A\u5219\u4FDD\u7559\u5DF2\u6709 AppSecret",
    "account.testAccount": "\u6D4B\u8BD5\u53F7",
    "account.productionAccount": "\u6B63\u5F0F\u53F7",
    "account.defaultBadge": "\u9ED8\u8BA4",
    "account.selectedBadge": "\u5F53\u524D\u9879\u76EE",
    "account.saved": "\u5DF2\u4FDD\u5B58\u8D26\u53F7 {id}",
    "account.removed": "\u5DF2\u5220\u9664\u8D26\u53F7 {id}",
    "account.probeSucceeded": "\u8D26\u53F7\u300C{name}\u300D\u8349\u7A3F\u63A5\u53E3\u63A2\u6D4B\u6B63\u5E38\uFF08{checkedAt}\uFF09",
    "account.removeConfirm": "\u786E\u8BA4\u5220\u9664\u8D26\u53F7\u300C{name}\u300D\uFF08{id}\uFF09\uFF1F",
    "operations.emptyTitle": "\u6682\u65E0\u64CD\u4F5C\u8BB0\u5F55",
    "operations.emptyDescription": "\u6267\u884C\u8349\u7A3F\u63A8\u9001\u7B49\u64CD\u4F5C\u540E\uFF0C\u8BB0\u5F55\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002",
    "operations.statusSucceeded": "\u6210\u529F",
    "operations.statusFailed": "\u5931\u8D25",
    "operations.statusRunning": "\u8FD0\u884C\u4E2D",
    "preview.title": "\u5FAE\u4FE1\u6392\u7248\u9884\u89C8",
    "preview.empty": "\u5728 FaFa \u4FA7\u8FB9\u680F\u9009\u62E9\u4E00\u7BC7\u6587\u7AE0\u4EE5\u9884\u89C8\u5FAE\u4FE1\u516C\u4F17\u53F7\u6392\u7248\u6548\u679C\u3002",
    "preview.loading": "\u6B63\u5728\u6E32\u67D3\u5FAE\u4FE1\u6392\u7248\u9884\u89C8...",
    "preview.width": "\u9884\u89C8\u5BBD\u5EA6",
    "preview.desktop": "\u684C\u9762 (760px)",
    "preview.mobile": "\u624B\u673A (390px)",
    "preview.appearance": "\u5916\u5C42\u753B\u5E03",
    "preview.day": "\u65E5\u95F4",
    "preview.night": "\u591C\u95F4",
    "preview.theme": "\u6587\u7AE0\u4E3B\u9898",
    "preview.codeTheme": "\u4EE3\u7801\u9AD8\u4EAE",
    "preview.imageCaption": "\u56FE\u7247\u56FE\u6CE8",
    "preview.nightNote": "\u591C\u95F4\u6A21\u5F0F\u4EC5\u5207\u6362\u5916\u5C42\u9605\u8BFB\u73AF\u5883\uFF0C\u4FDD\u6301\u6B63\u6587\u5BB9\u5668\u6D45\u8272\u4E14\u4E0D\u53CD\u8272\u56FE\u7247/\u516C\u5F0F\u3002",
    "preview.copyNotice": "\u9884\u89C8\u5DF2\u66F4\u65B0 \xB7 \u54C8\u5E0C {hash}",
    "frontmatter.empty": "{label}\u4E0D\u80FD\u4E3A\u7A7A",
    "frontmatter.opening": "\u6587\u7AE0\u5F00\u5934\u7F3A\u5C11 YAML front matter\uFF08---\uFF09",
    "frontmatter.closing": "\u6587\u7AE0 YAML front matter \u7F3A\u5C11\u7ED3\u675F\u5206\u9694\u7EBF\uFF08---\uFF09",
    "label.articleTheme": "\u6587\u7AE0\u4E3B\u9898",
    "label.codeTheme": "\u4EE3\u7801\u9AD8\u4EAE\u4E3B\u9898",
    "label.imageCaption": "\u56FE\u7247\u56FE\u6CE8\u7B56\u7565",
    "status.ready": "FaFa \xB7 {count} \u7BC7",
    "status.noProject": "FaFa \xB7 \u672A\u521D\u59CB\u5316",
    "status.tooltip": "FaFa \u5FAE\u4FE1\u516C\u4F17\u53F7\u8349\u7A3F\u5DE5\u5177\u7BB1\uFF08\u70B9\u51FB\u5237\u65B0\uFF09",
    "status.projectTooltip": "\u5F53\u524D\u5185\u5BB9\u5E93\uFF1A{name}\uFF08{count} \u7BC7\u6587\u7AE0\uFF09",
    "error.noProject": "\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684 FaFa \u5185\u5BB9\u5E93\u3002",
    "error.noArticle": "\u8BF7\u5148\u9009\u62E9\u4E00\u7BC7\u6587\u7AE0\u3002",
    "error.noWorkspace": "\u5F53\u524D\u6CA1\u6709\u805A\u7126\u7684\u672C\u5730 Orca \u5DE5\u4F5C\u533A\u3002",
    "error.accountIdInvalid": "\u8D26\u53F7 ID \u53EA\u80FD\u5305\u542B\u5C0F\u5199\u5B57\u6BCD\u3001\u6570\u5B57\u548C\u8FDE\u5B57\u7B26\uFF0C\u4E14\u4E0D\u80FD\u4EE5\u8FDE\u5B57\u7B26\u5F00\u5934\u3002",
    "error.accountFieldsRequired": "\u8BF7\u586B\u5199\u5B8C\u6574\u7684\u8D26\u53F7 ID\u3001\u540D\u79F0\u548C AppID\u3002",
    "error.accountSecretRequired": "\u65B0\u589E\u8D26\u53F7\u5FC5\u987B\u586B\u5199 AppSecret\u3002"
  },
  en: {
    "app.title": "FaFa",
    "app.subtitle": "WeChat Official Account Draft Toolbox",
    "tab.articles": "Articles",
    "tab.accounts": "Accounts",
    "tab.operations": "History",
    "action.refresh": "Refresh",
    "action.initLibrary": "Initialize Library",
    "action.openConfig": "Open Config",
    "action.openEditor": "Open in Editor",
    "action.preview": "Refresh Preview",
    "action.check": "Check Article",
    "action.export": "Export",
    "action.exportSaveAs": "Save As...",
    "action.planDraft": "Preflight Draft",
    "action.pushDraft": "Push Draft",
    "action.confirmPush": "Confirm Push to WeChat Drafts",
    "action.cancel": "Cancel",
    "action.save": "Save",
    "action.addAccount": "Add Account",
    "action.editAccount": "Edit",
    "action.probeAccount": "Probe",
    "action.removeAccount": "Remove",
    "action.confirmRemove": "Confirm Remove",
    "action.useAccount": "Use for Project",
    "action.installBrowser": "Install Export Browser",
    "action.retryExport": "Retry Export",
    "action.applyCustomTheme": "Apply Custom CSS",
    "project.label": "Content Library",
    "project.emptyTitle": "No FaFa Content Library Found",
    "project.emptyDescription": "Open a workspace with fafa.config.yaml or initialize a library in the focused workspace.",
    "project.initHint": 'Focused workspace "{name}" does not have a fafa.config.yaml yet.',
    "project.defaults": "Workspace Defaults",
    "project.theme": "Default Theme",
    "project.codeTheme": "Default Code Theme",
    "project.imageCaption": "Default Image Caption",
    "article.search": "Filter articles",
    "article.searchPlaceholder": "Search Markdown by title or path...",
    "article.emptyTitle": "No Markdown Articles Found",
    "article.emptyDescription": "Add a Markdown file with front matter in your content directory, then refresh.",
    "article.selected": "Selected Article",
    "article.selectPrompt": "Select an article above to check, style, export, or push a draft.",
    "article.overrides": "Article Overrides (front matter)",
    "article.theme": "Article Theme",
    "article.customTheme": "Custom Theme CSS Relative Path",
    "article.customThemePlaceholder": "e.g. themes/custom.css",
    "article.codeTheme": "Code Theme",
    "article.imageCaption": "Image Caption",
    "article.diagnostics": "Diagnostics",
    "article.checkPassed": "Validation passed (0 errors, {warnings} warnings)",
    "article.checkFailed": "Validation failed ({errors} errors, {warnings} warnings)",
    "export.section": "Export Document",
    "export.format": "Format",
    "export.appearance": "Outer Reading Appearance",
    "export.day": "Day",
    "export.night": "Night",
    "export.formatHtml": "HTML (Standalone Web Page)",
    "export.formatPdf": "PDF (Print Document)",
    "export.formatPng": "PNG (Long Image)",
    "export.succeeded": "Exported to {path}",
    "export.savedAs": "Saved as {filename}",
    "export.cancelled": "Export cancelled",
    "export.missingBrowser": "No Chromium browser runtime found for PDF/PNG export.",
    "export.browserInstalled": "Export browser installed ({source}). You can retry exporting now.",
    "draft.section": "WeChat Draft Box",
    "draft.boundary": "FaFa only writes to the WeChat draft box and never publishes directly.",
    "draft.account": "Target Account",
    "draft.noAccount": "No WeChat account configured. Add one in the Accounts tab first.",
    "draft.create": "Create Draft",
    "draft.update": "Update Existing Draft",
    "draft.planSummary": "Preflight ready: {action} \xB7 {uploads} new uploads \xB7 {reused} reused \xB7 hash {hash}",
    "draft.confirmTitle": "Confirm WeChat Draft Delivery",
    "draft.confirmBody": 'About to "{action}" for account "{account}" (build hash {hash}, {uploads} new uploads, {reused} reused). Saves to draft box only; does not publish.',
    "draft.pushSucceeded": "Draft {action} (media_id: {mediaId})",
    "draft.actionCreated": "created",
    "draft.actionUpdated": "updated",
    "draft.staleBuild": "Source content or assets changed after preflight. Run preflight again before pushing.",
    "draft.confirmationRequired": "Preflight and explicit confirmation are required before pushing a real draft.",
    "account.emptyTitle": "No WeChat Accounts Configured",
    "account.emptyDescription": "Add a WeChat Official Account to enable preflight and draft delivery.",
    "account.formAddTitle": "Add WeChat Account",
    "account.formEditTitle": "Edit Account: {id}",
    "account.id": "Account ID",
    "account.idPlaceholder": "Lowercase letters, digits, hyphens (e.g. main-wechat)",
    "account.name": "Display Name",
    "account.namePlaceholder": "e.g. Main Official Account",
    "account.appId": "AppID",
    "account.appSecret": "AppSecret",
    "account.appSecretPlaceholder": "Enter WeChat AppSecret",
    "account.appSecretKeep": "Leave blank to keep existing AppSecret",
    "account.testAccount": "Test Account",
    "account.productionAccount": "Production",
    "account.defaultBadge": "Default",
    "account.selectedBadge": "Active",
    "account.saved": "Saved account {id}",
    "account.removed": "Removed account {id}",
    "account.probeSucceeded": 'Account "{name}" draft capability verified ({checkedAt})',
    "account.removeConfirm": 'Remove account "{name}" ({id})?',
    "operations.emptyTitle": "No Operation History",
    "operations.emptyDescription": "Draft deliveries and related operations will appear here.",
    "operations.statusSucceeded": "Succeeded",
    "operations.statusFailed": "Failed",
    "operations.statusRunning": "Running",
    "preview.title": "WeChat Preview",
    "preview.empty": "Select an article in the FaFa sidebar to preview its WeChat layout.",
    "preview.loading": "Rendering WeChat preview...",
    "preview.width": "Viewport",
    "preview.desktop": "Desktop (760px)",
    "preview.mobile": "Mobile (390px)",
    "preview.appearance": "Outer Canvas",
    "preview.day": "Day",
    "preview.night": "Night",
    "preview.theme": "Article Theme",
    "preview.codeTheme": "Code Theme",
    "preview.imageCaption": "Image Caption",
    "preview.nightNote": "Night mode only darkens the outer canvas; article container and media remain unaltered.",
    "preview.copyNotice": "Preview updated \xB7 hash {hash}",
    "frontmatter.empty": "{label} cannot be empty",
    "frontmatter.opening": "Article is missing opening YAML front matter (---)",
    "frontmatter.closing": "Article YAML front matter is missing closing delimiter (---)",
    "label.articleTheme": "Article theme",
    "label.codeTheme": "Code highlight theme",
    "label.imageCaption": "Image caption mode",
    "status.ready": "FaFa \xB7 {count}",
    "status.noProject": "FaFa \xB7 No Library",
    "status.tooltip": "FaFa WeChat Draft Toolbox (click to refresh)",
    "status.projectTooltip": "Active library: {name} ({count} articles)",
    "error.noProject": "No FaFa content library is available.",
    "error.noArticle": "Select an article first.",
    "error.noWorkspace": "No focused local Orca workspace is available.",
    "error.accountIdInvalid": "Account ID must use lowercase letters, digits, and hyphens only.",
    "error.accountFieldsRequired": "Account ID, display name, and AppID are required.",
    "error.accountSecretRequired": "AppSecret is required when adding a new account."
  }
};
function resolveOrcaLocale(language) {
  return normalizeLocale(language, "zh-CN");
}
function createOrcaTranslator(language) {
  return createTranslator(resolveOrcaLocale(language), ORCA_MESSAGES);
}

// src/panels/preview.ts
var orcaApi = typeof globalThis.orca === "object" ? globalThis.orca : void 0;
var locale = resolveOrcaLocale(orcaApi?.locale);
var t = createOrcaTranslator(locale);
function requireElement(id) {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Missing preview element #${id}`);
  return element;
}
var titleEl = requireElement("preview-title");
var hashEl = requireElement("preview-hash");
var statusNoteEl = requireElement("status-note");
var bannerEl = requireElement("banner");
var bannerTextEl = requireElement("banner-text");
var bannerActionsEl = requireElement("banner-actions");
var viewportEl = requireElement("viewport");
var emptyStateEl = requireElement("empty-state");
var frameEl = requireElement("fafa-preview-frame");
var themeSelect = requireElement("select-theme");
var codeThemeSelect = requireElement("select-code-theme");
var captionSelect = requireElement("select-caption");
var exportFormatSelect = requireElement("select-export-format");
var refreshBtn = requireElement("btn-refresh");
var exportBtn = requireElement("btn-export");
var planDraftBtn = requireElement("btn-plan-draft");
var deviceButtons = [...document.querySelectorAll("[data-device-option]")];
var appearanceButtons = [...document.querySelectorAll("[data-appearance-option]")];
var currentState = null;
var currentPreview = null;
var currentPlan = null;
var selectedDevice = "desktop";
var selectedAppearance = "day";
var busy = false;
function localizeStaticChrome() {
  document.documentElement.lang = locale;
  requireElement("label-theme").textContent = t("preview.theme");
  requireElement("label-code-theme").textContent = t("preview.codeTheme");
  requireElement("label-caption").textContent = t("preview.imageCaption");
  refreshBtn.textContent = t("action.refresh");
  exportBtn.textContent = t("action.export");
  planDraftBtn.textContent = t("action.planDraft");
  if (deviceButtons[0]) deviceButtons[0].textContent = t("preview.desktop");
  if (deviceButtons[1]) deviceButtons[1].textContent = t("preview.mobile");
  if (appearanceButtons[0]) appearanceButtons[0].textContent = t("preview.day");
  if (appearanceButtons[1]) appearanceButtons[1].textContent = t("preview.night");
  emptyStateEl.textContent = t("preview.empty");
}
function setBusy(nextBusy, message) {
  busy = nextBusy;
  for (const control of [
    themeSelect,
    codeThemeSelect,
    captionSelect,
    exportFormatSelect,
    refreshBtn,
    exportBtn,
    planDraftBtn
  ]) {
    control.disabled = nextBusy || !currentPreview;
  }
  refreshBtn.disabled = nextBusy;
  if (message !== void 0) {
    statusNoteEl.textContent = message;
  }
}
function showBanner(tone, text, actions = []) {
  bannerEl.hidden = false;
  bannerEl.dataset.tone = tone;
  bannerTextEl.textContent = text;
  bannerActionsEl.replaceChildren();
  for (const action of actions) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = action.label;
    if (action.primary) button.className = "primary";
    button.addEventListener("click", action.onClick);
    bannerActionsEl.appendChild(button);
  }
}
function clearBanner() {
  bannerEl.hidden = true;
  bannerTextEl.textContent = "";
  bannerActionsEl.replaceChildren();
}
function syncFrameViewportStyles(doc) {
  const padding = selectedDevice === "mobile" ? "20px" : "24px";
  let override = doc.getElementById("fafa-orca-viewport-style");
  if (!override) {
    override = doc.createElement("style");
    override.id = "fafa-orca-viewport-style";
    doc.head?.appendChild(override);
  }
  override.textContent = `
    html, body { margin: 0; padding: 0; background: #ffffff; }
    .shell { box-sizing: border-box; max-width: none !important; margin: 0 !important; padding: ${padding} !important; box-shadow: none !important; background: #ffffff !important; }
  `;
}
function setDevice(nextDevice) {
  selectedDevice = nextDevice === "mobile" ? "mobile" : "desktop";
  viewportEl.dataset.device = selectedDevice;
  for (const button of deviceButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.deviceOption === selectedDevice));
  }
  if (frameEl.contentDocument) {
    syncFrameViewportStyles(frameEl.contentDocument);
  }
}
function setAppearance(nextAppearance) {
  selectedAppearance = nextAppearance === "night" ? "night" : "day";
  document.documentElement.dataset.fafaAppearance = selectedAppearance;
  for (const button of appearanceButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.appearanceOption === selectedAppearance));
  }
  statusNoteEl.textContent = selectedAppearance === "night" ? t("preview.nightNote") : currentPreview ? t("preview.copyNotice", { hash: currentPreview.buildHash.slice(0, 10) }) : "";
}
function populateSelect(selectEl, items, selectedValue) {
  selectEl.replaceChildren();
  const hasSelected = items.some((item) => item.id === selectedValue);
  const fullList = hasSelected ? items : selectedValue ? [{ id: selectedValue, name: selectedValue }, ...items] : items;
  for (const item of fullList) {
    const option = document.createElement("option");
    option.value = item.id;
    option.textContent = item.name;
    option.selected = item.id === selectedValue;
    selectEl.appendChild(option);
  }
}
async function resolvePreviewHtml(preview) {
  if (typeof preview.inlineHtml === "string") return preview.inlineHtml;
  if (!orcaApi || !preview.chunkToken || !preview.chunkCount) return "";
  const parts = [];
  for (let index = 0; index < preview.chunkCount; index += 1) {
    const response = await orcaApi.plugin.request("fafa.previewChunk", {
      token: preview.chunkToken,
      index
    });
    parts.push(response.chunk);
  }
  return parts.join("");
}
function renderPreviewDocument(preview, html) {
  currentPreview = preview;
  titleEl.textContent = preview.title || preview.articlePath;
  hashEl.hidden = false;
  hashEl.textContent = preview.buildHash.slice(0, 10);
  if (currentState) {
    populateSelect(themeSelect, currentState.presets.themes, preview.theme.reference);
    populateSelect(codeThemeSelect, currentState.presets.codeThemes, preview.codeTheme.id);
    populateSelect(captionSelect, currentState.presets.imageCaptions, preview.imageCaption);
  }
  emptyStateEl.hidden = true;
  frameEl.hidden = false;
  frameEl.srcdoc = html;
  frameEl.addEventListener(
    "load",
    () => {
      if (frameEl.contentDocument) {
        syncFrameViewportStyles(frameEl.contentDocument);
        const contentHeight = frameEl.contentDocument.documentElement?.scrollHeight ?? 0;
        if (contentHeight > 0) {
          frameEl.style.minHeight = `${Math.max(contentHeight + 24, 480)}px`;
        }
      }
    },
    { once: true }
  );
  statusNoteEl.textContent = selectedAppearance === "night" ? t("preview.nightNote") : t("preview.copyNotice", { hash: preview.buildHash.slice(0, 10) });
}
function renderEmpty(message) {
  currentPreview = null;
  currentPlan = null;
  titleEl.textContent = t("preview.title");
  hashEl.hidden = true;
  frameEl.hidden = true;
  frameEl.srcdoc = "";
  emptyStateEl.hidden = false;
  emptyStateEl.textContent = message || t("preview.empty");
}
async function loadPreview(targetRoot, targetArticlePath) {
  if (!orcaApi) return;
  setBusy(true, t("preview.loading"));
  clearBanner();
  try {
    currentState = await orcaApi.plugin.request("fafa.state", { locale });
    const root = targetRoot ?? currentState.activeProjectRoot;
    const articlePath = targetArticlePath ?? currentState.selectedArticlePath;
    if (!root || !articlePath) {
      renderEmpty(t("preview.empty"));
      return;
    }
    const preview = await orcaApi.plugin.request("fafa.previewBuild", {
      root,
      articlePath,
      locale
    });
    if (!preview) {
      renderEmpty(t("preview.empty"));
      return;
    }
    const html = await resolvePreviewHtml(preview);
    renderPreviewDocument(preview, html);
  } catch (error) {
    showBanner("error", error instanceof Error ? error.message : String(error));
  } finally {
    setBusy(false);
  }
}
async function applyOption(field, value) {
  if (!currentPreview || !orcaApi) return;
  setBusy(true);
  clearBanner();
  currentPlan = null;
  try {
    const preview = await orcaApi.plugin.request("fafa.setArticleOption", {
      root: currentPreview.root,
      articlePath: currentPreview.articlePath,
      field,
      value,
      locale
    });
    const html = await resolvePreviewHtml(preview);
    renderPreviewDocument(preview, html);
  } catch (error) {
    showBanner("error", error instanceof Error ? error.message : String(error));
  } finally {
    setBusy(false);
  }
}
function decodeBase64ToArrayBuffer(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return bytes.buffer;
}
async function handleInstallBrowser() {
  if (!orcaApi) return;
  setBusy(true);
  clearBanner();
  try {
    const installed = await orcaApi.plugin.request("fafa.installBrowser");
    showBanner("confirm", t("export.browserInstalled", { source: installed.browser.source ?? "managed" }), [
      {
        label: t("action.retryExport"),
        primary: true,
        onClick: () => void handleExport()
      }
    ]);
  } catch (error) {
    showBanner("error", error instanceof Error ? error.message : String(error));
  } finally {
    setBusy(false);
  }
}
async function handleExport() {
  if (!currentPreview || !orcaApi) return;
  const rawFormat = exportFormatSelect.value;
  const format = rawFormat === "pdf" || rawFormat === "png" ? rawFormat : "html";
  setBusy(true);
  clearBanner();
  try {
    const result = await orcaApi.plugin.request("fafa.exportArticle", {
      root: currentPreview.root,
      articlePath: currentPreview.articlePath,
      format,
      appearance: selectedAppearance,
      returnInline: Boolean(orcaApi.files?.saveAs)
    });
    if (result.status === "missingBrowser") {
      showBanner("error", result.errorMessage || t("export.missingBrowser"), [
        {
          label: t("action.installBrowser"),
          primary: true,
          onClick: () => void handleInstallBrowser()
        }
      ]);
      return;
    }
    if (orcaApi.files?.saveAs && (result.inlineText !== void 0 || result.inlineBase64 !== void 0)) {
      const saved = await orcaApi.files.saveAs({
        suggestedName: result.filename,
        mimeType: result.mimeType,
        data: result.inlineText !== void 0 ? result.inlineText : decodeBase64ToArrayBuffer(result.inlineBase64 ?? "")
      });
      statusNoteEl.textContent = saved.status === "saved" ? t("export.savedAs", { filename: result.filename ?? "" }) : t("export.cancelled");
      return;
    }
    statusNoteEl.textContent = t("export.succeeded", {
      path: result.outputPath ?? result.filename ?? ""
    });
  } catch (error) {
    showBanner("error", error instanceof Error ? error.message : String(error));
  } finally {
    setBusy(false);
  }
}
async function handleConfirmPush() {
  if (!currentPlan || !orcaApi) return;
  setBusy(true);
  try {
    const receipt = await orcaApi.plugin.request("fafa.pushDraft", {
      root: currentPlan.root,
      articlePath: currentPlan.articlePath,
      accountId: currentPlan.accountId,
      expectedBuildHash: currentPlan.buildHash,
      confirmed: true
    });
    currentPlan = null;
    clearBanner();
    statusNoteEl.textContent = t("draft.pushSucceeded", {
      action: receipt.action === "created" ? t("draft.actionCreated") : t("draft.actionUpdated"),
      mediaId: receipt.mediaId
    });
  } catch (error) {
    showBanner("error", error instanceof Error ? error.message : String(error));
  } finally {
    setBusy(false);
  }
}
async function handlePlanDraft() {
  if (!currentPreview || !orcaApi) return;
  setBusy(true);
  clearBanner();
  try {
    const plan = await orcaApi.plugin.request("fafa.planDraft", {
      root: currentPreview.root,
      articlePath: currentPreview.articlePath,
      ...currentState?.selectedAccountId ? { accountId: currentState.selectedAccountId } : {}
    });
    currentPlan = plan;
    const actionLabel = plan.action === "create" ? t("draft.create") : t("draft.update");
    showBanner(
      "confirm",
      t("draft.confirmBody", {
        account: plan.accountName,
        action: actionLabel,
        hash: plan.buildHash.slice(0, 10),
        uploads: plan.uploads,
        reused: plan.reusedUploads
      }),
      [
        {
          label: t("action.confirmPush"),
          primary: true,
          onClick: () => void handleConfirmPush()
        },
        {
          label: t("action.cancel"),
          primary: false,
          onClick: () => {
            currentPlan = null;
            clearBanner();
          }
        }
      ]
    );
  } catch (error) {
    showBanner("error", error instanceof Error ? error.message : String(error));
  } finally {
    setBusy(false);
  }
}
for (const button of deviceButtons) {
  button.addEventListener("click", () => setDevice(button.dataset.deviceOption));
}
for (const button of appearanceButtons) {
  button.addEventListener("click", () => setAppearance(button.dataset.appearanceOption));
}
refreshBtn.addEventListener("click", () => {
  void loadPreview(currentPreview?.root, currentPreview?.articlePath);
});
themeSelect.addEventListener("change", () => {
  void applyOption("theme", themeSelect.value);
});
codeThemeSelect.addEventListener("change", () => {
  void applyOption("codeTheme", codeThemeSelect.value);
});
captionSelect.addEventListener("change", () => {
  void applyOption("imageCaption", captionSelect.value);
});
exportBtn.addEventListener("click", () => {
  void handleExport();
});
planDraftBtn.addEventListener("click", () => {
  void handlePlanDraft();
});
localizeStaticChrome();
setDevice("desktop");
setAppearance("day");
if (orcaApi) {
  orcaApi.plugin.on("fafa.previewRequested", (payload) => {
    void loadPreview(payload.root, payload.articlePath);
  });
  orcaApi.plugin.on("fafa.stateChanged", () => {
    if (currentState?.settings?.autoRefreshPreview !== false && !busy) {
      void loadPreview();
    }
  });
  void loadPreview();
} else {
  renderEmpty(t("preview.empty"));
}
