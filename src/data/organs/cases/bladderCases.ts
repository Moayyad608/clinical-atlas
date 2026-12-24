import type { SimCase } from '../../../types/clinical'
import { ST, o } from './helpers'

export const bladderCases: SimCase[] = [
{
  id: 'retention-diuresis',
  title: 'Painful inability to void with a large bladder',
  targetDifferential: 'BPH retention vs. cauda equina syndrome vs. medication effect vs. urethral stricture vs. clot retention',
  vignette: 'A 74-year-old man with long-standing nocturia has been unable to pass urine for 12 hours after starting diphenhydramine for a cold. He has lower abdominal pain and agitation.',
  vitals: [{ label: 'HR', value: '98/min' }, { label: 'BP', value: '168/94 mmHg' }, { label: 'Temp', value: '36.9 C' }, { label: 'Bladder scan', value: '900 mL' }, { label: 'Creatinine', value: '1.9 mg/dL' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'He has a palpable suprapubic mass and is uncomfortable. There is no back pain or weakness. Perianal sensation is normal.', prompt: 'What is the best immediate action?',
      options: [
        o('Give oral fluids and an alpha-blocker and reassess tomorrow', false, 'He needs immediate decompression; the bladder holds 900 mL and kidney function is already worse.'),
        o("Catheterise, drain, stop the culprit, monitor output", true, 'In full: Insert a urethral catheter, drain without clamping, record the volume, stop diphenhydramine, send urinalysis and electrolytes, and monitor hourly urine output. Correct. Catheter drainage relieves pain and obstruction; hourly monitoring detects post-obstructive diuresis.'),
        o('Give IV furosemide to promote voiding', false, 'Diuretics do not treat outlet obstruction and can cause volume depletion.'),
        o('Perform cystoscopy now', false, 'Not needed acutely.')
      ], teaching: 'Drain the bladder first; neurological red flags are screened in parallel.' },
    { stage: ST.hx, reveal: '1,050 mL of clear urine drains. He then passes 250 mL/h of urine.', prompt: 'Which assessment adds the most?',
      options: [
        o('Ask only about family history', false, 'Not helpful.'),
        o("Red flags, drugs, constipation, prostate, output", true, 'In full: Check for red flags (saddle anesthesia, leg weakness), medication list (anticholinergics, opioids), constipation, prostate on rectal exam, and monitor urine output and electrolytes. Correct. These exclude neurogenic causes and guide treatment of diuresis and electrolytes.'),
        o('Palpate the knees', false, 'Not relevant.'),
        o('Skip the rectal exam', false, 'The exam informs prostate size and anal tone.')
      ], teaching: 'Post-obstructive diuresis begins when output exceeds 200 mL/h for 2 hours.' },
    { stage: ST.test, reveal: 'Output is 280 mL/h for 3 hours. Sodium is 134 and potassium 3.3 mmol/L.', prompt: 'What is the best next test?',
      options: [
        o('PSA now', false, 'Falsely elevated in retention.'),
        o("Serial electrolytes, renal ultrasound, urine tests", true, 'In full: Repeat electrolytes and creatinine every 4-6 hours, renal ultrasound for hydronephrosis, urinalysis and culture, and check magnesium. Correct. Electrolyte losses and residual hydronephrosis are the main concerns.'),
        o('Cystoscopy', false, 'Not urgent.'),
        o('CT abdomen with contrast', false, 'Contrast adds renal risk.')
      ], teaching: 'Diuresis can cause hypokalemia and hypovolemia.' },
    { stage: ST.mgmt, reveal: 'Ultrasound: mild bilateral hydronephrosis. Creatinine 1.6. Urine output decreasing to 120 mL/h.', prompt: 'Which plan is correct?',
      options: [
        o('Remove the catheter immediately and discharge', false, 'Risk of recurrent retention and dehydration.'),
        o("Replace losses, tamsulosin, later catheter trial", true, 'In full: Replace urine output with half-normal saline (about 50-75% of losses) while volume depleted, replace potassium, start tamsulosin 0.4 mg, stop anticholinergics, trial without catheter in 2-3 days, and urology follow-up. Correct. Matching urine losses prevents hypovolemia; tamsulosin raises the chance of voiding success.'),
        o('Clamp the catheter for 24 hours', false, 'Clamping is not recommended and risks infection.'),
        o('Place a permanent suprapubic catheter now', false, 'Reserved for failed trials.')
      ], teaching: 'Contraindication check: avoid anticholinergics, diuretics and premature catheter removal.' }
  ],
  debrief: {
    diagnosis: 'Acute urinary retention from BPH precipitated by an antihistamine, with post-obstructive diuresis.',
    pivots: ['Bladder scan of 900 mL mandated immediate catheterization.', 'Neurological red flags were excluded.', 'Diuresis and electrolytes were monitored.', 'Tamsulosin and a trial without catheter were arranged.'],
    mimicsExcluded: ['Cauda equina: no saddle anesthesia.', 'Clot retention: urine clear.', 'Stricture: catheter passed easily.', 'Neurogenic bladder: normal exam.'],
    takeaways: ['Drain, then monitor for diuresis.', 'Stop offending drugs.', 'Tamsulosin before trial without catheter.', 'Screen for cauda equina every time.']
  }
},
{
  id: 'prostatitis-sepsis',
  title: 'Fever, perineal pain and urinary retention',
  targetDifferential: 'Acute bacterial prostatitis vs. cystitis vs. epididymitis vs. pyelonephritis vs. prostatic abscess',
  vignette: 'A 52-year-old man had a prostate biopsy 3 days ago. He now has fever with rigors, severe perineal pain, burning urination and a weak stream. He is confused and feels faint.',
  vitals: [{ label: 'Temp', value: '39.4 C' }, { label: 'HR', value: '126/min' }, { label: 'BP', value: '92/54 mmHg' }, { label: 'Lactate', value: '3.6 mmol/L' }, { label: 'WBC', value: '21,500/uL' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'He is ill-appearing with suprapubic tenderness. Bladder scan shows 380 mL.', prompt: 'What is the best immediate action?',
      options: [
        o('Oral ciprofloxacin and discharge with a urology appointment', false, 'He has sepsis; oral therapy and discharge are unsafe.'),
        o("Cultures, fluids, IV antibiotics, drain retention", true, 'In full: Sepsis bundle: blood and urine cultures, 30 mL/kg crystalloid, lactate, IV broad-spectrum antibiotics within the hour (piperacillin-tazobactam or a carbapenem plus consider gentamicin for post-biopsy resistance risk), and suprapubic or careful urethral drainage for retention. Correct. Post-biopsy prostatitis often involves fluoroquinolone-resistant E. coli; early broad coverage and drainage are needed.'),
        o('Prostatic massage to express culture', false, 'Massage can cause bacteremia and is contraindicated.'),
        o('Antipyretics and observation', false, 'Insufficient.')
      ], teaching: 'Post-biopsy sepsis requires broad coverage that includes resistant E. coli.' },
    { stage: ST.hx, reveal: 'Antibiotics and fluids are running. A rectal exam is done gently.', prompt: 'Which assessment helps most?',
      options: [
        o('Vigorous prostatic massage', false, 'Contraindicated.'),
        o("Gentle rectal exam, biopsy history, consider abscess", true, 'In full: Gentle rectal exam for a tender boggy hot gland, recent biopsy and antibiotic exposure, catheter history, and consider abscess if fluctuance or persistent fever. Correct. These findings support prostatitis and flag abscess risk.'),
        o('Ask about his hobbies', false, 'Not helpful.'),
        o('No rectal exam', false, 'A gentle exam is diagnostic and safe.')
      ], teaching: 'Never massage an acutely inflamed prostate.' },
    { stage: ST.test, reveal: 'The prostate is hot, boggy and exquisitely tender. Urinalysis shows pyuria and bacteria.', prompt: 'What is the best next test?',
      options: [
        o('PSA to guide therapy', false, 'PSA is falsely elevated and unhelpful.'),
        o("Follow cultures; image if not improving", true, 'In full: Cultures guide therapy; renal and prostatic ultrasound or CT if no improvement in 48-72 hours for abscess or obstruction; creatinine and electrolytes. Correct. Imaging identifies abscess or hydronephrosis if fever persists.'),
        o('Cystoscopy now', false, 'Contraindicated in acute infection.'),
        o('MRI spine', false, 'Not indicated.')
      ], teaching: 'Persistent fever after 48-72 hours suggests abscess.' },
    { stage: ST.mgmt, reveal: 'Blood cultures grow ESBL-producing E. coli sensitive to carbapenem. He is stabilizing.', prompt: 'Which plan is correct?',
      options: [
        o('Switch to oral nitrofurantoin for 5 days', false, 'Nitrofurantoin does not penetrate the prostate.'),
        o("Long antibiotic course, suprapubic drainage if needed", true, 'In full: Continue carbapenem, then oral therapy guided by susceptibility for at least 2-4 weeks, suprapubic catheter if retention persists, avoid urethral instrumentation, and review for abscess. Correct. Prostatic penetration, culture-directed therapy, and avoiding instrumentation are key.'),
        o('Stop antibiotics after 3 days', false, 'Too short; relapse risk.'),
        o('Perform TURP now', false, 'Contraindicated in acute infection.')
      ], teaching: 'Contraindication check: no massage, no catheter instrumentation, adequate duration.' }
  ],
  debrief: {
    diagnosis: 'Acute bacterial prostatitis with urosepsis from ESBL E. coli after prostate biopsy.',
    pivots: ['Sepsis protocol took priority over outpatient therapy.', 'Broad coverage addressed resistant E. coli.', 'Gentle exam avoided bacteremia.', 'Culture-directed therapy with prostatic penetration continued 2-4 weeks.'],
    mimicsExcluded: ['Cystitis: systemic toxicity and prostate findings.', 'Epididymitis: normal scrotum.', 'Pyelonephritis: no flank pain.', 'Abscess: to be excluded if fever persists.'],
    takeaways: ['No prostatic massage.', 'Treat 2-4 weeks with penetrating agents.', 'Suprapubic catheter if retention.', 'Image if no improvement.']
  }
},
{
  id: 'urethral-injury',
  title: 'Blood at the meatus after a pelvic fracture',
  targetDifferential: 'Posterior urethral injury vs. bladder rupture vs. ureteric injury vs. renal laceration',
  vignette: 'A 33-year-old man fell from a ladder and landed astride a beam. He has a pelvic fracture, perineal swelling, and cannot urinate. He has blood at the urethral meatus.',
  vitals: [{ label: 'HR', value: '118/min' }, { label: 'BP', value: '96/58 mmHg' }, { label: 'Hb', value: '9.8 g/dL' }, { label: 'GCS', value: '15' }, { label: 'Pelvic exam', value: 'Unstable pelvis' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'The pelvis is unstable on compression. There is a perineal hematoma and a high-riding prostate on a gentle rectal exam.', prompt: 'What is the best immediate action?',
      options: [
        o('Insert a Foley catheter immediately to drain the bladder', false, 'A blind catheter risks converting a partial urethral tear into a complete one.'),
        o("Pelvic binder, blood, TXA, FAST, no catheter", true, 'In full: Trauma resuscitation with pelvic binder, balanced transfusion, tranexamic acid, FAST, and no catheter until urethral injury is excluded. Correct. Hemorrhage control comes first; blood at the meatus and a high-riding prostate indicate urethral injury.'),
        o('Give oral fluids', false, 'Not appropriate in shock.'),
        o('Send home with pain medication', false, 'Unsafe.')
      ], teaching: 'Blood at the meatus: no blind catheter.' },
    { stage: ST.hx, reveal: 'A binder is applied and 2 units of blood are given. BP is 112/68.', prompt: 'Which assessment adds the most value?',
      options: [
        o('Pass a catheter to see the urine color', false, 'Contraindicated.'),
        o("Meatal blood, perineum, prostate position, last void", true, 'In full: Complete the survey, document meatal blood, perineal hematoma, scrotal swelling and prostate position, and ask when he last voided. Correct. These findings define urethral injury probability and associated trauma.'),
        o('Ask about family history', false, 'Not helpful.'),
        o('Skip the genital exam', false, 'Exam findings are key.')
      ], teaching: 'Posterior urethral injuries accompany pelvic ring fractures.' },
    { stage: ST.test, reveal: 'FAST is negative. CT shows pelvic fractures and a pelvic hematoma.', prompt: 'What is the best next test?',
      options: [
        o('Contrast CT only without urethral imaging', false, 'Does not evaluate the urethra.'),
        o("Retrograde urethrogram, then CT cystogram", true, 'In full: Retrograde urethrogram, followed by CT cystogram if bladder injury is suspected. Correct. The urethrogram shows extravasation at the membranous urethra; cystogram evaluates bladder rupture.'),
        o('Intravenous pyelogram only', false, 'Does not evaluate the urethra.'),
        o('Cystoscopy now', false, 'Not first-line in unstable pelvic trauma.')
      ], teaching: 'Urethrogram before catheter in suspected urethral injury.' },
    { stage: ST.mgmt, reveal: 'Urethrogram shows extravasation at the membranous urethra with no contrast reaching the bladder.', prompt: 'Which plan is correct?',
      options: [
        o('Forceful catheter passage', false, 'Can worsen the injury.'),
        o("Suprapubic catheter, treat injuries, delayed repair", true, 'In full: Place a suprapubic catheter (percutaneous or open), treat pelvic hemorrhage and fractures, give antibiotics, and plan delayed urethral reconstruction after about 3 months. Correct. Suprapubic diversion avoids further damage and allows delayed repair.'),
        o('Remove the pelvic binder and mobilize', false, 'Dangerous.'),
        o('Immediate urethroplasty', false, 'Delayed repair is standard.')
      ], teaching: 'Contraindication check: no blind catheter; do not repair in the acute unstable phase.' }
  ],
  debrief: {
    diagnosis: 'Complete posterior urethral disruption associated with pelvic fracture.',
    pivots: ['Meatal blood and a high-riding prostate stopped catheterization.', 'Hemorrhage control took priority.', 'Retrograde urethrogram confirmed the injury.', 'Suprapubic diversion and delayed reconstruction followed.'],
    mimicsExcluded: ['Bladder rupture: contrast not outlining the bladder, cystogram to be added.', 'Ureteric injury: unlikely with this mechanism.', 'Renal laceration: CT negative.', 'Retention from BPH: trauma context.'],
    takeaways: ['Blood at the meatus: urethrogram first.', 'Suprapubic catheter.', 'Delayed urethroplasty.', 'Intraperitoneal bladder rupture needs surgery.']
  }
}
]
