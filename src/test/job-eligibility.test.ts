import { describe, expect, it } from 'vitest';
import { isAssociatePosition, isEligiblePosition } from '@/lib/job-eligibility';

describe('Associate and Senior Associate posting levels', () => {
  it.each(['Associate', 'Senior Associate', 'Investment Associate', 'Senior Investment Associate', 'Associate, Venture Capital'])('includes %s', title => {
    expect(isAssociatePosition(title)).toBe(true);
  });
  it.each(['Investment Analyst', 'Principal', 'Vice President', 'Associate Director', 'Associate / Analyst', 'Investment Summer Associate', 'Associate Intern', 'Associate Partner'])('excludes %s', title => {
    expect(isAssociatePosition(title)).toBe(false);
  });
});

describe('Associate roles and internship board eligibility', () => {
  it.each(['MBA Investment Internship', 'Summer Venture Capital Intern', 'Investment Analyst MBA Intern, Robinhood Ventures (Summer 2027)', 'Investment Summer Associate'])('includes %s', title => {
    expect(isEligiblePosition(title)).toBe(true);
  });
  it.each(['Investment Analyst', 'Principal', 'Vice President', 'Investment Fellowship'])('continues excluding other full-time levels: %s', title => {
    expect(isEligiblePosition(title)).toBe(false);
  });
});