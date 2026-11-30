/**
 * @fileoverview Exports all plugins for easy inclusion elsewhere.
 * @author Gyandeep Singh
 */

/**
 * All the exposed plugins
 *
 * Note that exported plugins are not automatically loaded into
 * the bot. You need to also update app.js.
 */

export { default as autoAssign } from "./auto-assign/index.js";
export { default as commitMessage } from "./commit-message/index.js";
export { default as issuePrLink } from "./issue-pr-link/index.js";
export { default as needsInfo } from "./needs-info/index.js";
export { default as recurringIssues } from "./recurring-issues/index.js";
export { default as releaseMonitor } from "./release-monitor/index.js";
export { default as wip } from "./wip/index.js";
