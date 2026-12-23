import { createContext, type ReactNode, useContext } from 'react';
import { G } from 'react-native-svg';

// How a drawing's graph is shown while it is being explained (Learn → the graph):
// `only` leaves out the organ, so the graph has the room; `focus` is the part being talked
// about (an id in data/simulations/graph-guides.ts): it stays bright and the rest fades.
export type GraphViewState = { only: boolean; focus: string | null };
export const GraphView = createContext<GraphViewState>({ only: false, focus: null });
export const useGraphView = () => useContext(GraphView);

const isAxis = (id: string) => /^[xy]\d?$/.test(id);

/** A line or mark of the graph. `id` may name several parts ("low plateau"). */
export function Part({ id, children }: { id: string; children: ReactNode }) {
  const { focus } = useGraphView();
  const faded = focus && !id.split(' ').includes(focus);
  return <G opacity={!faded ? 1 : isAxis(focus) ? 0.45 : 0.2}>{children}</G>;
}

/** Drawn only while this part is being explained. */
export function Spotlight({ id, children }: { id: string; children: ReactNode }) {
  return useGraphView().focus === id ? <>{children}</> : null;
}
