/**
 * Border, surface and focus ring shared by every native field (matching `Input`).
 * Size, padding and text colour are added by each variant below.
 */
export const FIELD_BASE =
  "rounded-lg border border-rule bg-surface transition-colors hover:border-ink-3 focus:border-accent focus:outline-none focus:ring-3 focus:ring-accent/15 disabled:cursor-not-allowed disabled:opacity-50";

/** Native selects and date inputs. */
export const FIELD = `h-10 w-full px-3 text-sm text-ink ${FIELD_BASE}`;

/** A compact field for filter rows. */
export const FIELD_SM = `h-9 w-full px-2.5 text-sm text-ink ${FIELD_BASE}`;

/** Search box with a leading icon (left padding leaves room for it). */
export const FIELD_SEARCH = `h-10 w-full pr-3 pl-9 text-sm text-ink placeholder:text-ink-3 ${FIELD_BASE}`;

/** Multi-line text (no fixed height). */
export const FIELD_TEXTAREA = `w-full resize-none px-3 py-2 text-sm text-ink placeholder:text-ink-3 ${FIELD_BASE}`;

export const FIELD_LABEL = "mb-1.5 block text-sm font-medium text-ink-2";

/** Small label above a filter field. */
export const FILTER_LABEL = "mb-1 block text-xs text-ink-3";

/** One option of a segmented control (the sunken pill row of period and type pickers). */
export function tabClass(active: boolean) {
  return `shrink-0 rounded-lg px-3 py-1.5 text-sm transition-colors ${
    active
      ? "bg-surface font-medium text-ink shadow-[0_1px_2px_rgb(19_36_31/0.12)]"
      : "text-ink-2 hover:text-ink"
  }`;
}
