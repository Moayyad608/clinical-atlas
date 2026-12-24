import type { SimCase } from '../../../types/clinical'
import { ST, o } from './helpers'

export const spineCases: SimCase[] = [
{
  id: 'cauda-equina',
  title: 'Back pain, bilateral leg symptoms and trouble urinating',
  targetDifferential: 'Cauda equina syndrome vs. sciatica vs. urinary retention from BPH vs. epidural abscess vs. Guillain-Barre syndrome',
  vignette: 'A 42-year-old man lifting a heavy box felt a pop in his back 2 days ago. He has severe low back pain with pain down both legs, numbness around his buttocks, and has not been able to pass urine properly for 12 hours.',
  vitals: [{ label: 'HR', value: '92/min' }, { label: 'BP', value: '138/84 mmHg' }, { label: 'Temp', value: '36.8 C' }, { label: 'Bladder scan', value: '620 mL' }, { label: 'Pain', value: '8/10' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'He is in pain but alert. His legs have mild bilateral weakness at dorsiflexion. Perianal sensation is reduced and anal tone is decreased.', prompt: 'What is the best immediate action?',
      options: [
        o('Give NSAIDs and discharge with physiotherapy for sciatica', false, 'Saddle anesthesia and retention indicate cauda equina syndrome; delay causes permanent bladder and sexual dysfunction.'),
        o("Neuro baseline, catheter, emergency MRI, neurosurgery", true, 'In full: Recognize cauda equina syndrome: document baseline neuro exam, catheterize the bladder, and obtain emergency MRI of the lumbosacral spine with immediate neurosurgical consultation. Correct. Time to decompression determines outcome; MRI must not wait until the next day.'),
        o('Schedule an outpatient MRI within a week', false, 'Unsafe delay.'),
        o('Place an epidural steroid injection', false, 'Does not decompress the cauda equina.')
      ], teaching: 'Bilateral radiculopathy plus saddle anesthesia plus retention equals emergency.' },
    { stage: ST.hx, reveal: 'A catheter drains 650 mL. The neurosurgery registrar is contacted.', prompt: 'Which assessment adds the most value?',
      options: [
        o('Ask only about work history', false, 'Not discriminating.'),
        o("Bladder, bowel, sexual symptoms and full neuro exam", true, 'In full: Document onset of bladder dysfunction, sexual dysfunction, bowel control, fever or cancer history, anticoagulants, and perform a full neurological exam including ankle reflexes. Correct. These features guide urgency, rule out infection, tumor or hematoma, and provide a medicolegal baseline.'),
        o('Wait to examine until after MRI', false, 'The baseline exam must be documented before intervention.'),
        o('Ask about his diet', false, 'Not helpful.')
      ], teaching: 'Retention (CES-R) predicts a worse outcome than incomplete CES.' },
    { stage: ST.test, reveal: 'No fever. He is not on anticoagulants. There is no cancer history.', prompt: 'What is the best test?',
      options: [
        o('Plain lumbar radiograph', false, 'Cannot show the disc.'),
        o("Emergency MRI of the lumbosacral spine", true, 'In full: Emergency MRI of the lumbosacral spine. Correct. MRI shows a massive L4-L5 central disc herniation compressing the cauda equina.'),
        o('Nerve conduction studies', false, 'Too slow and not diagnostic of compression.'),
        o('Lumbar puncture', false, 'Contraindicated before imaging.')
      ], teaching: 'MRI sensitivity exceeds 90% for cauda equina compression.' },
    { stage: ST.mgmt, reveal: 'MRI: massive central L4-L5 disc herniation obliterating the thecal sac. It is 8 hours since retention began.', prompt: 'Which plan is correct?',
      options: [
        o('Bed rest and analgesia for 2 weeks', false, 'Neurological deficit mandates decompression.'),
        o("Urgent surgical decompression, ideally within 24 hours", true, 'In full: Urgent surgical decompression (laminectomy and discectomy), ideally within 24 hours; continue catheter and bladder/bowel care; arrange rehabilitation. Correct. Early decompression gives the best chance of sphincter recovery.'),
        o('Steroid injection and discharge', false, 'Does not relieve compression.'),
        o('Observe for 72 hours to see if retention resolves', false, 'Delay worsens outcome.')
      ], teaching: 'Contraindication check: no discharge, no delay, no lumbar puncture.' }
  ],
  debrief: {
    diagnosis: 'Cauda equina syndrome with retention (CES-R) from a massive L4-L5 disc herniation.',
    pivots: ['Saddle anesthesia and retention overrode the sciatica label.', 'Emergency MRI was obtained immediately.', 'Baseline exam and bladder catheterization were done.', 'Surgical decompression was done within 24 hours.'],
    mimicsExcluded: ['BPH retention: bilateral radiculopathy and saddle anesthesia.', 'Epidural abscess: afebrile and normal inflammatory markers.', 'Guillain-Barre: asymmetric and MRI shows compression.', 'Tumor: no cancer history; MRI shows disc.'],
    takeaways: ['MRI emergently for suspected CES.', 'Decompress within 24-48 hours.', 'Document baseline exam.', 'Do not wait for retention.']
  }
},
{
  id: 'epidural-abscess',
  title: 'Fever, back pain and new leg weakness',
  targetDifferential: 'Spinal epidural abscess vs. vertebral osteomyelitis vs. metastatic compression vs. disc herniation vs. pyelonephritis',
  vignette: 'A 49-year-old man with diabetes who injects heroin has had 5 days of progressive thoracic back pain with fever. This morning his legs felt heavy and he cannot climb stairs.',
  vitals: [{ label: 'Temp', value: '38.9 C' }, { label: 'HR', value: '112/min' }, { label: 'BP', value: '118/72 mmHg' }, { label: 'WBC', value: '17,400/uL' }, { label: 'ESR', value: '88 mm/h' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'He has focal midline tenderness at T8, mild bilateral leg weakness (4/5), and brisk reflexes. Sensation is reduced below T10.', prompt: 'What is the best immediate action?',
      options: [
        o('Prescribe oral antibiotics and analgesia and arrange outpatient follow-up', false, 'A deficit with fever and risk factors is SEA until proven otherwise; deficits progress within hours.'),
        o("Cultures, urgent MRI, specialists, empiric antibiotics", true, 'In full: Blood cultures x2, urgent MRI of the whole spine with gadolinium, CRP, sepsis resuscitation, NPO, urgent neurosurgical and infectious diseases consultation, and start empiric vancomycin plus cefepime after cultures given the neurological deficit. Correct. Deficit makes antibiotics urgent; MRI defines the abscess and level.'),
        o('Lumbar puncture to exclude meningitis', false, 'LP near an epidural abscess can spread infection and is contraindicated before imaging.'),
        o('Give steroids for cord edema', false, 'Steroids are not indicated and may worsen infection.')
      ], teaching: 'The full triad is present in only 10-15%; risk factors plus deficit demand MRI now.' },
    { stage: ST.hx, reveal: 'Cultures are drawn and vancomycin plus cefepime started.', prompt: 'Which assessment adds the most value?',
      options: [
        o('Ask about recent travel only', false, 'Not relevant.'),
        o("Find the source; document level and sphincters", true, 'In full: Identify the source: injection sites, endocarditis (murmur), recent spinal procedure, dental or skin infection, and document neurological level and sphincter function. Correct. Source control and endocarditis evaluation alter treatment; the neurological level guides surgical urgency.'),
        o('Defer examination until after MRI', false, 'Baseline exam is needed now.'),
        o('Ask about family history of diabetes', false, 'Not helpful.')
      ], teaching: 'S. aureus is the commonest cause: look for endocarditis and the source.' },
    { stage: ST.test, reveal: 'Cultures later grow MRSA. Murmur absent.', prompt: 'What is the best test?',
      options: [
        o('CT of the spine alone', false, 'Poor soft-tissue resolution for epidural collections.'),
        o("MRI whole spine with gadolinium, plus echo", true, 'In full: MRI whole spine with and without gadolinium, plus echocardiography for endocarditis. Correct. MRI shows a T6-T10 posterior epidural abscess compressing the cord; echocardiography screens for endocarditis.'),
        o('Bone scan', false, 'Slow and nonspecific.'),
        o('Plain radiographs only', false, 'Insensitive early.')
      ], teaching: 'MRI with gadolinium is the diagnostic test.' },
    { stage: ST.mgmt, reveal: 'MRI: dorsal epidural abscess T6-T10 with cord compression and signal change; he now cannot lift his legs.', prompt: 'Which plan is correct?',
      options: [
        o('Continue antibiotics alone for 6 weeks', false, 'Progressive deficit requires surgery.'),
        o("Surgical drainage, long antibiotic course, rehabilitation", true, 'In full: Emergency surgical decompression and drainage with cultures, continue IV vancomycin with a gram-negative agent adjusted to MRSA, 6-8 weeks of antibiotics, glycemic control, endocarditis work-up, and rehabilitation. Correct. Decompression within hours of deficit preserves function.'),
        o('Discharge on oral linezolid', false, 'Not appropriate with a deficit.'),
        o('Corticosteroids for the cord', false, 'Contraindicated in infection.')
      ], teaching: 'Contraindication check: no LP, no steroids, no delay for deficit.' }
  ],
  debrief: {
    diagnosis: 'Spinal epidural abscess (MRSA) with early cord compression.',
    pivots: ['Fever, risk factors and deficit prompted MRI and cultures immediately.', 'Empiric antibiotics covered MRSA and gram-negatives.', 'MRI localized the T6-T10 abscess.', 'Surgical decompression followed progression.'],
    mimicsExcluded: ['Disc herniation: fever and elevated ESR.', 'Metastatic compression: no cancer history.', 'Pyelonephritis: no CVA tenderness.', 'Guillain-Barre: UMN signs and sensory level.'],
    takeaways: ['ESR is raised in over 90%.', 'MRI before LP.', 'Cover MRSA and gram-negatives.', 'Decompress when deficits progress.']
  }
},
{
  id: 'cervical-sci',
  title: 'Diving injury with weak arms and low blood pressure',
  targetDifferential: 'Traumatic cervical cord injury with neurogenic shock vs. hemorrhagic shock vs. central cord syndrome vs. concussion',
  vignette: 'A 21-year-old man dove into shallow water and struck his head. He cannot move his legs and has little movement in his arms. He is brought in with a cervical collar.',
  vitals: [{ label: 'BP', value: '78/44 mmHg' }, { label: 'HR', value: '48/min' }, { label: 'RR', value: '24/min' }, { label: 'SpO2', value: '93% RA' }, { label: 'Skin', value: 'Warm and dry' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'He has diaphragmatic breathing, flaccid legs, weak arms, and priapism. There is no external bleeding. FAST is negative.', prompt: 'What is the best immediate action?',
      options: [
        o('Large fluid boluses until the BP normalizes', false, 'Excess fluid causes pulmonary edema; neurogenic shock needs vasopressors after euvolemia.'),
        o("Immobilise, support breathing and MAP, exclude bleeding", true, 'In full: Maintain spinal immobilization, assess airway and ventilation (vital capacity), modest fluids to euvolemia, then norepinephrine to MAP ≥85 mmHg, atropine for symptomatic bradycardia, and exclude hemorrhage. Correct. Hypotension with bradycardia and warm skin is neurogenic shock; perfusion pressure protects the injured cord.'),
        o('Give methylprednisolone 30 mg/kg', false, 'No longer recommended; increases complications.'),
        o('Remove the collar to examine the neck', false, 'Unsafe.')
      ], teaching: 'Neurogenic shock: bradycardia and warm extremities.' },
    { stage: ST.hx, reveal: 'He receives 1.5 L of crystalloid and norepinephrine is started.', prompt: 'Which assessment adds the most value?',
      options: [
        o('Ask only about alcohol', false, 'Not the priority.'),
        o("Full ASIA exam, breathing, associated injuries", true, 'In full: Perform a full ASIA exam (key muscles, sensory level, anal sensation and tone, bulbocavernosus reflex), assess respiratory effort, and screen for associated injuries. Correct. The ASIA grade guides prognosis; spinal shock is excluded by testing reflexes.'),
        o('Palpate the knees only', false, 'Not relevant.'),
        o('Delay the exam until imaging', false, 'A baseline exam is needed now.')
      ], teaching: 'ASIA A means no sacral sparing; outcomes depend on early baseline.' },
    { stage: ST.test, reveal: 'He has sensory loss below C5 and no anal sensation. Respiratory effort is falling (vital capacity 14 mL/kg).', prompt: 'What is the best next step?',
      options: [
        o('Cervical spine radiographs only', false, 'Insensitive.'),
        o("CT neck, then MRI; plan early intubation", true, 'In full: CT cervical spine now, MRI for cord and ligament injury, and early intubation planning with in-line stabilization given falling vital capacity. Correct. CT shows a C5 burst fracture with retropulsion; MRI shows cord contusion.'),
        o('Wait for MRI before airway decisions', false, 'Respiratory failure cannot wait.'),
        o('Discharge with a collar', false, 'Unsafe.')
      ], teaching: 'Cervical injuries above C5 threaten ventilation.' },
    { stage: ST.mgmt, reveal: 'CT: C5 burst fracture with canal compromise. He is now intubated and on norepinephrine at MAP 87 mmHg.', prompt: 'Which plan is correct?',
      options: [
        o('MAP 65 mmHg is adequate', false, 'MAP ≥85 for 5-7 days is recommended after cord injury.'),
        o("Keep MAP up, early surgery, supportive care, no steroids", true, 'In full: Keep MAP ≥85 mmHg for 5-7 days, early surgical decompression and stabilization (within 24 hours), DVT prophylaxis and pressure care, bladder and bowel care, and avoid steroids. Correct. This maximizes cord perfusion and neurological recovery.'),
        o('Methylprednisolone infusion for 24 hours', false, 'Not recommended.'),
        o('Delay surgery for several weeks', false, 'Early decompression is favored.')
      ], teaching: 'Contraindication check: no steroids; watch for autonomic dysreflexia.' }
  ],
  debrief: {
    diagnosis: 'C5 burst fracture with complete (ASIA A) cervical cord injury and neurogenic shock.',
    pivots: ['Bradycardia with warm skin identified neurogenic shock.', 'Vasopressors and MAP ≥85 supported cord perfusion.', 'Falling vital capacity led to intubation.', 'Early decompression and stabilization followed.'],
    mimicsExcluded: ['Hemorrhagic shock: bradycardia, warm skin, negative FAST.', 'Central cord syndrome: arms worse than legs not present.', 'Concussion: no motor deficit.', 'Stroke: no cortical signs.'],
    takeaways: ['MAP ≥85 mmHg for 5-7 days.', 'Do not give methylprednisolone.', 'Intubate with in-line stabilization.', 'Beware autonomic dysreflexia at or above T6.']
  }
}
]
