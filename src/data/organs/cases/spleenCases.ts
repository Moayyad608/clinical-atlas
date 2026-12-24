import type { SimCase } from '../../../types/clinical'
import { ST, o } from './helpers'

export const spleenCases: SimCase[] = [
{
  id: 'blunt-splenic-injury',
  title: 'Left shoulder pain after a bicycle crash',
  targetDifferential: 'Splenic laceration vs. rib fracture vs. pneumothorax vs. renal injury vs. pancreatic injury',
  vignette: 'A 24-year-old cyclist hit a car door and struck his left flank on the handlebar. He has left upper abdominal pain and left shoulder pain. He takes ibuprofen regularly for a sports injury.',
  vitals: [{ label: 'HR', value: '112/min' }, { label: 'BP', value: '108/66 mmHg' }, { label: 'RR', value: '22/min' }, { label: 'SpO2', value: '98% RA' }, { label: 'Hb', value: '12.1 g/dL' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'He is tender over the left lower ribs and LUQ, and has pain on inspiration. His BP drops to 98/60 on repeat measurement.', prompt: 'What is the best immediate action?',
      options: [
        o('Discharge with analgesia and ibuprofen for rib contusion', false, 'Tachycardia and a falling BP suggest hemorrhage; NSAIDs also impair clotting.'),
        o("Trauma activation, IV access, crossmatch, FAST", true, 'In full: Trauma activation, two large-bore IVs, crossmatch, FAST ultrasound, avoid NSAIDs, and prepare for transfusion. Correct. Tachycardia and borderline BP after LUQ trauma suggest splenic hemorrhage; FAST detects free fluid quickly.'),
        o('Lumbar puncture to exclude subarachnoid hemorrhage', false, 'Not relevant.'),
        o('Give aspirin for chest pain', false, 'Antiplatelets increase bleeding.')
      ], teaching: 'Blunt LUQ trauma with tachycardia is splenic injury until imaging says otherwise.' },
    { stage: ST.hx, reveal: 'After 1 L of crystalloid, BP is 118/70 and HR 100. FAST shows free fluid near the spleen.', prompt: 'Which assessment adds the most value?',
      options: [
        o('Ask only about his diet', false, 'Not relevant.'),
        o("Full surveys, Kehr sign, anticoagulants, reassess", true, 'In full: Complete the primary and secondary survey (chest, pelvis, long bones), check for Kehr sign, anticoagulant use, recent mononucleosis, and reassess hemodynamics after fluids. Correct. Response to fluids decides between operative and non-operative management; associated injuries change priorities.'),
        o('Palpate the knees', false, 'Not relevant.'),
        o('Wait for CT before assessing', false, 'Reassessment continues in parallel.')
      ], teaching: 'Transient responders and non-responders need different pathways.' },
    { stage: ST.test, reveal: 'He is now stable (BP 120/72, HR 96). Hb is 11.4 g/dL.', prompt: 'What is the best next test?',
      options: [
        o('Repeat FAST only', false, 'Does not grade the injury or identify a blush.'),
        o("CT abdomen and pelvis with IV contrast", true, 'In full: CT abdomen and pelvis with IV contrast (arterial and portal venous phases). Correct. CT shows a grade III laceration with a small contrast blush: indication for angioembolization.'),
        o('Diagnostic peritoneal lavage', false, 'Rarely used and not needed in a stable patient.'),
        o('Plain abdominal radiograph', false, 'Insensitive.')
      ], teaching: 'Stable patients get CT; unstable patients go to the operating room.' },
    { stage: ST.mgmt, reveal: 'CT: grade III splenic laceration with a 6 mm contrast blush and moderate hemoperitoneum. He remains stable.', prompt: 'Which plan is correct?',
      options: [
        o('Discharge home with ibuprofen and return in a week', false, 'High risk of delayed rupture; NSAIDs increase bleeding.'),
        o("ICU observation, angioembolisation, surgery if unstable", true, 'In full: Admit to ICU or step-down, serial hemoglobin and exams, mechanical VTE prophylaxis, angioembolization of the blush, and hold NSAIDs; splenectomy only if he becomes unstable. Correct. Stable patients with a blush are managed with embolization and monitoring; success about 90%.'),
        o('Immediate splenectomy', false, 'Reserved for hemodynamic instability or failed non-operative management.'),
        o('Heparin for DVT prophylaxis now', false, 'Pharmacologic prophylaxis is delayed until bleeding is controlled.')
      ], teaching: 'Contraindication check: no NSAIDs or anticoagulants; vaccinate after major splenic embolization or splenectomy.' }
  ],
  debrief: {
    diagnosis: 'Grade III splenic laceration with active blush, managed with angioembolization.',
    pivots: ['Tachycardia and borderline BP after LUQ trauma triggered a trauma activation.', 'FAST showed fluid; response to fluids permitted CT.', 'CT showed a blush, directing embolization.', 'NSAIDs and anticoagulants were avoided.'],
    mimicsExcluded: ['Rib fracture alone: hemoperitoneum present.', 'Pneumothorax: clear on imaging.', 'Renal injury: kidneys intact on CT.', 'Pancreatic injury: normal lipase and CT.'],
    takeaways: ['Stable splenic injuries are managed non-operatively.', 'Unstable patients go to laparotomy.', 'Blush indicates angioembolization.', 'Vaccinate after major splenic injury.']
  }
},
{
  id: 'asplenic-sepsis',
  title: 'Fever and chills five years after splenectomy',
  targetDifferential: 'Overwhelming post-splenectomy infection vs. viral illness vs. pneumonia vs. UTI vs. malaria',
  vignette: 'A 38-year-old woman who had a splenectomy for trauma 5 years ago was never revaccinated. She has had 6 hours of fever, chills, headache and vomiting. She says she has a sore throat and feels very weak.',
  vitals: [{ label: 'Temp', value: '39.6 C' }, { label: 'HR', value: '128/min' }, { label: 'BP', value: '88/50 mmHg' }, { label: 'Lactate', value: '4.0 mmol/L' }, { label: 'Platelets', value: '84,000/uL' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'She appears gravely ill with cool extremities and a few petechiae on her legs. Capillary refill is 5 seconds.', prompt: 'What is the best immediate action?',
      options: [
        o('Wait for blood culture results and CBC before starting antibiotics', false, 'OPSI is fatal within hours; antibiotics must not wait for results.'),
        o("Cultures, fluids, IV antibiotics, ICU support", true, 'In full: Immediate sepsis care: two sets of blood cultures, 30 mL/kg crystalloid, IV ceftriaxone 2 g plus vancomycin, lactate, ICU and vasopressors if needed. Correct. Rapid antibiotics and resuscitation are the only proven measures; ceftriaxone covers pneumococcus and meningococcus, vancomycin covers resistant pneumococcus.'),
        o('Oral amoxicillin and observe at home', false, 'Unsafe.'),
        o('Acetaminophen and fluids only', false, 'Does not treat bacteremia.')
      ], teaching: 'Fever in an asplenic patient is an emergency.' },
    { stage: ST.hx, reveal: 'Antibiotics and fluids are running. She is confused and BP is 92/54.', prompt: 'Which assessment adds most value?',
      options: [
        o('Ask about family history', false, 'Not helpful.'),
        o("Vaccines, prophylaxis, bites, travel, meningism, rash", true, 'In full: Check vaccination status, penicillin prophylaxis, animal bites, travel (malaria), meningeal signs, and examine for rash and purpura. Correct. These guide antibiotic choice and identify meningitis or Capnocytophaga or malaria.'),
        o('Ask about her hobbies only', false, 'Not relevant.'),
        o('Postpone history until she is stable', false, 'Rapid focused history helps and runs in parallel.')
      ], teaching: 'Encapsulated organisms and dog bites drive empiric choices.' },
    { stage: ST.test, reveal: 'No dog bite or travel. She is unvaccinated. Neck stiffness is present.', prompt: 'What is the best next step?',
      options: [
        o('Lumbar puncture before antibiotics', false, 'Antibiotics and dexamethasone must not be delayed; do LP later if safe.'),
        o("Cultures, smear, coagulation; never delay treatment", true, 'In full: Blood cultures, CBC with smear, lactate, coagulation tests, and if meningitis suspected give dexamethasone and consider CT before LP; do not delay therapy. Correct. DIC screening and cultures guide ICU care; dexamethasone is given with the first dose for suspected pneumococcal meningitis.'),
        o('Abdominal CT', false, 'Not the priority.'),
        o('Malaria smear only', false, 'Not enough.')
      ], teaching: 'Send tests while treating.' },
    { stage: ST.mgmt, reveal: 'Blood cultures grow Streptococcus pneumoniae. She develops DIC with platelets 40,000 and INR 1.9.', prompt: 'Which plan is correct?',
      options: [
        o('Stop vancomycin and discharge on oral penicillin', false, 'She needs ICU care and completion of IV therapy.'),
        o("ICU, de-escalate antibiotics, vaccinate, educate", true, 'In full: ICU care, continue ceftriaxone with de-escalation per susceptibility, manage DIC and shock, then vaccinate (pneumococcal, meningococcal, Hib), prescribe standby antibiotics and education. Correct. This treats the infection and prevents recurrence.'),
        o('Splenectomy', false, 'She is already asplenic.'),
        o('No follow-up needed', false, 'Lifelong risk requires prevention.')
      ], teaching: 'Contraindication check: no delay, no live vaccines issues; revaccinate.' }
  ],
  debrief: {
    diagnosis: 'Overwhelming post-splenectomy infection with pneumococcal septic shock and DIC.',
    pivots: ['Fever in an asplenic patient triggered immediate antibiotics.', 'Vancomycin covered resistant pneumococcus until sensitivities returned.', 'Meningitis features prompted dexamethasone and LP planning.', 'Vaccination and standby therapy followed recovery.'],
    mimicsExcluded: ['Viral illness: no.', 'Pneumonia: clear chest.', 'Malaria: no travel.', 'UTI: negative urinalysis.'],
    takeaways: ['Treat first, test second.', 'Ceftriaxone plus vancomycin.', 'Vaccinate 14 days before or after splenectomy.', 'Lifelong standby antibiotics and education.']
  }
},
{
  id: 'ttp-vs-itp',
  title: 'Thrombocytopenia with confusion and dark urine',
  targetDifferential: 'TTP vs. ITP vs. DIC vs. HUS vs. HELLP',
  vignette: 'A 32-year-old woman presents with 3 days of fever, headache, confusion and dark urine. She has petechiae. She was told she has ITP and has been advised to take platelets if counts are low.',
  vitals: [{ label: 'Temp', value: '38.2 C' }, { label: 'HR', value: '108/min' }, { label: 'Platelets', value: '14,000/uL' }, { label: 'Hb', value: '8.1 g/dL' }, { label: 'Creatinine', value: '1.5 mg/dL' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'She is drowsy with petechiae and scleral icterus. The peripheral smear shows many schistocytes. LDH is 1,800 U/L and haptoglobin is undetectable.', prompt: 'What is the best immediate action?',
      options: [
        o('Transfuse platelets to raise the count above 50,000', false, 'Platelet transfusion can worsen microvascular thrombosis in TTP.'),
        o("ADAMTS13, PLASMIC score, haematology, plasma exchange", true, 'In full: Recognize thrombotic microangiopathy: send ADAMTS13 before plasma, calculate PLASMIC score, urgent hematology, and start plasma exchange plus methylprednisolone the same day. Correct. Schistocytes with thrombocytopenia and hemolysis suggest TTP; delay raises mortality above 90%.'),
        o('Start IVIG and prednisone for ITP', false, 'Treats ITP but not TTP; plasma exchange is life-saving.'),
        o('Heparin infusion for thrombosis', false, 'Not indicated.')
      ], teaching: 'Schistocytes and hemolysis change ITP to TTP.' },
    { stage: ST.hx, reveal: 'ADAMTS13 has been sent. PLASMIC score is 7.', prompt: 'Which assessment helps most?',
      options: [
        o('Ask only about hobbies', false, 'Not relevant.'),
        o("Organ involvement, pregnancy, drugs, other TMA causes", true, 'In full: Review neurological, renal and cardiac involvement, pregnancy status, drugs (quinine, clopidogrel), prior autoimmune disease, HIV and bleeding, and look for alternative TMA causes. Correct. These define severity and exclude HELLP, HUS and drug-induced TMA.'),
        o('Palpate the spleen only', false, 'Not discriminating.'),
        o('Wait for ADAMTS13 before treating', false, 'Treatment starts on clinical suspicion.')
      ], teaching: 'PLASMIC score 6-7 indicates high TTP probability.' },
    { stage: ST.test, reveal: 'No pregnancy, no new drugs. Troponin is mildly elevated. INR is 1.0.', prompt: 'What is the best next test set?',
      options: [
        o('Bone marrow biopsy', false, 'Not required acutely.'),
        o("Smear, haemolysis, coagulation, organ and pregnancy tests", true, 'In full: Smear review, reticulocytes, DAT (Coombs), INR/fibrinogen (exclude DIC), creatinine, troponin, ECG, urine pregnancy test, HIV and hepatitis tests. Correct. These support the diagnosis and guide supportive care; DIC and Evans syndrome are excluded.'),
        o('CT chest', false, 'Not needed.'),
        o('Splenic ultrasound only', false, 'Not discriminating.')
      ], teaching: 'Normal INR distinguishes TTP from DIC.' },
    { stage: ST.mgmt, reveal: 'ADAMTS13 activity returns at 3% with an inhibitor. She has had two plasma exchanges.', prompt: 'Which plan is correct?',
      options: [
        o('Stop plasma exchange after platelets reach 50,000', false, 'Continue until platelets >150,000 for 2 days.'),
        o("Plasma exchange, steroids, rituximab, caplacizumab", true, 'In full: Continue daily plasma exchange and steroids, add rituximab and caplacizumab per center protocol, monitor LDH and troponin, folic acid, avoid platelet transfusion. Correct. This is standard care for acquired TTP.'),
        o('Splenectomy now', false, 'Reserved for refractory or relapsing disease.'),
        o('Platelet transfusion and discharge', false, 'Dangerous.')
      ], teaching: 'Contraindication check: no platelets, no heparin.' }
  ],
  debrief: {
    diagnosis: 'Acquired thrombotic thrombocytopenic purpura (ADAMTS13 <10%).',
    pivots: ['Schistocytes and hemolysis changed the diagnosis from ITP.', 'PLASMIC score of 7 triggered immediate plasma exchange.', 'ADAMTS13 was sent before plasma.', 'Platelet transfusion was avoided.'],
    mimicsExcluded: ['ITP: schistocytes and hemolysis absent in ITP.', 'DIC: normal INR and fibrinogen.', 'HUS: ADAMTS13 deficient.', 'HELLP: not pregnant.'],
    takeaways: ['Treat TTP on suspicion.', 'Send ADAMTS13 before plasma.', 'No platelet transfusions.', 'Continue exchange until platelets >150,000 for 2 days.']
  }
}
]
