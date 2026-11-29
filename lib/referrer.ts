/**
 * What the two apps tell the API, and only the API, about the page a call comes from.
 *
 * The student app (/app) and the teacher app (/teacher) share one origin, and a browser signed in to both holds both session
 * cookies on the API's origin. For the paths both apps call (/me, /auth/logout, /realtime) the API picks the cookie by the
 * path in the Referer: /app/... is the student, /teacher/... the teacher, and with no path it falls back to the teacher. The
 * site's default policy (strict-origin-when-cross-origin) cuts the path off on any call to another origin, so a student in a
 * browser also signed in as a teacher was read as the teacher.
 *
 * - API_REFERRER_POLICY is set on each fetch (lib/app/api/live.ts, lib/teacher/api/live.ts), and next.config.ts gives the
 *   app pages the same policy, because an EventSource (the realtime streams) cannot carry a policy of its own.
 * - The pages' policy would also hand the full address to every other site the app leads to. The one such step is the
 *   sign-in at Google or Microsoft, which goes through leaveForProvider and sends them the origin alone, as before.
 */
export const API_REFERRER_POLICY: ReferrerPolicy = "no-referrer-when-downgrade";

/** The site's own policy, kept for anything that leaves for another site. */
const LEAVING_POLICY: ReferrerPolicy = "strict-origin-when-cross-origin";

/**
 * Go to the sign-in provider's page in this tab, telling it only which site the student or teacher came from. A link with
 * its own policy is the one way to set it for a navigation; `location.assign` would use the page's.
 */
export function leaveForProvider(url: string): void {
  const link = document.createElement("a");
  link.href = url;
  link.referrerPolicy = LEAVING_POLICY;
  link.hidden = true;
  document.body.append(link);
  link.click();
  link.remove();
}
