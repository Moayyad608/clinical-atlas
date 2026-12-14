/** Labelled anatomy plates (flat vector illustrations). Each part has a legend entry and a one-line clinical note. */
export type Shape =
  | { t: 'ellipse'; cx: number; cy: number; rx: number; ry: number; rot?: number }
  | { t: 'path'; d: string }
  | { t: 'rect'; x: number; y: number; w: number; h: number; r?: number }
  | { t: 'tube'; d: string; w: number }
export interface Part { id: string; label: string; note: string; fill: string; shapes: Shape[]; dash?: boolean; ghost?: boolean; solid?: boolean; clip?: string }
export interface Plate { id: string; title: string; caption: string; viewBox?: string; clips?: Record<string, string>; parts: Part[] }

const E = (cx: number, cy: number, rx: number, ry: number, rot = 0): Shape => ({ t: 'ellipse', cx, cy, rx, ry, rot })
const T = (d: string, w: number): Shape => ({ t: 'tube', d, w })
const P = (d: string): Shape => ({ t: 'path', d })
const R = (x: number, y: number, w: number, h: number, r = 4): Shape => ({ t: 'rect', x, y, w, h, r })

const RED = '#c8504b', BLUE = '#5b7fb8', LBLUE = '#7f9fd4', GOLD = '#e8c15a', BONE = '#efe6d2', GREEN = '#4f9a5b'

const heart: Plate = {
  id: 'heart', title: 'Heart and great vessels', caption: 'Anterior view. The patient left is on the right of the page.',
  parts: [
    { id: 'pericardium', label: 'Pericardial sac', fill: 'none', dash: true, shapes: [E(205, 250, 122, 150)], note: 'Inflammation here is pericarditis; fluid collecting faster than the sac can stretch causes tamponade.' },
    { id: 'ivc', label: 'Inferior vena cava', fill: BLUE, shapes: [T('M150 250 L150 365', 24)], note: 'A plethoric, non-collapsing IVC on ultrasound signals high right atrial pressure (tamponade, right heart failure, PE).' },
    { id: 'svc', label: 'Superior vena cava', fill: BLUE, shapes: [T('M150 38 L150 178', 22)], note: 'Drains the head and arms into the right atrium; central lines end here.' },
    { id: 'aorta', label: 'Aortic root and arch', fill: RED, shapes: [T('M215 195 C205 130 215 80 250 80 C285 80 300 112 296 255', 28)], note: 'Type A dissection involves the ascending aorta and needs emergency surgery; type B starts after the left subclavian.' },
    { id: 'branches', label: 'Arch branches', fill: RED, shapes: [T('M236 84 L222 36', 11), T('M256 80 L260 34', 11), T('M278 90 L322 50', 11)], note: 'Brachiocephalic, left carotid, left subclavian. An arm blood pressure difference above 20 mmHg suggests dissection.' },
    { id: 'pa', label: 'Pulmonary trunk and arteries', fill: LBLUE, shapes: [T('M200 205 C205 165 240 150 285 152', 24), T('M285 152 L345 140', 15)], note: 'Emboli lodge here in PE; RV strain shows as dilated RV and a loud P2.' },
    { id: 'ra', label: 'Right atrium', fill: '#b04a52', shapes: [E(150, 218, 40, 50)], note: 'Sinoatrial node sits at its upper border; atrial fibrillation starts in the atria.' },
    { id: 'rv', label: 'Right ventricle', fill: '#d4727a', shapes: [E(192, 282, 62, 72, 8)], note: 'Forms most of the anterior surface; infarcts with inferior MI (RCA) and causes hypotension with clear lungs.' },
    { id: 'lv', label: 'Left ventricle', fill: RED, shapes: [E(252, 288, 58, 85, -15)], note: 'Pump failure here produces pulmonary edema; the apex is the point of maximal impulse.' },
    { id: 'la', label: 'Left atrial appendage', fill: '#b04a52', shapes: [E(262, 196, 30, 22)], note: 'Main site of thrombus formation in atrial fibrillation.' },
    { id: 'lad', label: 'Left anterior descending artery', fill: GOLD, shapes: [T('M222 205 C216 245 220 295 232 350', 5)], note: 'Supplies the anterior wall and septum. Proximal occlusion causes anterior STEMI (V1 to V4).' },
    { id: 'rca', label: 'Right coronary artery', fill: GOLD, shapes: [T('M172 190 C122 215 118 275 150 325', 5)], note: 'Supplies the inferior wall, RV and the AV node. Occlusion causes inferior STEMI with bradycardia or RV infarct.' }
  ]
}

const LUNG_R = 'M185 150 C170 105 120 95 85 135 C50 185 45 300 62 350 C75 390 150 400 178 375 C186 330 190 250 185 150 Z'
const LUNG_L = 'M215 150 C230 105 280 95 315 135 C350 185 355 300 338 350 C325 390 262 398 232 378 C228 340 232 320 245 305 C225 285 212 250 215 150 Z'
const lungs: Plate = {
  id: 'lungs', title: 'Lungs, airway and pleura', caption: 'Anterior view. The left lung has two lobes and a cardiac notch; the right has three.',
  clips: { r: LUNG_R, l: LUNG_L },
  parts: [
    { id: 'heart', label: 'Heart shadow', fill: RED, ghost: true, shapes: [E(214, 300, 34, 58)], note: '' },
    { id: 'trachea', label: 'Trachea', fill: '#a9bccb', shapes: [T('M200 28 L200 142', 26)], note: 'C-shaped cartilage rings keep it open. Stridor means a fixed upper airway narrowing.' },
    { id: 'bronchi', label: 'Main bronchi', fill: '#a9bccb', shapes: [T('M200 142 L148 182', 19), T('M200 142 L258 178', 15)], note: 'The right bronchus is shorter, wider and more vertical, so aspirated material usually goes right.' },
    { id: 'rul', label: 'Right upper lobe', fill: '#e7a4b5', clip: 'r', shapes: [E(120, 205, 80, 78)], note: 'Classic site for tuberculosis, and for aspiration in the supine patient (posterior segment).' },
    { id: 'rml', label: 'Right middle lobe', fill: '#eeb7c4', clip: 'r', shapes: [E(112, 275, 80, 34)], note: 'Pneumonia here blurs the right heart border (silhouette sign).' },
    { id: 'rll', label: 'Right lower lobe', fill: '#dd93a8', clip: 'r', shapes: [E(115, 345, 80, 60)], note: 'Most common site of aspiration pneumonia when upright.' },
    { id: 'lul', label: 'Left upper lobe', fill: '#e7a4b5', clip: 'l', shapes: [E(290, 200, 80, 90)], note: 'Includes the lingula inferiorly.' },
    { id: 'lingula', label: 'Lingula', fill: '#eeb7c4', clip: 'l', shapes: [E(292, 296, 70, 32)], note: 'Left-sided equivalent of the middle lobe: pneumonia blurs the left heart border.' },
    { id: 'lll', label: 'Left lower lobe', fill: '#dd93a8', clip: 'l', shapes: [E(288, 355, 80, 55)], note: 'Hidden behind the heart on a frontal film (retrocardiac opacity).' },
    { id: 'outline', label: 'Lung outline', fill: 'none', ghost: true, solid: true, shapes: [P(LUNG_R), P(LUNG_L)], note: '' },
    { id: 'pleura', label: 'Pleural space and costophrenic angle', fill: 'none', dash: true, shapes: [E(112, 352, 74, 56)], note: 'About 200 mL of fluid blunts the angle on an upright film; air collects at the apex when upright.' }
  ]
}

const liver: Plate = {
  id: 'liver', title: 'Liver and biliary tract', caption: 'Anterior-inferior view with the gallbladder and common bile duct.',
  parts: [
    { id: 'rlobe', label: 'Right hepatic lobe', fill: '#9b5a43', shapes: [E(150, 175, 112, 78, -6)], note: 'Hepatomegaly is measured by the midclavicular liver span (above 15 cm is enlarged).' },
    { id: 'llobe', label: 'Left hepatic lobe', fill: '#a8654d', shapes: [E(290, 150, 72, 42, 14)], note: 'Lies over the stomach; trauma to the left lower chest can injure both.' },
    { id: 'falc', label: 'Falciform ligament', fill: '#ecdcb7', shapes: [T('M232 100 L240 212', 5)], note: 'Divides the anatomical right and left lobes and carries the obliterated umbilical vein.' },
    { id: 'gb', label: 'Gallbladder', fill: GREEN, shapes: [E(190, 266, 22, 38, -18)], note: 'Cystic duct obstruction by a stone causes cholecystitis; Murphy sign is arrest of inspiration on palpation.' },
    { id: 'ducts', label: 'Bile ducts (hepatic, cystic, common)', fill: '#8bb14a', shapes: [T('M190 150 C200 175 212 195 218 222', 6), T('M200 250 C206 238 212 230 218 222', 5), T('M218 222 C222 262 232 302 258 332', 7)], note: 'A stone in the common bile duct with infection causes cholangitis (fever, jaundice, RUQ pain).' },
    { id: 'portal', label: 'Portal vein and hepatic artery', fill: BLUE, shapes: [T('M264 195 C264 232 272 272 286 302', 11), T('M252 200 C252 232 258 264 270 292', 5)], note: 'Portal hypertension produces varices, ascites and splenomegaly.' },
    { id: 'panc', label: 'Pancreatic head', fill: '#e6c26e', shapes: [E(288, 348, 42, 24)], note: 'The bile duct runs through it: a mass here causes painless jaundice with a palpable gallbladder (Courvoisier sign).' }
  ]
}

const stomach: Plate = {
  id: 'stomach', title: 'Stomach, duodenum and pancreas', caption: 'Anterior view. The patient left is on the right of the page.',
  parts: [
    { id: 'panc', label: 'Pancreas', fill: '#e6c26e', shapes: [E(195, 342, 112, 20, 6)], note: 'Lies behind the stomach at L1-L2. Autodigestion causes epigastric pain radiating to the back.' },
    { id: 'spleen', label: 'Spleen', fill: '#7a2f3f', shapes: [E(352, 272, 20, 50, 8)], note: 'Tail of the pancreas reaches the splenic hilum.' },
    { id: 'eso', label: 'Esophagus', fill: '#d98a80', shapes: [T('M214 18 C218 48 222 70 226 92', 16)], note: 'Varices form at the lower end in portal hypertension; a tear after retching is Boerhaave syndrome.' },
    { id: 'stomach', label: 'Stomach (fundus, body, antrum)', fill: '#d9915e', shapes: [P('M235 90 C280 90 300 140 290 200 C280 270 220 312 150 300 C110 295 100 270 115 255 C130 245 145 258 165 258 C200 258 225 230 215 190 C208 160 200 130 205 100 Z')], note: 'Gastric ulcers favour the lesser curvature; a bleeding Dieulafoy lesion or ulcer causes hematemesis.' },
    { id: 'pylorus', label: 'Pylorus', fill: '#c97b4d', shapes: [E(116, 262, 13, 15)], note: 'Gastric outlet obstruction causes projectile vomiting and a succussion splash.' },
    { id: 'duo', label: 'Duodenum (C-loop)', fill: '#e0a07a', shapes: [T('M112 262 C70 255 48 300 68 342 C84 374 128 376 152 358', 18)], note: 'Posterior duodenal ulcers can erode the gastroduodenal artery and bleed massively.' },
    { id: 'ampulla', label: 'Ampulla of Vater', fill: GREEN, shapes: [E(70, 322, 8, 8)], note: 'Bile and pancreatic ducts enter here: gallstone pancreatitis, cholangitis and the target of ERCP.' }
  ]
}

const SMALL = 'M150 200 C190 180 235 200 250 225 C215 240 170 232 158 258 C195 274 240 266 252 292 C215 310 168 296 158 326 C195 340 240 330 250 352'
const intestines: Plate = {
  id: 'intestines', title: 'Small and large intestine', caption: 'Anterior view with the colon framing the small bowel.',
  parts: [
    { id: 'small', label: 'Small bowel', fill: '#e8a9a0', shapes: [T(SMALL, 15)], note: 'Adhesions cause most obstructions; a transition point on CT marks the site.' },
    { id: 'cecum', label: 'Cecum and ascending colon', fill: '#d9b38c', shapes: [T('M108 345 L108 132', 26), E(108, 352, 30, 26)], note: 'Distension above 9-12 cm threatens perforation; right-sided cancers cause anemia.' },
    { id: 'appendix', label: 'Appendix', fill: '#c98b6b', shapes: [T('M96 372 C80 388 72 380 70 396', 8)], note: 'Pain migrates from the umbilicus to McBurney point (one third from the anterior superior iliac spine to the umbilicus).' },
    { id: 'transverse', label: 'Transverse colon', fill: '#d9b38c', shapes: [T('M108 132 C160 105 240 105 292 132', 26)], note: 'Toxic megacolon is defined by transverse colon diameter above 6 cm with systemic toxicity.' },
    { id: 'descending', label: 'Descending colon', fill: '#d9b38c', shapes: [T('M292 132 L292 332', 26)], note: 'The splenic flexure is a watershed zone for ischemic colitis.' },
    { id: 'sigmoid', label: 'Sigmoid colon', fill: '#d9b38c', shapes: [T('M292 332 C290 377 250 392 215 374', 24)], note: 'Most diverticulitis occurs here; sigmoid volvulus gives a coffee-bean sign.' }
  ]
}

const spleen: Plate = {
  id: 'spleen', title: 'Spleen and left upper quadrant', caption: 'Left upper quadrant seen from the front, under ribs 9 to 11.',
  parts: [
    { id: 'diaphragm', label: 'Left hemidiaphragm', fill: 'none', dash: true, shapes: [P('M40 70 C160 20 300 40 380 140')], note: 'Blood under the diaphragm refers pain to the left shoulder (Kehr sign).' },
    { id: 'ribs', label: 'Ribs 9 to 11', fill: BONE, shapes: [T('M70 92 C170 62 290 92 350 192', 9), T('M60 142 C160 114 285 137 345 237', 9), T('M55 197 C150 172 275 197 335 287', 9)], note: 'Fractures of the left lower ribs raise suspicion of splenic injury.' },
    { id: 'stomach', label: 'Stomach', fill: '#d9915e', shapes: [E(150, 205, 70, 55, -15)], note: 'Lies anterior to the spleen.' },
    { id: 'spleen', label: 'Spleen', fill: '#7a2f3f', shapes: [E(285, 212, 38, 70, -22)], note: 'Normal length is 7 to 12 cm. Rupture can be delayed after blunt trauma.' },
    { id: 'accessory', label: 'Accessory spleen', fill: '#8c4352', shapes: [E(332, 292, 9, 9)], note: 'Present in about 15 percent; may cause relapse of ITP or hemolysis after splenectomy.' },
    { id: 'vessels', label: 'Splenic artery and vein', fill: RED, shapes: [T('M170 308 C220 292 245 262 262 242', 7), T('M170 318 C225 302 252 272 268 250', 6)], note: 'Bleeding source in injury grade IV and V; embolization targets the artery.' },
    { id: 'tail', label: 'Pancreatic tail', fill: '#e6c26e', shapes: [E(215, 318, 62, 14, -18)], note: 'Touches the splenic hilum; distal pancreatectomy may injure the spleen.' },
    { id: 'kidney', label: 'Left kidney', fill: '#a8403f', shapes: [E(302, 335, 30, 48, 8)], note: 'Sits behind and below the spleen; flank trauma can injure both.' }
  ]
}

const kidneys: Plate = {
  id: 'kidneys', title: 'Kidneys and urinary tract', caption: 'Posterior abdominal wall seen from the front. The right kidney lies lower than the left.',
  parts: [
    { id: 'aorta', label: 'Abdominal aorta', fill: RED, shapes: [T('M206 40 L206 330', 14)], note: 'Renal arteries arise just below the superior mesenteric artery.' },
    { id: 'ivc', label: 'Inferior vena cava', fill: BLUE, shapes: [T('M182 40 L182 330', 16)], note: 'Receives the renal veins; the left renal vein crosses in front of the aorta.' },
    { id: 'lk', label: 'Left kidney', fill: '#a8403f', shapes: [P('M300 85 C345 75 360 130 352 175 C346 210 318 225 298 205 C312 185 306 165 290 155 C278 130 280 95 300 85 Z')], note: 'Obstruction with infection (pyonephrosis) is a urologic emergency.' },
    { id: 'rk', label: 'Right kidney', fill: '#a8403f', shapes: [P('M108 112 C63 102 48 157 56 202 C62 237 90 252 110 232 C96 212 102 192 118 182 C130 157 128 122 108 112 Z')], note: 'Lies lower than the left because of the liver.' },
    { id: 'adrenal', label: 'Adrenal glands', fill: '#d8b04a', shapes: [E(285, 72, 20, 10, -20), E(120, 98, 20, 10, 20)], note: 'Cortisol and catecholamine source; adrenal hemorrhage can complicate sepsis.' },
    { id: 'rvessels', label: 'Renal arteries and veins', fill: '#a35a8a', shapes: [T('M206 112 L292 126', 6), T('M206 142 L118 162', 6), T('M290 142 L182 120', 8), T('M122 172 L182 152', 8)], note: 'Renal artery stenosis causes flash pulmonary edema and AKI after ACE inhibitors.' },
    { id: 'ureters', label: 'Ureters', fill: '#e8d27a', shapes: [T('M296 205 C290 250 270 300 225 340', 6), T('M108 230 C110 272 135 306 175 340', 6)], note: 'Stones lodge at the pelviureteric junction, the pelvic brim and the vesicoureteric junction.' },
    { id: 'bladder', label: 'Bladder', fill: '#c98b8b', shapes: [E(200, 356, 48, 28)], note: 'A residual volume above 300 mL after voiding indicates retention.' }
  ]
}

const bladder: Plate = {
  id: 'bladder', title: 'Bladder, prostate and urethra', caption: 'Sagittal section of the male pelvis (front of the body on the left).',
  parts: [
    { id: 'pubis', label: 'Pubic symphysis', fill: BONE, shapes: [R(60, 205, 28, 110, 12)], note: 'Pelvic ring fractures disrupt the posterior urethra and bladder.' },
    { id: 'rectum', label: 'Rectum', fill: '#d9b38c', shapes: [T('M335 60 C318 150 345 250 320 360', 34)], note: 'The posterior prostate is felt through the anterior rectal wall on digital exam.' },
    { id: 'bladder', label: 'Bladder', fill: '#c98b8b', shapes: [E(190, 160, 85, 68)], note: 'The dome is covered by peritoneum: rupture there is intraperitoneal and needs surgery.' },
    { id: 'ureter', label: 'Ureteric orifice', fill: '#e8d27a', shapes: [T('M130 85 L152 120', 8)], note: 'Stones at the vesicoureteric junction cause strangury and urgency.' },
    { id: 'trigone', label: 'Trigone', fill: '#a85d6a', shapes: [P('M165 205 L215 205 L190 232 Z')], note: 'Smooth, sensitive area between the ureteric orifices and the urethra: pain in cystitis.' },
    { id: 'prostate', label: 'Prostate', fill: '#8aa6c1', shapes: [E(205, 268, 40, 34)], note: 'Enlargement obstructs outflow; hot, boggy and tender in acute prostatitis (do not massage).' },
    { id: 'sv', label: 'Seminal vesicle', fill: '#b8c9d6', shapes: [E(268, 215, 26, 13, 24)], note: 'Source of most ejaculate volume; infection spreads from the prostate.' },
    { id: 'urethra', label: 'Urethra (prostatic, membranous, bulbar)', fill: '#e8d27a', shapes: [T('M195 232 L205 300', 9), T('M205 300 C212 335 232 362 285 374', 10)], note: 'Blood at the meatus after pelvic or straddle trauma means urethrogram before any catheter.' }
  ]
}

const CEREBRUM = 'M70 200 C60 120 120 60 200 55 C290 50 350 110 340 190 C335 230 300 245 270 240 L130 245 C95 245 75 230 70 200 Z'
const brain: Plate = {
  id: 'brain', title: 'Brain: lobes and territories', caption: 'Left lateral view. The front of the brain is on the left of the page.',
  clips: { c: CEREBRUM },
  parts: [
    { id: 'base', label: 'Cerebrum', fill: '#efd9d6', ghost: true, shapes: [P(CEREBRUM)], note: '' },
    { id: 'frontal', label: 'Frontal lobe', fill: '#e9a98f', clip: 'c', shapes: [E(105, 150, 85, 100, -10)], note: 'Motor cortex and executive function; Broca area on the left (expressive aphasia).' },
    { id: 'parietal', label: 'Parietal lobe', fill: '#e8cf7e', clip: 'c', shapes: [E(228, 92, 90, 56, 8)], note: 'Sensation and spatial awareness; non-dominant lesions cause neglect.' },
    { id: 'temporal', label: 'Temporal lobe', fill: '#8fc29a', clip: 'c', shapes: [E(205, 228, 105, 36, -6)], note: 'Memory and language comprehension (Wernicke area); herpes encephalitis targets it.' },
    { id: 'occipital', label: 'Occipital lobe', fill: '#88a7d6', clip: 'c', shapes: [E(330, 160, 58, 80, 15)], note: 'Vision; posterior circulation strokes cause cortical blindness.' },
    { id: 'sulci', label: 'Gyri and sulci', fill: 'none', ghost: true, solid: true, shapes: [T('M120 100 C140 90 150 120 170 105', 2), T('M240 70 C255 90 240 110 260 125', 2), T('M95 190 C115 175 125 200 150 185', 2), T('M290 120 C300 140 285 160 305 175', 2), T('M180 190 C200 178 215 200 240 188', 2)], note: '' },
    { id: 'central', label: 'Central sulcus', fill: '#7a5d57', shapes: [T('M190 62 C185 100 190 140 205 175', 3)], note: 'Separates motor cortex (in front) from sensory cortex (behind).' },
    { id: 'outline', label: 'Outline', fill: 'none', ghost: true, solid: true, shapes: [P(CEREBRUM)], note: '' },
    { id: 'mca', label: 'Middle cerebral artery territory', fill: 'none', dash: true, shapes: [E(215, 150, 102, 72)], note: 'Most common stroke territory: contralateral face and arm weakness, aphasia or neglect, gaze deviation.' },
    { id: 'cerebellum', label: 'Cerebellum', fill: '#a58ac4', shapes: [E(315, 262, 52, 32, 10)], note: 'Hemorrhage or infarct here causes vertigo, vomiting and ataxia; large lesions compress the brainstem.' },
    { id: 'brainstem', label: 'Brainstem', fill: '#d9c3a0', shapes: [T('M232 245 C235 290 240 330 246 374', 30)], note: 'Cranial nerves, consciousness and breathing; basilar occlusion causes coma and locked-in syndrome.' }
  ]
}

const vert = (n: number, x: number, y0: number, w: number, h: number, step: number): Shape[] => Array.from({ length: n }, (_, i) => R(x - w / 2, y0 + i * step, w, h, 5))
const cauda: Shape[] = Array.from({ length: 9 }, (_, i) => T(`M200 424 C${200 + (i - 4) * 5} 450 ${200 + (i - 4) * 9} 490 ${200 + (i - 4) * 6} 528`, 2))
const spine: Plate = {
  id: 'spine', title: 'Spinal column and cord', caption: 'Posterior-anterior schematic. The cord ends near L1-L2; below it lie the nerve roots of the cauda equina.',
  viewBox: '0 0 400 580',
  parts: [
    { id: 'cervical', label: 'Cervical spine (C1-C7)', fill: '#e9dcc0', shapes: vert(7, 200, 14, 46, 16, 18), note: 'Injury above C5 threatens breathing; hyperextension in stenosis causes central cord syndrome.' },
    { id: 'thoracic', label: 'Thoracic spine (T1-T12)', fill: '#e2d3b4', shapes: vert(12, 200, 145, 56, 19, 21), note: 'Most common site of metastatic cord compression; the watershed T4-T6 cord is vulnerable to ischemia.' },
    { id: 'lumbar', label: 'Lumbar spine (L1-L5)', fill: '#dccaa6', shapes: vert(5, 200, 400, 66, 22, 26), note: 'L4-L5 and L5-S1 discs herniate most often. Lumbar puncture is done at L3-L4 or L4-L5, below the cord.' },
    { id: 'sacrum', label: 'Sacrum', fill: '#d3bf98', shapes: [P('M165 532 L235 532 L222 572 L178 572 Z')], note: 'Sacral roots S2-S4 control bladder, bowel and sexual function.' },
    { id: 'cord', label: 'Spinal cord', fill: '#f3e6a8', shapes: [T('M200 18 L200 412', 11)], note: 'Upper motor neuron signs and a sensory level point to a lesion in the cord.' },
    { id: 'conus', label: 'Conus medullaris (L1-L2)', fill: '#f0d98a', shapes: [E(200, 420, 8, 14)], note: 'Mixed upper and lower motor neuron signs with early sphincter loss.' },
    { id: 'cauda', label: 'Cauda equina', fill: '#f3e6a8', shapes: cauda, note: 'Compression causes saddle anesthesia, urinary retention, bilateral sciatica and reduced anal tone.' }
  ]
}

const airway: Plate = {
  id: 'airway', title: 'Upper airway', caption: 'Midline sagittal section (front of the face on the left).',
  parts: [
    { id: 'head', label: 'Head and neck', fill: '#f3e3d8', ghost: true, shapes: [P('M250 20 C150 10 70 50 66 120 C64 150 82 160 88 168 C84 190 96 215 122 232 C160 250 215 258 236 262 L236 400 L335 400 L335 90 C335 50 305 25 250 20 Z')], note: '' },
    { id: 'nose', label: 'Nasal cavity', fill: '#e8b4a0', shapes: [E(120, 100, 55, 24)], note: 'Sinus infection can spread to the orbit.' },
    { id: 'mandible', label: 'Mandible and floor of mouth', fill: BONE, shapes: [T('M95 150 C120 215 190 235 232 220', 10)], note: 'Ludwig angina is cellulitis of the submandibular and sublingual spaces and can close the airway.' },
    { id: 'tongue', label: 'Tongue', fill: '#d97a7a', shapes: [E(190, 160, 60, 28, 6)], note: 'Swelling displaces the tongue posteriorly: angioedema and Ludwig angina.' },
    { id: 'tonsil', label: 'Palatine tonsil', fill: '#c9606a', shapes: [E(238, 168, 12, 18)], note: 'A peritonsillar abscess pushes the tonsil and uvula to the opposite side and causes trismus.' },
    { id: 'pharynx', label: 'Pharynx', fill: '#efd2c4', shapes: [T('M258 110 L258 238', 46)], note: 'Retropharyngeal abscess widens the prevertebral space on a lateral radiograph.' },
    { id: 'hyoid', label: 'Hyoid bone', fill: BONE, shapes: [E(226, 226, 18, 6)], note: 'Landmark between the floor of mouth and the larynx.' },
    { id: 'epiglottis', label: 'Epiglottis', fill: '#b86bb0', shapes: [P('M246 232 C232 238 228 258 240 272 C250 264 254 246 250 232 Z')], note: 'Swollen and cherry-red in epiglottitis: drooling, muffled voice and tripod posture.' },
    { id: 'larynx', label: 'Thyroid cartilage and vocal folds', fill: '#c8d3dc', shapes: [R(240, 264, 34, 46, 8), T('M246 288 L270 288', 3)], note: 'The cricothyroid membrane just below it is the surgical airway site.' },
    { id: 'trachea', label: 'Trachea', fill: '#a9bccb', shapes: [T('M258 314 L258 396', 28)], note: 'Rings of cartilage; the carina lies at the level of the sternal angle.' },
    { id: 'eso', label: 'Esophagus', fill: '#d98a80', shapes: [T('M288 246 L288 396', 14)], note: 'Lies behind the trachea.' }
  ]
}

const eye: Plate = {
  id: 'eye', title: 'The eye in cross-section', caption: 'Horizontal section of the right eye (cornea on the left).',
  parts: [
    { id: 'sclera', label: 'Sclera and globe', fill: '#f3efe6', shapes: [E(232, 200, 120, 112)], note: 'A firm, painful globe with a mid-dilated pupil suggests acute angle closure.' },
    { id: 'vitreous', label: 'Vitreous', fill: '#e9f1f6', shapes: [E(255, 200, 85, 80)], note: 'Traction on the retina causes flashes and floaters; detachment follows.' },
    { id: 'cornea', label: 'Cornea', fill: '#dbeaf2', shapes: [E(112, 200, 22, 52)], note: 'Fluorescein stains ulcers; contact lens keratitis and herpes simplex keratitis are painful.' },
    { id: 'chamber', label: 'Anterior chamber and angle', fill: '#cfe6f5', shapes: [E(128, 200, 14, 46), E(124, 144, 9, 9), E(124, 256, 9, 9)], note: 'The drainage angle (circles) is blocked by the iris in angle closure; pressure rises to 40-70 mmHg.' },
    { id: 'iris', label: 'Iris and pupil', fill: '#6b8fb5', shapes: [R(136, 140, 12, 46, 5), R(136, 214, 12, 46, 5)], note: 'Mydriatic drops can precipitate angle closure in a narrow angle.' },
    { id: 'lens', label: 'Lens', fill: '#f4e7a5', shapes: [E(166, 200, 16, 34)], note: 'Cataract; a swollen lens pushes the iris forward.' },
    { id: 'retina', label: 'Retina and macula', fill: '#e29a8a', shapes: [T('M172 105 C282 70 352 140 352 200 C352 260 282 330 172 295', 8), E(346, 200, 10, 10)], note: 'Detachment appears as a curtain; the macula gives central vision.' },
    { id: 'disc', label: 'Optic disc and nerve', fill: '#e9dcb4', shapes: [T('M352 252 C378 272 388 332 392 384', 28), E(342, 236, 11, 11)], note: 'Disc swelling and pallor in arteritic ischemic optic neuropathy (giant cell arteritis).' },
    { id: 'artery', label: 'Central retinal artery', fill: RED, shapes: [T('M392 384 C380 330 360 270 342 240', 4)], note: 'Occlusion causes sudden painless vision loss with a cherry-red spot: treat as stroke.' }
  ]
}

const PLATES: Record<string, Plate[]> = {
  heart: [heart], lungs: [lungs], liver: [liver], stomach: [stomach], intestines: [intestines], spleen: [spleen],
  kidneys: [kidneys], bladder: [bladder], brain: [brain], spine: [spine], headneck: [airway, eye]
}
export const platesFor = (moduleId: string): Plate[] => PLATES[moduleId] ?? []
