import { createContext } from 'react';

// True while the picture is shown small and kept in view (phones): the 3D organ then
// uses less height. Set by SimStage.
// 'tight': there is a graph under the organ too, so the organ gives up more of the room.
// 'large': the learner tapped "Enlarge". 'beside' / 'beside-tall': a small organ next to its
// facts (graphics/phone.tsx), only the still picture.
export const CompactPicture = createContext<false | true | 'tight' | 'large' | 'beside' | 'beside-tall'>(false);
