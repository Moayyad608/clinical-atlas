import type { SimCase } from '../../../types/clinical'
import { ST, o } from './helpers'

export const headneckCases: SimCase[] = [
{
  id: 'adult-epiglottitis',
  title: 'Severe sore throat, drooling and a muffled voice',
  targetDifferential: 'Adult epiglottitis vs. peritonsillar abscess vs. angioedema vs. deep neck infection vs. viral pharyngitis',
  vignette: 'A 46-year-old man with diabetes has had 18 hours of severe sore throat, fever and trouble swallowing. He is leaning forward, drooling, and his voice sounds muffled. Triage asks to send him for a CT of the neck.',
  vitals: [{ label: 'Temp', value: '39.0 C' }, { label: 'HR', value: '116/min' }, { label: 'RR', value: '26/min' }, { label: 'SpO2', value: '94% RA' }, { label: 'Posture', value: 'Tripod, drooling' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'He has soft inspiratory stridor and cannot lie flat. The oropharynx looks only mildly red.', prompt: 'What is the best immediate action?',
      options: [
        o('Send him supine to CT neck immediately', false, 'Supine positioning and transport without an airway plan risk complete obstruction.'),
        o("Keep upright, oxygen, airway team, no throat instruments", true, 'In full: Keep him upright, give oxygen, activate the difficult airway team (anesthesia and ENT), prepare awake fiberoptic intubation and a surgical airway, and withhold throat instrumentation. Correct. Protecting the airway comes first; throat instrumentation can trigger complete obstruction.'),
        o('Examine the throat with a tongue depressor to see the epiglottis', false, 'Instrumentation can trigger laryngospasm and obstruction.'),
        o('Sedate him with lorazepam for anxiety', false, 'Sedation removes airway tone and respiratory drive.')
      ], teaching: 'Drooling plus tripod posture plus muffled voice equals airway emergency.' },
    { stage: ST.hx, reveal: 'The airway team is on its way. He is on high-flow oxygen.', prompt: 'Which assessment adds the most value?',
      options: [
        o('Ask a long list of questions and examine at length', false, 'Keep the examination focused and non-invasive.'),
        o("Focused history and observation without touching throat", true, 'In full: Focused history (onset speed, voice change, dental infection, ACE inhibitor use, allergen exposure), observe for stridor and neck swelling, and check for trismus and floor-of-mouth swelling without touching the throat. Correct. These features distinguish epiglottitis, angioedema, Ludwig angina and abscess.'),
        o('Ask about his family history', false, 'Not helpful.'),
        o('Lay him flat to examine his neck', false, 'Dangerous.')
      ], teaching: 'Look, but do not provoke.' },
    { stage: ST.test, reveal: 'No ACE inhibitor use and no rash. Mouth floor is soft; there is no trismus.', prompt: 'What is the best next step?',
      options: [
        o('Lateral neck radiograph in the radiology suite', false, 'Radiology transport is unsafe without an airway plan.'),
        o("Laryngoscopy in theatre with airway team ready", true, 'In full: Flexible laryngoscopy in the operating room with airway team ready; blood cultures and labs once secured; CT neck only if the airway is safe and an abscess is suspected. Correct. Laryngoscopy shows a swollen cherry-red epiglottis; intubation proceeds in a controlled setting.'),
        o('Throat swab', false, 'Provokes obstruction and does not help.'),
        o('Bronchoscopy under local anesthesia on the ward', false, 'Not a safe setting.')
      ], teaching: 'Diagnose and secure the airway in the operating room.' },
    { stage: ST.mgmt, reveal: 'He is intubated awake with fiberoptic guidance. The epiglottis is edematous and cherry-red.', prompt: 'Which plan is correct?',
      options: [
        o('Extubate immediately and use oral antibiotics', false, 'Edema persists for days.'),
        o("ICU, IV antibiotics, dexamethasone, planned extubation", true, 'In full: ICU admission, IV ceftriaxone 2 g plus vancomycin (and clindamycin if toxin concerns), dexamethasone 10 mg IV, blood cultures, extubate when the airway leak returns and laryngoscopy shows resolution, and screen for diabetes control and abscess. Correct. This covers pathogens including MRSA and manages the airway until edema resolves.'),
        o('Start oral amoxicillin and discharge', false, 'Unsafe.'),
        o('Steroids alone', false, 'Antibiotics are essential.')
      ], teaching: 'Contraindication check: no throat swabs, no supine transfer, no discharge.' }
  ],
  debrief: {
    diagnosis: 'Adult epiglottitis (supraglottitis) with impending airway obstruction.',
    pivots: ['Drooling, tripod posture and stridor mandated an airway-first approach.', 'Throat instrumentation was avoided.', 'Laryngoscopy in the operating room confirmed the diagnosis while securing the airway.', 'IV antibiotics and steroids were given in the ICU.'],
    mimicsExcluded: ['Peritonsillar abscess: no trismus or uvular deviation.', 'Angioedema: fever and no ACE inhibitor.', 'Ludwig angina: soft floor of mouth.', 'Viral pharyngitis: stridor and drooling absent in viral disease.'],
    takeaways: ['Airway first, imaging later.', 'No tongue depressor.', 'Awake fiberoptic intubation.', 'Cover MRSA and H. influenzae.']
  }
},
{
  id: 'angle-closure',
  title: 'Painful red eye with halos and vomiting at night',
  targetDifferential: 'Acute angle-closure glaucoma vs. anterior uveitis vs. keratitis vs. migraine vs. subarachnoid hemorrhage',
  vignette: 'A 62-year-old woman who needed her eyes dilated yesterday now has a severe right eye ache with a headache, blurred vision, halos around lights and vomiting. She went to the emergency department after waking at night.',
  vitals: [{ label: 'HR', value: '58/min' }, { label: 'BP', value: '152/90 mmHg' }, { label: 'Visual acuity', value: 'Right 6/60, left 6/6' }, { label: 'IOP', value: 'Right 58 mmHg' }, { label: 'Pupil', value: 'Right mid-dilated, fixed' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'The right eye is red with a hazy cornea and a fixed mid-dilated pupil. The globe feels firm. A medical student suggests dilating the pupil to see the retina.', prompt: 'What is the best immediate action?',
      options: [
        o('Dilate the pupil with tropicamide to examine the retina', false, 'Mydriatics can worsen angle closure.'),
        o("Urgent eye review, lower pressure, avoid dilating drops", true, 'In full: Recognize acute angle closure: urgent ophthalmology, measure IOP, give acetazolamide 500 mg IV, topical timolol 0.5%, apraclonidine or brimonidine, analgesia and an antiemetic, and avoid dilating drops. Correct. Lowering IOP preserves vision; acetazolamide and topical agents act within an hour.'),
        o('Give sumatriptan for migraine', false, 'Triptans do not treat angle closure and may delay care.'),
        o('Send her home with analgesia and review in a week', false, 'Blindness can occur within hours.')
      ], teaching: 'Severe eye pain with halos and a mid-dilated pupil is angle closure.' },
    { stage: ST.hx, reveal: 'IOP lowering therapy has started. She feels less nauseated.', prompt: 'Which assessment adds the most?',
      options: [
        o('Ask only about her hobbies', false, 'Not helpful.'),
        o("Trigger drugs, history, fields, disc, other eye", true, 'In full: Check precipitating drugs (mydriatics, anticholinergics, decongestants), dim-light onset, family history, prior hyperopia, visual field and optic disc, and examine the other eye for narrow angles. Correct. The other eye is at risk and needs prophylactic treatment.'),
        o('Ignore the other eye', false, 'The fellow eye needs iridotomy.'),
        o('Palpate the globe vigorously', false, 'Can worsen the pressure.')
      ], teaching: 'Treat the fellow eye prophylactically.' },
    { stage: ST.test, reveal: 'IOP remains 40 mmHg after one hour. The cornea is hazy and the anterior chamber is shallow.', prompt: 'What is the best next step?',
      options: [
        o('CT head only', false, 'Not the cause.'),
        o("Gonioscopy, pilocarpine once pressure falls, plan iridotomy", true, 'In full: Slit-lamp exam with gonioscopy (or anterior segment OCT) after the cornea clears, add pilocarpine 2% once IOP falls below about 40, consider IV mannitol, and arrange laser peripheral iridotomy. Correct. Pilocarpine opens the angle once ischemia of the iris sphincter is relieved; mannitol lowers IOP if refractory.'),
        o('Apply a steroid drop and observe', false, 'Does not break the attack.'),
        o('Dilate to look at the optic disc', false, 'Dilation worsens angle closure.')
      ], teaching: 'IOP must fall; definitive therapy is laser iridotomy.' },
    { stage: ST.mgmt, reveal: 'After mannitol and pilocarpine, IOP is 24 mmHg and the cornea is clearing.', prompt: 'Which plan is correct?',
      options: [
        o('Discharge without further treatment', false, 'Recurrence is likely.'),
        o("Laser iridotomy in both eyes and follow-up", true, 'In full: Laser peripheral iridotomy of the affected eye within 24-48 hours and prophylactic iridotomy of the fellow eye, topical anti-inflammatory therapy, avoid mydriatic and anticholinergic drugs, and ophthalmology follow-up. Correct. Iridotomy creates a permanent bypass and prevents recurrence; the fellow eye shares the anatomy.'),
        o('Long-term acetazolamide only', false, 'Not definitive.'),
        o('Mydriatic drops to relieve spasm', false, 'Contraindicated.')
      ], teaching: 'Contraindication check: no mydriatics, no delay in iridotomy.' }
  ],
  debrief: {
    diagnosis: 'Acute primary angle-closure glaucoma of the right eye after pupil dilation.',
    pivots: ['A mid-dilated fixed pupil, halos and vomiting indicated angle closure.', 'Dilating drops were avoided.', 'IOP lowering with systemic and topical agents preceded laser.', 'Prophylactic fellow-eye iridotomy prevents the second attack.'],
    mimicsExcluded: ['Anterior uveitis: pupil small, IOP low.', 'Keratitis: no fluorescein defect.', 'Migraine: reduced acuity and firm globe.', 'SAH: eye signs and IOP raised.'],
    takeaways: ['IOP >21; often 40-70.', 'Acetazolamide, timolol, brimonidine, pilocarpine.', 'Laser iridotomy in both eyes.', 'No mydriatics or anticholinergics.']
  }
},
{
  id: 'gca-vision-loss',
  title: 'Sudden loss of vision with jaw pain and headache',
  targetDifferential: 'Giant cell arteritis with arteritic AION vs. central retinal artery occlusion vs. retinal detachment vs. optic neuritis vs. migraine',
  vignette: 'A 74-year-old woman has had 3 weeks of new temporal headache, scalp tenderness and jaw pain on chewing, with fatigue and shoulder stiffness. This morning she lost vision in her left eye.',
  vitals: [{ label: 'Temp', value: '37.8 C' }, { label: 'BP', value: '138/78 mmHg' }, { label: 'ESR', value: '96 mm/h' }, { label: 'CRP', value: '112 mg/L' }, { label: 'Visual acuity', value: 'Left: hand motion' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'The left temporal artery is tender and non-pulsatile. The left optic disc is pale and swollen with a relative afferent pupillary defect.', prompt: 'What is the best immediate action?',
      options: [
        o('Wait for the temporal artery biopsy before treating', false, 'Delay risks blindness in the second eye; biopsy remains positive for weeks after steroids start.'),
        o("High-dose steroids now, eye review, confirm later", true, 'In full: Start high-dose glucocorticoids immediately (methylprednisolone 500-1,000 mg IV daily for 3 days, then oral prednisolone 1 mg/kg), same-day ophthalmology, and aspirin, then arrange temporal artery biopsy or ultrasound. Correct. Visual loss in GCA is a medical emergency; steroids prevent loss of vision in the fellow eye.'),
        o('Give an analgesic and arrange outpatient neurology review', false, 'Unsafe.'),
        o('Send for an urgent head CT only', false, 'CT does not diagnose GCA.')
      ], teaching: 'Steroids first in suspected GCA with visual symptoms.' },
    { stage: ST.hx, reveal: 'IV methylprednisolone is running.', prompt: 'Which assessment helps most?',
      options: [
        o('Ask only about her diet', false, 'Not helpful.'),
        o("PMR, jaw, scalp, visual symptoms, steroid risks", true, 'In full: Review symptoms of polymyalgia rheumatica, jaw claudication, scalp tenderness, prior visual symptoms (amaurosis fugax, diplopia), and risk for steroid complications (diabetes, osteoporosis, infection). Correct. These support the diagnosis and guide steroid-sparing therapy and prophylaxis.'),
        o('Ask about hobbies only', false, 'Not relevant.'),
        o('Defer history until the biopsy', false, 'History informs treatment now.')
      ], teaching: 'Jaw claudication has the highest specificity for GCA.' },
    { stage: ST.test, reveal: 'Fundus: pale swollen disc, no cherry-red spot.', prompt: 'What is the best next test?',
      options: [
        o('Normal ESR is expected so no tests are needed', false, 'ESR and CRP are typically high.'),
        o("Inflammatory markers, artery ultrasound or biopsy", true, 'In full: ESR, CRP and CBC, temporal artery ultrasound (halo sign) or biopsy within 2 weeks, fundus photography or OCT, and screen for large-vessel involvement. Correct. Ultrasound or biopsy confirms GCA; a normal ESR does not exclude it, but this patient has ESR 96.'),
        o('MRI brain only', false, 'Not diagnostic.'),
        o('Lumbar puncture', false, 'Not indicated.')
      ], teaching: 'Biopsy remains useful for 2 weeks after starting steroids.' },
    { stage: ST.mgmt, reveal: 'Temporal artery ultrasound shows a halo sign; biopsy later confirms granulomatous arteritis.', prompt: 'Which plan is correct?',
      options: [
        o('Stop steroids after 1 week', false, 'Relapse risk is high.'),
        o("Slow steroid taper, steroid-sparing drug, protection", true, 'In full: Continue prednisolone with a slow taper over 12-18 months, add tocilizumab (or methotrexate) as steroid-sparing therapy, bone protection (calcium, vitamin D, bisphosphonate), PPI and glucose monitoring, and follow ESR/CRP and visual symptoms. Correct. This prevents relapse and treats complications of steroids.'),
        o('Give low-dose prednisone 10 mg only', false, 'Insufficient for visual involvement.'),
        o('Long-term antibiotics', false, 'Not relevant.')
      ], teaching: 'Contraindication check: do not delay steroids for biopsy; do not stop abruptly.' }
  ],
  debrief: {
    diagnosis: 'Giant cell arteritis with arteritic anterior ischemic optic neuropathy.',
    pivots: ['Jaw claudication and a tender scalp artery with visual loss triggered immediate IV steroids.', 'ESR and CRP supported the diagnosis.', 'Ultrasound and biopsy confirmed GCA within 2 weeks.', 'Tocilizumab and bone protection were started.'],
    mimicsExcluded: ['CRAO: disc swollen, no cherry-red spot.', 'Retinal detachment: no curtain or flashes.', 'Optic neuritis: age and systemic features.', 'Migraine: persistent visual loss.'],
    takeaways: ['Treat before biopsy.', 'Biopsy within 2 weeks.', 'Prednisolone taper with tocilizumab.', 'Protect bones and monitor glucose.']
  }
}
]
