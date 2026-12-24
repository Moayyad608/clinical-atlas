import type { SimCase } from '../../../types/clinical'
import { ST, o } from './helpers'

export const intestineCases: SimCase[] = [
{
  id: 'strangulated-sbo',
  title: 'Vomiting and distension after prior abdominal surgery',
  targetDifferential: 'Adhesive small bowel obstruction vs. strangulation vs. appendicitis vs. ileus vs. mesenteric ischemia',
  vignette: 'A 63-year-old man who had a colectomy 8 years ago has had 36 hours of colicky abdominal pain, repeated bilious vomiting, and no flatus for 24 hours. The pain has become constant in the last 6 hours.',
  vitals: [{ label: 'HR', value: '118/min' }, { label: 'BP', value: '100/62 mmHg' }, { label: 'Temp', value: '38.1 C' }, { label: 'Lactate', value: '3.1 mmol/L' }, { label: 'WBC', value: '17,500/uL' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'The abdomen is distended and diffusely tender with voluntary guarding. Bowel sounds are high-pitched. A midline scar is present; hernial orifices are clear.', prompt: 'What is the best immediate action?',
      options: [
        o('Opioid analgesia and observation for 72 hours with serial exams', false, 'Unsafe. Constant pain, fever, leukocytosis and rising lactate suggest strangulation, which requires surgery within hours.'),
        o("Fluids, decompression, antibiotics, CT, inform surgery", true, 'In full: Resuscitate with balanced crystalloid, NPO with nasogastric decompression, correct electrolytes, give IV antibiotics, send lactate and electrolytes, and obtain CT abdomen and pelvis with IV contrast while informing surgery. Correct. Resuscitation and decompression stabilize him, antibiotics cover translocation, and CT defines the transition point and ischemia without delaying surgical involvement.'),
        o('Oral water-soluble contrast and wait 24 hours before imaging', false, 'The contrast challenge is for stable, partial obstruction without ischemia; he has strangulation features.'),
        o('Enema and laxatives to relieve the obstipation', false, 'Laxatives and enemas worsen mechanical obstruction and risk perforation.')
      ], teaching: 'Strangulation features (constant pain, fever, leukocytosis, lactate) move the pathway from observation to surgery.' },
    { stage: ST.hx, reveal: 'NG decompression yields 1.2 L of bilious fluid. HR is 108 after 2 L of crystalloid.', prompt: 'Which assessment helps most?',
      options: [
        o('Ask about family history of colon cancer', false, 'Low yield in an acute presentation.'),
        o("Peritonitis, hernias, history, serial lactate and exams", true, 'In full: Check for peritonitis and all hernial orifices, review prior surgery and malignancy, and assess lactate trend, pain character and abdominal exam every few hours. Correct. Peritonitis, closed loop and strangulation determine the need for surgery; hernia and malignancy change the operative plan.'),
        o('Auscultate the lungs for pneumonia', false, 'Not relevant to the abdominal findings.'),
        o('Wait for the CT result before examining further', false, 'Examination and reassessment continue in parallel.')
      ], teaching: 'The exam and lactate trend are as important as imaging for strangulation.' },
    { stage: ST.test, reveal: 'He remains tender with guarding. Lactate 3.4 mmol/L.', prompt: 'What is the best test?',
      options: [
        o('Abdominal radiograph only', false, 'Radiographs have about 70% sensitivity and do not show ischemia.'),
        o("CT abdomen and pelvis with IV contrast", true, 'In full: CT abdomen and pelvis with IV contrast. Correct. CT shows a small bowel transition point with a closed loop, mesenteric edema, reduced wall enhancement and free fluid: strangulated obstruction.'),
        o('Barium enema', false, 'Barium risks peritonitis and does not evaluate the small bowel.'),
        o('Colonoscopy', false, 'Not indicated and risky for obstruction.')
      ], teaching: 'CT identifies closed loops and ischemia, which mandate surgery.' },
    { stage: ST.mgmt, reveal: 'CT: closed-loop small bowel obstruction with mesenteric swirl and reduced wall enhancement; free fluid. Hemodynamics are stabilizing.', prompt: 'Which plan is correct?',
      options: [
        o('Continue conservative management with water-soluble contrast for 72 hours', false, 'Closed loop and ischemia require operation, not a conservative trial.'),
        o("Urgent laparotomy, adhesiolysis, resect dead bowel", true, 'In full: Continue resuscitation and antibiotics and proceed to urgent laparotomy with adhesiolysis and resection of nonviable bowel; consider second look. Correct. Strangulated obstruction is a surgical emergency; delay increases bowel loss and mortality.'),
        o('Percutaneous drainage of the free fluid', false, 'It does not address the strangulated segment.'),
        o('Discharge with oral antibiotics', false, 'Unsafe.')
      ], teaching: 'Contraindication check: no delayed surgery for strangulation, no laxatives, no oral barium.' }
  ],
  debrief: {
    diagnosis: 'Closed-loop strangulated adhesive small bowel obstruction.',
    pivots: ['Constant pain with fever, leukocytosis and lactate changed management from observation to surgery.', 'CT identified the closed loop and ischemia.', 'Resuscitation and NG decompression preceded laparotomy.', 'Second-look surgery was considered for questionable bowel.'],
    mimicsExcluded: ['Appendicitis: no RLQ focus and transition point on CT.', 'Ileus: distinct transition point.', 'Mesenteric ischemia: CT shows venous/ loop pattern.', 'Perforated ulcer: no free air.'],
    takeaways: ['Strangulation features mandate surgery within hours.', 'CT with IV contrast is the first-line study.', 'Water-soluble contrast is for stable partial obstruction only.', 'Correct electrolytes and decompress before surgery.']
  }
},
{
  id: 'severe-colitis',
  title: 'Bloody diarrhea with fever and a dilated colon',
  targetDifferential: 'Acute severe ulcerative colitis vs. C. difficile colitis vs. CMV colitis vs. ischemic colitis vs. toxic megacolon',
  vignette: 'A 27-year-old woman with ulcerative colitis stopped her mesalamine 2 months ago. She now has 11 bloody stools a day for 4 days, abdominal pain, and fever. She took loperamide and codeine at home because of the diarrhea.',
  vitals: [{ label: 'HR', value: '112/min' }, { label: 'BP', value: '104/60 mmHg' }, { label: 'Temp', value: '38.4 C' }, { label: 'Hb', value: '9.4 g/dL' }, { label: 'CRP', value: '86 mg/L' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'She appears unwell with abdominal distension and diffuse tenderness without rigidity. Albumin is 2.7 g/dL.', prompt: 'What is the best immediate action?',
      options: [
        o('Continue loperamide and codeine and arrange outpatient colonoscopy', false, 'Antimotility drugs and opioids precipitate toxic megacolon, and colonoscopy in severe colitis risks perforation.'),
        o("Admit, stop antimotility drugs, stool tests, IV steroid", true, 'In full: Admit, IV fluids, stop loperamide, opioids and anticholinergics, send stool C. difficile and cultures, abdominal radiograph, VTE prophylaxis with LMWH, and start IV methylprednisolone 60 mg after infection testing. Correct. Severe colitis is managed with IV steroids, supportive care, infection exclusion and monitoring for megacolon.'),
        o('Start oral prednisone 20 mg and discharge', false, 'Meets Truelove and Witts severe criteria and needs admission.'),
        o('Immediate colectomy', false, 'Reserved for perforation, toxic megacolon or failure of medical therapy.')
      ], teaching: 'Severe UC: admit, IV steroids, exclude infection, and stop antimotility agents.' },
    { stage: ST.hx, reveal: 'Radiograph shows a transverse colon of 5.4 cm with no free air. Stool testing is pending.', prompt: 'Which assessment adds the most value?',
      options: [
        o('Ask only about diet', false, 'Low yield.'),
        o("Truelove and Witts, infection risks, daily exams", true, 'In full: Apply Truelove and Witts, check recent antibiotics and sick contacts, immunosuppression (CMV risk), prior flares and extraintestinal features, and examine daily for peritonitis. Correct. She meets severe criteria; recent antibiotics or immunosuppression would change risk and testing.'),
        o('Perform a rectal exam under anesthesia', false, 'Not needed.'),
        o('Ask only about travel', false, 'Not the key variable.')
      ], teaching: 'Truelove and Witts: ≥6 bloody stools per day plus HR >90, T >37.8, Hb <10.5 or CRP >30.' },
    { stage: ST.test, reveal: 'C. difficile PCR is negative. She meets Truelove and Witts severe criteria.', prompt: 'What is the best next test?',
      options: [
        o('Full colonoscopy with ileal intubation', false, 'Contraindicated in severe colitis.'),
        o("Flexible sigmoidoscopy with biopsies, daily monitoring", true, 'In full: Flexible sigmoidoscopy with biopsies (including CMV immunohistochemistry), daily CRP and stool frequency, abdominal radiograph if distension worsens. Correct. Limited endoscopy confirms severity and excludes CMV with minimal perforation risk.'),
        o('Barium enema', false, 'Contraindicated in acute severe colitis.'),
        o('Capsule endoscopy', false, 'Contraindicated with possible obstruction or severe colitis.')
      ], teaching: 'Use sigmoidoscopy, not colonoscopy, in acute severe colitis.' },
    { stage: ST.mgmt, reveal: 'After 3 days of IV methylprednisolone 60 mg daily, she has 10 stools per day, CRP 70 mg/L, and the colon is 5.6 cm. Stool PCR for C. difficile remains negative.', prompt: 'Which plan is correct?',
      options: [
        o('Continue steroids for another week before reassessing', false, 'Day 3 non-response (stool frequency >8/day or CRP >45) predicts steroid failure; delay increases colectomy risk.'),
        o("Infliximab rescue, surgical review, colectomy if failing", true, 'In full: Start rescue therapy with infliximab 5 mg/kg (or cyclosporine) with surgical consultation, continue VTE prophylaxis, and plan colectomy if no response in 3-5 days or if toxic megacolon or perforation develops. Correct. Rescue therapy plus surgical planning is standard at day 3 failure.'),
        o('Add loperamide to reduce stool frequency', false, 'Contraindicated; risk of toxic megacolon.'),
        o('Switch to oral mesalamine', false, 'Insufficient for severe disease.')
      ], teaching: 'Contraindication check: no antimotility agents, no full colonoscopy, no delay at day 3.' }
  ],
  debrief: {
    diagnosis: 'Acute severe ulcerative colitis, steroid-refractory at day 3, with colonic dilation approaching toxic megacolon.',
    pivots: ['Stopping loperamide and codeine removed a megacolon trigger.', 'C. difficile and CMV were excluded before and during steroid therapy.', 'Limited sigmoidoscopy replaced colonoscopy.', 'Day-3 criteria triggered rescue therapy and surgical planning.'],
    mimicsExcluded: ['C. difficile: PCR negative.', 'CMV colitis: no inclusion bodies on biopsy.', 'Ischemic colitis: young, known UC, no vascular risk.', 'Infectious colitis: cultures negative.'],
    takeaways: ['Truelove and Witts defines severe colitis.', 'IV methylprednisolone 60 mg/day with day-3 reassessment.', 'No antimotility drugs, opioids or anticholinergics.', 'Colectomy for perforation, megacolon or medical failure.']
  }
},
{
  id: 'diverticular-abscess',
  title: 'Left lower quadrant pain, fever and a pelvic collection',
  targetDifferential: 'Complicated diverticulitis with abscess vs. appendicitis vs. colon cancer perforation vs. ischemic colitis vs. ovarian pathology',
  vignette: 'A 58-year-old man on ibuprofen for knee pain has had 5 days of worsening left lower quadrant pain, fever and decreased appetite. He has had two prior episodes of diverticulitis.',
  vitals: [{ label: 'Temp', value: '38.9 C' }, { label: 'HR', value: '104/min' }, { label: 'BP', value: '124/78 mmHg' }, { label: 'WBC', value: '18,200/uL' }, { label: 'CRP', value: '210 mg/L' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'There is a tender palpable LLQ mass with localized guarding and no generalized rigidity.', prompt: 'What is the best immediate action?',
      options: [
        o('Discharge on oral antibiotics and ibuprofen', false, 'Fever, leukocytosis and a mass suggest complicated diverticulitis needing imaging and admission; NSAIDs increase perforation risk.'),
        o("NPO, fluids, cultures, antibiotics, CT", true, 'In full: NPO, IV fluids, blood cultures, IV piperacillin-tazobactam (or ceftriaxone plus metronidazole), stop NSAIDs, analgesia, and CT abdomen and pelvis with IV contrast. Correct. This covers sepsis risk and defines the extent and any abscess.'),
        o('Colonoscopy to find the cause', false, 'Contraindicated in the acute phase because of perforation risk.'),
        o('Barium enema', false, 'Contraindicated.')
      ], teaching: 'Complicated diverticulitis needs imaging, IV antibiotics and bowel rest.' },
    { stage: ST.hx, reveal: 'He is receiving antibiotics. His abdomen is tender in the LLQ with a mass.', prompt: 'Which assessment helps most?',
      options: [
        o('Ask about his knee pain only', false, 'Not the priority.'),
        o("Peritonitis, risk drugs, cancer and fistula symptoms", true, 'In full: Check for generalized peritonitis, risk factors (NSAIDs, steroids, immunosuppression), change in bowel habit or weight loss (cancer), and urinary symptoms (fistula). Correct. These determine severity and the need for surgery, and they flag malignancy and fistula.'),
        o('Examine only the knee', false, 'Not relevant.'),
        o('Ask about family history of diabetes', false, 'Not discriminating.')
      ], teaching: 'Weight loss or a change in habit raises the possibility of cancer needing colonoscopy later.' },
    { stage: ST.test, reveal: 'Exam shows localized guarding only. Creatinine normal.', prompt: 'What is the best imaging?',
      options: [
        o('Abdominal ultrasound only', false, 'Limited for deep pelvic abscess and extent.'),
        o("CT abdomen and pelvis with IV contrast", true, 'In full: CT abdomen and pelvis with IV contrast. Correct. CT shows sigmoid diverticulitis with a 5 cm pericolic abscess (Hinchey Ib/II) without free air.'),
        o('MRI pelvis', false, 'Slower and not first line.'),
        o('Plain radiograph', false, 'Insensitive.')
      ], teaching: 'CT stages diverticulitis and guides drainage.' },
    { stage: ST.mgmt, reveal: 'CT: sigmoid diverticulitis with a 5 cm pericolic abscess, no free air or fistula.', prompt: 'Which plan is correct?',
      options: [
        o('Antibiotics alone for 14 days regardless of abscess size', false, 'Abscesses >3-4 cm usually need drainage.'),
        o("Antibiotics, CT-guided drainage, later colonoscopy", true, 'In full: Continue IV antibiotics, bowel rest, and CT-guided percutaneous drainage of the abscess; switch to oral antibiotics when improved; colonoscopy at 6-8 weeks; discuss elective resection if recurrent; avoid NSAIDs. Correct. Drainage plus antibiotics treats Hinchey II; colonoscopy excludes cancer.'),
        o('Immediate Hartmann procedure', false, 'Reserved for Hinchey III-IV or failed drainage.'),
        o('Colonoscopy this week', false, 'Perforation risk.')
      ], teaching: 'Contraindication check: no colonoscopy in the acute phase and no NSAIDs.' }
  ],
  debrief: {
    diagnosis: 'Complicated sigmoid diverticulitis with pericolic abscess (Hinchey II).',
    pivots: ['Fever, leukocytosis and a tender mass triggered CT instead of outpatient treatment.', 'CT showed a 5 cm abscess suitable for percutaneous drainage.', 'NSAIDs were stopped.', 'Colonoscopy was deferred 6-8 weeks to exclude cancer.'],
    mimicsExcluded: ['Appendicitis: left-sided with sigmoid findings on CT.', 'Colon cancer perforation: to be excluded by delayed colonoscopy.', 'Ischemic colitis: segmental diverticular inflammation instead.', 'Ovarian pathology: male patient.'],
    takeaways: ['Abscess >3-4 cm: percutaneous drainage.', 'Hinchey III-IV: surgery.', 'Colonoscopy 6-8 weeks after complicated disease.', 'Stop NSAIDs.']
  }
}
]
