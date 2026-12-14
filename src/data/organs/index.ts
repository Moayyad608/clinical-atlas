import type { OrganClinicalModule } from '../../types/clinical'
import { heart } from './heart'
import { lungs } from './lungs'
import { liver } from './liver'
import { kidneys } from './kidneys'
import { brain } from './brain'
import { stomach } from './stomach'
import { intestines } from './intestines'
import { spleen } from './spleen'
import { bladder } from './bladder'
import { spine } from './spine'
import { headneck } from './headneck'

/** Register a new module here after adding its file under src/data/organs/ (and its cases under cases/). */
export const modules: OrganClinicalModule[] = [heart, lungs, liver, stomach, intestines, spleen, kidneys, bladder, brain, spine, headneck]
export const moduleById = (id: string) => modules.find(m => m.id === id)
