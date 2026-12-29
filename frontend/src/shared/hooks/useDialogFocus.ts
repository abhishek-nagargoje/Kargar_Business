import { useEffect, useRef, type RefObject } from 'react';

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])';

/** Keeps Tab and Shift+Tab inside `container`, counting only controls that are on screen. */
export function trapTab(e: KeyboardEvent, container: HTMLElement) {
  const controls = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.getClientRects().length > 0);
  const first = controls[0];
  const last = controls[controls.length - 1];
  const active = document.activeElement;
  const outside = active === container || !container.contains(active);
  if (!first || !last || outside || active === (e.shiftKey ? first : last)) {
    e.preventDefault();
    (e.shiftKey ? last : first)?.focus();
  }
}

/**
 * Focus handling for a dialog that opens on top of another one. Its keys are taken in the capture
 * phase and stopped there, so Escape and Tab never reach the dialog underneath.
 * `ref` needs tabIndex={-1}.
 */
export function useDialogFocus(ref: RefObject<HTMLElement | null>, isOpen: boolean, onEscape: () => void) {
  const escapeRef = useRef(onEscape);
  useEffect(() => {
    escapeRef.current = onEscape;
  });

  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    const dialogBelow = opener?.closest<HTMLElement>('[role="dialog"]');
    ref.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' && e.key !== 'Tab') return;
      e.stopImmediatePropagation();
      if (e.key === 'Tab') {
        if (ref.current) trapTab(e, ref.current);
        return;
      }
      e.preventDefault();
      escapeRef.current();
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      window.removeEventListener('keydown', onKeyDown, true);
      // The opener can be gone, for example when "Record Video" was replaced by the finished video.
      (opener?.isConnected ? opener : dialogBelow)?.focus();
    };
  }, [isOpen, ref]);
}
