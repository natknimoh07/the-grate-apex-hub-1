import type { Href } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { useIsAdmin } from '@/components/experience/experience-sync';
import { BackLink } from '@/components/learning/nav-bits';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/interactive';
import { Pill } from '@/components/ui/pill';
import { PageHeader, Screen } from '@/components/ui/screen';
import { EmptyState, InlineNotice, LoadingState } from '@/components/ui/state-views';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { loadHealth, loadMonitor, type HealthReport, type MonitorReport } from '@/data/admin-tools';
import { ALERTS_ON_GRATE_APEX_8 } from '@/data/alerts-home';
import { CHAT_ON_GRATE_APEX_6 } from '@/data/chat-home';
import { FEED_ON_GRATE_APEX_7 } from '@/data/feed-home';
import { useThemedStyles } from '@/hooks/use-theme';

// /learn/admin-health — admins only (Settings → Help → Project health).
// Asks the server to check every Firebase project (is its key set, does it answer, how fast, and why not)
// and shows which of the three switches (chats, feed, notifications) are on in the server and in this copy
// of the app. A "mismatch" means the setting was changed after this copy was built: update the app.

const SWITCHES = [
  { key: 'chats' as const, label: 'Chats and groups', project: 'grate-apex-6', app: CHAT_ON_GRATE_APEX_6 },
  { key: 'feed' as const, label: 'The feed', project: 'grate-apex-7', app: FEED_ON_GRATE_APEX_7 },
  { key: 'notifications' as const, label: 'Bell notifications and reports', project: 'grate-apex-8', app: ALERTS_ON_GRATE_APEX_8 },
];

export default function AdminHealthScreen() {
  const styles = useThemedStyles(createStyles);
  const { isAdmin, checked } = useIsAdmin();
  const [report, setReport] = useState<HealthReport | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [monitor, setMonitor] = useState<MonitorReport | null>(null);

  const load = useCallback(() => {
    setBusy(true);
    setError(null);
    loadMonitor().then(setMonitor).catch(() => setMonitor(null));
    loadHealth()
      .then(setReport)
      .catch((caught) => setError(caught instanceof Error ? caught.message : 'The check could not run.'))
      .finally(() => setBusy(false));
  }, []);

  useEffect(() => {
    if (isAdmin) load();
  }, [isAdmin, load]);

  return (
    <Screen width="content">
      <BackLink fallback={'/settings' as Href} />
      <PageHeader eyebrow="Admin" title="Project health" subtitle="Which Firebase projects answer, and which switches are on." />
      {!isAdmin ? (
        !checked ? <LoadingState label="Checking access…" /> : <EmptyState icon="lock" title="Admins only" message="This page checks the app's databases." />
      ) : (
        <View style={styles.list}>
          {error ? <InlineNotice tone="error" message={error} /> : null}
          {monitor ? <MonitorCards monitor={monitor} styles={styles} /> : null}
          {report === null && busy ? <LoadingState label="Checking every project…" /> : null}
          {report ? (
            <>
              <Card style={styles.card}>
                <Text style={styles.title}>Switches</Text>
                {SWITCHES.map((item) => {
                  const server = report.switches[item.key];
                  const same = server === item.app;
                  return (
                    <View key={item.key} style={styles.row}>
                      <View style={styles.grow}>
                        <Text style={styles.label}>{item.label}</Text>
                        <Text style={styles.sub}>{item.project} · {server ? 'on' : 'off'} on the server{same ? '' : `, ${item.app ? 'on' : 'off'} in this copy of the app`}</Text>
                      </View>
                      <Pill label={same ? (server ? 'On' : 'Off') : 'Mismatch'} tone={same ? (server ? 'success' : 'neutral') : 'warning'} />
                    </View>
                  );
                })}
                <Text style={styles.sub}>Server build {report.build.commit ?? 'unknown'} · {report.build.environment ?? ''}</Text>
              </Card>
              <Card style={styles.card}>
                <Text style={styles.title}>Firebase projects</Text>
                {report.projects.map((project) => (
                  <View key={project.id} style={styles.row}>
                    <View style={styles.grow}>
                      <Text style={styles.label}>{project.name} <Text style={styles.sub}>({project.id})</Text></Text>
                      <Text style={styles.sub}>{project.job}</Text>
                      {!project.ok && project.error ? <Text style={styles.problem}>{project.quota ? 'Daily allowance used up: it resets at 08:00 GMT. ' : ''}{project.error}</Text> : null}
                    </View>
                    <Pill label={project.ok ? `OK · ${project.ms ?? 0} ms` : project.configured ? (project.quota ? 'Quota' : 'Down') : 'Not set up'} tone={project.ok ? ((project.ms ?? 0) > 2500 ? 'warning' : 'success') : 'error'} />
                  </View>
                ))}
              </Card>
            </>
          ) : null}
          <Button label={busy ? 'Checking…' : 'Check again'} variant="secondary" onPress={load} disabled={busy} />
        </View>
      )}
    </Screen>
  );
}

function MonitorCards({ monitor, styles }: { monitor: MonitorReport; styles: ReturnType<typeof createStyles> }) {
  const shown = (value: number | null | undefined) => (value == null ? 'unknown' : String(value));
  const { learners, waiting, ai } = monitor;
  return (
    <>
      <Card style={styles.card}>
        <Text style={styles.title}>Right now</Text>
        <Text style={styles.label}>Online: {shown(learners.online)}</Text>
        <Text style={styles.label}>New sign-ups: {shown(learners.newToday)} in 24 hours, {shown(learners.newWeek)} in 7 days ({shown(learners.total)} accounts)</Text>
        <Text style={styles.label}>Waiting: {shown(waiting.questions)} question reports, {shown(waiting.tickets)} learner reports and messages</Text>
        <Text style={styles.label}>AI requests left: {ai.error ?? `${shown(ai.left)} of ${shown(ai.limit)} (${ai.model})`}</Text>
      </Card>
      <Card style={styles.card}>
        <Text style={styles.title}>Used since 08:00 GMT</Text>
        {monitor.database.map((row) => (
          <View key={row.id} style={styles.row}>
            <View style={styles.grow}>
              <Text style={styles.label}>{row.name}</Text>
              <Text style={styles.sub}>{row.error ?? `${row.reads} of ${monitor.limits.reads} reads · ${row.writes} of ${monitor.limits.writes} writes`}</Text>
            </View>
            {row.share == null ? null : <Pill label={`${Math.round(row.share * 100)}%`} tone={row.share >= 0.9 ? 'error' : row.share >= 0.7 ? 'warning' : 'success'} />}
          </View>
        ))}
      </Card>
    </>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    list: { gap: 12 },
    card: { gap: 10 },
    title: { ...Type.headline, color: colors.text },
    row: { flexDirection: 'row', alignItems: 'center', gap: 10, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 8 },
    grow: { flex: 1, gap: 2 },
    label: { fontSize: 15, fontWeight: '600', color: colors.text },
    sub: { fontSize: 12.5, color: colors.textTertiary, fontWeight: '400' },
    problem: { fontSize: 12.5, color: colors.error },
  });
}
