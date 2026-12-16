/** English Wikipedia article titles that supply the pictures for each module, anatomy first and then one list per pathology. */
export interface Imagery { lead: string; anatomy: string[]; topics: Record<string, string[]> }

export const IMAGERY: Record<string, Imagery> = {
  heart: { lead: 'Heart', anatomy: ['Heart', 'Coronary circulation', 'Pericardium'], topics: {
    acs: ['Acute coronary syndrome', 'Myocardial infarction', 'Electrocardiography in myocardial infarction'], dissection: ['Aortic dissection'],
    pericarditis: ['Pericarditis', 'Cardiac tamponade'], adhf: ['Heart failure', 'Cardiogenic shock'] } },
  lungs: { lead: 'Lung', anatomy: ['Lung', 'Trachea', 'Pleural cavity'], topics: {
    pe: ['Pulmonary embolism'], cap: ['Pneumonia'], obstructive: ['Asthma', 'Chronic obstructive pulmonary disease'],
    pneumothorax: ['Pneumothorax', 'Tension pneumothorax'], effusion: ['Pleural effusion', 'Empyema'] } },
  liver: { lead: 'Liver', anatomy: ['Liver', 'Gallbladder', 'Bile duct'], topics: {
    cholangitis: ['Cholangitis', 'Endoscopic retrograde cholangiopancreatography'], cirrhosis: ['Cirrhosis', 'Spontaneous bacterial peritonitis', 'Hepatorenal syndrome'],
    alf: ['Acute liver failure', 'Paracetamol poisoning'], gallbladder: ['Cholecystitis', 'Gallstone'] } },
  stomach: { lead: 'Stomach', anatomy: ['Stomach', 'Pancreas', 'Duodenum'], topics: {
    'ulcer-bleed': ['Peptic ulcer disease', 'Upper gastrointestinal bleeding'], variceal: ['Esophageal varices'], pancreatitis: ['Pancreatitis'],
    mesenteric: ['Mesenteric ischemia'], perforation: ['Peptic ulcer disease', 'Pneumoperitoneum'] } },
  intestines: { lead: 'Large intestine', anatomy: ['Small intestine', 'Large intestine', 'Appendix (anatomy)'], topics: {
    sbo: ['Bowel obstruction'], appendicitis: ['Appendicitis'], diverticular: ['Diverticulitis'], colitis: ['Ulcerative colitis', 'Toxic megacolon'] } },
  spleen: { lead: 'Spleen', anatomy: ['Spleen'], topics: {
    trauma: ['Spleen', 'Abdominal trauma'], splenomegaly: ['Splenomegaly'], thrombocytopenia: ['Immune thrombocytopenia', 'Thrombotic thrombocytopenic purpura'], asplenia: ['Asplenia', 'Splenectomy'] } },
  kidneys: { lead: 'Kidney', anatomy: ['Kidney', 'Ureter', 'Nephron'], topics: {
    aki: ['Acute kidney injury'], hyperkalemia: ['Hyperkalemia'], nephrotic: ['Nephrotic syndrome'], nephritic: ['Nephritic syndrome', 'Glomerulonephritis'], urosepsis: ['Pyelonephritis', 'Hydronephrosis'] } },
  bladder: { lead: 'Urinary bladder', anatomy: ['Urinary bladder', 'Prostate', 'Urethra'], topics: {
    retention: ['Urinary retention'], prostatitis: ['Prostatitis', 'Cystitis'], hematuria: ['Hematuria', 'Bladder cancer'], injury: ['Pelvic fracture', 'Urethral stricture'] } },
  brain: { lead: 'Human brain', anatomy: ['Human brain', 'Circle of Willis', 'Cerebral cortex'], topics: {
    'ischemic-stroke': ['Stroke', 'Ischemic stroke'], ich: ['Intracerebral hemorrhage'], sah: ['Subarachnoid hemorrhage'], 'cns-infection': ['Meningitis', 'Encephalitis'], 'status-epilepticus': ['Status epilepticus'] } },
  spine: { lead: 'Spinal cord', anatomy: ['Spinal cord', 'Vertebral column', 'Cauda equina'], topics: {
    'cauda-equina': ['Cauda equina syndrome'], compression: ['Spinal cord compression', 'Epidural abscess'], trauma: ['Spinal cord injury'], myelopathy: ['Transverse myelitis', 'Guillain–Barré syndrome'] } },
  headneck: { lead: 'Human eye', anatomy: ['Human eye', 'Larynx', 'Pharynx'], topics: {
    airway: ['Epiglottitis', 'Angioedema'], pharynx: ['Peritonsillar abscess', 'Pharyngitis'], 'vision-loss': ['Central retinal artery occlusion', 'Retinal detachment', 'Giant-cell arteritis'], 'red-eye': ['Glaucoma', 'Orbital cellulitis'] } }
}
export const MODULE_ICON: Record<string, string> = {
  heart: 'HeartPulse', lungs: 'Wind', liver: 'FlaskConical', stomach: 'Utensils', intestines: 'Waypoints', spleen: 'Droplet',
  kidneys: 'Bean', bladder: 'Droplets', brain: 'Brain', spine: 'Bone', headneck: 'Eye'
}
