import { router, usePathname } from 'expo-router';
import { Component, type ErrorInfo, type ReactNode, useEffect, useState } from 'react';
import { Platform } from 'react-native';

import { ErrorScreen, LoadingState } from '@/components/ui/state-views';
import { applyAppUpdate, isMissingPieceError, recoverFromMissingPiece } from '@/data/app-update';
import { reportCrash } from '@/lib/crash-report';
import { missingPieceCause } from '@/lib/missing-piece';

// Catches a crash in any page (owner, 2026-10-25: a battle crash used to blank the
// whole screen for both players). The page shows "Something went wrong" with Reload
// and Go to Study, the sidebar stays usable, and the team is told (lib/crash-report).
// Going to another page clears it.

type Props = { children: ReactNode; resetKey: string; onReset: () => void };
type State = { error: Error | null; updating?: boolean; checking?: boolean; connection?: boolean };

class Boundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error, connection: false };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // An older version asking for a piece of the app a newer deploy replaced (or a download that failed twice): get the
    // new version once, by itself, and do not email about it. If that was already tried, the error is reported.
    if (isMissingPieceError(error) && recoverFromMissingPiece()) {
      this.setState({ updating: true });
      return;
    }
    if (isMissingPieceError(error)) {
      // Already updated once and still failing (reports 2026-12-08 to 12-11): usually the phone's connection
      // dropped. Only a piece the server no longer has is emailed; otherwise the learner is told to check
      // the connection and try again.
      this.setState({ checking: true });
      void missingPieceCause(error).then((cause) => {
        if (cause === 'missing') reportCrash(error, 'page', info.componentStack ?? undefined);
        if (this.state.error === error) this.setState({ checking: false, connection: cause !== 'missing' });
      });
      return;
    }
    reportCrash(error, 'page', info.componentStack ?? undefined);
  }

  componentDidUpdate(previous: Props) {
    if (this.state.error && previous.resetKey !== this.props.resetKey) this.setState({ error: null, updating: false, checking: false, connection: false });
  }

  render() {
    if (!this.state.error) return this.props.children;
    if (this.state.updating) return <LoadingState label="Updating the app to the newest version…" />;
    if (this.state.checking) return <LoadingState label="Opening…" />;
    if (this.state.connection) {
      return (
        <ErrorScreen
          title="This page didn't finish downloading"
          message="Your connection may have dropped while the page was loading. Check your internet, then tap Try again."
          primary={{ label: 'Try again', onPress: () => (Platform.OS === 'web' && typeof window !== 'undefined' ? applyAppUpdate() : this.setState({ error: null })) }}
          secondary={{
            label: 'Go to Study',
            onPress: () => {
              this.props.onReset();
              this.setState({ error: null, connection: false });
              router.replace('/learn');
            },
          }}
        />
      );
    }
    return (
      <ErrorScreen
        title="Something went wrong"
        message="This page ran into a problem. The team has been told automatically. Reload to try again, or go back to Study."
        primary={{
          label: 'Reload',
          onPress: () => {
            // The saved copy of the page would bring the same old version back, so it is replaced first.
            if (Platform.OS === 'web' && typeof window !== 'undefined') applyAppUpdate();
            else this.setState({ error: null });
          },
        }}
        secondary={{
          label: 'Go to Study',
          onPress: () => {
            this.props.onReset();
            this.setState({ error: null });
            router.replace('/learn');
          },
        }}
      />
    );
  }
}

export function CrashBoundary({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [resets, setResets] = useState(0);
  // A new page clears the error screen.
  const [key, setKey] = useState(pathname);
  useEffect(() => setKey(pathname), [pathname]);
  return (
    <Boundary resetKey={`${key}:${resets}`} onReset={() => setResets((n) => n + 1)}>
      {children}
    </Boundary>
  );
}
