import type { OrganClinicalModule } from '../../types/clinical'
import { spleenCases } from './cases/spleenCases'

const uptodate = (q: string) => `https://www.uptodate.com/contents/search?search=${encodeURIComponent(q)}`
const pubmed = (q: string) => `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(q)}`

export const spleen: OrganClinicalModule = {
  id: 'spleen',
  name: 'Spleen',
  system: 'heme',
  presentation: 'Left upper quadrant pain, thrombocytopenia and fever without a spleen: splenic injury, splenomegaly and hypersplenism, ITP versus TTP, and asplenic sepsis.',
  bedside: {
    steps: [
      { phase: 'Stabilize', title: 'Hemorrhage, sepsis and bleeding risk', items: [
        'Blunt trauma with left upper quadrant, left chest or shoulder pain (Kehr sign) and hypotension: treat as intra-abdominal hemorrhage. Two large-bore IVs, activate massive transfusion for ongoing shock.',
        'Fever in an asplenic or hyposplenic patient is an emergency: blood cultures and IV ceftriaxone within the hour.',
        'Platelets <10,000/uL, mucosal bleeding, or neurologic change with thrombocytopenia and anemia: consider TTP, ITP with hemorrhage, or DIC.',
        'Red flags: SBP <90 mmHg after trauma, Hb falling, fever with rigors, schistocytes, platelets <30,000, new neurological deficit.'] },
      { phase: 'History', title: 'Mechanism, infection and drugs', items: [
        'Trauma (motor vehicle collision, fall, sports), recent infectious mononucleosis, abdominal procedures or anticoagulants.',
        'Prior splenectomy or known hyposplenism (sickle cell disease, celiac disease); vaccination history; dog bites (Capnocytophaga).',
        'Bleeding, bruising, recent viral illness or vaccination, heparin exposure, pregnancy, drugs (quinine, linezolid, valproate).',
        'Fever, night sweats, weight loss, early satiety, malignancy, liver disease, travel (malaria), endocarditis risk.'] },
      { phase: 'Examine', title: 'Splenic and hematologic exam', items: [
        'LUQ tenderness, guarding, left lower rib fractures, Kehr sign; hypotension and tachycardia.',
        'Splenomegaly (palpable below the costal margin), hepatomegaly, lymphadenopathy, stigmata of liver disease.',
        'Petechiae, purpura, mucosal bleeding; pallor and jaundice (hemolysis); heart murmur (endocarditis).',
        'Abdominal scar from splenectomy and signs of sepsis in asplenia.'] },
      { phase: 'Test', title: 'Initial tests', items: [
        'FAST ultrasound for free fluid; CT abdomen with IV contrast in stable trauma (grade the injury and look for a vascular blush).',
        'CBC with smear (schistocytes, Howell-Jolly bodies, spherocytes), reticulocytes, LDH, haptoglobin, bilirubin, direct antiglobulin (Coombs) test, coagulation tests.',
        'ADAMTS13 activity before plasma exchange in suspected TTP; PLASMIC score; HIV, hepatitis C, H. pylori testing in ITP.',
        'Blood cultures, malaria smear, EBV and CMV serology for fever with splenomegaly.'] }
    ],
    nextBestStep: [
      { when: 'Blunt abdominal trauma, hypotension and positive FAST', action: 'Hemodynamic instability: damage control laparotomy with splenectomy; activate massive transfusion protocol.', urgent: true },
      { when: 'Stable blunt trauma with CT splenic injury', action: 'Non-operative management with ICU or step-down monitoring; angioembolization for contrast blush or grade IV-V injury; serial hemoglobin.', urgent: true },
      { when: 'Fever (any temperature ≥38 C) in asplenia', action: 'Blood cultures, IV ceftriaxone 2 g (add vancomycin if meningitis or resistant pneumococcus suspected), admit; do not wait for results.', urgent: true },
      { when: 'Thrombocytopenia with schistocytes, fever, neurologic or renal signs', action: 'Suspected TTP: calculate PLASMIC score, send ADAMTS13, start plasma exchange and steroids the same day; avoid platelet transfusion.', urgent: true },
      { when: 'Isolated thrombocytopenia without bleeding or schistocytes', action: 'ITP: observe if platelets ≥30,000 without bleeding; steroids for <30,000 or bleeding; IVIG for emergency.' },
      { when: 'Splenomegaly with cytopenias', action: 'Evaluate for portal hypertension, lymphoproliferative or myeloproliferative disease, infection and hemolysis; imaging, smear, flow cytometry.' }
    ]
  },
  pathologies: [
    {
      id: 'trauma', name: 'Splenic Injury',
      definition: 'Laceration, hematoma or devascularization of the spleen, usually from blunt trauma; the most commonly injured solid organ in blunt abdominal trauma.',
      etiology: ['Blunt abdominal or left lower chest trauma', 'Penetrating injury, iatrogenic injury', 'Spontaneous rupture in infectious mononucleosis, lymphoma or malaria'],
      riskFactors: ['Contact sports and motor vehicle collisions', 'Splenomegaly (mononucleosis, malaria)', 'Anticoagulant use', 'Left lower rib fractures'],
      pathophysiology: [
        { mechanism: 'Capsular tear into a highly vascular organ', sign: 'Hypotension, tachycardia, hemoperitoneum' },
        { mechanism: 'Blood irritates the left hemidiaphragm', sign: 'Kehr sign: referred left shoulder pain' },
        { mechanism: 'Subcapsular hematoma enlarges then ruptures', sign: 'Delayed rupture days to weeks later' },
        { mechanism: 'Loss of filtering function after splenectomy', sign: 'Risk of overwhelming post-splenectomy infection' }
      ],
      diagnostics: {
        criteria: ['FAST: free fluid in the splenorenal recess or pelvis; sensitivity about 80% for hemoperitoneum.', 'CT with IV contrast: AAST grade I-V and vascular blush (active extravasation or pseudoaneurysm).', 'AAST grading: I subcapsular hematoma <10% or laceration <1 cm; II hematoma 10-50% or laceration 1-3 cm; III hematoma >50% or laceration >3 cm; IV hilar or segmental devascularization >25%; V shattered spleen or hilar vascular injury.'],
        cutoffs: ['SBP <90 mmHg or ongoing transfusion requirement: operative', 'Contrast blush or grade IV-V injury: angioembolization', 'Non-operative success about 90% in stable patients', 'Hemoglobin drop >2 g/dL suggests ongoing bleeding'],
        goldStandard: 'CT abdomen with IV contrast (hemodynamically stable); FAST and laparotomy for unstable patients.'
      },
      management: {
        acute: ['Primary survey, two large-bore IVs, balanced transfusion (1:1:1) and tranexamic acid within 3 hours for major hemorrhage.', 'Permissive hypotension until hemorrhage control in penetrating trauma.', 'Stop anticoagulants and antiplatelets; reverse as needed.'],
        definitive: ['Non-operative management with bed rest, serial exams and hemoglobin every 6 hours for 24-48 hours.', 'Activity restriction (6-12 weeks depending on grade).', 'Vaccinate after splenectomy or embolization of major injury.'],
        interventional: ['Splenic artery angioembolization for blush, pseudoaneurysm or grade IV-V injury in stable patients', 'Splenectomy or splenorrhaphy for hemodynamic instability or failed non-operative management', 'Vaccination: pneumococcal, meningococcal ACWY and B, Hib ≥14 days after splenectomy (or before if elective)', 'Lifelong infection precautions and penicillin or macrolide stand-by therapy']
      }
    },
    {
      id: 'splenomegaly', name: 'Splenomegaly and Hypersplenism',
      definition: 'Enlargement of the spleen (>12-13 cm) with or without cytopenias from sequestration (hypersplenism). Massive splenomegaly (>20 cm or below the umbilicus) narrows the diagnosis.',
      etiology: ['Portal hypertension (cirrhosis, portal vein thrombosis)', 'Infiltrative: lymphoma, myeloproliferative neoplasms (myelofibrosis, CML), Gaucher disease', 'Infection: EBV, CMV, malaria, endocarditis, TB, brucellosis', 'Hemolysis: hereditary spherocytosis, autoimmune hemolytic anemia, thalassemia'],
      riskFactors: ['Chronic liver disease', 'Travel to endemic areas', 'Hematologic malignancy', 'Hemoglobinopathy'],
      pathophysiology: [
        { mechanism: 'Increased pooling and destruction of blood cells in the red pulp', sign: 'Anemia, leukopenia, thrombocytopenia' },
        { mechanism: 'Congestion from raised portal pressure', sign: 'Splenomegaly with varices and ascites' },
        { mechanism: 'Infiltration or extramedullary hematopoiesis', sign: 'Massive splenomegaly, early satiety, left shoulder pain' },
        { mechanism: 'Infarction of a large spleen', sign: 'Pleuritic LUQ pain, friction rub' }
      ],
      diagnostics: {
        criteria: ['Ultrasound: craniocaudal length >13 cm (normal 7-12 cm); CT volume for staging.', 'Hypersplenism: splenomegaly plus one or more cytopenias with normal or hypercellular marrow, and correction after splenectomy.', 'Work-up: CBC and smear, reticulocytes, LDH, haptoglobin, liver tests, viral serologies, flow cytometry, JAK2, BCR-ABL, bone marrow biopsy as indicated.'],
        cutoffs: ['Massive splenomegaly: spleen >20 cm or weight >1,000 g', 'Platelets <100,000 or Hb <10 suggests sequestration or marrow failure', 'LDH raised with schistocytes suggests thrombotic microangiopathy', 'Ruptured spleen risk rises with enlargement; avoid contact sports for ≥4 weeks in mononucleosis'],
        goldStandard: 'Ultrasound or CT for size; bone marrow or node biopsy and splenic aspirate or splenectomy only for unexplained disease.'
      },
      management: {
        acute: ['Treat the cause: antimalarials, antibiotics for endocarditis, transfuse for symptomatic anemia.', 'Avoid contact sports and heavy lifting if enlarged (mononucleosis for 4 weeks).', 'Avoid anticoagulation in unrecognized splenic infarction without indication.'],
        definitive: ['Portal hypertension: band ligation and non-selective beta-blockers; transplant evaluation.', 'Myelofibrosis: ruxolitinib or fedratinib for symptomatic splenomegaly; allogeneic transplant when appropriate.', 'Hereditary spherocytosis: folate, consider splenectomy after age 6.'],
        interventional: ['Splenectomy for refractory hypersplenism, autoimmune cytopenias, hereditary spherocytosis or massive symptomatic splenomegaly', 'Partial splenic embolization in selected high-risk patients', 'Pre-splenectomy vaccination ≥14 days earlier', 'Splenic radiation palliation']
      }
    },
    {
      id: 'thrombocytopenia', name: 'ITP versus TTP (Thrombocytopenia)',
      definition: 'Immune thrombocytopenia (ITP) is isolated platelet destruction with platelet count <100,000/uL. TTP is a thrombotic microangiopathy with severe ADAMTS13 deficiency and microangiopathic hemolytic anemia.',
      etiology: ['ITP: autoimmune, post-viral, HIV, hepatitis C, H. pylori, lymphoproliferative', 'TTP: autoimmune anti-ADAMTS13 antibodies (acquired) or inherited deficiency', 'Mimics: DIC, HELLP, HIT, HUS, drug-induced'],
      riskFactors: ['Female sex, autoimmune disease', 'HIV and hepatitis C', 'Pregnancy (TTP, HELLP)', 'Heparin exposure (HIT)'],
      pathophysiology: [
        { mechanism: 'Antibody-coated platelets are removed by splenic macrophages', sign: 'Isolated thrombocytopenia with mucocutaneous bleeding, no anemia or schistocytes' },
        { mechanism: 'Unusually large von Willebrand multimers cause platelet microthrombi', sign: 'Fever, neurological deficits, renal failure, thrombocytopenia' },
        { mechanism: 'Mechanical fragmentation of red cells', sign: 'Schistocytes, raised LDH, low haptoglobin, anemia' }
      ],
      diagnostics: {
        criteria: ['ITP: platelets <100,000/uL with normal Hb, normal smear apart from large platelets, and exclusion of secondary causes.', 'TTP (PLASMIC score 6-7 high risk): platelets <30,000, hemolysis (reticulocytes >2.5%, indirect bilirubin >2 mg/dL or undetectable haptoglobin), no active cancer, no transplant, MCV <90 fL, INR <1.5, creatinine <2.0 mg/dL.', 'ADAMTS13 activity <10% confirms TTP (send before plasma).'],
        cutoffs: ['ITP treatment threshold: platelets <30,000/uL or any significant bleeding', 'Spontaneous severe bleeding rare unless platelets <10,000/uL', 'TTP: ADAMTS13 <10%; mortality >90% untreated', 'Platelet transfusion is avoided in TTP unless life-threatening hemorrhage'],
        goldStandard: 'ITP is a diagnosis of exclusion; ADAMTS13 activity and inhibitor testing for TTP.'
      },
      management: {
        acute: ['ITP: prednisone 1 mg/kg/day (or dexamethasone 40 mg daily for 4 days); IVIG 1 g/kg for bleeding or emergency; platelet transfusion only for life-threatening bleeding.', 'TTP: emergent plasma exchange daily plus methylprednisolone 1 g daily for 3 days; add caplacizumab and rituximab.', 'Avoid platelet transfusions in TTP and heparin in HIT.'],
        definitive: ['ITP second line: thrombopoietin receptor agonists (eltrombopag, romiplostim), rituximab, splenectomy after ≥12 months.', 'TTP: continue exchange until platelets >150,000 for 2 days; monitor ADAMTS13 and relapse.', 'Treat triggers (HIV, H. pylori) and review drugs.'],
        interventional: ['Splenectomy for refractory chronic ITP (response about 60-70%)', 'Therapeutic plasma exchange for TTP', 'Central venous access for exchange', 'Vaccination before splenectomy and long-term follow-up']
      }
    },
    {
      id: 'asplenia', name: 'Asplenia and Overwhelming Post-Splenectomy Infection',
      definition: 'Loss of splenic filtration and opsonization predisposes to rapidly fatal sepsis with encapsulated organisms, with mortality 40-70% if untreated.',
      etiology: ['Surgical splenectomy (trauma, ITP, spherocytosis)', 'Functional asplenia: sickle cell disease, celiac disease', 'Autosplenectomy and radiation'],
      riskFactors: ['First 2-3 years after splenectomy (risk persists for life)', 'Age <5 or >50, immunosuppression', 'Missing vaccination or prophylaxis', 'Dog or cat bites (Capnocytophaga canimorsus)'],
      pathophysiology: [
        { mechanism: 'Impaired clearance of encapsulated bacteria (S. pneumoniae, N. meningitidis, H. influenzae b)', sign: 'Sudden fever, rigors, shock within hours' },
        { mechanism: 'Loss of IgM memory B cells', sign: 'Poor response to polysaccharide antigens' },
        { mechanism: 'Overwhelming bacteremia with DIC', sign: 'Purpura fulminans, adrenal hemorrhage, multiorgan failure' }
      ],
      diagnostics: {
        criteria: ['Any fever ≥38 C in an asplenic patient is OPSI until proven otherwise.', 'Smear: Howell-Jolly bodies, target cells, thrombocytosis after splenectomy.', 'Blood cultures before antibiotics but never delay therapy.'],
        cutoffs: ['Treat within 1 hour of presentation', 'Lactate >2 mmol/L or hypotension: septic shock', 'Platelets <100,000 and DIC indicate severe disease', 'Pneumococcal conjugate then polysaccharide vaccine ≥8 weeks apart'],
        goldStandard: 'Blood cultures and clinical diagnosis; treat first.'
      },
      management: {
        acute: ['Immediate IV ceftriaxone 2 g (add vancomycin 15-20 mg/kg for suspected meningitis or resistant pneumococcus), 30 mL/kg crystalloid, vasopressors for shock.', 'Add clindamycin or linezolid for toxin-mediated shock; consider adrenal insufficiency.', 'Admit to ICU; monitor DIC; dog-bite exposure needs amoxicillin-clavulanate coverage.'],
        definitive: ['Vaccinate: pneumococcal conjugate and polysaccharide, meningococcal ACWY and B, Hib; annual influenza.', 'Education and medical alert bracelet; standby antibiotics (amoxicillin-clavulanate) for fever outside hospital.', 'Penicillin prophylaxis in children and high-risk adults.'],
        interventional: ['Splenic preservation (embolization, splenorrhaphy) when feasible', 'Revaccination every 5 years for pneumococcus', 'Source control for abscess or endocarditis', 'Antimalarial prophylaxis and travel counseling']
      }
    }
  ],
  differentials: {
    title: 'LUQ pain, thrombocytopenia and fever with splenic disease: comparisons and mimics',
    rows: [
      { condition: 'Splenic rupture (trauma)', history: 'Blunt trauma, left rib pain, Kehr sign', exam: 'Hypotension, LUQ tenderness, peritoneal signs', ecgLabs: 'Hb falling, lactate up; FAST positive', imagingFirstLine: 'FAST', imagingGoldStandard: 'CT with IV contrast (stable)', contraindications: 'Anticoagulants; delaying surgery in instability; oral contrast; NSAIDs' },
      { condition: 'Splenic infarct', history: 'AF, sickle cell disease, endocarditis, hypercoagulability; sudden pleuritic LUQ pain', exam: 'LUQ tenderness, friction rub', ecgLabs: 'LDH up, leukocytosis; ECG for AF', imagingFirstLine: 'Ultrasound', imagingGoldStandard: 'CT with wedge-shaped hypodensity', contraindications: 'Delaying anticoagulation in embolic source; splenectomy unless abscess' },
      { condition: 'Splenic abscess', history: 'Fever, LUQ pain, endocarditis, IV drug use, sickle cell disease', exam: 'Splenomegaly, pleural effusion, tenderness', ecgLabs: 'Leukocytosis, positive blood cultures', imagingFirstLine: 'Ultrasound', imagingGoldStandard: 'CT with rim-enhancing collection', contraindications: 'Antibiotics alone for large abscess; delaying drainage; anticoagulation with unrecognized hemorrhage' },
      { condition: 'ITP', history: 'Bruising, mucosal bleeding, recent viral illness or vaccine', exam: 'Petechiae, no splenomegaly, otherwise well', ecgLabs: 'Isolated thrombocytopenia, normal smear, normal INR/LDH', imagingFirstLine: 'No imaging required', imagingGoldStandard: 'Diagnosis of exclusion; marrow if atypical', contraindications: 'Platelet transfusion unless life-threatening; IM injections; NSAIDs and antiplatelets' },
      { condition: 'TTP', history: 'Fever, headache or confusion, abdominal pain, pregnancy, autoimmune disease', exam: 'Neurological deficits, jaundice, petechiae', ecgLabs: 'Platelets <30,000, schistocytes, LDH up, haptoglobin low, ADAMTS13 <10%, creatinine mildly up', imagingFirstLine: 'CT head if neurological deficit', imagingGoldStandard: 'ADAMTS13 activity', contraindications: 'Platelet transfusion; delaying plasma exchange for confirmation; heparin' },
      { condition: 'Massive splenomegaly (CML, myelofibrosis, malaria)', history: 'Early satiety, night sweats, weight loss, travel', exam: 'Palpable spleen below the umbilicus', ecgLabs: 'Leukocytosis with left shift, anemia, tear-drop cells, BCR-ABL, malaria smear', imagingFirstLine: 'Ultrasound', imagingGoldStandard: 'Bone marrow biopsy and molecular tests', contraindications: 'Splenectomy before diagnosis; contact sports; delay in antimalarials' },
      { condition: 'LUQ mimics: left lower lobe pneumonia, pancreatitis, gastric ulcer, pyelonephritis, MI', history: 'Cough, epigastric pain to back, dyspepsia, flank pain', exam: 'Crackles, epigastric tenderness, CVA tenderness', ecgLabs: 'Lipase, troponin, urinalysis', imagingFirstLine: 'Chest radiograph, ECG, ultrasound', imagingGoldStandard: 'CT chest or abdomen', contraindications: 'Anticoagulation without considering splenic hemorrhage; NSAIDs; missing MI' }
    ]
  },
  pearls: [
    'Hemodynamically stable blunt splenic injury is managed non-operatively in about 90% of cases.',
    'Kehr sign (left shoulder pain) is blood under the left hemidiaphragm.',
    'Fever in an asplenic patient is a medical emergency: antibiotics first, tests after.',
    'Avoid platelet transfusion in TTP: it can worsen microthrombi.',
    'Vaccinate against encapsulated organisms at least 14 days before elective splenectomy.',
    'After infectious mononucleosis, avoid contact sports for at least 4 weeks.',
    'Howell-Jolly bodies indicate hyposplenism.',
    'ITP is a diagnosis of exclusion: check HIV, hepatitis C, H. pylori and drugs.'
  ],
  pitfalls: [
    { trap: 'Discharging a young trauma patient with LUQ pain and a normal initial FAST', why: 'FAST can miss early or contained injury', fix: 'Obtain CT with IV contrast for abdominal tenderness or mechanism, or observe with serial exams.' },
    { trap: 'Giving anticoagulants or antiplatelets after splenic injury', why: 'Risk of delayed rupture', fix: 'Hold until bleeding is controlled; use mechanical VTE prophylaxis first.' },
    { trap: 'Waiting for blood culture results in an asplenic patient with fever', why: 'OPSI kills within hours', fix: 'Give ceftriaxone immediately.' },
    { trap: 'Transfusing platelets for TTP with thrombocytopenia', why: 'Fuels microvascular thrombosis', fix: 'Start plasma exchange; transfuse only for life-threatening bleeding.' },
    { trap: 'Missing TTP in a patient labelled ITP', why: 'Schistocytes and hemolysis are overlooked', fix: 'Review the smear and LDH in every thrombocytopenia.' },
    { trap: 'Skipping vaccination before elective splenectomy', why: 'Poor responses after splenectomy', fix: 'Vaccinate at least 14 days earlier.' }
  ],
  cases: spleenCases,
  references: [
    { title: 'Practice management guideline: nonoperative management of blunt injury to the liver and spleen (EAST)', source: 'EAST', kind: 'Guideline', url: pubmed('EAST practice management guideline nonoperative management of blunt injury to the liver and spleen') },
    { title: 'AAST Organ Injury Scale: spleen (2018 revision)', source: 'AAST', kind: 'Guideline', url: pubmed('Spleen injury scale revised 2018 AAST') },
    { title: 'WSES guidelines for management of severe hemorrhage and splenic trauma', source: 'WSES', kind: 'Guideline', url: pubmed('WSES guidelines splenic trauma adult hemodynamically stable management') },
    { title: 'ASH 2019 guidelines for immune thrombocytopenia', source: 'ASH', kind: 'Guideline', url: pubmed('American Society of Hematology 2019 guidelines for immune thrombocytopenia') },
    { title: 'ISTH guidelines for treatment of thrombotic thrombocytopenic purpura', source: 'ISTH', kind: 'Guideline', url: pubmed('ISTH guidelines for treatment of thrombotic thrombocytopenic purpura') },
    { title: 'Prevention and treatment of infection in patients with an absent or hypofunctional spleen (BSH)', source: 'BSH', kind: 'Guideline', url: pubmed('British Society for Haematology guidelines prevention and treatment of infection in patients with an absent or dysfunctional spleen') },
    { title: 'PLASMIC score for TTP', source: 'PubMed search', kind: 'PubMed', url: pubmed('PLASMIC score thrombotic thrombocytopenic purpura Bendapudi') },
    { title: 'Evaluation and management of splenic injury in adults', source: 'UpToDate', kind: 'UpToDate', url: uptodate('splenic injury in adults evaluation and management') },
    { title: 'Approach to the adult with splenomegaly and other splenic disorders', source: 'UpToDate', kind: 'UpToDate', url: uptodate('approach to the adult with splenomegaly') },
    { title: 'Diagnosis of immune thrombocytopenia in adults', source: 'UpToDate', kind: 'UpToDate', url: uptodate('immune thrombocytopenia ITP in adults initial treatment') },
    { title: 'Clinical presentation and diagnosis of thrombotic thrombocytopenic purpura', source: 'UpToDate', kind: 'UpToDate', url: uptodate('thrombotic thrombocytopenic purpura diagnosis treatment') },
    { title: 'Prevention of sepsis in the asplenic patient', source: 'UpToDate', kind: 'UpToDate', url: uptodate('prevention of sepsis in the asplenic patient') }
  ]
}
