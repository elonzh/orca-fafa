// src/panels/workspace.tsx
import {
  atom,
  Badge,
  Box,
  Button,
  Callout,
  Card,
  Collapsible,
  EmptyState,
  env,
  Heading,
  IconButton,
  Input,
  List,
  ListItem,
  plugin,
  RadioGroup,
  read,
  RelativeTime,
  Row,
  Select,
  Separator,
  set,
  Spinner,
  Stack,
  Switch,
  Tab,
  Tabs,
  Text
} from "orca";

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
function createTranslator(locale, catalog) {
  const messages = catalog[locale];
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

// src/panels/workspace.tsx
import { Fragment, jsx, jsxs } from "orca/jsx-runtime";
var workspaceState = atom(null);
var loading = atom(true);
var busy = atom(false);
var activeTab = atom("tab", "articles", { persist: "plugin" });
var searchQuery = atom("");
var customThemePath = atom("");
var exportFormat = atom("exportFormat", "html", { persist: "plugin" });
var exportAppearance = atom("exportAppearance", "day", { persist: "plugin" });
var missingBrowserMessage = atom(null);
var browserReadyForRetry = atom(false);
var checkResult = atom(null);
var draftPlan = atom(null);
var notice = atom(null);
var accountForm = atom(null);
var pendingRemoveAccountId = atom(null);
function t(key, values) {
  return createOrcaTranslator(env.locale)(key, values);
}
function currentLocale() {
  return resolveOrcaLocale(env.locale);
}
function formatError(error) {
  return error instanceof Error ? error.message : String(error);
}
function shortHash(hash) {
  return hash.slice(0, 10);
}
async function runAction(fn) {
  set(busy, true);
  try {
    return await fn();
  } catch (error) {
    set(notice, { tone: "danger", message: formatError(error) });
    return void 0;
  } finally {
    set(busy, false);
  }
}
async function loadState(forceRefresh = false) {
  set(loading, true);
  try {
    const next = await plugin.request(forceRefresh ? "fafa.refresh" : "fafa.state", {
      locale: currentLocale()
    });
    set(workspaceState, next);
  } catch (error) {
    set(notice, { tone: "danger", message: formatError(error) });
  } finally {
    set(loading, false);
  }
}
function clearArticleTransientState() {
  set(checkResult, null);
  set(draftPlan, null);
  set(missingBrowserMessage, null);
  set(browserReadyForRetry, false);
}
async function handleRefresh() {
  await runAction(async () => {
    const next = await plugin.request("fafa.refresh", { locale: currentLocale() });
    set(workspaceState, next);
    set(notice, null);
  });
}
async function handleInitLibrary(root) {
  await runAction(async () => {
    const next = await plugin.request("fafa.initLibrary", {
      ...root ? { root } : {},
      locale: currentLocale()
    });
    set(workspaceState, next);
    clearArticleTransientState();
  });
}
async function handleSelectProject(root) {
  await runAction(async () => {
    const next = await plugin.request("fafa.selectProject", { root, locale: currentLocale() });
    set(workspaceState, next);
    clearArticleTransientState();
  });
}
async function handleSelectArticle(root, articlePath) {
  await runAction(async () => {
    const next = await plugin.request("fafa.selectArticle", {
      root,
      articlePath,
      locale: currentLocale()
    });
    set(workspaceState, next);
    clearArticleTransientState();
  });
}
async function handleOpenConfig(root) {
  await runAction(async () => {
    await plugin.request("fafa.openConfig", root ? { root } : {});
  });
}
async function handleOpenArticle(root, articlePath) {
  await runAction(async () => {
    await plugin.request("fafa.openArticle", { root, articlePath });
  });
}
async function handlePreview(root, articlePath) {
  await runAction(async () => {
    const preview = await plugin.request("fafa.previewBuild", {
      root,
      articlePath,
      locale: currentLocale()
    });
    if (preview) {
      set(notice, {
        tone: "success",
        message: t("preview.copyNotice", { hash: shortHash(preview.buildHash) })
      });
    }
  });
}
async function handleCheckArticle(root, articlePath) {
  await runAction(async () => {
    const result = await plugin.request("fafa.checkArticle", { root, articlePath });
    set(checkResult, result);
    set(notice, {
      tone: result.ok ? "success" : "danger",
      message: result.ok ? t("article.checkPassed", { warnings: result.warningCount }) : t("article.checkFailed", { errors: result.errorCount, warnings: result.warningCount })
    });
  });
}
async function handleProjectDefaultChange(root, patch) {
  await runAction(async () => {
    const next = await plugin.request("fafa.setProjectDefaults", {
      root,
      ...patch,
      locale: currentLocale()
    });
    set(workspaceState, next);
    set(draftPlan, null);
  });
}
async function handleArticleOptionChange(root, articlePath, field, value) {
  if (!value.trim()) return;
  await runAction(async () => {
    const preview = await plugin.request("fafa.setArticleOption", {
      root,
      articlePath,
      field,
      value: value.trim(),
      locale: currentLocale()
    });
    set(draftPlan, null);
    set(notice, {
      tone: "success",
      message: t("preview.copyNotice", { hash: shortHash(preview.buildHash) })
    });
  });
}
async function handleExportArticle(root, articlePath) {
  await runAction(async () => {
    set(missingBrowserMessage, null);
    set(browserReadyForRetry, false);
    const result = await plugin.request("fafa.exportArticle", {
      root,
      articlePath,
      format: read(exportFormat),
      appearance: read(exportAppearance)
    });
    if (result.status === "missingBrowser") {
      set(missingBrowserMessage, result.errorMessage ?? t("export.missingBrowser"));
      return;
    }
    set(notice, {
      tone: "success",
      message: t("export.succeeded", { path: result.outputPath ?? result.filename ?? "" })
    });
  });
}
async function handleInstallBrowser() {
  await runAction(async () => {
    const installed = await plugin.request("fafa.installBrowser");
    set(missingBrowserMessage, null);
    set(browserReadyForRetry, true);
    set(notice, {
      tone: "success",
      message: t("export.browserInstalled", { source: installed.browser.source ?? "managed" })
    });
  });
}
async function handlePlanDraft(root, articlePath, accountId) {
  await runAction(async () => {
    const plan = await plugin.request("fafa.planDraft", {
      root,
      articlePath,
      ...accountId ? { accountId } : {}
    });
    set(draftPlan, plan);
    const actionLabel = plan.action === "create" ? t("draft.create") : t("draft.update");
    set(notice, {
      tone: "neutral",
      message: t("draft.planSummary", {
        action: actionLabel,
        uploads: plan.uploads,
        reused: plan.reusedUploads,
        hash: shortHash(plan.buildHash)
      })
    });
  });
}
async function handleConfirmPushDraft() {
  const plan = read(draftPlan);
  if (!plan) return;
  await runAction(async () => {
    const receipt = await plugin.request("fafa.pushDraft", {
      root: plan.root,
      articlePath: plan.articlePath,
      accountId: plan.accountId,
      expectedBuildHash: plan.buildHash,
      confirmed: true
    });
    set(draftPlan, null);
    const refreshed = await plugin.request("fafa.state", { locale: currentLocale() });
    set(workspaceState, refreshed);
    set(notice, {
      tone: "success",
      message: t("draft.pushSucceeded", {
        action: receipt.action === "created" ? t("draft.actionCreated") : t("draft.actionUpdated"),
        mediaId: receipt.mediaId
      })
    });
  });
}
function openAddAccountForm() {
  set(accountForm, {
    mode: "add",
    id: "",
    name: "",
    appId: "",
    appSecret: "",
    test: false
  });
  set(pendingRemoveAccountId, null);
}
function openEditAccountForm(account) {
  set(accountForm, {
    mode: "edit",
    id: account.id,
    name: account.name,
    appId: account.appId,
    appSecret: "",
    test: account.test
  });
  set(pendingRemoveAccountId, null);
}
function updateAccountForm(patch) {
  const current = read(accountForm);
  if (!current) return;
  set(accountForm, { ...current, ...patch });
}
async function handleSaveAccount() {
  const form = read(accountForm);
  if (!form) return;
  await runAction(async () => {
    const next = await plugin.request("fafa.upsertAccount", {
      id: form.id,
      name: form.name,
      appId: form.appId,
      ...form.appSecret.trim() ? { appSecret: form.appSecret.trim() } : {},
      test: form.test,
      locale: currentLocale()
    });
    set(workspaceState, next);
    set(accountForm, null);
    set(notice, { tone: "success", message: t("account.saved", { id: form.id.trim() }) });
  });
}
async function handleSelectAccount(root, accountId) {
  await runAction(async () => {
    const next = await plugin.request("fafa.selectAccount", {
      root,
      accountId,
      locale: currentLocale()
    });
    set(workspaceState, next);
    set(draftPlan, null);
  });
}
async function handleProbeAccount(accountId) {
  await runAction(async () => {
    const result = await plugin.request("fafa.probeAccount", { accountId });
    set(notice, {
      tone: "success",
      message: t("account.probeSucceeded", { name: result.name, checkedAt: result.checkedAt })
    });
  });
}
async function handleConfirmRemoveAccount(accountId) {
  await runAction(async () => {
    const next = await plugin.request("fafa.removeAccount", {
      accountId,
      confirmed: true,
      locale: currentLocale()
    });
    set(workspaceState, next);
    set(pendingRemoveAccountId, null);
    set(draftPlan, null);
    set(notice, { tone: "success", message: t("account.removed", { id: accountId }) });
  });
}
function setup(ctx) {
  ctx.subscriptions.push(
    plugin.on("fafa.stateChanged", () => {
      void loadState(false);
    })
  );
  void loadState(false);
}
function FaFaWorkspacePanel() {
  const state = read(workspaceState);
  const isLoading = read(loading);
  const isBusy = read(busy);
  const currentTab = read(activeTab);
  const query = read(searchQuery).trim().toLowerCase();
  const currentNotice = read(notice);
  const currentCheck = read(checkResult);
  const currentPlan = read(draftPlan);
  const browserError = read(missingBrowserMessage);
  const canRetryExport = read(browserReadyForRetry);
  const currentForm = read(accountForm);
  const removingAccountId = read(pendingRemoveAccountId);
  const activeProject = state?.projects.find((project) => project.root === state.activeProjectRoot) ?? null;
  const selectedArticle = activeProject?.articles.find((article) => article.path === state?.selectedArticlePath) ?? null;
  const filteredArticles = activeProject ? activeProject.articles.filter(
    (article) => !query || article.name.toLowerCase().includes(query) || article.path.toLowerCase().includes(query)
  ) : [];
  const selectedAccount = state?.accounts.items.find((item) => item.id === state.selectedAccountId) ?? null;
  return /* @__PURE__ */ jsxs(Stack, { gap: "md", children: [
    /* @__PURE__ */ jsxs(Row, { justify: "between", align: "center", children: [
      /* @__PURE__ */ jsxs(Row, { gap: "xs", align: "center", children: [
        /* @__PURE__ */ jsx(Heading, { level: 2, children: t("app.title") }),
        activeProject ? /* @__PURE__ */ jsx(Badge, { tone: "accent", children: activeProject.articles.length }) : null
      ] }),
      /* @__PURE__ */ jsxs(Row, { gap: "xs", align: "center", children: [
        activeProject ? /* @__PURE__ */ jsx(
          IconButton,
          {
            icon: "settings",
            label: t("action.openConfig"),
            variant: "ghost",
            size: "sm",
            disabled: isBusy,
            onPress: () => void handleOpenConfig(activeProject.root)
          }
        ) : null,
        /* @__PURE__ */ jsx(
          IconButton,
          {
            icon: "refresh",
            label: t("action.refresh"),
            variant: "ghost",
            size: "sm",
            disabled: isBusy,
            onPress: () => void handleRefresh()
          }
        )
      ] })
    ] }),
    currentNotice ? /* @__PURE__ */ jsx(Callout, { tone: currentNotice.tone, title: currentNotice.title, children: /* @__PURE__ */ jsx(Text, { size: "xs", children: currentNotice.message }) }) : null,
    isLoading && !state ? /* @__PURE__ */ jsxs(Row, { gap: "sm", align: "center", children: [
      /* @__PURE__ */ jsx(Spinner, { label: t("app.title") }),
      /* @__PURE__ */ jsx(Text, { muted: true, size: "sm", children: t("app.subtitle") })
    ] }) : null,
    state?.focusedWorkspace && state.focusedWorkspace.path && !state.focusedWorkspace.hasConfig ? /* @__PURE__ */ jsx(Callout, { tone: "neutral", icon: "folder", children: /* @__PURE__ */ jsxs(Stack, { gap: "xs", children: [
      /* @__PURE__ */ jsx(Text, { size: "xs", children: t("project.initHint", { name: state.focusedWorkspace.name }) }),
      /* @__PURE__ */ jsx(Row, { gap: "xs", children: /* @__PURE__ */ jsx(
        Button,
        {
          size: "xs",
          variant: "outline",
          icon: "add",
          disabled: isBusy,
          onPress: () => void handleInitLibrary(state.focusedWorkspace?.path ?? void 0),
          children: t("action.initLibrary")
        }
      ) })
    ] }) }) : null,
    state && state.projects.length === 0 ? /* @__PURE__ */ jsx(EmptyState, { icon: "book", title: t("project.emptyTitle"), description: t("project.emptyDescription"), children: /* @__PURE__ */ jsxs(Row, { gap: "xs", children: [
      state.focusedWorkspace?.path ? /* @__PURE__ */ jsx(
        Button,
        {
          size: "sm",
          icon: "add",
          disabled: isBusy,
          onPress: () => void handleInitLibrary(state.focusedWorkspace?.path ?? void 0),
          children: t("action.initLibrary")
        }
      ) : null,
      /* @__PURE__ */ jsx(
        Button,
        {
          size: "sm",
          variant: "outline",
          icon: "refresh",
          disabled: isBusy,
          onPress: () => void handleRefresh(),
          children: t("action.refresh")
        }
      )
    ] }) }) : null,
    state && state.projects.length > 0 ? /* @__PURE__ */ jsxs(Stack, { gap: "sm", children: [
      state.projects.length > 1 ? /* @__PURE__ */ jsx(
        Select,
        {
          label: t("project.label"),
          value: state.activeProjectRoot ?? void 0,
          options: state.projects.map((project) => ({
            value: project.root,
            label: `${project.name} (${project.articles.length})`
          })),
          disabled: isBusy,
          onChange: (value) => void handleSelectProject(value)
        }
      ) : activeProject ? /* @__PURE__ */ jsxs(Row, { justify: "between", align: "center", children: [
        /* @__PURE__ */ jsx(Text, { size: "xs", muted: true, truncate: true, children: activeProject.name }),
        /* @__PURE__ */ jsx(Badge, { tone: "neutral", children: activeProject.theme })
      ] }) : null,
      /* @__PURE__ */ jsxs(Tabs, { label: t("app.title"), value: currentTab, onChange: (value) => set(activeTab, value), children: [
        /* @__PURE__ */ jsx(Tab, { value: "articles", label: t("tab.articles"), icon: "file-text", children: /* @__PURE__ */ jsx(Stack, { gap: "md", children: activeProject ? /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx(
            Input,
            {
              label: t("article.search"),
              labelHidden: true,
              type: "search",
              value: read(searchQuery),
              placeholder: t("article.searchPlaceholder"),
              onChange: (value) => set(searchQuery, value)
            }
          ),
          filteredArticles.length === 0 ? /* @__PURE__ */ jsx(
            EmptyState,
            {
              icon: "file-text",
              title: t("article.emptyTitle"),
              description: t("article.emptyDescription")
            }
          ) : /* @__PURE__ */ jsx(List, { label: t("tab.articles"), children: filteredArticles.map((article) => /* @__PURE__ */ jsx(
            ListItem,
            {
              title: article.name,
              description: article.path,
              icon: "file-text",
              current: article.path === state.selectedArticlePath,
              onPress: () => void handleSelectArticle(activeProject.root, article.path)
            },
            article.path
          )) }),
          selectedArticle ? /* @__PURE__ */ jsx(Stack, { gap: "sm", children: /* @__PURE__ */ jsx(Card, { title: selectedArticle.name, description: selectedArticle.path, children: /* @__PURE__ */ jsxs(Stack, { gap: "sm", children: [
            /* @__PURE__ */ jsxs(Row, { gap: "xs", wrap: true, children: [
              /* @__PURE__ */ jsx(
                Button,
                {
                  size: "xs",
                  variant: "outline",
                  icon: "edit",
                  disabled: isBusy,
                  onPress: () => void handleOpenArticle(activeProject.root, selectedArticle.path),
                  children: t("action.openEditor")
                }
              ),
              /* @__PURE__ */ jsx(
                Button,
                {
                  size: "xs",
                  variant: "outline",
                  icon: "file-text",
                  disabled: isBusy,
                  onPress: () => void handlePreview(activeProject.root, selectedArticle.path),
                  children: t("action.preview")
                }
              ),
              /* @__PURE__ */ jsx(
                Button,
                {
                  size: "xs",
                  variant: "outline",
                  icon: "check",
                  disabled: isBusy,
                  onPress: () => void handleCheckArticle(activeProject.root, selectedArticle.path),
                  children: t("action.check")
                }
              )
            ] }),
            currentCheck && currentCheck.articlePath === selectedArticle.path ? /* @__PURE__ */ jsx(
              Callout,
              {
                tone: currentCheck.ok ? "success" : "danger",
                title: t("article.diagnostics"),
                children: /* @__PURE__ */ jsxs(Stack, { gap: "xs", children: [
                  /* @__PURE__ */ jsx(Text, { size: "xs", children: currentCheck.ok ? t("article.checkPassed", {
                    warnings: currentCheck.warningCount
                  }) : t("article.checkFailed", {
                    errors: currentCheck.errorCount,
                    warnings: currentCheck.warningCount
                  }) }),
                  currentCheck.diagnostics.slice(0, 6).map((item) => /* @__PURE__ */ jsxs(
                    Text,
                    {
                      size: "xs",
                      tone: item.severity === "error" ? "danger" : item.severity === "warning" ? "warning" : "neutral",
                      children: [
                        item.line !== void 0 ? `L${item.line} ` : "",
                        "[",
                        item.code,
                        "]",
                        " ",
                        item.message
                      ]
                    },
                    `${item.code}-${item.line ?? 0}-${item.message}`
                  ))
                ] })
              }
            ) : null,
            /* @__PURE__ */ jsx(Separator, {}),
            /* @__PURE__ */ jsx(Collapsible, { title: t("article.overrides"), children: /* @__PURE__ */ jsxs(Stack, { gap: "sm", children: [
              /* @__PURE__ */ jsx(
                Select,
                {
                  label: t("article.theme"),
                  value: activeProject.theme,
                  options: state.presets.themes.map((preset) => ({
                    value: preset.id,
                    label: preset.name
                  })),
                  disabled: isBusy,
                  onChange: (value) => void handleArticleOptionChange(
                    activeProject.root,
                    selectedArticle.path,
                    "theme",
                    value
                  )
                }
              ),
              /* @__PURE__ */ jsxs(Row, { gap: "xs", align: "end", children: [
                /* @__PURE__ */ jsx(
                  Input,
                  {
                    label: t("article.customTheme"),
                    value: read(customThemePath),
                    placeholder: t("article.customThemePlaceholder"),
                    disabled: isBusy,
                    onChange: (value) => set(customThemePath, value)
                  }
                ),
                /* @__PURE__ */ jsx(
                  Button,
                  {
                    size: "xs",
                    variant: "outline",
                    disabled: isBusy || !read(customThemePath).trim(),
                    onPress: () => void handleArticleOptionChange(
                      activeProject.root,
                      selectedArticle.path,
                      "theme",
                      read(customThemePath)
                    ),
                    children: t("action.applyCustomTheme")
                  }
                )
              ] }),
              /* @__PURE__ */ jsx(
                Select,
                {
                  label: t("article.codeTheme"),
                  value: activeProject.codeTheme,
                  options: state.presets.codeThemes.map((preset) => ({
                    value: preset.id,
                    label: preset.name
                  })),
                  disabled: isBusy,
                  onChange: (value) => void handleArticleOptionChange(
                    activeProject.root,
                    selectedArticle.path,
                    "codeTheme",
                    value
                  )
                }
              ),
              /* @__PURE__ */ jsx(
                Select,
                {
                  label: t("article.imageCaption"),
                  value: activeProject.imageCaption,
                  options: state.presets.imageCaptions.map((preset) => ({
                    value: preset.id,
                    label: preset.name
                  })),
                  disabled: isBusy,
                  onChange: (value) => void handleArticleOptionChange(
                    activeProject.root,
                    selectedArticle.path,
                    "imageCaption",
                    value
                  )
                }
              )
            ] }) }),
            /* @__PURE__ */ jsx(Collapsible, { title: t("export.section"), children: /* @__PURE__ */ jsxs(Stack, { gap: "sm", children: [
              /* @__PURE__ */ jsx(
                Select,
                {
                  label: t("export.format"),
                  value: read(exportFormat),
                  options: [
                    { value: "html", label: t("export.formatHtml") },
                    { value: "pdf", label: t("export.formatPdf") },
                    { value: "png", label: t("export.formatPng") }
                  ],
                  disabled: isBusy,
                  onChange: (value) => {
                    if (value === "html" || value === "pdf" || value === "png") {
                      set(exportFormat, value);
                    }
                  }
                }
              ),
              /* @__PURE__ */ jsx(
                RadioGroup,
                {
                  label: t("export.appearance"),
                  orientation: "horizontal",
                  value: read(exportAppearance),
                  options: [
                    { value: "day", label: t("export.day") },
                    { value: "night", label: t("export.night") }
                  ],
                  disabled: isBusy,
                  onChange: (value) => {
                    if (value === "day" || value === "night") {
                      set(exportAppearance, value);
                    }
                  }
                }
              ),
              /* @__PURE__ */ jsx(Row, { gap: "xs", children: /* @__PURE__ */ jsx(
                Button,
                {
                  size: "xs",
                  icon: "download",
                  disabled: isBusy,
                  onPress: () => void handleExportArticle(activeProject.root, selectedArticle.path),
                  children: canRetryExport ? t("action.retryExport") : t("action.export")
                }
              ) }),
              browserError ? /* @__PURE__ */ jsx(Callout, { tone: "warning", title: t("export.missingBrowser"), children: /* @__PURE__ */ jsxs(Stack, { gap: "xs", children: [
                /* @__PURE__ */ jsx(Text, { size: "xs", children: browserError }),
                /* @__PURE__ */ jsx(Row, { gap: "xs", children: /* @__PURE__ */ jsx(
                  Button,
                  {
                    size: "xs",
                    variant: "outline",
                    icon: "download",
                    disabled: isBusy,
                    onPress: () => void handleInstallBrowser(),
                    children: t("action.installBrowser")
                  }
                ) })
              ] }) }) : null
            ] }) }),
            /* @__PURE__ */ jsx(Separator, {}),
            /* @__PURE__ */ jsxs(Stack, { gap: "xs", children: [
              /* @__PURE__ */ jsxs(Row, { justify: "between", align: "center", children: [
                /* @__PURE__ */ jsx(Text, { size: "sm", weight: "semibold", children: t("draft.section") }),
                selectedAccount ? /* @__PURE__ */ jsx(Badge, { tone: "neutral", children: selectedAccount.name }) : null
              ] }),
              /* @__PURE__ */ jsx(Text, { muted: true, size: "xs", children: t("draft.boundary") }),
              state.accounts.items.length === 0 ? /* @__PURE__ */ jsx(Text, { tone: "warning", size: "xs", children: t("draft.noAccount") }) : /* @__PURE__ */ jsx(Row, { gap: "xs", children: /* @__PURE__ */ jsx(
                Button,
                {
                  size: "xs",
                  variant: "outline",
                  icon: "search",
                  disabled: isBusy,
                  onPress: () => void handlePlanDraft(
                    activeProject.root,
                    selectedArticle.path,
                    state.selectedAccountId ?? void 0
                  ),
                  children: t("action.planDraft")
                }
              ) }),
              currentPlan && currentPlan.articlePath === selectedArticle.path ? /* @__PURE__ */ jsx(Callout, { tone: "accent", title: t("draft.confirmTitle"), children: /* @__PURE__ */ jsxs(Stack, { gap: "xs", children: [
                /* @__PURE__ */ jsx(Text, { size: "xs", children: t("draft.confirmBody", {
                  account: currentPlan.accountName,
                  action: currentPlan.action === "create" ? t("draft.create") : t("draft.update"),
                  hash: shortHash(currentPlan.buildHash),
                  uploads: currentPlan.uploads,
                  reused: currentPlan.reusedUploads
                }) }),
                /* @__PURE__ */ jsxs(Row, { gap: "xs", children: [
                  /* @__PURE__ */ jsx(
                    Button,
                    {
                      size: "xs",
                      tone: "accent",
                      icon: "upload",
                      disabled: isBusy,
                      onPress: () => void handleConfirmPushDraft(),
                      children: t("action.confirmPush")
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    Button,
                    {
                      size: "xs",
                      variant: "ghost",
                      disabled: isBusy,
                      onPress: () => set(draftPlan, null),
                      children: t("action.cancel")
                    }
                  )
                ] })
              ] }) }) : null
            ] })
          ] }) }) }) : /* @__PURE__ */ jsx(Text, { muted: true, size: "xs", children: t("article.selectPrompt") }),
          /* @__PURE__ */ jsx(Collapsible, { title: t("project.defaults"), children: /* @__PURE__ */ jsxs(Stack, { gap: "sm", children: [
            /* @__PURE__ */ jsx(
              Select,
              {
                label: t("project.theme"),
                value: activeProject.theme,
                options: state.presets.themes.map((preset) => ({
                  value: preset.id,
                  label: preset.name
                })),
                disabled: isBusy,
                onChange: (value) => void handleProjectDefaultChange(activeProject.root, { theme: value })
              }
            ),
            /* @__PURE__ */ jsx(
              Select,
              {
                label: t("project.codeTheme"),
                value: activeProject.codeTheme,
                options: state.presets.codeThemes.map((preset) => ({
                  value: preset.id,
                  label: preset.name
                })),
                disabled: isBusy,
                onChange: (value) => void handleProjectDefaultChange(activeProject.root, {
                  codeTheme: value
                })
              }
            ),
            /* @__PURE__ */ jsx(
              Select,
              {
                label: t("project.imageCaption"),
                value: activeProject.imageCaption,
                options: state.presets.imageCaptions.map((preset) => ({
                  value: preset.id,
                  label: preset.name
                })),
                disabled: isBusy,
                onChange: (value) => void handleProjectDefaultChange(activeProject.root, {
                  imageCaption: value
                })
              }
            )
          ] }) })
        ] }) : null }) }),
        /* @__PURE__ */ jsx(Tab, { value: "accounts", label: t("tab.accounts"), icon: "plug", children: /* @__PURE__ */ jsxs(Stack, { gap: "sm", children: [
          /* @__PURE__ */ jsxs(Row, { justify: "between", align: "center", children: [
            /* @__PURE__ */ jsx(Text, { size: "sm", weight: "semibold", children: t("tab.accounts") }),
            /* @__PURE__ */ jsx(
              Button,
              {
                size: "xs",
                icon: "add",
                variant: "outline",
                disabled: isBusy,
                onPress: openAddAccountForm,
                children: t("action.addAccount")
              }
            )
          ] }),
          currentForm ? /* @__PURE__ */ jsx(
            Card,
            {
              title: currentForm.mode === "add" ? t("account.formAddTitle") : t("account.formEditTitle", { id: currentForm.id }),
              children: /* @__PURE__ */ jsxs(Stack, { gap: "sm", children: [
                /* @__PURE__ */ jsx(
                  Input,
                  {
                    label: t("account.id"),
                    value: currentForm.id,
                    placeholder: t("account.idPlaceholder"),
                    disabled: isBusy || currentForm.mode === "edit",
                    onChange: (value) => updateAccountForm({ id: value })
                  }
                ),
                /* @__PURE__ */ jsx(
                  Input,
                  {
                    label: t("account.name"),
                    value: currentForm.name,
                    placeholder: t("account.namePlaceholder"),
                    disabled: isBusy,
                    onChange: (value) => updateAccountForm({ name: value })
                  }
                ),
                /* @__PURE__ */ jsx(
                  Input,
                  {
                    label: t("account.appId"),
                    value: currentForm.appId,
                    disabled: isBusy,
                    onChange: (value) => updateAccountForm({ appId: value })
                  }
                ),
                /* @__PURE__ */ jsx(
                  Input,
                  {
                    label: t("account.appSecret"),
                    type: "password",
                    value: currentForm.appSecret,
                    placeholder: currentForm.mode === "edit" ? t("account.appSecretKeep") : t("account.appSecretPlaceholder"),
                    disabled: isBusy,
                    onChange: (value) => updateAccountForm({ appSecret: value })
                  }
                ),
                /* @__PURE__ */ jsx(
                  Switch,
                  {
                    label: t("account.testAccount"),
                    checked: currentForm.test,
                    disabled: isBusy,
                    onChange: (checked) => updateAccountForm({ test: checked })
                  }
                ),
                /* @__PURE__ */ jsxs(Row, { gap: "xs", children: [
                  /* @__PURE__ */ jsx(Button, { size: "xs", disabled: isBusy, onPress: () => void handleSaveAccount(), children: t("action.save") }),
                  /* @__PURE__ */ jsx(
                    Button,
                    {
                      size: "xs",
                      variant: "ghost",
                      disabled: isBusy,
                      onPress: () => set(accountForm, null),
                      children: t("action.cancel")
                    }
                  )
                ] })
              ] })
            }
          ) : null,
          state.accounts.items.length === 0 ? /* @__PURE__ */ jsx(
            EmptyState,
            {
              icon: "plug",
              title: t("account.emptyTitle"),
              description: t("account.emptyDescription")
            }
          ) : /* @__PURE__ */ jsx(Stack, { gap: "xs", children: state.accounts.items.map((account) => {
            const isSelected = account.id === state.selectedAccountId;
            const isDefault = account.id === state.accounts.defaultAccount;
            return /* @__PURE__ */ jsxs(Box, { border: true, radius: "md", padding: "sm", gap: "xs", children: [
              /* @__PURE__ */ jsxs(Row, { justify: "between", align: "center", wrap: true, children: [
                /* @__PURE__ */ jsxs(Stack, { gap: "none", children: [
                  /* @__PURE__ */ jsx(Text, { size: "sm", weight: "medium", children: account.name }),
                  /* @__PURE__ */ jsxs(Text, { size: "xs", muted: true, children: [
                    account.id,
                    " \xB7 ",
                    account.appId
                  ] })
                ] }),
                /* @__PURE__ */ jsxs(Row, { gap: "xs", children: [
                  isSelected ? /* @__PURE__ */ jsx(Badge, { tone: "accent", children: t("account.selectedBadge") }) : null,
                  isDefault ? /* @__PURE__ */ jsx(Badge, { tone: "neutral", children: t("account.defaultBadge") }) : null,
                  /* @__PURE__ */ jsx(Badge, { tone: account.test ? "warning" : "success", children: account.test ? t("account.testAccount") : t("account.productionAccount") })
                ] })
              ] }),
              /* @__PURE__ */ jsxs(Row, { gap: "xs", wrap: true, children: [
                activeProject && !isSelected ? /* @__PURE__ */ jsx(
                  Button,
                  {
                    size: "xs",
                    variant: "outline",
                    disabled: isBusy,
                    onPress: () => void handleSelectAccount(activeProject.root, account.id),
                    children: t("action.useAccount")
                  }
                ) : null,
                /* @__PURE__ */ jsx(
                  Button,
                  {
                    size: "xs",
                    variant: "ghost",
                    disabled: isBusy,
                    onPress: () => void handleProbeAccount(account.id),
                    children: t("action.probeAccount")
                  }
                ),
                /* @__PURE__ */ jsx(
                  Button,
                  {
                    size: "xs",
                    variant: "ghost",
                    disabled: isBusy,
                    onPress: () => openEditAccountForm(account),
                    children: t("action.editAccount")
                  }
                ),
                /* @__PURE__ */ jsx(
                  Button,
                  {
                    size: "xs",
                    variant: "ghost",
                    tone: "danger",
                    disabled: isBusy,
                    onPress: () => set(pendingRemoveAccountId, account.id),
                    children: t("action.removeAccount")
                  }
                )
              ] }),
              removingAccountId === account.id ? /* @__PURE__ */ jsx(Callout, { tone: "danger", children: /* @__PURE__ */ jsxs(Stack, { gap: "xs", children: [
                /* @__PURE__ */ jsx(Text, { size: "xs", children: t("account.removeConfirm", {
                  name: account.name,
                  id: account.id
                }) }),
                /* @__PURE__ */ jsxs(Row, { gap: "xs", children: [
                  /* @__PURE__ */ jsx(
                    Button,
                    {
                      size: "xs",
                      tone: "danger",
                      disabled: isBusy,
                      onPress: () => void handleConfirmRemoveAccount(account.id),
                      children: t("action.confirmRemove")
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    Button,
                    {
                      size: "xs",
                      variant: "ghost",
                      disabled: isBusy,
                      onPress: () => set(pendingRemoveAccountId, null),
                      children: t("action.cancel")
                    }
                  )
                ] })
              ] }) }) : null
            ] }, account.id);
          }) })
        ] }) }),
        /* @__PURE__ */ jsx(Tab, { value: "operations", label: t("tab.operations"), icon: "activity", children: /* @__PURE__ */ jsx(Stack, { gap: "xs", children: state.operations.length === 0 ? /* @__PURE__ */ jsx(
          EmptyState,
          {
            icon: "activity",
            title: t("operations.emptyTitle"),
            description: t("operations.emptyDescription")
          }
        ) : state.operations.map((operation) => {
          const timestamp = Date.parse(operation.startedAt);
          const tone = operation.status === "succeeded" ? "success" : operation.status === "failed" ? "danger" : "warning";
          const statusText = operation.status === "succeeded" ? t("operations.statusSucceeded") : operation.status === "failed" ? t("operations.statusFailed") : t("operations.statusRunning");
          return /* @__PURE__ */ jsxs(Box, { border: true, radius: "md", padding: "sm", gap: "xs", children: [
            /* @__PURE__ */ jsxs(Row, { justify: "between", align: "center", wrap: true, children: [
              /* @__PURE__ */ jsxs(Row, { gap: "xs", align: "center", children: [
                /* @__PURE__ */ jsx(Badge, { tone, children: statusText }),
                /* @__PURE__ */ jsx(Text, { size: "xs", weight: "medium", children: operation.type })
              ] }),
              Number.isFinite(timestamp) ? /* @__PURE__ */ jsx(Text, { size: "xs", muted: true, children: /* @__PURE__ */ jsx(RelativeTime, { at: timestamp, format: "short" }) }) : null
            ] }),
            operation.articleId || operation.accountId ? /* @__PURE__ */ jsx(Text, { size: "xs", muted: true, children: [operation.articleId, operation.accountId].filter(Boolean).join(" \xB7 ") }) : null,
            operation.errorMessage ? /* @__PURE__ */ jsxs(Text, { size: "xs", tone: "danger", children: [
              operation.errorCode ? `[${operation.errorCode}] ` : "",
              operation.errorMessage
            ] }) : null
          ] }, operation.id);
        }) }) })
      ] })
    ] }) : null
  ] });
}
export {
  FaFaWorkspacePanel as default,
  setup
};
