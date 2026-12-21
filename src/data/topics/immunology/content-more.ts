// Biochemistry → Immunology (HB2), lesson 11: hypersensitivity and allergy, and cytokine cascades. The lecture
// decks do not cover them, so they are written from Guyton and Hall (chapters on immunity and allergy) and
// standard immunology texts (owner, 2026-12-20: "build them from the textbooks in the folder").
import type { CLesson } from '@/data/topics/compact';

const G = 'guyton-hall-14e';

export const lessons: CLesson[] = [
  {
    title: 'Hypersensitivity, Allergy and Cytokine Cascades',
    description: 'The four types of hypersensitivity, how an allergy such as hay fever or anaphylaxis arises (sensitisation, IgE and the mast cell), atopy, and how one cytokine sets off a cascade of others.',
    objectives: [
      'Name the four types of hypersensitivity and give an example of each',
      'Explain sensitisation and how an allergen triggers a mast cell',
      'Define atopy and anaphylaxis',
      'Explain what a cytokine cascade is',
    ],
    highYield: [
      'Type I (immediate, IgE, mast cells), type II (antibody on cells), type III (immune complexes), type IV (delayed, T cells).',
      'Type I needs a first, silent sensitisation: IgE binds FcεRI on mast cells and basophils; the next exposure cross-links it.',
      'Atopy: a hereditary tendency to make IgE against common allergens.',
      'A cascade: TNF from a T helper cell acts on a macrophage, which makes IL-1 and more TNF.',
    ],
    confusions: [{ confusion: 'An allergic reaction occurs on the first exposure to the allergen.', clarification: 'The first exposure only sensitises; the reaction comes on later exposures, when IgE on mast cells is cross-linked.' }],
    recall: ['Describe how a type I hypersensitivity reaction develops.', ['Sensitisation: the first exposure makes Th2 cells and B cells produce IgE, which binds to FcεRI on mast cells and basophils.', 'On re-exposure the allergen cross-links the bound IgE; the cells degranulate and release histamine, leukotrienes and cytokines.', 'The result is vasodilation, oedema, bronchoconstriction and itching; at worst anaphylaxis, treated with adrenaline.']],
    sections: [
      {
        title: 'The four types of hypersensitivity',
        kind: 'classification',
        facts: [
          'Hypersensitivity is an immune response that is excessive or inappropriate and damages the body.',
          'Type I is immediate and IgE-mediated; type II is antibody against cell-surface antigens; type III is immune-complex deposition; type IV is delayed and T-cell mediated.',
          'Examples: hay fever and anaphylaxis (I), transfusion reactions (II), serum sickness (III), contact dermatitis and the tuberculin test (IV).',
        ],
        teach: [
          'The immune system normally protects, but it can also cause damage when it responds too strongly, to harmless substances or to the body’s own tissues. Such a response is called hypersensitivity, and the Gell and Coombs classification divides it into four types by the mechanism. Types I to III are mediated by antibody and type IV by T cells.',
          'In type I (immediate) hypersensitivity, IgE bound to mast cells reacts with an allergen within minutes: hay fever, asthma, food allergy and anaphylaxis. In type II, antibody (IgG or IgM) binds to antigens on the surface of cells and destroys them through complement or phagocytes, as in an incompatible blood transfusion, haemolytic disease of the newborn and some autoimmune diseases. In type III, soluble antigen–antibody complexes are deposited in tissues such as the kidney and joints and activate complement, causing serum sickness and the lesions of lupus. In type IV (delayed), sensitised T cells and the macrophages they activate cause damage a day or two later, as in contact dermatitis, the tuberculin skin test and graft rejection.',
        ],
        table: {
          columns: ['Type', 'Mediator', 'Time', 'Example'],
          rows: [
            ['I', 'IgE on mast cells', 'Minutes', 'Hay fever, anaphylaxis'],
            ['II', 'IgG or IgM on cell surfaces', 'Hours', 'Transfusion reaction'],
            ['III', 'Immune complexes', 'Hours to days', 'Serum sickness'],
            ['IV', 'T cells', '24–72 hours', 'Contact dermatitis, tuberculin test'],
          ],
        },
        pages: [[G, [457]]],
        note: 'Guyton explains allergy and hypersensitivity in the chapter on immunity: he describes the reaction of antigens with IgE-sensitised cells in the skin, nose, lungs and gut, and the delayed allergy that depends on activated T cells, so the classification can be linked to the clinical pictures of hay fever, asthma and skin reactions.',
        questions: [
          ['Which type of hypersensitivity is mediated by IgE bound to mast cells?', 'Type I', ['Type II', 'Type III', 'Type IV'], 'Immediate hypersensitivity.'],
          ['Delayed-type hypersensitivity, as in the tuberculin test, is mediated by', 'T cells', ['IgE', 'Immune complexes', 'Complement alone'], 'Type IV.'],
          ['An incompatible blood transfusion is an example of', 'Type II hypersensitivity', ['Type I hypersensitivity', 'Type III hypersensitivity', 'Type IV hypersensitivity'], 'Antibody against cell-surface antigens.'],
          ['Serum sickness is an example of', 'Type III hypersensitivity', ['Type I hypersensitivity', 'Type II hypersensitivity', 'Type IV hypersensitivity'], 'Immune complexes.'],
        ],
      },
      {
        title: 'Type I hypersensitivity: sensitisation, IgE and the mast cell',
        kind: 'mechanism',
        facts: [
          'Sensitisation: a first exposure to an allergen leads to IgE, which binds to FcεRI on mast cells and basophils.',
          'On later exposure, the allergen cross-links IgE on FcεRI and the cell degranulates, releasing histamine and other mediators.',
          'Anaphylaxis is a severe, generalised type I reaction with vasodilation, bronchospasm and a fall in blood pressure; adrenaline is the treatment.',
        ],
        teach: [
          'A type I reaction needs two exposures. At the first, the allergen is taken up by antigen-presenting cells, which activate Th2 helper cells; these secrete IL-4 and IL-13 that make B cells switch to IgE. This IgE binds through its Fc part to the high-affinity receptor FcεRI on mast cells in the tissues and basophils in the blood, so that the person is now primed, or sensitised. Nothing is noticed: sensitisation is the initial priming event that type I hypersensitivity requires.',
          'At the second exposure, the allergen binds two neighbouring IgE molecules on the surface of a mast cell and so cross-links the FcεRI. The cell degranulates within minutes, releasing preformed histamine, and makes leukotrienes, prostaglandins and cytokines. Histamine dilates the small vessels and makes them leaky, causing swelling and redness, contracts the bronchial smooth muscle, and stimulates sensory nerves, causing itching. In the nose this gives hay fever, in the airways asthma, and in the skin urticaria.',
          'When a large amount of allergen reaches the whole body, for example with a bee sting, a drug or a food, the mast cells all over the body degranulate together. This is anaphylaxis: widespread vasodilation causes a dangerous fall in blood pressure, the airways narrow, and the larynx may swell. Adrenaline injected at once reverses these effects and is the emergency treatment.',
        ],
        terms: [['Sensitisation', 'The first exposure that primes mast cells with IgE.'], ['FcεRI', 'The high-affinity IgE receptor on mast cells and basophils.'], ['Anaphylaxis', 'A severe, generalised type I reaction.']],
        pages: [[G, [457]]],
        note: 'Guyton describes the allergic reaction in terms of the IgE antibodies that attach to mast cells and basophils, and explains that the later contact with the antigen makes these cells release histamine, leukotrienes and other substances, and he explains that anaphylaxis is a widespread reaction that can be life-threatening and needs adrenaline.',
        questions: [
          ['Type I hypersensitivities require which initial priming event?', 'Sensitisation', ['Immunisation with a live vaccine', 'Complement activation', 'Phagocytosis by neutrophils'], 'A silent first exposure.'],
          ['When an allergen cross-links IgE bound to mast cells, the allergen is bound to the', 'FcεRI receptor', ['T-cell receptor', 'Complement receptor 1', 'CD4 molecule'], 'The high-affinity receptor.'],
          ['The main mediator released from mast cell granules in an immediate allergic reaction is', 'Histamine', ['Interferon-gamma', 'Interleukin-2', 'Complement C3b'], 'It dilates vessels and contracts bronchi.'],
          ['The emergency treatment for anaphylaxis is', 'Adrenaline', ['Antihistamine by mouth only', 'Penicillin', 'Paracetamol'], 'It reverses vasodilation and bronchospasm.'],
        ],
      },
      {
        title: 'Atopy',
        kind: 'definitions',
        facts: [
          'Atopy is a hereditary predisposition to produce IgE against common environmental allergens and to develop immediate hypersensitivity.',
          'Atopic conditions: hay fever, eczema, asthma and food allergy.',
          'Atopic people have high IgE and often a family history.',
        ],
        teach: [
          'Not everybody who meets pollen, house dust mites or foods becomes allergic. A hereditary predisposition to the development of immediate hypersensitivity reactions against common environmental antigens is called atopy. Atopic people tend to make a strong Th2 response, with high levels of IgE and eosinophils, and the tendency runs in families, so that a child with two atopic parents is at a much higher risk.',
          'The atopic conditions are allergic rhinitis (hay fever), atopic eczema, allergic asthma and food allergy, and they often appear in the same person one after the other, the “atopic march”. Environmental factors, such as early exposure to infections and microbes, help to decide whether the genetic tendency is expressed.',
        ],
        pages: [[G, [470]]],
        note: 'Guyton mentions the atopic allergy in the chapter on immunity as an allergy with a strong hereditary tendency, which tends to occur in families and to produce large amounts of IgE, a description that matches the definition and makes clear that the tendency, not the allergen, is inherited.',
        questions: [
          ['A hereditary predisposition to the development of immediate hypersensitivity reactions against common antigens is called', 'Atopy', ['Anergy', 'Autoimmunity', 'Immunodeficiency'], 'Runs in families.'],
          ['Which of these is an atopic condition?', 'Allergic rhinitis (hay fever)', ['Tuberculosis', 'Serum sickness', 'Haemolytic disease of the newborn'], 'Type I hypersensitivity.'],
          { tf: 'Atopic people tend to have high levels of IgE.', a: true, e: 'A strong Th2 response.' },
        ],
      },
      {
        title: 'Cytokine cascades',
        kind: 'regulation',
        facts: [
          'A cytokine cascade is a sequence in which one cytokine induces the production of others.',
          'TNF from a T helper cell acts on a macrophage to make IL-1 and more TNF.',
          'Cascades amplify the response and cause fever and inflammation; excess causes shock.',
        ],
        teach: [
          'Cytokines seldom act alone. One cytokine often induces the cells it acts on to make other cytokines, which in turn act on other cells in the same way, a sequence called a cytokine cascade. For example, tumour necrosis factor (TNF) produced by a T helper cell acts on a macrophage, which produces more TNF and interleukin-1 (and IL-6); these act on endothelial cells and the hypothalamus, causing local inflammation and fever. This kind of sequence, in which one signal sets off a chain of others, is called a cascade.',
          'Cascades amplify a weak local signal into a strong response, which is useful against infection, but the amplification can overshoot. In severe sepsis, an excess of TNF and IL-1 causes widespread vasodilation, a fall in blood pressure and organ failure (septic shock), which is why TNF blockers are used in rheumatoid arthritis.',
        ],
        pages: [[G, [872]]],
        note: 'Guyton mentions tumour necrosis factor in connection with the actions of cytokines released by macrophages and its role in inflammation and in the effects on the metabolism, which shows how a cytokine released by one cell can have wide effects in the body.',
        questions: [
          ['When a TNF produced by a T helper cell acts on a macrophage to produce IL-1 and TNF, this is called', 'Cascading', ['Pleiotropy', 'Redundancy', 'Antagonism'], 'One cytokine induces others.'],
          ['Which of these cytokines is produced by macrophages and causes fever?', 'Interleukin-1', ['Interleukin-4', 'Interferon-gamma', 'Interleukin-2'], 'An endogenous pyrogen.'],
          { tf: 'Cytokine cascades can lead to septic shock when the response is excessive.', a: true, e: 'TNF and IL-1.' },
        ],
      },
    ],
  },
];
