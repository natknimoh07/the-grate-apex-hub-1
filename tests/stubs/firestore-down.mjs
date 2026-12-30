// Stand-in for firebase/firestore whose reads all fail, as when the project's free daily reads are used up.
const down = () => Promise.reject(Object.assign(new Error('Quota exceeded.'), { code: 'resource-exhausted' }));
export const collection = (...path) => ({ path });
export const doc = (...path) => ({ path });
export const getDoc = down;
export const getDocs = down;
export const setDoc = down;
export const deleteField = () => ({});
