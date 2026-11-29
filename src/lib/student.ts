export const STUDENT_DOMAIN = 'gsb.columbia.edu';
export function isStudentEmail(email: string | undefined | null) { return /^[^\s@]+@gsb\.columbia\.edu$/i.test(email?.trim() ?? ''); }
export const APPLICATION_STATUSES = ['Interested','Applied','Interviewing','Offer','Closed'] as const;
export type ApplicationStatus = typeof APPLICATION_STATUSES[number];
export const FUND_STAGES = ['pre-seed','seed','Series A','growth','multi-stage'];
export function postedDays(date: string, today: string) { return Math.max(0,Math.floor((Date.parse(today)-Date.parse(date))/86400000)); }
export const MIN_PASSWORD_LENGTH = 8;
export function validPassword(p: string) { return p.length >= MIN_PASSWORD_LENGTH; }
export function showAdminTab(email: string | undefined, confirmed: boolean, admin: boolean) {
  return confirmed && admin && email?.trim().toLowerCase() === 'joyoun27@gsb.columbia.edu';
}
