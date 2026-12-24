// "Name the arthropod" (owner, 2026-12-23: insect identification practice, like the Spotter).
// Drawings of our own (scripts/hb1-figures/arthropods.mjs → public/images/arthropods/), and facts
// taken from the Entomology lesson named by `lesson`. Practice: nothing is recorded.
import { makeRng } from '@/data/worked-problems/types';

export type Specimen = {
  id: string;
  name: string;
  /** The HB1 lesson that teaches it. */
  lesson: string;
  /** The feature on the picture that settles it: true of no specimen in `like`. */
  decides: string;
  /** Other things to look for. */
  look: string[];
  /** What it carries or causes. */
  harm: string;
  /** The ones it is mixed up with: the wrong options, nearest first (at least three). */
  like: string[];
  /** Specimens whose `harm` could also be argued for this one, so they are not offered as wrong. */
  sameHarm?: string[];
};

export const SPECIMENS: readonly Specimen[] = [
  { id: 'anophelesSide', name: 'Anopheles, female', lesson: 'entomology-03', decides: 'It rests with its body at an angle, and its palps are as long as the proboscis', look: ['Spotted wings: dark and pale scales in blocks', 'Few hairs on the antennae: a female'], harm: 'Malaria and lymphatic filariasis', like: ['culexSide', 'aedesSide', 'mosquitoMale', 'sandfly'], sameHarm: ['culexSide'] },
  { id: 'culexSide', name: 'Culex, female', lesson: 'entomology-03', decides: 'It rests with its body level, its palps are short and it is plain brown', look: ['Wings without spots', 'Few hairs on the antennae: a female'], harm: 'Bancroftian filariasis and encephalitis viruses', like: ['anophelesSide', 'aedesSide', 'mosquitoMale', 'sandfly'], sameHarm: ['anophelesSide'] },
  { id: 'aedesSide', name: 'Aedes, female', lesson: 'entomology-03', decides: 'It is black with silvery-white scales and has banded legs', look: ['White marks on the thorax', 'Rests with its body level, like Culex'], harm: 'Yellow fever, dengue, chikungunya and Zika', like: ['culexSide', 'anophelesSide', 'mosquitoMale', 'blackfly'], sameHarm: [] },
  { id: 'mosquitoMale', name: 'A male mosquito', lesson: 'entomology-02', decides: 'Its antennae are feathery (plumose)', look: ['Long palps', 'A mosquito in every other way: long proboscis, long thin legs, narrow wings'], harm: 'Nothing: only the females take blood', like: ['culexSide', 'aedesSide', 'anophelesSide', 'sandfly'] },
  { id: 'anophelesLarva', name: 'Anopheles larva', lesson: 'entomology-03', decides: 'It lies flat under the surface because it has no siphon', look: ['Float (palmate) hairs along the abdomen', 'Head, broad thorax and a segmented abdomen'], harm: 'Becomes the vector of malaria', like: ['culicineLarva', 'maggot', 'flea'], sameHarm: ['anophelesSide', 'culexSide', 'culicineLarva', 'aedesSide'] },
  { id: 'culicineLarva', name: 'Culicine larva (Culex or Aedes)', lesson: 'entomology-03', decides: 'It hangs head down from a breathing tube (siphon)', look: ['The body makes an angle with the surface', 'No float hairs'], harm: 'Becomes a vector of filariasis or arboviruses', like: ['anophelesLarva', 'maggot', 'flea'], sameHarm: ['anophelesSide', 'culexSide', 'anophelesLarva', 'aedesSide'] },
  { id: 'sandfly', name: 'Sandfly (Phlebotomus)', lesson: 'entomology-05', decides: 'It holds its hairy wings up in a V at rest', look: ['Hairy body', 'Large black eyes and long legs', 'Very small: 1.5–3.5 mm'], harm: 'Leishmaniasis', like: ['blackfly', 'culexSide', 'tsetse', 'musca'] },
  { id: 'blackfly', name: 'Blackfly (Simulium)', lesson: 'entomology-blackflies', decides: 'It is hump-backed, with short cigar-shaped antennae', look: ['Clear, broad wings', 'Short, stout legs', 'No long proboscis'], harm: 'Onchocerciasis (river blindness)', like: ['musca', 'sandfly', 'tsetse', 'aedesSide'] },
  { id: 'tsetse', name: 'Tsetse fly (Glossina)', lesson: 'entomology-06', decides: 'Its wings lie over each other like closed scissors, with a hatchet-shaped cell', look: ['Proboscis pointing straight forward', 'Robust: 6–15 mm'], harm: 'African trypanosomiasis (sleeping sickness)', like: ['musca', 'blackfly', 'cockroach', 'sandfly'] },
  { id: 'musca', name: 'Housefly (Musca domestica)', lesson: 'entomology-10', decides: 'It has dark stripes on the thorax and holds its wings apart', look: ['One pair of wings', 'Large red eyes', 'Spongy mouthparts: it cannot bite'], harm: 'Carries typhoid, cholera and hepatitis on its body', like: ['tsetse', 'blackfly', 'cockroach', 'sandfly'], sameHarm: ['cockroach'] },
  { id: 'maggot', name: 'Fly larva (maggot)', lesson: 'entomology-10', decides: 'It has no legs and no clear head: pointed in front, broad behind', look: ['Spiracles at the broad end', 'Segmented, pale body'], harm: 'Myiasis', like: ['anophelesLarva', 'culicineLarva', 'flea'] },
  { id: 'flea', name: 'Flea', lesson: 'entomology-fleas', decides: 'It is flattened from side to side, with large jumping hind legs', look: ['No wings', 'Antennae lying in grooves on the head'], harm: 'Bubonic plague and murine typhus (the rat flea)', like: ['pediculus', 'bedbug', 'ixodid', 'pthirus'], sameHarm: ['pediculus'] },
  { id: 'pediculus', name: 'Pediculus humanus (head or body louse)', lesson: 'entomology-04', decides: 'It has a long abdomen and six legs that are all alike', look: ['No wings', 'Strong claws for holding hair or cloth', 'Flattened from top to bottom'], harm: 'Epidemic typhus and trench fever (the body louse)', like: ['pthirus', 'bedbug', 'flea', 'sarcoptes'], sameHarm: ['flea', 'argasid'] },
  { id: 'pthirus', name: 'Pthirus pubis (crab louse)', lesson: 'entomology-04', decides: 'It is broad and crab-like, with huge claws on the middle and hind legs', look: ['Slender front legs', 'Lobes on the sides of the abdomen'], harm: 'No disease: only itching', like: ['pediculus', 'bedbug', 'argasid', 'sarcoptes'], sameHarm: ['bedbug', 'mosquitoMale'] },
  { id: 'bedbug', name: 'Bed bug (Cimex)', lesson: 'entomology-04', decides: 'It is an oval, flat insect with two small wing pads and six legs', look: ['Large eyes at the sides of a short, broad head', 'Thorax with forward flanges'], harm: 'Painful, itchy bites, often in rows; not a natural vector', like: ['ixodid', 'pthirus', 'cockroach', 'argasid'], sameHarm: ['pthirus'] },
  { id: 'ixodid', name: 'Hard tick (Ixodidae)', lesson: 'entomology-07', decides: 'It has a shield on its back and mouthparts that show in front', look: ['Eight legs: an arachnid', 'Small folds (festoons) on the hind margin', 'A small shield: a female'], harm: 'Lyme disease, spotted fevers and tick typhus', like: ['argasid', 'bedbug', 'sarcoptes', 'pthirus'], sameHarm: ['argasid'] },
  { id: 'argasid', name: 'Soft tick (Argasidae)', lesson: 'entomology-07', decides: 'Its back is leathery with no shield, and no mouthparts show from above', look: ['Eight legs: an arachnid', 'Wrinkled skin'], harm: 'Tick-borne relapsing fever (Borrelia duttoni)', like: ['ixodid', 'sarcoptes', 'bedbug', 'pthirus'], sameHarm: ['ixodid', 'pediculus'] },
  { id: 'sarcoptes', name: 'Scabies mite (Sarcoptes scabiei)', lesson: 'entomology-05', decides: 'Its hind legs end in long bristles and its front legs in stalked suckers', look: ['Eight very short legs', 'Rounded body with wavy lines', 'No eyes'], harm: 'Scabies: itchy burrows in the skin', like: ['argasid', 'ixodid', 'pthirus', 'pediculus'] },
  { id: 'cockroach', name: 'Cockroach', lesson: 'entomology-08', decides: 'It has a shield-like plate partly over its head and very long, thread-like antennae', look: ['Leathery forewings overlapping', 'Flattened body', 'A pair of cerci at the tail'], harm: 'Carries Salmonella and Entamoeba on its body', like: ['bedbug', 'tsetse', 'musca', 'pediculus'], sameHarm: ['musca'] },
];

const BY_ID = new Map(SPECIMENS.map((item) => [item.id, item]));
export const specimen = (id: string): Specimen => BY_ID.get(id)!;
export const arthropodPicture = (id: string) => `/images/arthropods/${id}.svg`;

/** The specimens a lesson teaches; every Entomology lesson can practise all of them. */
export const specimensOf = (lessonId: string) => SPECIMENS.filter((item) => item.lesson === lessonId);
export const hasArthropods = (lessonId: string) => lessonId.startsWith('entomology-');

export type Step = { question: string; options: string[]; answer: number };
export type Station = { id: string; steps: Step[] };

/** Three questions on one picture: what it is, which feature says so, and what it does. */
export function station(id: string, seed: number): Station {
  const item = specimen(id);
  const rng = makeRng(seed);
  const shuffled = <T,>(list: readonly T[]): T[] => {
    const left = [...list];
    const out: T[] = [];
    while (left.length) out.push(...left.splice(rng.int(0, left.length - 1), 1));
    return out;
  };
  const step = (question: string, right: string, wrong: string[]): Step => {
    const options = shuffled([right, ...wrong.slice(0, 3)]);
    return { question, options, answer: options.indexOf(right) };
  };
  const like = item.like.map(specimen);
  const harms = shuffled(SPECIMENS.filter((other) => other.id !== id && !item.sameHarm?.includes(other.id) && !other.sameHarm?.includes(id)).map((other) => other.harm));
  return {
    id,
    steps: [
      step('What is this?', item.name, shuffled(like.map((other) => other.name))),
      step('Which feature on the picture decides it?', item.decides, shuffled(like.map((other) => other.decides))),
      step('What does it carry or cause?', item.harm, harms),
    ],
  };
}

/** A round: the given specimens in a random order. */
export function round(ids: readonly string[], size: number, seed: number): Station[] {
  const rng = makeRng(seed);
  const left = [...ids];
  const out: Station[] = [];
  while (left.length && out.length < size) out.push(station(left.splice(rng.int(0, left.length - 1), 1)[0], rng.int(1, 1_000_000)));
  return out;
}
