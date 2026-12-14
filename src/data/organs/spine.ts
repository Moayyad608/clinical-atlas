import type { OrganClinicalModule } from '../../types/clinical'
import { spineCases } from './cases/spineCases'

const uptodate = (q: string) => `https://www.uptodate.com/contents/search?search=${encodeURIComponent(q)}`
const pubmed = (q: string) => `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(q)}`

export const spine: OrganClinicalModule = {
  id: 'spine',
  name: 'Spinal Cord',
  system: 'neuro',
  presentation: 'Acute back pain with weakness, sensory level or sphincter dysfunction: cauda equina and cord compression, epidural abscess, traumatic cord injury and acute myelopathies.',
  bedside: {
    steps: [
      { phase: 'Stabilize', title: 'ABC, immobilization and neurogenic shock', items: [
        'Suspected trauma: manual in-line stabilization, cervical collar, log-roll; protect the airway (cervical injury above C5 threatens diaphragmatic function).',
        'Hypotension with bradycardia and warm extremities after cord injury is neurogenic shock; exclude hemorrhage first.',
        'Document a baseline neurological exam (ASIA) and time of onset before any intervention.',
        'Red flags: saddle anesthesia, urinary retention, bilateral leg weakness, fever with back pain, cancer history with new back pain, progressive weakness over hours.'] },
      { phase: 'History', title: 'Onset, pain and risk factors', items: [
        'Acute severe back pain with radiation, bilateral sciatica and new retention or overflow incontinence: cauda equina.',
        'Known cancer (breast, lung, prostate, myeloma, lymphoma) with progressive pain worse at night or lying flat: metastatic epidural compression.',
        'Fever, IV drug use, diabetes, recent spinal procedure or bacteremia: epidural abscess or vertebral osteomyelitis.',
        'Sudden severe pain with bilateral weakness and loss of pain and temperature below a level: anterior spinal artery infarct or dissection.',
        'Preceding viral illness or vaccination with ascending numbness: transverse myelitis or Guillain-Barre syndrome.'] },
      { phase: 'Examine', title: 'Neurological localization', items: [
        'Motor power (MRC), tone, reflexes, plantar responses, sensory level (pinprick, vibration), perianal sensation, anal tone, bulbocavernosus reflex.',
        'Upper motor neuron signs (spasticity, hyperreflexia, Babinski) below the lesion; lower motor neuron signs (flaccid, areflexic) at the level or in cauda equina.',
        'Spinal tenderness to percussion, deformity, bladder distension, priapism.',
        'Syndromes: central cord (arms worse than legs), Brown-Sequard (ipsilateral weakness and proprioception loss, contralateral pain and temperature loss), anterior cord (motor and pain loss, dorsal columns spared).'] },
      { phase: 'Test', title: 'Initial tests', items: [
        'Emergency MRI of the whole spine with and without gadolinium for non-traumatic deficits; CT for traumatic fractures.',
        'Bladder scan for retention (PVR >200 mL); CBC, CRP and ESR, blood cultures if fever, glucose, B12, creatinine.',
        'Lumbar puncture for myelitis after imaging; AQP4 and MOG antibodies.',
        'For Guillain-Barre: LP (albuminocytologic dissociation), nerve conduction studies, forced vital capacity.'] }
    ],
    nextBestStep: [
      { when: 'Back pain with saddle anesthesia, urinary retention or bilateral leg weakness', action: 'Suspected cauda equina: emergency MRI lumbosacral spine and urgent neurosurgical decompression (within 24-48 hours; earlier before retention develops).', urgent: true },
      { when: 'Cancer history with back pain and any neurological deficit', action: 'Metastatic cord compression: dexamethasone 10 mg IV then 16 mg/day, MRI whole spine within 24 hours, and radiation oncology or surgery decision.', urgent: true },
      { when: 'Fever, back pain and neurological deficit or risk factors', action: 'Spinal epidural abscess: urgent MRI, blood cultures, empiric vancomycin plus a broad gram-negative agent, and surgical decompression.', urgent: true },
      { when: 'Trauma with hypotension and bradycardia', action: 'Neurogenic shock: maintain MAP ≥85 mmHg for 5-7 days after volume resuscitation, vasopressors, immobilize, CT and MRI.', urgent: true },
      { when: 'Ascending symmetric weakness with areflexia', action: 'Guillain-Barre syndrome: monitor FVC, IVIG 0.4 g/kg/day for 5 days or plasma exchange, and intubate if FVC <20 mL/kg.' },
      { when: 'Sensory level, mild weakness and MRI T2 lesion without compression', action: 'Acute myelitis: LP, antibody testing, methylprednisolone 1 g IV daily for 3-5 days; plasma exchange if refractory.' }
    ]
  },
  pathologies: [
    {
      id: 'cauda-equina', name: 'Cauda Equina Syndrome',
      definition: 'Compression of the lumbosacral nerve roots below the conus (L2 downward) causing bladder, bowel and sexual dysfunction with saddle anesthesia and bilateral radiculopathy.',
      etiology: ['Massive central lumbar disc herniation (L4-L5, L5-S1)', 'Epidural hematoma, tumor, abscess', 'Spinal stenosis, fracture', 'Iatrogenic after spinal surgery or anesthesia'],
      riskFactors: ['Prior disc disease', 'Anticoagulation (hematoma)', 'Malignancy, infection', 'Trauma'],
      pathophysiology: [
        { mechanism: 'Compression of sacral roots S2-S4', sign: 'Saddle anesthesia, reduced anal tone, urinary retention (late: incontinence), constipation' },
        { mechanism: 'Compression of lumbar roots', sign: 'Bilateral sciatica, leg weakness, absent ankle reflexes' },
        { mechanism: 'Bladder denervation', sign: 'Painless retention with overflow' }
      ],
      diagnostics: {
        criteria: ['Clinical triad of saddle anesthesia, sphincter dysfunction and bilateral radicular pain; CES-I (incomplete, with altered sensation and reduced urinary sensation) versus CES-R (retention, worse prognosis).', 'Emergency MRI lumbosacral spine; CT myelogram if MRI is contraindicated.', 'PVR >200 mL with absent urge is a strong predictor.'],
        cutoffs: ['Decompression within 24-48 hours of onset improves outcomes; do not wait for retention', 'PVR >200 mL supports retention', 'Anal tone reduced in about 60-80% at presentation', 'MRI sensitivity >90%'],
        goldStandard: 'Emergency MRI of the lumbosacral spine.'
      },
      management: {
        acute: ['Urgent neurosurgery consultation; keep NPO; bladder catheter if retention; analgesia.', 'Correct coagulopathy for epidural hematoma.', 'Document a baseline exam including perianal sensation and anal tone.'],
        definitive: ['Surgical decompression (laminectomy and discectomy) as soon as feasible, ideally within 24-48 hours.', 'Rehabilitation, bladder and bowel care, sexual function counselling.', 'Treat infection or tumor accordingly.'],
        interventional: ['Emergency microdiscectomy or decompressive laminectomy', 'Epidural hematoma evacuation', 'Intermittent self-catheterization post-operatively', 'Radiotherapy for metastatic cause']
      }
    },
    {
      id: 'compression', name: 'Metastatic Cord Compression and Spinal Epidural Abscess',
      definition: 'Compression of the thecal sac or cord by tumor (metastatic epidural spinal cord compression, MESCC) or infection (spinal epidural abscess, SEA). Both need MRI and treatment within hours.',
      etiology: ['MESCC: breast, lung, prostate, myeloma, lymphoma, renal cancer', 'SEA: Staphylococcus aureus (about 2/3), streptococci, gram-negative rods; hematogenous or post-procedural', 'Vertebral osteomyelitis and discitis'],
      riskFactors: ['Known malignancy with vertebral metastasis', 'IV drug use, diabetes, immunosuppression', 'Recent spinal procedure, catheter or bacteremia', 'Alcohol use disorder, chronic kidney disease'],
      pathophysiology: [
        { mechanism: 'Mass effect and venous congestion compromise cord blood flow', sign: 'Progressive weakness, sensory level, hyperreflexia, bladder dysfunction' },
        { mechanism: 'Tumor invasion or infection of the vertebra', sign: 'Focal midline spinal pain and tenderness, worse recumbent (MESCC)' },
        { mechanism: 'Infection and sepsis', sign: 'Fever (not always), raised ESR and CRP, bacteremia' }
      ],
      diagnostics: {
        criteria: ['MESCC: MRI of the whole spine within 24 hours of suspicion (multiple levels in 20-30%); SINS scoring for instability.', 'SEA: classic triad (back pain, fever, neurological deficit) in only 10-15%; ESR >20 mm/h in >90%; MRI with gadolinium; blood cultures positive in about 60%.', 'Neurological status at treatment predicts outcome: ambulatory patients stay ambulatory.'],
        cutoffs: ['Radiotherapy within 24 hours of diagnosis for MESCC', 'SEA decompression within 24 hours of deficit', 'Dexamethasone 10 mg IV then 16 mg/day in divided doses (MESCC with deficit)', 'ESR/CRP: screen before MRI in suspected infection'],
        goldStandard: 'MRI of the whole spine with gadolinium.'
      },
      management: {
        acute: ['MESCC: dexamethasone, analgesia, strict bed rest until stability assessed, urgent oncology and neurosurgery.', 'SEA: blood cultures, then empiric vancomycin plus ceftriaxone or cefepime (or meropenem), avoid delaying antibiotics for biopsy unless stable and neurologically intact.', 'Hold anticoagulants; bladder care.'],
        definitive: ['MESCC: radiotherapy (single or multiple fractions) or decompressive surgery plus radiotherapy for single-level compression in patients with good prognosis (Patchell).', 'SEA: 6-8 weeks of IV antibiotics guided by cultures with surgical decompression for deficits.', 'Treat the primary cancer or source.'],
        interventional: ['Decompressive laminectomy with stabilization', 'CT-guided aspiration or biopsy for culture', 'Stereotactic body radiotherapy for selected tumors', 'Spinal stabilization (cement augmentation, fixation)']
      }
    },
    {
      id: 'trauma', name: 'Traumatic Spinal Cord Injury and Neurogenic Shock',
      definition: 'Primary mechanical cord injury followed by secondary ischemia and inflammation. Cervical and high thoracic lesions cause neurogenic shock from loss of sympathetic tone.',
      etiology: ['Motor vehicle collisions, falls, sports', 'Penetrating trauma', 'Hyperextension in spondylosis (central cord syndrome)'],
      riskFactors: ['Young males, older adults with falls', 'Cervical stenosis, ankylosing spondylitis', 'Alcohol, high-risk sports', 'Osteoporosis'],
      pathophysiology: [
        { mechanism: 'Loss of descending sympathetic outflow above T6', sign: 'Hypotension, bradycardia, warm dry skin (neurogenic shock), priapism' },
        { mechanism: 'Spinal shock (transient areflexia)', sign: 'Flaccid paralysis and absent bulbocavernosus reflex for hours to weeks' },
        { mechanism: 'Hyperextension of a stenotic cervical spine', sign: 'Central cord syndrome: arms weaker than legs, bladder dysfunction' },
        { mechanism: 'Noxious stimulus below T6 after spinal shock', sign: 'Autonomic dysreflexia: severe hypertension, headache, bradycardia' }
      ],
      diagnostics: {
        criteria: ['ASIA impairment scale: A complete, B sensory incomplete, C motor incomplete (<half key muscles ≥3), D motor incomplete (≥half ≥3), E normal.', 'NEXUS or Canadian C-spine rule; CT cervical spine for high-risk patients; MRI for cord injury and ligament injury.', 'Neurogenic shock vs hemorrhagic shock: bradycardia and warm extremities favor neurogenic.'],
        cutoffs: ['MAP goal ≥85 mmHg for 5-7 days after cord injury', 'Early decompression within 24 hours reasonable (STASCIS) for cervical injury', 'Methylprednisolone not recommended', 'Autonomic dysreflexia: SBP rise ≥20-40 mmHg above baseline'],
        goldStandard: 'CT for bone injury and MRI for cord and ligaments.'
      },
      management: {
        acute: ['Immobilization, airway and ventilation assessment (vital capacity), avoid hypoxia.', 'Fluids to euvolemia then norepinephrine to MAP ≥85 mmHg; atropine for symptomatic bradycardia.', 'Urinary catheter, DVT prophylaxis (LMWH after bleeding risk is acceptable), pressure injury care.'],
        definitive: ['Surgical decompression and stabilization within 24 hours when feasible.', 'Autonomic dysreflexia: sit upright, loosen clothing, find and remove the trigger (bladder, bowel), nifedipine or nitrate if SBP persists >150.', 'Rehabilitation and bowel and bladder programs.'],
        interventional: ['Anterior or posterior decompression and fusion', 'Halo or traction for cervical dislocation', 'Tracheostomy or phrenic pacing in high cervical injury', 'Intrathecal baclofen for spasticity']
      }
    },
    {
      id: 'myelopathy', name: 'Acute Myelopathies (Anterior Spinal Artery Infarct, Myelitis, Guillain-Barre mimic)',
      definition: 'Non-compressive causes of acute cord dysfunction: ischemia (anterior spinal artery), inflammatory (transverse myelitis, NMOSD), vascular malformation, B12 deficiency. Guillain-Barre syndrome mimics a cord lesion.',
      etiology: ['Anterior spinal artery infarct: aortic surgery, aortic dissection, hypotension, embolism', 'Transverse myelitis: post-infectious, MS, NMOSD (AQP4), MOG antibody disease, lupus', 'Dural arteriovenous fistula, B12 deficiency, HIV, syphilis'],
      riskFactors: ['Aortic surgery or dissection', 'Autoimmune disease', 'Recent infection or vaccination', 'Hypotension'],
      pathophysiology: [
        { mechanism: 'Ischemia of the anterior two-thirds of the cord', sign: 'Sudden bilateral weakness and loss of pain and temperature, preserved proprioception and vibration' },
        { mechanism: 'Immune-mediated demyelination', sign: 'Sensory level, bilateral weakness, bladder dysfunction over hours to days' },
        { mechanism: 'Peripheral demyelination (Guillain-Barre)', sign: 'Ascending symmetric weakness with areflexia and no sensory level' }
      ],
      diagnostics: {
        criteria: ['MRI T2 hyperintense cord lesion (longitudinally extensive over ≥3 segments suggests NMOSD or ischemia); owl-eyes sign in anterior spinal artery infarct.', 'CSF: pleocytosis and oligoclonal bands in myelitis; albuminocytologic dissociation in Guillain-Barre.', 'Serum AQP4 and MOG IgG, B12, HIV, syphilis, ANA.'],
        cutoffs: ['Forced vital capacity <20 mL/kg or negative inspiratory force worse than -30 cmH2O: intubate (Guillain-Barre)', 'Longitudinally extensive lesion ≥3 vertebral segments: NMOSD or ischemia', 'Methylprednisolone 1 g IV daily for 3-5 days', 'IVIG 0.4 g/kg daily for 5 days'],
        goldStandard: 'MRI spine and brain with contrast, plus CSF and serum antibody testing.'
      },
      management: {
        acute: ['Anterior spinal artery infarct: raise MAP, treat the cause (aortic dissection, hypotension), consider CSF drainage after aortic surgery.', 'Myelitis: IV methylprednisolone 1 g daily for 3-5 days; plasma exchange for severe or refractory attacks; avoid glatiramer in NMOSD.', 'Guillain-Barre: IVIG or plasma exchange; monitor FVC every 4-6 hours and autonomic instability.'],
        definitive: ['NMOSD: rituximab, inebilizumab, satralizumab or eculizumab.', 'Multiple sclerosis disease-modifying therapy if indicated.', 'Rehabilitation and complication prevention (VTE, pressure injury, bladder).'],
        interventional: ['Plasma exchange', 'Intubation and ventilation for respiratory failure', 'Surgery or embolization for dural arteriovenous fistula', 'Lumbar CSF drainage in spinal cord ischemia after aortic surgery']
      }
    }
  ],
  differentials: {
    title: 'Acute weakness, sensory level and sphincter dysfunction: cord, root and mimic causes',
    rows: [
      { condition: 'Cauda equina syndrome', history: 'Severe back pain, bilateral sciatica, saddle numbness, urinary retention', exam: 'Saddle anesthesia, reduced anal tone, areflexia in legs', ecgLabs: 'PVR >200 mL; normal bloods unless infection', imagingFirstLine: 'Bladder scan', imagingGoldStandard: 'Emergency MRI lumbosacral spine', contraindications: 'Discharging as sciatica; delaying MRI to the next day; NSAIDs alone' },
      { condition: 'Metastatic epidural cord compression', history: 'Cancer, night pain, progressive weakness', exam: 'Spinal tenderness, UMN signs, sensory level', ecgLabs: 'Hypercalcemia, anemia, high PSA or ALP', imagingFirstLine: 'Plain radiograph (limited)', imagingGoldStandard: 'MRI whole spine', contraindications: 'Delaying steroids and MRI; early mobilization before stability review' },
      { condition: 'Spinal epidural abscess', history: 'Fever, back pain, IV drug use, diabetes, recent procedure', exam: 'Focal tenderness, fever, deficit later', ecgLabs: 'ESR >20, CRP high, WBC raised, blood cultures positive', imagingFirstLine: 'MRI with gadolinium', imagingGoldStandard: 'MRI and culture', contraindications: 'Delaying imaging; antibiotics without cultures when avoidable; steroids; LP at the level of abscess' },
      { condition: 'Traumatic cord injury', history: 'Trauma mechanism, neck pain', exam: 'Motor and sensory level, bradycardia, priapism', ecgLabs: 'Hypotension with bradycardia', imagingFirstLine: 'CT spine', imagingGoldStandard: 'MRI spine', contraindications: 'Excess fluids for neurogenic shock; methylprednisolone; log-rolling without immobilization' },
      { condition: 'Anterior spinal artery infarct', history: 'Sudden pain and bilateral weakness, aortic surgery or dissection', exam: 'Loss of pain and temperature, preserved vibration', ecgLabs: 'Hypotension, aortic imaging abnormalities', imagingFirstLine: 'MRI spine and CT angiography of the aorta', imagingGoldStandard: 'MRI DWI (owl-eyes)', contraindications: 'Hypotension; thrombolysis if dissection; delaying aortic imaging' },
      { condition: 'Transverse myelitis / NMOSD', history: 'Recent infection, autoimmune disease, visual symptoms', exam: 'Sensory level, bilateral weakness, bladder dysfunction', ecgLabs: 'CSF pleocytosis, AQP4 or MOG IgG', imagingFirstLine: 'MRI spine and brain', imagingGoldStandard: 'MRI plus CSF and antibodies', contraindications: 'Interferon beta in NMOSD; delaying steroids; LP before imaging if mass possible' },
      { condition: 'Guillain-Barre syndrome and other mimics', history: 'Ascending numbness and weakness after infection', exam: 'Symmetric weakness, areflexia, no sensory level, autonomic instability', ecgLabs: 'CSF albuminocytologic dissociation', imagingFirstLine: 'MRI spine to exclude compression', imagingGoldStandard: 'Nerve conduction studies and CSF', contraindications: 'Steroids; discharge with FVC <20 mL/kg; succinylcholine (hyperkalemia)' }
    ]
  },
  pearls: [
    'Urinary retention with back pain and saddle numbness is a surgical emergency; do not wait for incontinence.',
    'MRI the whole spine in cord compression: skip lesions occur in 20-30%.',
    'Spinal epidural abscess presents with the full triad in only 10-15%.',
    'ESR is raised in over 90% of spinal epidural abscesses.',
    'Neurogenic shock is bradycardic and warm; hemorrhagic shock is tachycardic and cold.',
    'Methylprednisolone for acute cord injury is no longer standard of care.',
    'Autonomic dysreflexia is a hypertensive emergency in injuries at or above T6: sit up and empty the bladder.',
    'In Guillain-Barre, the forced vital capacity drives the decision to intubate, not oxygen saturation.'
  ],
  pitfalls: [
    { trap: 'Diagnosing sciatica in a patient with bilateral symptoms and retention', why: 'Cauda equina syndrome outcome depends on time to decompression', fix: 'Check saddle sensation and anal tone; emergency MRI.' },
    { trap: 'Starting broad antibiotics before cultures in stable SEA with no deficit', why: 'Cultures and aspiration guide therapy', fix: 'Obtain blood cultures and consider aspiration; treat urgently if septic or deficit.' },
    { trap: 'Giving large fluid boluses for neurogenic shock', why: 'Pulmonary edema and no benefit', fix: 'Volume to euvolemia then vasopressors for MAP ≥85.' },
    { trap: 'Delaying MRI for lumbar puncture in suspected myelitis', why: 'LP in compression can worsen deficit', fix: 'Image first.' },
    { trap: 'Using succinylcholine in prolonged paralysis', why: 'Hyperkalemic cardiac arrest from denervation', fix: 'Use rocuronium.' },
    { trap: 'Treating suspected NMOSD with interferon beta', why: 'Can worsen NMOSD', fix: 'Check AQP4 antibody first.' }
  ],
  cases: spineCases,
  references: [
    { title: 'Cauda equina syndrome: GIRFT national suspected cauda equina syndrome pathway', source: 'GIRFT', kind: 'Guideline', url: pubmed('cauda equina syndrome national pathway GIRFT') },
    { title: 'NICE Guideline NG234: Spinal metastases and metastatic spinal cord compression', source: 'NICE', kind: 'Guideline', url: pubmed('NICE guideline spinal metastases and metastatic spinal cord compression') },
    { title: 'Direct decompressive surgical resection in the treatment of spinal cord compression caused by metastatic cancer (Patchell)', source: 'PubMed search', kind: 'PubMed', url: pubmed('Patchell direct decompressive surgical resection spinal cord compression metastatic cancer randomised trial') },
    { title: 'Management of pyogenic vertebral osteomyelitis and spinal epidural abscess (IDSA)', source: 'IDSA', kind: 'Guideline', url: pubmed('IDSA clinical practice guidelines native vertebral osteomyelitis in adults 2015') },
    { title: 'Guidelines for the management of acute cervical spine and spinal cord injuries (AANS/CNS)', source: 'AANS/CNS', kind: 'Guideline', url: pubmed('Guidelines for the management of acute cervical spine and spinal cord injuries 2013 update') },
    { title: 'Early versus late decompression for acute spinal cord injury (STASCIS)', source: 'PubMed search', kind: 'PubMed', url: pubmed('STASCIS surgical timing in acute spinal cord injury study') },
    { title: 'Guillain-Barre syndrome: EAN/PNS guideline', source: 'EAN/PNS', kind: 'Guideline', url: pubmed('European Academy of Neurology Peripheral Nerve Society guideline on diagnosis and treatment of Guillain-Barre syndrome') },
    { title: 'Back pain with neurologic deficit: cauda equina syndrome', source: 'UpToDate', kind: 'UpToDate', url: uptodate('cauda equina syndrome') },
    { title: 'Epidural spinal cord compression from malignancy', source: 'UpToDate', kind: 'UpToDate', url: uptodate('clinical features and diagnosis of neoplastic epidural spinal cord compression') },
    { title: 'Spinal epidural abscess', source: 'UpToDate', kind: 'UpToDate', url: uptodate('spinal epidural abscess') },
    { title: 'Acute traumatic spinal cord injury', source: 'UpToDate', kind: 'UpToDate', url: uptodate('acute traumatic spinal cord injury') },
    { title: 'Transverse myelitis', source: 'UpToDate', kind: 'UpToDate', url: uptodate('transverse myelitis diagnosis and treatment') }
  ]
}
