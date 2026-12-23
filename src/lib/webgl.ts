let answer: boolean | null = null;

/** Whether this device can draw the 3D models (a browser with WebGL 2). Asked once. */
export function canDrawModels(): boolean {
  if (typeof document === 'undefined') return false;
  if (answer === null) {
    try {
      const gl = document.createElement('canvas').getContext('webgl2');
      answer = Boolean(gl);
      gl?.getExtension('WEBGL_lose_context')?.loseContext();
    } catch {
      answer = false;
    }
  }
  return answer;
}
