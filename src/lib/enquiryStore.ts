/** Lets any button on the site pre-fill the contact form without shared React state. */
export type EnquiryPrefill = { topic?: string; sector?: string };

let latest: EnquiryPrefill = {};
const listeners = new Set<(prefill: EnquiryPrefill) => void>();

export function prefillEnquiry(prefill: EnquiryPrefill) {
  if (!prefill.topic && !prefill.sector) return;
  latest = prefill;
  listeners.forEach((listener) => listener(prefill));
}

export function onEnquiryPrefill(listener: (prefill: EnquiryPrefill) => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const getEnquiryPrefill = () => latest;
