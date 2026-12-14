import type { OrganClinicalModule } from '../../types/clinical'
import { bladderCases } from './cases/bladderCases'

const uptodate = (q: string) => `https://www.uptodate.com/contents/search?search=${encodeURIComponent(q)}`
const pubmed = (q: string) => `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(q)}`

export const bladder: OrganClinicalModule = {
  id: 'bladder',
  name: 'Bladder & Prostate',
  system: 'renal',
  presentation: 'Urinary retention, dysuria with fever, hematuria and pelvic trauma: acute urinary retention, prostatitis and cystitis, hematuria, and bladder or urethral injury.',
  bedside: {
    steps: [
      { phase: 'Stabilize', title: 'Sepsis, retention and trauma', items: [
        'Fever with hypotension and a urinary source is urosepsis: blood and urine cultures, lactate, broad antibiotics within one hour.',
        'Suprapubic pain and inability to void: bladder scan and catheterize unless there is blood at the meatus after pelvic trauma.',
        'Gross hematuria with clots and retention needs a large three-way catheter with irrigation.',
        'Red flags: saddle anesthesia or bilateral leg weakness (cauda equina), blood at the meatus, high-riding prostate, fever with retention, anuria, hemodynamic instability with pelvic fracture.'] },
      { phase: 'History', title: 'Voiding, infection and trauma', items: [
        'Hesitancy, weak stream, nocturia, straining (BPH); recent anticholinergics, opioids, antihistamines, decongestants; constipation.',
        'Dysuria, frequency, fever, perineal or rectal pain (prostatitis); recent instrumentation or catheter.',
        'Painless gross hematuria, smoking, occupational exposure (bladder cancer); anticoagulants; flank pain with clots (stone).',
        'Pelvic fracture, straddle injury, fall, motor vehicle collision; blood at the meatus; inability to void.'] },
      { phase: 'Examine', title: 'Abdomen, genital and rectal exam', items: [
        'Palpable distended bladder, suprapubic tenderness; costovertebral tenderness for pyelonephritis.',
        'Digital rectal exam: enlarged smooth prostate (BPH), hot tender boggy prostate (acute prostatitis; do not massage), nodule or hard fixed gland (cancer), high-riding prostate (urethral disruption).',
        'Genital exam: meatal blood, scrotal or perineal hematoma, high-riding testis (torsion).',
        'Neurological screen: perianal sensation, anal tone, lower-limb strength and reflexes.'] },
      { phase: 'Test', title: 'Initial tests', items: [
        'Bladder scan: post-void residual >300 mL suggests retention; urinalysis, urine culture, creatinine, electrolytes, CBC, PSA only after infection resolves.',
        'Renal and bladder ultrasound for hydronephrosis; noncontrast CT for stones; CT urography for hematuria.',
        'Retrograde urethrogram before catheter if urethral injury is possible; CT cystogram for suspected bladder rupture.',
        'Cystoscopy for gross hematuria in high-risk patients.'] }
    ],
    nextBestStep: [
      { when: 'Pelvic trauma with blood at the meatus, high-riding prostate or perineal hematoma', action: 'Retrograde urethrogram before any catheter; suprapubic catheter if urethral injury is confirmed; CT cystogram for bladder rupture.', urgent: true },
      { when: 'Saddle anesthesia, bilateral sciatica, new retention', action: 'Possible cauda equina syndrome: catheterize and obtain emergency MRI of the lumbosacral spine.', urgent: true },
      { when: 'Fever, perineal pain, retention and a tender boggy prostate', action: 'Acute bacterial prostatitis: cultures, IV ceftriaxone or piperacillin-tazobactam, avoid prostatic massage and urethral instrumentation; suprapubic catheter if retention.', urgent: true },
      { when: 'Painless inability to void with PVR >300 mL', action: 'Catheterize, measure the volume, start tamsulosin, monitor for post-obstructive diuresis, trial without catheter in 2-3 days.' },
      { when: 'Gross hematuria without infection or trauma', action: 'AUA risk stratification: cystoscopy and CT urography for intermediate and high risk; clot retention needs three-way irrigation.' },
      { when: 'Dysuria and frequency in a woman without systemic features', action: 'Uncomplicated cystitis: nitrofurantoin 100 mg twice daily for 5 days or TMP-SMX DS twice daily for 3 days.' }
    ]
  },
  pathologies: [
    {
      id: 'retention', name: 'Acute Urinary Retention',
      definition: 'Sudden painful inability to void with a distended bladder (usually >300 mL); most commonly from BPH in older men.',
      etiology: ['BPH (most common)', 'Drugs: anticholinergics, opioids, alpha-agonists, tricyclics', 'Constipation, urethral stricture, clots, stones', 'Neurogenic: cauda equina, spinal cord injury, diabetes'],
      riskFactors: ['Age >60, large prostate, high PSA', 'Postoperative state, spinal anesthesia', 'Anticholinergic or opioid use', 'Neurological disease'],
      pathophysiology: [
        { mechanism: 'Outlet obstruction raises detrusor pressure then detrusor decompensates', sign: 'Painful distended bladder, overflow incontinence' },
        { mechanism: 'Back-pressure on the upper tract', sign: 'Hydronephrosis, AKI, hyperkalemia' },
        { mechanism: 'Rapid decompression releases tubular dysfunction', sign: 'Post-obstructive diuresis >200 mL/h' }
      ],
      diagnostics: {
        criteria: ['Bladder scan or catheter volume >300 mL with symptoms.', 'Creatinine, urinalysis and ultrasound for hydronephrosis.', 'Neurological and rectal exam to exclude cauda equina.'],
        cutoffs: ['PVR >300 mL = retention', 'Post-obstructive diuresis: >200 mL/h for 2 hours or >3 L/day', 'Drained volume >1,000 mL: higher risk of hematuria and diuresis', 'Trial without catheter success about 50-60% after alpha-blocker'],
        goldStandard: 'Catheter drainage volume with bladder scan; urodynamics for chronic cases.'
      },
      management: {
        acute: ['Urethral catheter (suprapubic if impossible or urethral injury); drain without clamping.', 'Monitor urine output hourly and replace losses if diuresis exceeds 200 mL/h.', 'Stop causative drugs; treat constipation and pain.'],
        definitive: ['Tamsulosin 0.4 mg daily for 2-3 days then trial without catheter.', 'Add finasteride 5 mg for large prostate; antibiotics only if infected.', 'Surgery (TURP) for failed trial or recurrent retention.'],
        interventional: ['Suprapubic catheter if urethral catheter fails', 'TURP, laser enucleation or prostatic artery embolization', 'Intermittent self-catheterization for neurogenic bladder', 'Renal replacement for severe AKI or hyperkalemia']
      }
    },
    {
      id: 'prostatitis', name: 'Acute Prostatitis and Cystitis',
      definition: 'Acute bacterial prostatitis is infection of the prostate with fever, perineal pain and urinary symptoms; cystitis is bladder infection (uncomplicated in non-pregnant women).',
      etiology: ['E. coli (80%), Klebsiella, Enterococcus, Pseudomonas', 'Instrumentation, indwelling catheter, prostate biopsy', 'Sexually transmitted organisms in young men (chlamydia, gonorrhea)'],
      riskFactors: ['BPH, urinary retention, catheter', 'Recent prostate biopsy', 'Diabetes, immunosuppression', 'Female sex and sexual activity (cystitis)'],
      pathophysiology: [
        { mechanism: 'Intraprostatic reflux of infected urine', sign: 'Fever, rigors, perineal and suprapubic pain, dysuria' },
        { mechanism: 'Prostatic edema obstructs the urethra', sign: 'Weak stream, retention' },
        { mechanism: 'Bacteremia', sign: 'Sepsis' }
      ],
      diagnostics: {
        criteria: ['Prostatitis: fever, dysuria, tender boggy prostate, pyuria and positive urine culture.', 'Cystitis: dysuria, frequency, urgency without fever or flank pain; urinalysis nitrite or leukocyte esterase.', 'Complicated UTI: male sex, catheter, obstruction, pregnancy, or systemic features.'],
        cutoffs: ['Urine culture ≥10^3 CFU/mL in symptomatic women, ≥10^5 for asymptomatic bacteriuria', 'PSA is falsely elevated in prostatitis; recheck after 6-8 weeks', 'Prostatitis antibiotics 2-4 weeks (up to 6 for chronic)', 'Male UTI: 7 days (14 if prostatitis suspected)'],
        goldStandard: 'Urine culture; prostatic exam without massage; imaging for abscess.'
      },
      management: {
        acute: ['Prostatitis with sepsis: ceftriaxone 1-2 g IV daily or piperacillin-tazobactam 4.5 g every 6 h plus gentamicin, then oral ciprofloxacin 500 mg twice daily or TMP-SMX when stable.', 'Cystitis (women): nitrofurantoin 100 mg twice daily for 5 days, TMP-SMX DS twice daily for 3 days, or fosfomycin 3 g single dose.', 'Hydration, analgesia, alpha-blocker for retention; avoid indwelling urethral catheter if possible (suprapubic instead).'],
        definitive: ['Oral therapy for 2-4 weeks for prostatitis (fluoroquinolone or TMP-SMX), guided by culture.', 'Treat the cause: BPH, stones, catheter removal.', 'Avoid fluoroquinolones if local resistance >10% or other options exist.'],
        interventional: ['Transrectal or transperineal drainage of prostatic abscess', 'Suprapubic catheter for retention', 'Remove or replace infected catheters', 'Cystoscopy for recurrent infection']
      }
    },
    {
      id: 'hematuria', name: 'Gross Hematuria',
      definition: 'Visible blood in the urine. Painless gross hematuria suggests urothelial cancer until proven otherwise.',
      etiology: ['Bladder or upper tract urothelial cancer', 'Stones, infection, BPH', 'Glomerular disease (dysmorphic RBC, casts), anticoagulant effect (unmasks lesions)', 'Hemorrhagic cystitis (cyclophosphamide, radiation)'],
      riskFactors: ['Smoking (>30 pack-years), age >60', 'Occupational exposure to aromatic amines', 'Pelvic radiation, chronic catheter', 'Schistosomiasis'],
      pathophysiology: [
        { mechanism: 'Friable tumor vasculature bleeds into urine', sign: 'Painless gross hematuria' },
        { mechanism: 'Clots obstruct the outlet', sign: 'Clot retention with suprapubic pain' },
        { mechanism: 'Glomerular bleeding', sign: 'Tea-colored urine, RBC casts, proteinuria' }
      ],
      diagnostics: {
        criteria: ['AUA/SUFU 2020 microhematuria risk: high risk includes gross hematuria, age ≥60, >30 pack-years, >25 RBC/HPF; intermediate and low categories otherwise.', 'High-risk: cystoscopy and CT urography; intermediate: cystoscopy and renal ultrasound; low: repeat urinalysis.', 'Anticoagulation does not explain hematuria without evaluation.'],
        cutoffs: ['≥3 RBC/HPF on one properly collected specimen = microhematuria', 'Clot retention: three-way catheter with 24 Fr or larger', 'Hemoglobin falling or hemodynamic change: urgent urology', 'Bladder cancer 10-20% of gross hematuria'],
        goldStandard: 'Cystoscopy with CT urography.'
      },
      management: {
        acute: ['Large three-way catheter and manual irrigation to clear clots; continuous bladder irrigation.', 'Treat infection and correct coagulopathy; hold anticoagulants if needed.', 'Check hemoglobin and renal function; transfuse if unstable.'],
        definitive: ['Transurethral resection of bladder tumor for suspected cancer.', 'Hemorrhagic cystitis: hyperhydration, intravesical agents, hyperbaric oxygen.', 'Nephrology referral for glomerular causes.'],
        interventional: ['Cystoscopy with fulguration', 'Angioembolization for refractory bleeding', 'Formalin instillation or cystectomy for intractable hemorrhagic cystitis', 'Upper tract imaging and ureteroscopy']
      }
    },
    {
      id: 'injury', name: 'Bladder and Urethral Injury',
      definition: 'Traumatic injury of the bladder (intraperitoneal or extraperitoneal) or urethra, usually with pelvic fracture or straddle trauma.',
      etiology: ['Pelvic fracture (about 90% of bladder injuries)', 'Blunt lower abdominal trauma with a full bladder', 'Straddle injury, iatrogenic catheterization', 'Penetrating trauma'],
      riskFactors: ['Pelvic ring fracture', 'Full bladder at impact', 'Alcohol intoxication', 'Prior pelvic surgery or radiation'],
      pathophysiology: [
        { mechanism: 'Dome rupture into the peritoneal cavity', sign: 'Peritonitis, ascites, rising creatinine' },
        { mechanism: 'Extraperitoneal extravasation', sign: 'Suprapubic pain, swelling, hematuria' },
        { mechanism: 'Posterior urethral disruption', sign: 'Blood at the meatus, high-riding prostate, perineal hematoma, inability to void' }
      ],
      diagnostics: {
        criteria: ['Gross hematuria with pelvic fracture or inability to void: CT cystogram (retrograde filling >300 mL).', 'Urethral injury suspected: retrograde urethrogram before catheter.', 'Intraperitoneal bladder rupture shows contrast outlining bowel loops; extraperitoneal shows flame-shaped pelvic extravasation.'],
        cutoffs: ['Bladder filled to ≥300 mL for cystogram', 'Perineal hematoma or blood at meatus: no blind catheter', 'Intraperitoneal rupture: mandatory repair', 'Extraperitoneal rupture: catheter drainage 10-14 days'],
        goldStandard: 'CT cystography; retrograde urethrography.'
      },
      management: {
        acute: ['Trauma resuscitation, pelvic binder for pelvic fracture, transfusion, antibiotics.', 'Avoid blind catheter placement if urethral injury suspected.', 'Suprapubic catheter if urethral injury confirmed.'],
        definitive: ['Intraperitoneal bladder rupture: laparotomy and two-layer repair.', 'Extraperitoneal rupture: Foley catheter drainage for 10-14 days with cystogram before removal.', 'Delayed urethral reconstruction after 3 months for posterior urethral injury.'],
        interventional: ['Operative bladder repair', 'Suprapubic cystostomy', 'Primary endoscopic realignment in selected cases', 'Pelvic angioembolization for hemorrhage']
      }
    }
  ],
  differentials: {
    title: 'Urinary retention, dysuria and hematuria: lower urinary tract conditions and mimics',
    rows: [
      { condition: 'Acute urinary retention (BPH)', history: 'Hesitancy, nocturia, anticholinergic or opioid use, constipation', exam: 'Distended palpable bladder, smooth enlarged prostate', ecgLabs: 'PVR >300 mL; creatinine and K+ if obstructed', imagingFirstLine: 'Bladder scan and ultrasound', imagingGoldStandard: 'Catheter volume; urodynamics later', contraindications: 'Clamping the catheter; diuretics; anticholinergics; missing diuresis' },
      { condition: 'Acute bacterial prostatitis', history: 'Fever, perineal pain, dysuria, recent instrumentation', exam: 'Hot tender boggy prostate', ecgLabs: 'Pyuria, positive culture, high WBC; PSA falsely high', imagingFirstLine: 'Ultrasound if abscess suspected', imagingGoldStandard: 'Culture; CT or TRUS for abscess', contraindications: 'Prostatic massage; urethral catheter; short antibiotic courses; PSA testing' },
      { condition: 'Uncomplicated cystitis', history: 'Dysuria, frequency, no fever', exam: 'Suprapubic tenderness only', ecgLabs: 'Nitrite or leukocyte esterase positive', imagingFirstLine: 'None', imagingGoldStandard: 'Culture if recurrent', contraindications: 'Fluoroquinolones as first line; treating asymptomatic bacteriuria; nitrofurantoin if CrCl <30' },
      { condition: 'Bladder cancer / gross hematuria', history: 'Painless gross hematuria, smoking, age >60', exam: 'Often normal', ecgLabs: 'Urine cytology, no infection', imagingFirstLine: 'Renal ultrasound', imagingGoldStandard: 'Cystoscopy and CT urography', contraindications: 'Attributing hematuria to anticoagulants; delay in cystoscopy' },
      { condition: 'Bladder rupture / urethral injury', history: 'Pelvic fracture, straddle injury, full bladder at impact', exam: 'Suprapubic tenderness, perineal hematoma, blood at meatus, high-riding prostate', ecgLabs: 'Gross hematuria, rising creatinine (intraperitoneal)', imagingFirstLine: 'FAST, pelvic radiograph', imagingGoldStandard: 'CT cystogram; retrograde urethrogram', contraindications: 'Blind Foley placement; delaying repair of intraperitoneal rupture' },
      { condition: 'Cauda equina syndrome (neurogenic retention)', history: 'Back pain, bilateral sciatica, saddle numbness', exam: 'Reduced anal tone, saddle anesthesia', ecgLabs: 'Large PVR without obstruction on ultrasound', imagingFirstLine: 'Bladder scan', imagingGoldStandard: 'Emergency MRI lumbosacral spine', contraindications: 'Discharge as BPH; delaying MRI' },
      { condition: 'Acute scrotum mimics: testicular torsion, epididymitis, Fournier gangrene', history: 'Sudden severe scrotal pain, nausea, young male; pain and swelling with fever in diabetics', exam: 'High-riding testis, absent cremasteric reflex, crepitus', ecgLabs: 'Pyuria absent in torsion; urgent Doppler ultrasound', imagingFirstLine: 'Scrotal Doppler ultrasound', imagingGoldStandard: 'Surgical exploration', contraindications: 'Delay over 6 hours in torsion; antibiotics alone for torsion; no debridement for necrotizing fasciitis' }
    ]
  },
  pearls: [
    'Measure drained volume at catheterization: >1,000 mL raises risk of post-obstructive diuresis.',
    'Retention with back pain and saddle numbness is cauda equina until proven otherwise.',
    'Never massage the prostate in acute prostatitis.',
    'Blood at the meatus after trauma means urethrogram before a catheter.',
    'Painless gross hematuria needs cystoscopy even if the patient takes anticoagulants.',
    'Treat asymptomatic bacteriuria only in pregnancy or before urologic procedures.',
    'PSA is unreliable during prostatitis, retention and catheterization.',
    'A scrotal Doppler within hours saves a torsed testis (salvage best <6 hours).'
  ],
  pitfalls: [
    { trap: 'Placing a Foley blindly after pelvic trauma', why: 'Converts partial to complete urethral disruption', fix: 'Retrograde urethrogram first; suprapubic catheter if needed.' },
    { trap: 'Discharging a retention patient who has not been monitored for diuresis', why: 'Hypovolemia and electrolyte loss', fix: 'Observe urine output for several hours after drainage.' },
    { trap: 'Short antibiotic course for prostatitis', why: 'Poor prostatic penetration and relapse', fix: 'Treat for 2-4 weeks with penetrating agents.' },
    { trap: 'Attributing hematuria to anticoagulants', why: 'Malignancy is found in many patients', fix: 'Evaluate all gross hematuria.' },
    { trap: 'Treating a catheter urine culture without symptoms', why: 'Colonization is common', fix: 'Treat only with symptoms or sepsis.' },
    { trap: 'Missing torsion as epididymitis', why: 'Testis loss within 6 hours', fix: 'Doppler and urology immediately for acute severe pain.' }
  ],
  cases: bladderCases,
  references: [
    { title: 'AUA Guideline: Management of Non-Neurogenic Male LUTS/BPH', source: 'AUA', kind: 'Guideline', url: pubmed('AUA guideline management of benign prostatic hyperplasia lower urinary tract symptoms 2021') },
    { title: 'AUA/SUFU Guideline: Microhematuria (2020)', source: 'AUA/SUFU', kind: 'Guideline', url: pubmed('Diagnosis Evaluation and Follow-Up of Asymptomatic Microhematuria in Adults AUA SUFU guideline') },
    { title: 'IDSA/ESCMID guideline for acute uncomplicated cystitis and pyelonephritis in women', source: 'IDSA', kind: 'Guideline', url: pubmed('International clinical practice guidelines for the treatment of acute uncomplicated cystitis and pyelonephritis in women') },
    { title: 'EAU Guidelines on Urological Infections', source: 'EAU', kind: 'Guideline', url: pubmed('EAU Guidelines on Urological Infections') },
    { title: 'EAU Guidelines on Urological Trauma', source: 'EAU', kind: 'Guideline', url: pubmed('EAU Guidelines on Urological Trauma') },
    { title: 'AUA Urotrauma Guideline', source: 'AUA', kind: 'Guideline', url: pubmed('AUA Urotrauma Guideline') },
    { title: 'Acute urinary retention in men', source: 'UpToDate', kind: 'UpToDate', url: uptodate('acute urinary retention in men') },
    { title: 'Acute prostatitis: clinical manifestations and diagnosis', source: 'UpToDate', kind: 'UpToDate', url: uptodate('acute and chronic prostatitis in adults') },
    { title: 'Evaluation of gross hematuria in adults', source: 'UpToDate', kind: 'UpToDate', url: uptodate('evaluation of gross hematuria in adults') },
    { title: 'Bladder and urethral injury in adults', source: 'UpToDate', kind: 'UpToDate', url: uptodate('urethral and bladder injuries evaluation') }
  ]
}
