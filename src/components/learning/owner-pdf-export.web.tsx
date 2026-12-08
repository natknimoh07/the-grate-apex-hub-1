import { useEffect, useRef } from 'react';

import { questionPictureUri } from '@/components/learning/figure-view';
import { isExportOwner, quizExportHtml } from '@/data/owner-export';
import type { Question } from '@/data/questions';
import { useAuth } from '@/hooks/use-auth';

// Hidden "save this quiz as a PDF", for the owner only. Nothing is drawn on screen.
// Phone: tap the top-right corner 3 times quickly. Computer: Ctrl/⌘ + Shift + E.
// The print window then opens; choose "Save as PDF".
const CORNER = 56;
const TAPS = 3;
const TAP_WINDOW_MS = 900;

export function OwnerPdfExport({ questions }: { questions: readonly Question[] }) {
  const { user } = useAuth();
  const email = user?.email;
  const latest = useRef(questions);
  useEffect(() => {
    latest.current = questions;
  });

  useEffect(() => {
    let stopped = false;
    let cleanup = () => {};
    void isExportOwner(email).then((owner) => {
      if (!owner || stopped) return;
      let taps: number[] = [];
      const onPointer = (event: PointerEvent) => {
        if (event.clientX < window.innerWidth - CORNER || event.clientY > CORNER) return;
        taps = [...taps.filter((at) => event.timeStamp - at < TAP_WINDOW_MS), event.timeStamp];
        if (taps.length < TAPS) return;
        taps = [];
        printQuiz(latest.current);
      };
      const onKey = (event: KeyboardEvent) => {
        if (!(event.ctrlKey || event.metaKey) || !event.shiftKey || event.key.toLowerCase() !== 'e') return;
        event.preventDefault();
        printQuiz(latest.current);
      };
      document.addEventListener('pointerdown', onPointer, true);
      document.addEventListener('keydown', onKey, true);
      cleanup = () => {
        document.removeEventListener('pointerdown', onPointer, true);
        document.removeEventListener('keydown', onKey, true);
      };
    });
    return () => {
      stopped = true;
      cleanup();
    };
  }, [email]);

  return null;
}

function printQuiz(questions: readonly Question[]) {
  if (questions.length === 0) return;
  const title = `GrAte Apex quiz ${new Date().toISOString().slice(0, 10)}`;
  const absolute = (question: Question) => {
    const uri = questionPictureUri(question);
    return uri ? new URL(uri, window.location.origin).href : null;
  };
  document.getElementById('owner-pdf-frame')?.remove();
  const frame = document.createElement('iframe');
  frame.id = 'owner-pdf-frame';
  frame.setAttribute('aria-hidden', 'true');
  frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0';
  // "load" waits for the pictures too.
  frame.onload = () => {
    frame.contentWindow?.focus();
    frame.contentWindow?.print();
  };
  frame.srcdoc = quizExportHtml(questions, title, absolute);
  document.body.appendChild(frame);
}
