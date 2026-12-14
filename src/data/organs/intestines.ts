import type { OrganClinicalModule } from '../../types/clinical'
import { intestineCases } from './cases/intestineCases'

const uptodate = (q: string) => `https://www.uptodate.com/contents/search?search=${encodeURIComponent(q)}`
const pubmed = (q: string) => `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(q)}`

export const intestines: OrganClinicalModule = {
  id: 'intestines',
  name: 'Lower GI & Intestines',
  system: 'gi',
  presentation: 'Acute abdominal pain, vomiting with distension, and rectal bleeding: small bowel obstruction, appendicitis, diverticulitis and lower GI bleeding, acute severe colitis.',
  bedside: {
    steps: [
      { phase: 'Stabilize', title: 'Shock, sepsis and surgical abdomen', items: [
        'Resuscitate first: two large-bore IVs, balanced crystalloid, lactate, type and screen. Hypotension with abdominal pain and distension suggests perforation, strangulation or hemorrhage.',
        'Peritonitis (rigidity, rebound, guarding), free air, or a strangulated hernia needs surgery before further workup.',
        'Brisk rectal bleeding with shock may be an upper source: BUN:Cr >30, melena, or nasogastric aspirate; do EGD first if suspected.',
        'Red flags: lactate >2 mmol/L, fever with tachycardia, bloody diarrhea >6/day, absent bowel sounds with distension, irreducible painful hernia, age >65 with new pain.'] },
      { phase: 'History', title: 'Pain pattern and bowel function', items: [
        'Periumbilical pain migrating to the right lower quadrant with anorexia, nausea, then fever: appendicitis.',
        'Colicky pain, vomiting, distension, obstipation, prior abdominal surgery or hernia: small bowel obstruction (adhesions about 60%).',
        'Left lower quadrant pain, fever, change in bowel habit, prior diverticulosis: diverticulitis.',
        'Painless large-volume hematochezia in an older patient on NSAIDs or anticoagulants: diverticular bleeding; bloody diarrhea with urgency, weight loss: inflammatory bowel disease; recent antibiotics with watery diarrhea: Clostridioides difficile.',
        'Ask about hernias, malignancy, radiation, steroids, immunosuppression, travel, last bowel movement and flatus.'] },
      { phase: 'Examine', title: 'Abdominal and rectal exam', items: [
        'McBurney point tenderness, Rovsing, psoas and obturator signs (appendicitis); LLQ tenderness with a mass (diverticular abscess).',
        'Distended tympanitic abdomen, high-pitched or absent bowel sounds, scars, and all hernial orifices (obstruction).',
        'Peritonitis (guarding, rebound, rigidity) points to perforation; pain out of proportion to the exam points to ischemia.',
        'Digital rectal exam: blood, mass, impaction; look for perianal fistula or abscess (Crohn).'] },
      { phase: 'Test', title: 'Initial tests', items: [
        'CBC, CRP, BMP, lactate, lipase, LFTs, urinalysis, pregnancy test; stool C. difficile PCR and cultures if diarrhea.',
        'CT abdomen and pelvis with IV contrast is the first-line study for most acute abdomen (sensitivity about 90-95% for appendicitis, diverticulitis and obstruction); ultrasound first in children and pregnancy.',
        'Upright chest or abdominal radiograph for free air; limited sensitivity for obstruction (about 70%).',
        'Risk scores: Alvarado or AIR for appendicitis, Hinchey for diverticulitis, Truelove and Witts for colitis, Oakland for lower GI bleeding.'] }
    ],
    nextBestStep: [
      { when: 'Peritonitis, free air or strangulated hernia', action: 'Resuscitate, broad-spectrum antibiotics (piperacillin-tazobactam 4.5 g), and emergent surgery.', urgent: true },
      { when: 'Distension, vomiting, obstipation with a transition point on CT and signs of ischemia (lactate, wall thickening, closed loop)', action: 'Strangulated small bowel obstruction: urgent laparotomy after resuscitation and nasogastric decompression.', urgent: true },
      { when: 'Toxic colitis: >6 bloody stools per day with HR >90, temperature >37.8, Hb <10.5, CRP >30 or colonic dilation >6 cm', action: 'Acute severe ulcerative colitis or toxic megacolon: IV methylprednisolone 60 mg/day, stop opioids and anticholinergics, check C. difficile, surgical consult, plan rescue therapy at day 3.', urgent: true },
      { when: 'Hemodynamically unstable hematochezia', action: 'Resuscitate, exclude upper bleeding, CT angiography, then colonoscopy or embolization; transfuse at Hb <7 g/dL (8 with cardiovascular disease).', urgent: true },
      { when: 'RLQ pain with Alvarado ≥7 or positive CT', action: 'Appendicitis: IV antibiotics and appendectomy within 24 hours (non-operative therapy is an option for uncomplicated disease).' },
      { when: 'LLQ pain with CT showing diverticulitis', action: 'Uncomplicated: outpatient care with selective antibiotics; abscess >3-4 cm: percutaneous drainage; Hinchey III-IV: surgery.' },
      { when: 'Stable bleed with Oakland score ≤8', action: 'Low risk: outpatient colonoscopy; otherwise admit and prepare with 4-6 L PEG for colonoscopy within 24 hours.' }
    ]
  },
  pathologies: [
    {
      id: 'sbo', name: 'Small Bowel Obstruction',
      definition: 'Mechanical blockage of the small intestinal lumen. High-grade or closed-loop obstruction can strangulate within hours.',
      etiology: ['Postoperative adhesions (about 60%)', 'Incarcerated hernia (second most common)', 'Malignancy, Crohn stricture, volvulus, intussusception', 'Gallstone ileus, bezoar'],
      riskFactors: ['Prior abdominal or pelvic surgery', 'Abdominal wall hernia', 'Malignancy, radiation, inflammatory bowel disease', 'Age >65'],
      pathophysiology: [
        { mechanism: 'Obstruction traps gas and fluid proximally with bowel distension', sign: 'Colicky pain, vomiting (bilious in proximal), distension, high-pitched tinkling sounds' },
        { mechanism: 'Bowel wall edema and third spacing', sign: 'Hypovolemia, tachycardia, hyponatremia, AKI' },
        { mechanism: 'Raised intraluminal pressure compromises venous then arterial flow', sign: 'Constant pain, fever, leukocytosis, lactate rise: strangulation' },
        { mechanism: 'Complete obstruction blocks passage', sign: 'Obstipation, no flatus' }
      ],
      diagnostics: {
        criteria: ['Clinical: colicky pain, vomiting, distension and obstipation; CT with IV contrast confirms the transition point and complications.', 'High-grade obstruction: abrupt transition with collapsed distal bowel; closed loop: two points of obstruction with a U-shaped loop.', 'Strangulation signs on CT: reduced wall enhancement, wall thickening, mesenteric edema, free fluid, pneumatosis.'],
        cutoffs: ['Small bowel diameter >3 cm; cecum >9-12 cm for large bowel', 'Lactate >2 mmol/L and WBC >12,000 raise suspicion of ischemia', 'Water-soluble contrast (100 mL Gastrografin): contrast reaching the colon within 24 hours predicts resolution (sensitivity about 97%)', 'Radiograph sensitivity about 70%; CT 90-95%'],
        goldStandard: 'CT abdomen and pelvis with IV contrast.'
      },
      management: {
        acute: ['NPO, nasogastric decompression if vomiting, balanced crystalloid, electrolytes (potassium, magnesium).', 'Analgesia and antiemetics; no routine antibiotics unless ischemia or perforation.', 'Serial abdominal exams and lactate every 6-8 hours.', 'Water-soluble contrast study for adhesive obstruction to guide non-operative therapy.'],
        definitive: ['Non-operative trial 48-72 hours for partial adhesive obstruction without peritonitis, ischemia or closed loop.', 'Hernia repair; resection for strangulated or necrotic bowel.', 'Treat malignancy or Crohn stricture as indicated.'],
        interventional: ['Emergent laparotomy or laparoscopy: peritonitis, strangulation, closed loop, complete obstruction with failed conservative therapy at 72 hours.', 'Endoscopic stenting for malignant colonic obstruction as bridge to surgery.', 'Reduction and repair for incarcerated hernia.', 'Second-look surgery when bowel viability is uncertain.']
      }
    },
    {
      id: 'appendicitis', name: 'Acute Appendicitis',
      definition: 'Inflammation of the vermiform appendix from luminal obstruction (fecalith, lymphoid hyperplasia), which can progress to gangrene and perforation within 24-72 hours.',
      etiology: ['Fecalith or lymphoid hyperplasia', 'Tumor (carcinoid, mucinous), parasites', 'Crohn disease'],
      riskFactors: ['Age 10-30', 'Male sex', 'Delayed presentation', 'Family history'],
      pathophysiology: [
        { mechanism: 'Obstruction raises intraluminal pressure and visceral afferents fire', sign: 'Vague periumbilical pain with anorexia and nausea' },
        { mechanism: 'Transmural inflammation irritates the parietal peritoneum', sign: 'Migration to RLQ, McBurney tenderness, rebound' },
        { mechanism: 'Ischemia and necrosis then perforation', sign: 'Fever, rigidity, abscess or generalized peritonitis' }
      ],
      diagnostics: {
        criteria: ['Alvarado score (10 points): migration of pain 1, anorexia 1, nausea or vomiting 1, RLQ tenderness 2, rebound 1, temperature ≥37.3 C 1, leukocytosis >10,000 2, neutrophilia >75% 1.', '0-3 low (rule out), 4-6 equivocal (image), 7-10 high (surgical consult).', 'Imaging: ultrasound first in children and pregnancy (non-compressible tube >6 mm, appendicolith); CT otherwise.'],
        cutoffs: ['Appendiceal diameter >6-7 mm on CT with wall enhancement and fat stranding', 'WBC >10,000 and CRP raised increase probability', 'Perforation risk rises beyond 36-48 hours of symptoms', 'CT sensitivity about 95%'],
        goldStandard: 'CT abdomen and pelvis with IV contrast (ultrasound in children and pregnancy); pathology confirms.'
      },
      management: {
        acute: ['NPO, IV fluids, analgesia (opioids do not mask the diagnosis).', 'Preoperative antibiotics (ceftriaxone plus metronidazole or piperacillin-tazobactam).', 'Surgical consultation; check pregnancy status.'],
        definitive: ['Laparoscopic appendectomy within 24 hours is standard.', 'Uncomplicated appendicitis can be treated with antibiotics alone (CODA: about 29% required appendectomy by 90 days); recurrence risk about 30% at 1 year.', 'Complicated (perforated, abscess): 4 days of postoperative antibiotics (STOP-IT).'],
        interventional: ['Percutaneous drainage for abscess >3 cm followed by antibiotics; interval appendectomy selectively.', 'Colonoscopy after treatment of complicated appendicitis in patients over 40 to exclude neoplasm.', 'Open surgery for generalized peritonitis.', 'Laparoscopy as a diagnostic tool in equivocal cases (young women).']
      }
    },
    {
      id: 'diverticular', name: 'Diverticulitis and Diverticular Bleeding',
      definition: 'Diverticulitis is inflammation or infection of colonic diverticula (sigmoid in 95%). Diverticular bleeding is painless arterial hemorrhage from a vasa recta at the diverticular neck.',
      etiology: ['Obstruction of a diverticulum by a fecalith with bacterial overgrowth', 'Vasa recta erosion at the diverticular dome (bleeding)'],
      riskFactors: ['Age >50, low fiber diet, obesity', 'NSAIDs, aspirin, steroids, opioids', 'Smoking', 'Anticoagulant use (bleeding)'],
      pathophysiology: [
        { mechanism: 'Pericolic inflammation', sign: 'LLQ pain, fever, leukocytosis, change in bowel habits' },
        { mechanism: 'Abscess or perforation', sign: 'Palpable mass, peritonitis, sepsis' },
        { mechanism: 'Chronic inflammation leads to fistula or stricture', sign: 'Pneumaturia, fecaluria, obstruction' },
        { mechanism: 'Erosion of a vasa recta', sign: 'Sudden painless large-volume hematochezia' }
      ],
      diagnostics: {
        criteria: ['CT with IV contrast: pericolic fat stranding, wall thickening >4 mm, diverticula, abscess or free air.', 'Hinchey: I pericolic abscess or phlegmon; II pelvic, distant or retroperitoneal abscess; III purulent peritonitis; IV feculent peritonitis.', 'Oakland score for lower GI bleeding (age, sex, prior LGIB admission, rectal exam blood, HR, SBP, Hb): ≤8 points predicts safe discharge (about 95%).'],
        cutoffs: ['Abscess >3-4 cm: percutaneous drainage', 'Hemoglobin <7 g/dL (8 if cardiovascular disease): transfuse', 'Colonoscopy 6-8 weeks after complicated diverticulitis', 'Bleeding stops spontaneously in about 75%'],
        goldStandard: 'CT abdomen and pelvis with IV contrast; colonoscopy for bleeding and for follow-up of complicated disease.'
      },
      management: {
        acute: ['Uncomplicated: outpatient, clear liquids, selective antibiotics (observation is non-inferior in immunocompetent patients); antibiotics if immunocompromised, sepsis or comorbidity (amoxicillin-clavulanate 875/125 mg twice daily or ciprofloxacin plus metronidazole for 4-7 days).', 'Complicated: IV piperacillin-tazobactam or ceftriaxone plus metronidazole, bowel rest.', 'Bleeding: resuscitate, hold anticoagulants and NSAIDs, CT angiography if unstable.'],
        definitive: ['Fiber, weight loss, avoid NSAIDs; elective colectomy individualized after complicated disease.', 'Colonoscopy after recovery to exclude cancer.', 'Diverticular bleeding: colonoscopy within 24 hours with endoscopic clips or banding.'],
        interventional: ['Percutaneous drainage for abscess >3-4 cm', 'Hartmann procedure or primary anastomosis with diversion for Hinchey III-IV', 'Mesenteric angioembolization for refractory bleeding', 'Surgery for fistula, stricture or recurrent complicated disease']
      }
    },
    {
      id: 'colitis', name: 'Acute Severe Colitis and Toxic Megacolon',
      definition: 'Severe ulcerative colitis (Truelove and Witts) or infectious colitis with systemic toxicity; toxic megacolon is colonic dilation >6 cm with systemic toxicity.',
      etiology: ['Ulcerative colitis or Crohn colitis flare', 'Clostridioides difficile', 'CMV in immunosuppressed patients', 'Ischemic colitis'],
      riskFactors: ['Extensive ulcerative colitis, prior hospitalization', 'Recent antibiotics or PPI (C. difficile)', 'Immunosuppression', 'Opioids, anticholinergics, antidiarrheals'],
      pathophysiology: [
        { mechanism: 'Transmural inflammation with mucosal ulceration', sign: 'Bloody diarrhea, urgency, tenesmus' },
        { mechanism: 'Systemic inflammation and protein loss', sign: 'Fever, tachycardia, anemia, hypoalbuminemia, raised CRP' },
        { mechanism: 'Muscle paralysis from nitric oxide and inflammation', sign: 'Colonic dilation >6 cm, risk of perforation' }
      ],
      diagnostics: {
        criteria: ['Truelove and Witts severe: ≥6 bloody stools/day plus any of HR >90, temperature >37.8 C, Hb <10.5 g/dL, ESR >30 mm/h or CRP >30 mg/L.', 'Toxic megacolon: transverse colon >6 cm (cecum >9 cm) plus toxicity.', 'Test stool for C. difficile and cultures; flexible sigmoidoscopy with biopsies for CMV.'],
        cutoffs: ['Oxford day-3 criteria: stool frequency >8/day, or 3-8 with CRP >45 mg/L predicts steroid failure (about 85%)', 'Albumin <3.0 g/dL poor prognosis', 'Perforation mortality about 20-40%', 'Colectomy rate about 25-30% in the first admission'],
        goldStandard: 'Endoscopy with biopsy (avoid full colonoscopy in severe colitis); abdominal radiograph or CT for dilation and perforation.'
      },
      management: {
        acute: ['IV methylprednisolone 60 mg daily (or hydrocortisone 100 mg every 6-8 h), IV fluids, correct potassium and anemia, VTE prophylaxis with LMWH.', 'Stop NSAIDs, opioids, anticholinergics and antidiarrheals; NPO or low residue diet.', 'Treat C. difficile if positive: vancomycin 125 mg orally four times daily or fidaxomicin 200 mg twice daily for 10 days.', 'Toxic megacolon: NG decompression, broad-spectrum antibiotics, urgent surgical review.'],
        definitive: ['Rescue therapy at day 3-5 if no response: infliximab 5 mg/kg or cyclosporine 2 mg/kg IV.', 'Maintenance with biologic or immunomodulator.', 'Smoking and vaccination review; CMV treatment (ganciclovir) if proven.'],
        interventional: ['Subtotal colectomy with end ileostomy for perforation, toxic megacolon, hemorrhage or failure of rescue therapy', 'Percutaneous or endoscopic decompression is rarely used', 'Ileal pouch-anal anastomosis staged later', 'Colonoscopic surveillance after 8 years of disease']
      }
    }
  ],
  differentials: {
    title: 'Acute abdomen and rectal bleeding: lower GI diagnoses and mimics',
    rows: [
      { condition: 'Small bowel obstruction', history: 'Colicky pain, bilious vomiting, obstipation, prior surgery or hernia', exam: 'Distension, high-pitched sounds, scars, incarcerated hernia', ecgLabs: 'Lactate, WBC, electrolytes; hypokalemia', imagingFirstLine: 'Abdominal radiograph (air-fluid levels)', imagingGoldStandard: 'CT abdomen with IV contrast (transition point)', contraindications: 'Oral barium; delay in surgery for strangulation; opioids for pain relief without reassessment; laxatives' },
      { condition: 'Acute appendicitis', history: 'Periumbilical pain migrating to RLQ, anorexia, nausea, low fever', exam: 'McBurney tenderness, rebound, Rovsing, psoas signs', ecgLabs: 'Leukocytosis, CRP; Alvarado ≥7', imagingFirstLine: 'Ultrasound in children and pregnancy', imagingGoldStandard: 'CT abdomen and pelvis with IV contrast', contraindications: 'Discharging with analgesia without reassessment; delaying surgery >48 hours; steroids' },
      { condition: 'Acute diverticulitis', history: 'LLQ pain, fever, change in bowel habit', exam: 'LLQ tenderness, mass, peritonitis if perforated', ecgLabs: 'Leukocytosis, CRP >50', imagingFirstLine: 'CT with IV contrast', imagingGoldStandard: 'CT (colonoscopy 6-8 weeks later)', contraindications: 'Colonoscopy or barium enema in the acute phase; NSAIDs; delaying drainage of an abscess' },
      { condition: 'Diverticular or other lower GI bleed', history: 'Painless hematochezia, NSAIDs or anticoagulants', exam: 'Orthostasis, blood on rectal exam', ecgLabs: 'Hb falling, BUN:Cr <30 (suggests lower source), Oakland score', imagingFirstLine: 'CT angiography if unstable', imagingGoldStandard: 'Colonoscopy after prep (within 24 h)', contraindications: 'Colonoscopy without prep in unstable patient; transfusing to Hb >10; stopping all antithrombotics without risk assessment' },
      { condition: 'Acute severe ulcerative colitis / C. difficile', history: 'Bloody diarrhea >6/day, urgency, recent antibiotics for C. difficile', exam: 'Tachycardia, distension, tenderness, fever', ecgLabs: 'CRP >30, Hb <10.5, albumin low; stool toxin or PCR positive', imagingFirstLine: 'Abdominal radiograph (dilation, thumbprinting)', imagingGoldStandard: 'Flexible sigmoidoscopy with biopsy; CT if perforation suspected', contraindications: 'Antimotility drugs, opioids, anticholinergics; full colonoscopy; delaying surgical review' },
      { condition: 'Acute mesenteric ischemia / ischemic colitis', history: 'Severe pain out of proportion, AF, vascular disease, hypotension', exam: 'Soft abdomen early, peritonitis late', ecgLabs: 'Lactate rising, metabolic acidosis', imagingFirstLine: 'CT angiography', imagingGoldStandard: 'CT angiography / angiography', contraindications: 'Vasopressors without volume; delaying anticoagulation; colonoscopy in gangrene' },
      { condition: 'Extra-intestinal mimics: ectopic pregnancy, ovarian torsion, testicular torsion, ureteric stone, AAA', history: 'Young woman with amenorrhea; sudden severe pelvic or scrotal pain; flank pain', exam: 'Adnexal tenderness, high-riding testis, pulsatile mass', ecgLabs: 'Positive beta-hCG; hematuria; normal WBC', imagingFirstLine: 'Pelvic or scrotal Doppler ultrasound; bedside aorta ultrasound', imagingGoldStandard: 'CT or surgical exploration', contraindications: 'CT in an unstable woman before beta-hCG; delaying surgery for testicular torsion (salvage <6 hours); anticoagulants if AAA' }
    ]
  },
  pearls: [
    'Obtain a CT with IV contrast for most adults with acute abdominal pain; plain films add little.',
    'Water-soluble contrast reaching the colon within 24 hours predicts adhesive SBO resolution without surgery.',
    'Strangulation signs: constant pain, fever, leukocytosis, raised lactate, wall thickening: do not wait 72 hours.',
    'Analgesia does not mask appendicitis; give it early.',
    'Perforation risk in appendicitis increases after about 36 hours of symptoms.',
    'Hematochezia with hemodynamic instability may be an upper GI bleed in about 10-15% of cases.',
    'Never perform full colonoscopy in acute severe colitis: sigmoidoscopy suffices and avoids perforation.',
    'C. difficile must be excluded in every flare of inflammatory bowel disease with diarrhea.'
  ],
  pitfalls: [
    { trap: 'Giving opioids and observing a distended, vomiting patient with fever and rising lactate', why: 'Strangulated obstruction needs surgery within hours; delay increases bowel loss and mortality', fix: 'Obtain CT, repeat lactate, and call surgery when strangulation signs appear.' },
    { trap: 'Using antimotility drugs in severe colitis', why: 'They precipitate toxic megacolon', fix: 'Stop loperamide, opioids and anticholinergics; start IV steroids and check C. difficile.' },
    { trap: 'Starting steroids in a colitis flare before testing for C. difficile', why: 'Infection can worsen on steroids', fix: 'Send stool PCR and treat infection, with steroids if the flare is also severe.' },
    { trap: 'Missing appendicitis in older adults or pregnant women', why: 'Atypical presentations and delayed perforation', fix: 'Use CT (or ultrasound and MRI in pregnancy) and low thresholds.' },
    { trap: 'Colonoscopy during acute diverticulitis', why: 'Risk of perforation', fix: 'Defer for 6-8 weeks.' },
    { trap: 'Discharging a patient with a high Oakland score after hematochezia', why: 'Risk of rebleed and anemia', fix: 'Admit if Oakland >8, unstable, or anticoagulated.' }
  ],
  cases: intestineCases,
  references: [
    { title: 'WSES guidelines for the management of acute small bowel obstruction', source: 'WSES', kind: 'Guideline', url: pubmed('WSES guidelines for the management of adhesive small bowel obstruction') },
    { title: 'WSES Jerusalem guidelines for diagnosis and treatment of acute appendicitis', source: 'WSES', kind: 'Guideline', url: pubmed('WSES Jerusalem guidelines for diagnosis and treatment of acute appendicitis') },
    { title: 'Antibiotics versus Appendectomy for Acute Appendicitis (CODA)', source: 'PubMed search', kind: 'PubMed', url: pubmed('CODA collaborative antibiotics versus appendectomy for appendicitis trial') },
    { title: 'AGA Clinical Practice Update on Management of Acute Diverticulitis', source: 'AGA', kind: 'Guideline', url: pubmed('AGA Clinical Practice Update on Medical Management of Colonic Diverticulitis') },
    { title: 'ACG Clinical Guideline: Management of Patients With Acute Lower Gastrointestinal Bleeding', source: 'ACG', kind: 'Guideline', url: pubmed('ACG Clinical Guideline Management of Patients With Acute Lower Gastrointestinal Bleeding') },
    { title: 'ACG Clinical Guideline: Ulcerative Colitis in Adults', source: 'ACG', kind: 'Guideline', url: pubmed('ACG Clinical Guideline Ulcerative Colitis in Adults') },
    { title: 'IDSA/SHEA clinical practice guideline update on Clostridioides difficile infection', source: 'IDSA/SHEA', kind: 'Guideline', url: pubmed('2021 Focused Update Guidelines on Management of Clostridioides difficile Infection in Adults IDSA SHEA') },
    { title: 'Small bowel obstruction in adults', source: 'UpToDate', kind: 'UpToDate', url: uptodate('small bowel obstruction in adults') },
    { title: 'Acute appendicitis in adults: diagnosis and management', source: 'UpToDate', kind: 'UpToDate', url: uptodate('acute appendicitis in adults diagnosis') },
    { title: 'Acute diverticulitis: clinical manifestations and treatment', source: 'UpToDate', kind: 'UpToDate', url: uptodate('acute colonic diverticulitis treatment') },
    { title: 'Approach to acute lower gastrointestinal bleeding', source: 'UpToDate', kind: 'UpToDate', url: uptodate('approach to acute lower gastrointestinal bleeding in adults') },
    { title: 'Management of severe ulcerative colitis and toxic megacolon', source: 'UpToDate', kind: 'UpToDate', url: uptodate('management of the hospitalized adult patient with severe ulcerative colitis') }
  ]
}
