// Minimal React Native stand-in for Node tests of pure modules that import
// constants (Platform.select, StyleSheet.create). Not a renderer.
export const Platform = { OS: 'web', select: (options) => ('web' in options ? options.web : options.default) };
export const StyleSheet = { create: (styles) => styles, flatten: (style) => style };
export default { Platform, StyleSheet };

// Screen size (navigation-settings.ts asks whether this is a tablet).
export const Dimensions = { get: () => ({ width: 390, height: 844, scale: 1, fontScale: 1 }) };

// learning-sync.ts listens for the app going to the background when it loads (it saves what is waiting).
// Tests never leave the foreground, so the listener is never called.
export const AppState = { currentState: 'active', addEventListener: () => ({ remove() {} }) };
