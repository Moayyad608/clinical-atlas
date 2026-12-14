import type { Figure } from '../figures/types'

/** Extra teaching figures per module (ECG strips, time windows, decision trees). */
export const FIGURES: Record<string, Figure[]> = {
  heart: [
    { kind: 'ecg', title: 'Three rhythm strips to tell apart', strips: [
      { variant: 'normal', label: 'Normal sinus beat', note: 'P wave, narrow QRS, flat ST segment, upright T wave.' },
      { variant: 'stemi', label: 'STEMI', note: 'Convex (tombstone) ST elevation in contiguous leads, with reciprocal ST depression opposite.' },
      { variant: 'pericarditis', label: 'Acute pericarditis', note: 'Diffuse concave ST elevation with PR depression and no reciprocal change.' }
    ] },
    { kind: 'timeline', title: 'STEMI: clocks that matter', unit: 'min', max: 130, ticks: [0, 10, 30, 60, 90, 120], bars: [
      { from: 0, to: 10, label: 'ECG within 10 min', tone: 'info', row: 0 },
      { from: 0, to: 30, label: 'Lysis door-to-needle 30 min', tone: 'warn', row: 1 },
      { from: 0, to: 90, label: 'Primary PCI door-to-balloon 90 min', tone: 'go', row: 2 },
      { from: 0, to: 120, label: 'Transfer: first contact to device 120 min', tone: 'stop', row: 3 }
    ], note: 'If primary PCI cannot be achieved within 120 minutes of first medical contact, give a fibrinolytic and transfer.' }
  ],
  brain: [
    { kind: 'timeline', title: 'Ischemic stroke: treatment windows from last known well', unit: 'h', max: 24, ticks: [0, 4.5, 6, 9, 12, 24], bars: [
      { from: 0, to: 4.5, label: 'IV thrombolysis', tone: 'go', row: 0 },
      { from: 4.5, to: 9, label: 'Lysis with imaging mismatch', tone: 'info', row: 1 },
      { from: 0, to: 6, label: 'Thrombectomy (ASPECTS 6 or more)', tone: 'go', row: 2 },
      { from: 6, to: 24, label: 'Late thrombectomy with mismatch', tone: 'info', row: 3 }
    ], note: 'Time is counted from the last time the patient was seen normal, not from discovery.' }
  ],
  kidneys: [
    { kind: 'ecg', title: 'Hyperkalemia: what the ECG shows as potassium rises', strips: [
      { variant: 'normal', label: 'Normal', note: 'Potassium 3.5 to 5.0 mmol/L.' },
      { variant: 'peaked', label: 'Peaked T waves', note: 'Potassium about 5.5 to 6.5 mmol/L: tall, narrow, symmetric T waves.' },
      { variant: 'wide', label: 'Wide QRS, flat P wave', note: 'Potassium above 7 mmol/L: PR prolongation, P waves vanish, QRS widens. Give IV calcium now.' },
      { variant: 'sine', label: 'Sine wave', note: 'Pre-arrest rhythm: calcium, insulin with glucose and dialysis are urgent.' }
    ] },
    { kind: 'decision', title: 'Oliguria: finding the compartment', root: {
      q: 'Is the bladder or ureter obstructed?', hint: 'Bladder scan above 300 mL or hydronephrosis on ultrasound.',
      options: [
        { label: 'Yes', to: { result: 'Post-renal AKI', detail: 'Catheter or nephrostomy, then watch for post-obstructive diuresis above 200 mL/h.', tone: 'stop' } },
        { label: 'No', to: {
          q: 'Urine indices (use FEUrea if on a diuretic)', hint: 'FENa = (urine Na x plasma creatinine) / (plasma Na x urine creatinine) x 100',
          options: [
            { label: 'FENa <1% or FEUrea <35%, hyaline casts', to: { result: 'Pre-renal', detail: 'Volume, stop ACE inhibitor, NSAID and diuretic. Recovery within 24 to 72 hours.', tone: 'go' } },
            { label: 'FENa >2% or FEUrea >50%, muddy brown casts', to: { result: 'Acute tubular necrosis', detail: 'Remove nephrotoxins, optimise perfusion, dose drugs for GFR, watch potassium.', tone: 'warn' } },
            { label: 'RBC casts, dysmorphic RBC, proteinuria', to: { result: 'Glomerular disease', detail: 'Complement, ANCA, anti-GBM, urgent biopsy and steroids if rapidly progressive.', tone: 'stop' } }
          ] } }
      ] } }
  ],
  lungs: [
    { kind: 'decision', title: 'Pleural effusion: Light criteria', root: {
      q: 'Protein ratio >0.5, or LDH ratio >0.6, or pleural LDH >2/3 of the upper limit of normal?', hint: 'Any one criterion makes it an exudate.',
      options: [
        { label: 'No', to: { result: 'Transudate', detail: 'Heart failure, cirrhosis, nephrotic syndrome. Treat the cause; tap only for symptoms.', tone: 'go' } },
        { label: 'Yes (exudate)', to: {
          q: 'Does the fluid look infected?', hint: 'pH, glucose, LDH, Gram stain.',
          options: [
            { label: 'pH <7.2, glucose <60 mg/dL, LDH >1,000, or pus', to: { result: 'Complicated effusion or empyema', detail: 'Chest tube, antibiotics, consider intrapleural tPA with DNase.', tone: 'stop' } },
            { label: 'Lymphocytes with ADA >40 U/L', to: { result: 'Probable tuberculosis', detail: 'Pleural biopsy or culture; start antituberculous therapy per guidance.', tone: 'warn' } },
            { label: 'None of these', to: { result: 'Other exudate', detail: 'Malignancy, pulmonary embolism, autoimmune: cytology, imaging, thoracoscopy.', tone: 'info' } }
          ] } }
      ] } }
  ],
  liver: [
    { kind: 'decision', title: 'Ascites in cirrhosis: reading the paracentesis', root: {
      q: 'Ascitic fluid neutrophils (polymorphonuclear cells)?', hint: 'Send fluid in blood culture bottles at the bedside.',
      options: [
        { label: '250/mm³ or more', to: { result: 'Spontaneous bacterial peritonitis', detail: 'Ceftriaxone 2 g daily plus albumin 1.5 g/kg on day 1 and 1 g/kg on day 3.', tone: 'stop' } },
        { label: 'Below 250/mm³ with positive culture', to: { result: 'Bacterascites', detail: 'Repeat the tap in 48 hours; treat if symptomatic.', tone: 'warn' } },
        { label: 'Below 250/mm³, culture negative', to: { result: 'No infection', detail: 'SAAG 1.1 g/dL or more confirms portal hypertension; manage ascites with sodium restriction and diuretics.', tone: 'go' } }
      ] } }
  ]
}
