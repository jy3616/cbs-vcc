import { describe, expect, it } from 'vitest';
import { showAdminTab } from '@/lib/student';

describe('Admin tab visibility', () => {
  it('shows the tab for the verified designated owner with an admin role', () => {
    expect(showAdminTab('joyoun27@gsb.columbia.edu', true, true)).toBe(true);
  });
  it('hides the tab for every other student even with an admin role', () => {
    expect(showAdminTab('another27@gsb.columbia.edu', true, true)).toBe(false);
  });
  it('hides the tab until the owner email is verified', () => {
    expect(showAdminTab('joyoun27@gsb.columbia.edu', false, true)).toBe(false);
  });
  it('does not replace protected role checks with email alone', () => {
    expect(showAdminTab('joyoun27@gsb.columbia.edu', true, false)).toBe(false);
  });
});