export const TYPES = { mcq: 'Multiple choice', tf: 'True or false', short: 'Short answer', theory: 'Theory', calc: 'Calculation' }
export const TYPE_ORDER = ['mcq', 'tf', 'short', 'theory', 'calc']

export const student = { name: 'Temi Balogun', initials: 'TB' }

export const courses = [
  {
    id: 'pha2104', code: 'PHA 2104', name: 'Pharmacology and Pharmacokinetics', lecturer: 'Dr R. Osei', exam: '2026-12-15', examTime: '09:30', room: 'Great Hall', accuracy: 74,
    chapters: [
      { n: 1, title: 'Drug targets and receptors', files: [{ name: 'L01 Receptors.pdf', slides: 38 }, { name: 'L02 Signalling.pdf', slides: 44 }], questions: 46, accuracy: 88, last10: '1111011111', seen: '24 Nov' },
      { n: 2, title: 'Dose and response', files: [{ name: 'L03 Dose-response.pdf', slides: 41 }], questions: 32, accuracy: 81, last10: '1101111011', seen: '26 Nov' },
      { n: 3, title: 'Absorption and bioavailability', files: [{ name: 'L05 Absorption.pdf', slides: 36 }, { name: 'L06 Bioavailability.pdf', slides: 29 }], questions: 40, accuracy: 77, last10: '1011101101', seen: '28 Nov' },
      { n: 4, title: 'Distribution', files: [{ name: 'L07 Distribution.pdf', slides: 33 }], questions: 28, accuracy: 72, last10: '0110111011', seen: '21 Nov' },
      { n: 5, title: 'Metabolism', files: [{ name: 'L08 Phase I and II.pdf', slides: 40 }, { name: 'L09 CYP interactions.pdf', slides: 35 }], questions: 44, accuracy: 69, last10: '1001101101', seen: '19 Nov' },
      { n: 6, title: 'Elimination and clearance', files: [{ name: 'L11 Elimination.pdf', slides: 31 }], questions: 24, accuracy: 54, last10: '0100110010', seen: '1 Dec' },
      { n: 7, title: 'Dosing regimens', files: [{ name: 'L12 Dosing regimens.pdf', slides: 27 }], questions: 22, accuracy: 61, last10: '0110100110', seen: '30 Nov' },
      { n: 8, title: 'Adverse effects and toxicity', files: [], questions: 0, accuracy: null, last10: '', seen: null },
    ],
  },
  {
    id: 'sta2001', code: 'STA 2001', name: 'Biostatistics', lecturer: 'Dr L. Marchetti', exam: '2026-12-11', examTime: '14:00', room: 'Sports Centre', accuracy: 81,
    chapters: [
      { n: 1, title: 'Describing data', files: [{ name: 'Week 1.pdf', slides: 30 }], questions: 26, accuracy: 92, last10: '1111111011', seen: '18 Nov' },
      { n: 2, title: 'Probability distributions', files: [{ name: 'Week 2.pdf', slides: 34 }], questions: 30, accuracy: 84, last10: '1110111101', seen: '22 Nov' },
      { n: 3, title: 'Confidence intervals', files: [{ name: 'Week 4.pdf', slides: 28 }], questions: 28, accuracy: 79, last10: '1101101111', seen: '27 Nov' },
      { n: 4, title: 'Hypothesis tests', files: [{ name: 'Week 5.pdf', slides: 37 }], questions: 34, accuracy: 71, last10: '1011011010', seen: '29 Nov' },
      { n: 5, title: 'Regression', files: [{ name: 'Week 7.pdf', slides: 42 }], questions: 25, accuracy: 76, last10: '1101110101', seen: '30 Nov' },
    ],
  },
  {
    id: 'phy2301', code: 'PHY 2301', name: 'Human Physiology', lecturer: 'Prof. A. Lindqvist', exam: '2026-12-17', examTime: '09:30', room: 'Great Hall', accuracy: 62,
    chapters: [
      { n: 1, title: 'Membrane transport', files: [{ name: 'Membranes.pdf', slides: 45 }], questions: 31, accuracy: 73, last10: '1011101011', seen: '20 Nov' },
      { n: 2, title: 'Nerve and muscle', files: [{ name: 'Action potentials.pdf', slides: 39 }], questions: 36, accuracy: 66, last10: '0110110101', seen: '23 Nov' },
      { n: 3, title: 'Cardiovascular system', files: [{ name: 'Heart 1.pdf', slides: 41 }, { name: 'Heart 2.pdf', slides: 38 }], questions: 52, accuracy: 58, last10: '0101101001', seen: '25 Nov' },
      { n: 4, title: 'Renal physiology', files: [{ name: 'Kidney.pdf', slides: 47 }], questions: 33, accuracy: 49, last10: '0010110010', seen: '29 Nov' },
    ],
  },
  {
    id: 'bio2210', code: 'BIO 2210', name: 'Molecular Cell Biology', lecturer: 'Dr S. Iyer', exam: '2026-12-18', examTime: '14:00', room: 'Great Hall', accuracy: null,
    chapters: [
      { n: 1, title: 'Gene expression', files: [{ name: 'MCB 1 Transcription.pdf', slides: 52 }], questions: 38, accuracy: null, last10: '', seen: null },
      { n: 2, title: 'Protein trafficking', files: [{ name: 'MCB 2 Trafficking.pdf', slides: 48 }], questions: 35, accuracy: null, last10: '', seen: null },
      { n: 3, title: 'Cell cycle', files: [], questions: 0, accuracy: null, last10: '', seen: null },
    ],
  },
]
export const courseById = (id) => courses.find((c) => c.id === id)

export const today = '2026-12-02'
export const plan = { '2026-12-02': 'PHA 6', '2026-12-03': 'STA 4', '2026-12-04': 'PHA 7', '2026-12-05': 'PHY 4', '2026-12-07': 'STA mock', '2026-12-08': 'STA 5', '2026-12-09': 'PHY 3', '2026-12-10': 'STA mock', '2026-12-12': 'PHA 5', '2026-12-13': 'PHA mock', '2026-12-14': 'PHA 6', '2026-12-16': 'PHY mock' }

export const slides = {
  css: { file: 'L11 Elimination.pdf', slide: 9, title: 'Steady state', lines: ['During a constant infusion, concentration rises until rate in equals rate out.', 'Css = infusion rate / CL', 'Volume of distribution does not change Css.'] },
  cl: { file: 'L11 Elimination.pdf', slide: 8, title: 'Clearance', lines: ['Clearance (CL) is the volume of plasma cleared of drug per unit time, in L/h or mL/min.', 'Rate of elimination = CL × C', 'For a first-order drug CL is constant, so the rate falls as C falls.'] },
  half: { file: 'L11 Elimination.pdf', slide: 14, title: 'Half-life', lines: ['t½ = 0.693 × Vd / CL', 'Half-life rises when Vd rises or when CL falls.', 'Half-life depends on Vd and CL. It never sets them.'] },
  order: { file: 'L11 Elimination.pdf', slide: 19, title: 'First-order and zero-order', lines: ['First-order: a constant fraction is eliminated per unit time.', 'Zero-order: a constant amount is eliminated per unit time.', 'Ethanol, phenytoin and high-dose aspirin saturate their enzymes.'] },
  hep: { file: 'L11 Elimination.pdf', slide: 23, title: 'Hepatic extraction', lines: ['High extraction ratio (above 0.7): CL is limited by liver blood flow.', 'Low extraction ratio (below 0.3): CL depends on fraction unbound and enzyme activity.', 'Propranolol and lidocaine are high. Warfarin is low.'] },
  renal: { file: 'L11 Elimination.pdf', slide: 27, title: 'Renal elimination', lines: ['Renal CL = filtration + secretion − reabsorption', 'Only unbound drug is filtered at the glomerulus.', 'Raising urine pH traps weak acids in the tubule.'] },
  antag: { file: 'L01 Receptors.pdf', slide: 22, title: 'Antagonists', lines: ['A competitive antagonist binds reversibly at the agonist site and has no efficacy.', 'More agonist overcomes it, so Emax is unchanged and the curve shifts right.', 'An inverse agonist lowers constitutive activity.'] },
  pot: { file: 'L03 Dose-response.pdf', slide: 12, title: 'Potency and efficacy', lines: ['Potency: a lower EC50 means less drug for half the maximum effect.', 'Efficacy: the maximum response, Emax.', 'The two are independent.'] },
  bio: { file: 'L06 Bioavailability.pdf', slide: 7, title: 'Bioavailability', lines: ['F = (AUC oral × dose IV) / (AUC IV × dose oral)', 'F falls with first-pass metabolism, poor solubility, gut degradation and efflux by P-glycoprotein.', 'An IV dose has F = 1.'] },
  vd: { file: 'L07 Distribution.pdf', slide: 10, title: 'Volume of distribution', lines: ['Vd = dose / C0 after an IV bolus', 'It is an apparent volume, and may exceed total body water.', 'Tissue binding raises Vd. Plasma binding lowers it.'] },
  phase: { file: 'L08 Phase I and II.pdf', slide: 16, title: 'Phase II', lines: ['Phase II reactions conjugate: glucuronidation, sulfation, acetylation, methylation.', 'Phase I reactions functionalise: oxidation, reduction, hydrolysis.', 'Conjugates are usually inactive and water soluble.'] },
  load: { file: 'L12 Dosing regimens.pdf', slide: 18, title: 'Loading dose', lines: ['Steady state takes four to five half-lives, whatever the dose rate.', 'Loading dose = target concentration × Vd / F', 'Maintenance rate = CL × target concentration / F'] },
}

// `points` are the mark scheme for written answers: one mark each, matched on any listed term.
const bank = [
  { id: 'p1', chapter: 6, type: 'mcq', marks: 1, stem: 'A drug’s volume of distribution doubles while its clearance stays the same. What happens to its half-life?', options: ['It halves', 'It stays the same', 'It doubles', 'It quadruples'], answer: 2, why: { 0: 'Halving would need clearance to double, or Vd to halve. Vd sits on top of the equation, so half-life moves with it.', 1: 'Half-life depends on both Vd and clearance. It would only stay the same if both changed in proportion.', 3: 'Half-life is proportional to Vd, not to Vd squared. Doubling one doubles the other.' }, explain: 'Half-life is 0.693 × Vd / CL. With CL fixed, doubling Vd doubles the half-life.', source: 'half', quote: 0 },
  { id: 'p2', chapter: 6, type: 'tf', marks: 1, stem: 'For a drug with first-order kinetics, the rate of elimination stays constant as plasma concentration falls.', options: ['True', 'False'], answer: 1, why: { 0: 'That describes zero-order kinetics. In first-order kinetics the fraction removed is constant, so the amount removed per hour falls with concentration.' }, explain: 'Rate = CL × C. Clearance is constant, so the rate falls as C falls.', source: 'cl', quote: 2 },
  { id: 'p3', chapter: 6, type: 'calc', marks: 3, stem: 'A drug has a volume of distribution of 40 L and a clearance of 5 L/h. Calculate its half-life.', unit: 'h', answer: 5.544, steps: ['t½ = 0.693 × Vd / CL', '= 0.693 × 40 / 5', '= 5.54 h'], explain: 'Check the division. Vd goes over CL, and 0.693 is ln 2.', source: 'half', quote: 0 },
  { id: 'p4', chapter: 6, type: 'short', marks: 2, stem: 'Define clearance and give its usual units.', points: [{ text: 'Volume of plasma (or blood) cleared of drug per unit time', terms: ['volume of plasma', 'volume of blood', 'plasma volume'] }, { text: 'Units of volume over time, such as L/h or mL/min', terms: ['l/h', 'ml/min', 'litres per hour', 'l per h'] }], explain: 'The definition earns one mark and a correct unit earns the other.', source: 'cl', quote: 0 },
  { id: 'p5', chapter: 6, type: 'mcq', marks: 1, stem: 'Which change would most increase the clearance of propranolol?', options: ['Inducing its metabolising enzymes', 'Increasing liver blood flow', 'Reducing plasma protein binding', 'Increasing glomerular filtration'], answer: 1, why: { 0: 'Propranolol’s enzymes already clear nearly everything the blood delivers. Adding more has little to act on.', 2: 'Binding matters for low-extraction drugs such as warfarin. Propranolol is high-extraction.', 3: 'Propranolol is cleared by the liver, so filtration adds very little.' }, explain: 'Propranolol has a high extraction ratio, so delivery to the liver sets its clearance.', source: 'hep', quote: 0 },
  { id: 'p6', chapter: 6, type: 'theory', marks: 4, stem: 'Explain why a small increase in the dose of phenytoin can cause a large rise in its plasma concentration.', points: [{ text: 'Phenytoin is metabolised by enzymes that saturate', terms: ['saturat'] }, { text: 'Elimination changes from first-order to zero-order', terms: ['zero-order', 'zero order'] }, { text: 'A constant amount, not a constant fraction, is removed per unit time', terms: ['constant amount', 'fixed amount', 'same amount'] }, { text: 'Intake exceeds elimination, so the drug accumulates', terms: ['accumulat', 'exceeds', 'builds up', 'build up'] }], explain: 'Build the chain: enzymes saturate, kinetics change, removal is capped, drug accumulates.', source: 'order', quote: 2 },
  { id: 'p7', chapter: 6, type: 'tf', marks: 1, stem: 'Only unbound drug is filtered at the glomerulus.', options: ['True', 'False'], answer: 0, why: { 1: 'Drug bound to albumin is too large to cross the glomerular filter.' }, explain: 'Protein-bound drug stays in the plasma, so binding limits filtration.', source: 'renal', quote: 1 },
  { id: 'p8', chapter: 6, type: 'calc', marks: 2, stem: 'A drug with a clearance of 4 L/h is infused at 20 mg/h. Calculate its concentration at steady state.', unit: 'mg/L', answer: 5, steps: ['Css = infusion rate / CL', '= 20 / 4', '= 5 mg/L'], explain: 'At steady state, rate in equals rate out. Vd is not needed.', source: 'css', quote: 1 },

  { id: 'e1', chapter: 1, type: 'mcq', marks: 1, stem: 'A drug binds reversibly at the agonist’s site and produces no response by itself. It is', options: ['a partial agonist', 'a competitive antagonist', 'an inverse agonist', 'an allosteric modulator'], answer: 1, why: { 0: 'A partial agonist produces some response by itself.', 2: 'An inverse agonist lowers constitutive activity, which is a response.', 3: 'An allosteric modulator binds at a different site.' }, explain: 'Same site, reversible, no efficacy: a competitive antagonist.', source: 'antag', quote: 0 },
  { id: 'e2', chapter: 2, type: 'tf', marks: 1, stem: 'A competitive antagonist lowers the maximum response (Emax) of an agonist.', options: ['True', 'False'], answer: 1, why: { 0: 'More agonist can displace a competitive antagonist, so the maximum is still reached.' }, explain: 'The curve shifts right in parallel and Emax is unchanged.', source: 'antag', quote: 1 },
  { id: 'e3', chapter: 2, type: 'mcq', marks: 1, stem: 'Drug P has an EC50 of 2 nM and drug Q has an EC50 of 20 nM. Both reach the same Emax. Compared with Q, drug P is', options: ['more efficacious', 'more potent', 'both more potent and more efficacious', 'less selective'], answer: 1, why: { 0: 'Efficacy is Emax, and both drugs reach the same Emax.', 2: 'P is more potent, but equal Emax means equal efficacy.', 3: 'EC50 at one receptor says nothing about selectivity.' }, explain: 'A lower EC50 means higher potency.', source: 'pot', quote: 0 },
  { id: 'e4', chapter: 3, type: 'calc', marks: 2, stem: 'A 100 mg oral dose gives an AUC of 30 mg·h/L. The same dose given intravenously gives an AUC of 40 mg·h/L. Calculate the oral bioavailability.', unit: '%', answer: 75, steps: ['F = AUC oral / AUC IV (doses are equal)', '= 30 / 40 = 0.75', '= 75%'], explain: 'Equal doses cancel, so F is the ratio of the two areas.', source: 'bio', quote: 0 },
  { id: 'e5', chapter: 3, type: 'short', marks: 2, stem: 'Give two reasons why a drug taken by mouth may have low bioavailability.', points: [{ text: 'First-pass metabolism in the gut wall or liver', terms: ['first-pass', 'first pass'] }, { text: 'Poor absorption: low solubility, degradation in the gut, or efflux by P-glycoprotein', terms: ['solub', 'degrad', 'efflux', 'p-glycoprotein', 'poor absorption', 'poorly absorbed'] }], explain: 'One mark for loss after absorption, one for loss before it.', source: 'bio', quote: 1 },
  { id: 'e6', chapter: 4, type: 'calc', marks: 3, stem: 'A 500 mg intravenous bolus gives an initial plasma concentration of 12.5 mg/L. Calculate the volume of distribution.', unit: 'L', answer: 40, steps: ['Vd = dose / C0', '= 500 / 12.5', '= 40 L'], explain: 'Extrapolate to time zero, then divide the dose by C0.', source: 'vd', quote: 0 },
  { id: 'e7', chapter: 5, type: 'mcq', marks: 1, stem: 'Which of these is a phase II reaction?', options: ['Hydroxylation', 'Oxidation by CYP3A4', 'Glucuronidation', 'Ester hydrolysis'], answer: 2, why: { 0: 'Hydroxylation is an oxidation, which is phase I.', 1: 'CYP enzymes carry out phase I oxidation.', 3: 'Hydrolysis is phase I.' }, explain: 'Phase II adds a conjugate, and glucuronic acid is the commonest.', source: 'phase', quote: 0 },
  { id: 'e8', chapter: 6, type: 'calc', marks: 3, stem: 'A drug has a volume of distribution of 35 L and a clearance of 7 L/h. Calculate its half-life.', unit: 'h', answer: 3.465, steps: ['t½ = 0.693 × Vd / CL', '= 0.693 × 35 / 7', '= 3.47 h'], explain: 'The same relationship as slide 14: Vd over CL, times ln 2.', source: 'half', quote: 0 },
  { id: 'e9', chapter: 7, type: 'theory', marks: 4, stem: 'Explain why a loading dose is used for a drug with a long half-life, and how its size is calculated.', points: [{ text: 'Steady state takes four to five half-lives', terms: ['half-lives', 'half lives', '4-5', 'five half'] }, { text: 'Without one, a long half-life delays the therapeutic concentration', terms: ['delay', 'too long', 'slow', 'long time'] }, { text: 'A loading dose reaches the target concentration at once', terms: ['immediately', 'at once', 'quickly', 'straight away', 'rapidly'] }, { text: 'Loading dose = target concentration × Vd (divided by F)', terms: ['vd', 'volume of distribution'] }], explain: 'State the delay, what the dose does about it, then the equation.', source: 'load', quote: 1 },
  { id: 'e10', chapter: 7, type: 'tf', marks: 1, stem: 'The time taken to reach steady state depends on the dosing rate.', options: ['True', 'False'], answer: 1, why: { 0: 'Dosing rate sets how high the steady state is. Half-life sets how long it takes.' }, explain: 'It takes four to five half-lives, whatever the dose rate.', source: 'load', quote: 0 },
]
export const questions = Object.fromEntries(bank.map((q) => [q.id, q]))
export const practiceFor = (courseId, n) => (courseId === 'pha2104' ? bank.filter((q) => q.chapter === Number(n) && (Number(n) !== 6 || q.id[0] === 'p')) : [])

export const exam = { id: 'mock2', courseId: 'pha2104', title: 'Mock exam 2', minutes: 30, questions: bank.filter((q) => q.id[0] === 'e') }
export const examMarks = exam.questions.reduce((s, q) => s + q.marks, 0)

// The attempt shown when no paper has been sat in this browser session.
export const sampleAttempt = {
  sample: true, when: '29 November', secondsUsed: 1462,
  answers: { e1: 1, e2: 0, e3: 1, e4: '75', e5: 'First-pass metabolism in the liver, and it could be poorly soluble so less gets absorbed.', e6: '40', e7: 2, e8: '1.39', e9: 'It takes about five half-lives to reach steady state, so with a long half-life the patient waits a long time. The loading dose = target concentration x Vd.', e10: 0 },
  seconds: { e1: 48, e2: 62, e3: 71, e4: 148, e5: 176, e6: 121, e7: 39, e8: 244, e9: 471, e10: 82 },
}

export const weeks = ['12 Oct', '19 Oct', '26 Oct', '2 Nov', '9 Nov', '16 Nov', '23 Nov', '30 Nov']
export const trend = { pha2104: [52, 55, 61, 58, 64, 69, 72, 74], sta2001: [68, 66, 71, 74, 73, 77, 79, 81], phy2301: [49, 53, 51, 56, 60, 58, 63, 62], bio2210: null }
export const stats = {
  pha2104: { answered: 412, week: 86, weekBefore: 61, minutes: 214, minutesBefore: 150 },
  sta2001: { answered: 288, week: 42, weekBefore: 48, minutes: 96, minutesBefore: 118 },
  phy2301: { answered: 231, week: 37, weekBefore: 29, minutes: 121, minutesBefore: 84 },
}
// Accuracy by chapter and question type. null means nothing answered yet.
export const matrix = {
  pha2104: [[94, 92, 85, 80, null], [90, 78, 81, 70, 79], [86, 80, 74, 66, 75], [84, 76, 70, 61, 68], [82, 75, 64, 52, null], [71, 62, 55, 41, 38], [74, 66, 58, 47, 55], [null, null, null, null, null]],
  sta2001: [[96, 93, 90, 88, 92], [89, 84, 82, 78, 85], [86, 81, 76, 72, 78], [80, 74, 69, 60, 70], [82, 78, 74, 68, 77]],
  phy2301: [[81, 76, 70, 64, null], [75, 70, 62, 57, 60], [68, 61, 55, 49, 52], [60, 53, 46, 38, 42]],
}
export const repeats = {
  pha2104: [{ q: 'p3', wrong: 4, of: 5 }, { q: 'p6', wrong: 3, of: 4 }, { q: 'p5', wrong: 3, of: 5 }],
}
