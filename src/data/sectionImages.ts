/** Extra Wikipedia articles so that treatment and bedside sections get pictures of their own. */
export const PROCEDURES: Record<string, string[]> = {
  'heart/acs': ['Percutaneous coronary intervention'], 'heart/dissection': ['Vascular surgery'], 'heart/pericarditis': ['Pericardiocentesis'], 'heart/adhf': ['Positive airway pressure'],
  'lungs/pe': ['Inferior vena cava filter'], 'lungs/cap': ['Oxygen therapy'], 'lungs/obstructive': ['Nebulizer', 'Inhaler'], 'lungs/pneumothorax': ['Chest tube'], 'lungs/effusion': ['Thoracentesis', 'Chest tube'],
  'liver/cholangitis': ['Endoscopic retrograde cholangiopancreatography'], 'liver/cirrhosis': ['Paracentesis'], 'liver/alf': ['Liver transplantation'], 'liver/gallbladder': ['Cholecystectomy'],
  'stomach/ulcer-bleed': ['Esophagogastroduodenoscopy'], 'stomach/variceal': ['Esophageal varices', 'Sengstaken–Blakemore tube'], 'stomach/perforation': ['Laparotomy'],
  'intestines/sbo': ['Nasogastric intubation'], 'intestines/appendicitis': ['Appendectomy'], 'intestines/diverticular': ['Colectomy'], 'intestines/colitis': ['Colectomy'],
  'spleen/trauma': ['Splenectomy'], 'spleen/asplenia': ['Splenectomy'],
  'kidneys/aki': ['Kidney dialysis'], 'kidneys/hyperkalemia': ['Hemodialysis'], 'kidneys/urosepsis': ['Nephrostomy', 'Ureteric stent'],
  'bladder/retention': ['Urinary catheterization'], 'bladder/hematuria': ['Cystoscopy'], 'bladder/injury': ['Suprapubic cystostomy'],
  'brain/ischemic-stroke': ['Thrombectomy'], 'brain/ich': ['Craniotomy'], 'brain/sah': ['Endovascular coiling'], 'brain/cns-infection': ['Lumbar puncture'],
  'spine/cauda-equina': ['Laminectomy'], 'spine/compression': ['Laminectomy'], 'spine/trauma': ['Cervical collar'],
  'headneck/airway': ['Tracheal intubation', 'Cricothyrotomy'], 'headneck/pharynx': ['Incision and drainage']
}
/** Pictures beside the bedside steps: [examination, tests]. */
export const BEDSIDE: Record<string, [string[], string[]]> = {
  heart: [['Jugular venous pressure', 'Auscultation'], ['Electrocardiography', 'Echocardiography']],
  lungs: [['Auscultation'], ['Chest radiograph', 'Arterial blood gas test']],
  liver: [['Jaundice', 'Ascites'], ['Abdominal ultrasonography', 'Liver function tests']],
  stomach: [['Abdominal examination'], ['Esophagogastroduodenoscopy']],
  intestines: [['Abdominal examination'], ['Abdominal x-ray']],
  spleen: [['Splenomegaly'], ['Blood film']],
  kidneys: [['Edema'], ['Urine test strip', 'Renal ultrasonography']],
  bladder: [['Urinary retention'], ['Urinalysis', 'Cystoscopy']],
  brain: [['Glasgow Coma Scale', 'Plantar reflex'], ['CT scan', 'Lumbar puncture']],
  spine: [['Dermatome (anatomy)'], ['Magnetic resonance imaging of the brain', 'Spinal disc herniation']],
  headneck: [['Otoscope', 'Slit lamp'], ['Fundus photography', 'Laryngoscopy']]
}
