import type { OrganClinicalModule } from '../../types/clinical'
import { headneckCases } from './cases/headneckCases'

const uptodate = (q: string) => `https://www.uptodate.com/contents/search?search=${encodeURIComponent(q)}`
const pubmed = (q: string) => `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(q)}`

export const headneck: OrganClinicalModule = {
  id: 'headneck',
  name: 'Head & Neck (ENT & Eye)',
  system: 'headneck',
  presentation: 'Stridor and sore throat, painful red eye and sudden vision loss: airway emergencies, peritonsillar and deep neck infection, acute vision loss, and the painful red eye.',
  bedside: {
    steps: [
      { phase: 'Stabilize', title: 'Airway first', items: [
        'Stridor, drooling, tripod posture, muffled voice, inability to swallow saliva or lie flat: secure the airway before any other test. Call anesthesia and ENT; keep the patient sitting upright.',
        'Do not examine the throat with a tongue depressor or lay the patient flat in suspected epiglottitis or Ludwig angina.',
        'Anaphylaxis or angioedema with airway involvement: epinephrine 0.3-0.5 mg IM (1 mg/mL) immediately.',
        'Red flags: stridor, trismus with uvular deviation, neck swelling with fever, sudden painless vision loss, fixed mid-dilated pupil with eye pain, proptosis with ophthalmoplegia.'] },
      { phase: 'History', title: 'Throat, neck and eye symptoms', items: [
        'Sore throat with fever and drooling, voice change ("hot potato"), recent dental infection, or ACE inhibitor use with lip or tongue swelling.',
        'Sudden painless monocular vision loss (embolism, arteritis), flashes and a curtain (retinal detachment), halos and nausea with eye pain (angle closure), contact lens wear or trauma (keratitis).',
        'Jaw claudication, scalp tenderness, shoulder pain, age >50 (giant cell arteritis); atrial fibrillation, carotid disease, hypertension.',
        'Fever with eye pain on movement and swollen lids (orbital cellulitis); recent sinusitis.'] },
      { phase: 'Examine', title: 'Focused ENT and eye exam', items: [
        'Voice quality, stridor, floor-of-mouth swelling, trismus, uvular deviation, neck swelling, crepitus; Centor criteria for pharyngitis.',
        'Visual acuity in each eye first, relative afferent pupillary defect, visual fields to confrontation, pupil size and reactivity.',
        'Red eye pattern: ciliary flush, corneal cloudiness, hypopyon, shallow anterior chamber, fluorescein staining; proptosis and eye movement pain.',
        'Fundoscopy: cherry-red spot and pale retina (CRAO), disc swelling (AION), curtain-like detachment, hemorrhages (vein occlusion).'] },
      { phase: 'Test', title: 'Initial tests', items: [
        'Rapid strep or throat culture only when Centor 2-3; lateral neck radiograph only if the airway is secure (thumb sign).',
        'CT neck with contrast for deep neck abscess once the airway is safe; CT orbit with contrast for orbital cellulitis.',
        'ESR and CRP for giant cell arteritis (ESR >50 mm/h typical), CBC, glucose, ECG and carotid imaging for CRAO.',
        'Tonometry (intraocular pressure >21 mmHg; often 40-70 in angle closure); slit lamp with fluorescein; dilated fundus exam only after angle closure is excluded.'] }
    ],
    nextBestStep: [
      { when: 'Stridor, drooling, tripod posture or Ludwig angina', action: 'Secure the airway in the operating room with ENT and anesthesia (awake fiberoptic or surgical airway ready); IV ceftriaxone plus clindamycin or ampicillin-sulbactam; dexamethasone 10 mg IV.', urgent: true },
      { when: 'Lip or tongue swelling after ACE inhibitor or allergen', action: 'Epinephrine 0.3-0.5 mg IM; airway monitoring; consider icatibant or C1 inhibitor for bradykinin angioedema; early intubation if progressing.', urgent: true },
      { when: 'Sudden painless monocular vision loss with cherry-red spot', action: 'Central retinal artery occlusion: treat as stroke, emergency stroke-center evaluation, check ESR/CRP, ECG, carotid imaging; consider thrombolysis in the window.', urgent: true },
      { when: 'Age >50 with jaw claudication, scalp tenderness, ESR >50 and visual symptoms', action: 'Giant cell arteritis: prednisolone 60-80 mg (or methylprednisolone 1 g IV for visual loss) immediately; temporal artery biopsy within 2 weeks.', urgent: true },
      { when: 'Painful red eye with mid-dilated fixed pupil, corneal haze, halos and nausea', action: 'Acute angle closure: acetazolamide 500 mg IV, topical timolol 0.5%, brimonidine, pilocarpine 2% once IOP falls; urgent laser iridotomy.', urgent: true },
      { when: 'Flashes, floaters and a curtain across vision', action: 'Retinal detachment: same-day ophthalmology; macula-on detachments repaired within 24 hours.' },
      { when: 'Proptosis, painful eye movement, fever, restricted gaze', action: 'Orbital cellulitis: CT orbit, IV ceftriaxone plus vancomycin, ophthalmology and ENT; drain subperiosteal abscess if vision threatened.' }
    ]
  },
  pathologies: [
    {
      id: 'airway', name: 'Upper Airway Emergencies (Epiglottitis, Angioedema, Deep Neck Infection)',
      definition: 'Acute narrowing of the upper airway from infection or swelling. Adult epiglottitis (supraglottitis), angioedema (histaminergic or bradykinin-mediated) and Ludwig angina can cause complete obstruction within hours.',
      etiology: ['Epiglottitis: H. influenzae, streptococci, S. aureus', 'Angioedema: ACE inhibitors, allergens, hereditary C1-inhibitor deficiency', 'Ludwig angina: odontogenic infection of the submandibular spaces', 'Retropharyngeal abscess, foreign body, anaphylaxis'],
      riskFactors: ['Diabetes, immunosuppression', 'ACE inhibitor therapy, family history of angioedema', 'Dental infection', 'Unimmunized children (Hib)'],
      pathophysiology: [
        { mechanism: 'Inflammation or edema of supraglottic tissues', sign: 'Muffled voice, drooling, dysphagia, tripod posture, stridor' },
        { mechanism: 'Bradykinin accumulation', sign: 'Non-urticarial lip, tongue and laryngeal swelling without itching' },
        { mechanism: 'Floor-of-mouth cellulitis displaces the tongue', sign: 'Trismus, brawny neck swelling, elevated tongue, airway obstruction' }
      ],
      diagnostics: {
        criteria: ['Clinical: severe sore throat with minimal findings, drooling and stridor (epiglottitis); thumb sign on lateral radiograph (only if airway secure).', 'Flexible laryngoscopy by experts shows swollen cherry-red epiglottis.', 'CT neck with contrast for deep neck abscess once the airway is secure.'],
        cutoffs: ['Stridor or drooling: secure the airway first', 'Angioedema progression over minutes: intubate early', 'Ludwig angina can progress to obstruction within hours', 'Epinephrine IM 0.3-0.5 mg (1:1000) every 5 minutes'],
        goldStandard: 'Direct visualization by flexible laryngoscopy in a controlled setting; CT neck for abscess.'
      },
      management: {
        acute: ['Keep the patient upright, give oxygen, notify anesthesia and ENT; difficult airway cart and surgical airway set ready.', 'Epiglottitis: ceftriaxone 2 g plus vancomycin or clindamycin, dexamethasone 10 mg IV.', 'ACE-inhibitor angioedema: stop the drug; epinephrine and antihistamines are variably effective; icatibant 30 mg SC or C1-inhibitor concentrate for hereditary angioedema.'],
        definitive: ['Ludwig angina: ampicillin-sulbactam 3 g every 6 h or ceftriaxone plus metronidazole, surgical drainage and dental source control.', 'Antibiotics for 7-14 days for deep neck infection.', 'Vaccination (Hib) and avoidance of triggers.'],
        interventional: ['Awake fiberoptic intubation or surgical airway (cricothyrotomy or tracheostomy)', 'Incision and drainage of deep neck abscess', 'Tooth extraction', 'ICU observation']
      }
    },
    {
      id: 'pharynx', name: 'Pharyngitis and Peritonsillar Abscess',
      definition: 'Group A streptococcal pharyngitis is a self-limiting infection treated to prevent rheumatic fever; peritonsillar abscess is pus between the tonsil capsule and the pharyngeal constrictor, the commonest deep neck infection.',
      etiology: ['Group A beta-hemolytic streptococcus', 'Mixed oral flora and Fusobacterium (peritonsillar abscess, Lemierre syndrome)', 'EBV and viral pharyngitis'],
      riskFactors: ['Age 5-15 (strep), 15-30 (abscess)', 'Smoking', 'Recurrent tonsillitis', 'Poor dentition'],
      pathophysiology: [
        { mechanism: 'Tonsillar inflammation and exudate', sign: 'Fever, sore throat, tender anterior cervical nodes, no cough' },
        { mechanism: 'Pus in the peritonsillar space', sign: 'Trismus, uvular deviation, muffled "hot potato" voice, unilateral bulge' },
        { mechanism: 'Septic thrombophlebitis of the internal jugular vein (Lemierre)', sign: 'Neck pain, rigors, septic pulmonary emboli' }
      ],
      diagnostics: {
        criteria: ['Centor/McIsaac: fever 1, no cough 1, tonsillar exudates 1, tender anterior cervical nodes 1, age 3-14 +1, age ≥45 -1; score ≤1 no test, 2-3 test, ≥4 treat.', 'Peritonsillar abscess: clinical with trismus and uvular deviation; confirm by needle aspiration or ultrasound/CT.', 'Lemierre: CT neck with contrast showing IJV thrombosis plus blood cultures with Fusobacterium.'],
        cutoffs: ['Rapid strep sensitivity about 85-90%', 'Penicillin V 500 mg twice daily for 10 days', 'Abscess aspiration yields pus in most patients', 'Fever >39 C with unilateral neck pain after pharyngitis: image'],
        goldStandard: 'Throat culture for strep; aspiration or CT for abscess.'
      },
      management: {
        acute: ['Strep pharyngitis: penicillin V 500 mg twice daily or amoxicillin 500 mg twice daily for 10 days; macrolide if allergic.', 'Peritonsillar abscess: needle aspiration or incision and drainage, IV ampicillin-sulbactam 3 g every 6 h or clindamycin, hydration and analgesia.', 'Dexamethasone 10 mg may reduce pain.'],
        definitive: ['Tonsillectomy for recurrent abscess or recurrent tonsillitis (≥7 episodes in a year).', 'Lemierre: IV antibiotics 3-6 weeks (piperacillin-tazobactam or ampicillin-sulbactam plus metronidazole).', 'Review for rheumatic fever in recurrent strep.'],
        interventional: ['Needle aspiration or incision and drainage of peritonsillar abscess', 'Quinsy tonsillectomy in selected cases', 'Drainage of parapharyngeal extension', 'Anticoagulation for Lemierre thrombosis in selected patients']
      }
    },
    {
      id: 'vision-loss', name: 'Acute Vision Loss (CRAO, Retinal Detachment, Giant Cell Arteritis)',
      definition: 'Sudden loss of vision in one eye from retinal ischemia (central retinal artery occlusion), tractional separation (retinal detachment) or arteritic ischemic optic neuropathy from giant cell arteritis.',
      etiology: ['CRAO: carotid atheroma, cardiac embolism, giant cell arteritis', 'Retinal detachment: posterior vitreous detachment, myopia, trauma', 'GCA: large-vessel vasculitis in patients >50 years'],
      riskFactors: ['Atrial fibrillation, carotid disease, hypertension', 'High myopia, prior eye surgery', 'Age >50, polymyalgia rheumatica', 'Smoking'],
      pathophysiology: [
        { mechanism: 'Occlusion of the central retinal artery causes inner retinal infarction within about 90-240 minutes', sign: 'Painless profound vision loss, cherry-red spot, relative afferent pupillary defect' },
        { mechanism: 'Vitreoretinal traction tears the retina', sign: 'Flashes, floaters, a curtain across vision' },
        { mechanism: 'Inflammation of the posterior ciliary arteries', sign: 'Jaw claudication, scalp tenderness, headache, pale swollen disc' }
      ],
      diagnostics: {
        criteria: ['CRAO: sudden painless monocular vision loss with retinal whitening and cherry-red spot; treat as stroke with urgent vascular work-up.', 'Retinal detachment: dilated exam shows detached retina; B-scan ultrasound if hemorrhage obscures view.', 'GCA: age >50, new headache, jaw claudication, ESR >50 mm/h and CRP elevated; temporal artery biopsy or ultrasound halo sign.'],
        cutoffs: ['CRAO: treatment window within 4.5 hours for thrombolysis (limited evidence); work-up for stroke within 24 hours', 'Macula-on retinal detachment: repair within 24 hours', 'ESR >50 mm/h in about 80-90% of GCA; CRP more sensitive', 'Prednisolone 60-80 mg immediately; biopsy within 2 weeks'],
        goldStandard: 'Fundus exam with OCT; temporal artery biopsy or ultrasound for GCA.'
      },
      management: {
        acute: ['CRAO: stroke pathway, MRI brain, carotid and cardiac imaging, consider IV thrombolysis within 4.5 hours, ocular massage is of limited value.', 'GCA: immediate prednisolone 60-80 mg orally (or methylprednisolone 500-1,000 mg IV for visual symptoms) before biopsy.', 'Retinal detachment: lie supine with head positioned, urgent ophthalmology.'],
        definitive: ['Retinal detachment repair: pneumatic retinopexy, scleral buckle or vitrectomy.', 'GCA: taper prednisolone over 12-18 months; add tocilizumab or methotrexate; aspirin.', 'Secondary prevention for CRAO: antiplatelet, statin, anticoagulation for AF, carotid intervention.'],
        interventional: ['Vitrectomy or scleral buckle surgery', 'Laser retinopexy or cryotherapy', 'Carotid endarterectomy or stenting', 'Temporal artery biopsy']
      }
    },
    {
      id: 'red-eye', name: 'Painful Red Eye (Angle Closure, Keratitis, Orbital Cellulitis)',
      definition: 'Painful red eye with reduced vision or systemic features. Acute angle-closure glaucoma, bacterial or herpetic keratitis, anterior uveitis, endophthalmitis and orbital cellulitis threaten vision and sometimes life.',
      etiology: ['Angle closure: hyperopia, dim light, mydriatic drugs', 'Keratitis: contact lens wear, HSV, trauma', 'Orbital cellulitis: sinusitis, trauma, dental infection', 'Endophthalmitis: after surgery or injection'],
      riskFactors: ['Age >50, hyperopia, family history (angle closure)', 'Contact lens overnight wear', 'Sinusitis, recent surgery', 'Immunosuppression'],
      pathophysiology: [
        { mechanism: 'Iris blocks the trabecular meshwork and pressure rises acutely', sign: 'Severe eye pain, halos, nausea and vomiting, mid-dilated fixed pupil, corneal edema' },
        { mechanism: 'Corneal epithelial defect and infiltrate', sign: 'Photophobia, pain, white infiltrate, hypopyon' },
        { mechanism: 'Infection posterior to the orbital septum', sign: 'Proptosis, painful and restricted eye movements, fever, reduced vision' }
      ],
      diagnostics: {
        criteria: ['Angle closure: IOP >21 mmHg (often 40-70), shallow anterior chamber, corneal haze, fixed mid-dilated pupil, gonioscopy confirms.', 'Orbital cellulitis: proptosis, ophthalmoplegia, pain on movement, color desaturation; CT orbit with contrast for abscess.', 'Keratitis: fluorescein uptake with infiltrate; corneal scrape for culture.'],
        cutoffs: ['Visual acuity and IOP in every red eye', 'Orbital cellulitis: urgent IV antibiotics and imaging', 'Dendritic ulcer: HSV keratitis, no steroids', 'Mydriatics are contraindicated in suspected angle closure'],
        goldStandard: 'Slit-lamp exam with tonometry and gonioscopy; CT orbit for orbital cellulitis.'
      },
      management: {
        acute: ['Angle closure: acetazolamide 500 mg IV or orally, timolol 0.5% and apraclonidine or brimonidine drops, pilocarpine 2% after IOP falls, analgesia and antiemetics; mannitol 1-2 g/kg if refractory.', 'Orbital cellulitis: IV ceftriaxone 2 g plus vancomycin plus metronidazole; ophthalmology and ENT.', 'Bacterial keratitis: intensive topical fluoroquinolone (moxifloxacin) hourly; HSV keratitis: topical or oral aciclovir.'],
        definitive: ['Laser peripheral iridotomy in both eyes.', 'Drainage of orbital or subperiosteal abscess when vision threatened.', 'Corneal transplant for perforation.'],
        interventional: ['Laser peripheral iridotomy', 'Surgical drainage of orbital abscess', 'Intravitreal antibiotics for endophthalmitis', 'Corneal scraping and culture']
      }
    }
  ],
  differentials: {
    title: 'Stridor, sore throat, painful red eye and vision loss: head and neck diagnoses and mimics',
    rows: [
      { condition: 'Epiglottitis / supraglottitis', history: 'Severe sore throat, drooling, muffled voice, fever', exam: 'Tripod posture, stridor, minimal oropharyngeal findings', ecgLabs: 'WBC raised; blood cultures positive in some', imagingFirstLine: 'Lateral neck radiograph only if airway secure (thumb sign)', imagingGoldStandard: 'Flexible laryngoscopy in the operating room', contraindications: 'Tongue depressor exam; supine positioning; sedation without airway control; delaying airway' },
      { condition: 'Angioedema (ACE inhibitor or hereditary)', history: 'Lip or tongue swelling without itch, on ACE inhibitor', exam: 'Non-pitting swelling, stridor if laryngeal', ecgLabs: 'C4 low and C1-INH low in hereditary form', imagingFirstLine: 'Flexible laryngoscopy if stridor', imagingGoldStandard: 'Clinical; complement tests for hereditary form', contraindications: 'Delaying intubation; relying on antihistamines alone; continuing ACE inhibitor' },
      { condition: 'Peritonsillar abscess / Ludwig angina', history: 'Unilateral sore throat, trismus, dental infection', exam: 'Uvular deviation, bulging tonsil, submandibular brawny swelling', ecgLabs: 'Leukocytosis, positive cultures', imagingFirstLine: 'Intraoral ultrasound or CT neck with contrast', imagingGoldStandard: 'Needle aspiration or CT neck', contraindications: 'Supine CT in an unstable airway; antibiotics alone for abscess; steroids without antibiotics' },
      { condition: 'Central retinal artery occlusion', history: 'Sudden painless monocular vision loss, AF, carotid disease', exam: 'Cherry-red spot, RAPD, retinal whitening', ecgLabs: 'ESR/CRP, ECG, lipids', imagingFirstLine: 'Fundus exam and OCT', imagingGoldStandard: 'MRI brain, carotid and cardiac imaging (stroke work-up)', contraindications: 'Delay in stroke pathway; ignoring GCA; thrombolysis outside the window' },
      { condition: 'Giant cell arteritis (arteritic AION)', history: 'Age >50, headache, jaw claudication, shoulder pain', exam: 'Tender scalp artery, pale swollen disc', ecgLabs: 'ESR >50, CRP up, platelets high', imagingFirstLine: 'Temporal artery ultrasound (halo sign)', imagingGoldStandard: 'Temporal artery biopsy', contraindications: 'Waiting for biopsy before steroids; low-dose steroids for visual loss' },
      { condition: 'Retinal detachment', history: 'Flashes, floaters, curtain across vision, myopia', exam: 'RAPD if extensive, visual field defect', ecgLabs: 'None required', imagingFirstLine: 'Dilated fundus exam', imagingGoldStandard: 'Dilated exam and B-scan ultrasound', contraindications: 'Delaying referral; air travel or heavy lifting before repair' },
      { condition: 'Acute angle-closure glaucoma', history: 'Eye pain, halos, nausea, evening onset in dim light', exam: 'Red eye, steamy cornea, mid-dilated fixed pupil, firm globe', ecgLabs: 'IOP 40-70 mmHg', imagingFirstLine: 'Tonometry and slit lamp', imagingGoldStandard: 'Gonioscopy', contraindications: 'Mydriatic drops; anticholinergics; dilating the pupil for fundus exam' },
      { condition: 'Orbital cellulitis and endophthalmitis', history: 'Sinusitis or eye surgery, fever, eye pain', exam: 'Proptosis, ophthalmoplegia, hypopyon', ecgLabs: 'WBC raised; blood cultures', imagingFirstLine: 'CT orbit with contrast', imagingGoldStandard: 'CT or MRI orbit; vitreous tap for endophthalmitis', contraindications: 'Oral antibiotics alone; steroids before antibiotics; delay in ophthalmology review' }
    ]
  },
  pearls: [
    'Never examine the throat or lay the patient flat when supraglottitis or Ludwig angina is suspected.',
    'Sore throat with severe pain, drooling and a normal-looking pharynx is epiglottitis until proven otherwise.',
    'Check visual acuity first in every eye complaint; it is the vital sign of the eye.',
    'Start steroids for suspected giant cell arteritis before the biopsy: biopsy remains positive for weeks.',
    'CRAO is a stroke of the eye: send the patient through the stroke pathway.',
    'Mydriatic drops can precipitate angle closure in a susceptible eye.',
    'Fever with neck pain after pharyngitis may be Lemierre syndrome (Fusobacterium).',
    'Centor ≤1: do not test or treat for strep.'
  ],
  pitfalls: [
    { trap: 'Sending a patient with stridor for a CT neck first', why: 'Supine positioning can cause complete obstruction', fix: 'Secure the airway first, then image.' },
    { trap: 'Treating isolated lip swelling with antihistamines in an ACE-inhibitor user', why: 'Bradykinin-mediated angioedema does not respond', fix: 'Stop the ACE inhibitor, give epinephrine if systemic, monitor the airway, consider icatibant.' },
    { trap: 'Diagnosing painless vision loss as migraine', why: 'CRAO and GCA need immediate action', fix: 'Fundus exam, ESR and CRP, stroke pathway.' },
    { trap: 'Giving topical steroids to a red eye before excluding HSV keratitis', why: 'Steroids worsen herpetic and bacterial keratitis', fix: 'Fluorescein exam first; ophthalmology review.' },
    { trap: 'Dilating the pupil in a painful red eye with a shallow chamber', why: 'Precipitates angle closure', fix: 'Check IOP and anterior chamber first.' },
    { trap: 'Oral antibiotics for orbital cellulitis', why: 'Intracranial extension risk', fix: 'IV antibiotics, CT orbit, ENT and ophthalmology.' }
  ],
  cases: headneckCases,
  references: [
    { title: 'Practice Guidelines for the Management of Pharyngitis: IDSA Group A Streptococcal Pharyngitis', source: 'IDSA', kind: 'Guideline', url: pubmed('Clinical practice guideline for the diagnosis and management of group A streptococcal pharyngitis 2012 update IDSA') },
    { title: 'ACE inhibitor angioedema management: American Academy of Allergy guidance and bradykinin antagonists', source: 'PubMed search', kind: 'PubMed', url: pubmed('ACE inhibitor induced angioedema management icatibant review') },
    { title: 'World Allergy Organization guideline on hereditary angioedema', source: 'WAO', kind: 'Guideline', url: pubmed('International WAO/EAACI guideline for the management of hereditary angioedema') },
    { title: 'Management of retinal artery occlusion: AHA scientific statement', source: 'AHA', kind: 'Guideline', url: pubmed('Management of Central Retinal Artery Occlusion American Heart Association scientific statement') },
    { title: 'EULAR recommendations for the management of large-vessel vasculitis (giant cell arteritis)', source: 'EULAR', kind: 'Guideline', url: pubmed('EULAR recommendations for the management of large vessel vasculitis') },
    { title: 'AAO Preferred Practice Pattern: Primary Angle Closure Disease', source: 'AAO', kind: 'Guideline', url: pubmed('American Academy of Ophthalmology Preferred Practice Pattern Primary Angle-Closure Disease') },
    { title: 'AAO Preferred Practice Pattern: Posterior Vitreous Detachment, Retinal Breaks and Lattice Degeneration', source: 'AAO', kind: 'Guideline', url: pubmed('Preferred Practice Pattern Posterior Vitreous Detachment Retinal Breaks Lattice Degeneration') },
    { title: 'Adult epiglottitis and airway management', source: 'UpToDate', kind: 'UpToDate', url: uptodate('epiglottitis supraglottitis in adults') },
    { title: 'Peritonsillar cellulitis and abscess', source: 'UpToDate', kind: 'UpToDate', url: uptodate('peritonsillar cellulitis and abscess') },
    { title: 'Retinal artery occlusion', source: 'UpToDate', kind: 'UpToDate', url: uptodate('central retinal artery occlusion') },
    { title: 'Giant cell arteritis: clinical manifestations and diagnosis', source: 'UpToDate', kind: 'UpToDate', url: uptodate('giant cell arteritis clinical manifestations and diagnosis') },
    { title: 'Acute angle closure glaucoma', source: 'UpToDate', kind: 'UpToDate', url: uptodate('primary angle closure glaucoma acute') }
  ]
}
