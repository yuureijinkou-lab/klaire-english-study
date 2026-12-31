import { SEED_ENTRIES } from './data.js?v=life-1';
import { createState, validateState, STORAGE_KEY, PREVIOUS_KEY, UPGRADE_KEY } from './core.js?v=life-1';
const BEFORE_V3_KEY = 'english-garden.before-upgrade.v2';

// Store unchanged built-ins by stable ID. Custom rows, edits, order and personal
// metadata stay local in full. Downloads and the cloud protocol use expanded state.
const builtIns=new Map(createState(SEED_ENTRIES).entries.map(row=>[row.id,row]));
function localRow(row) {
  const seed=builtIns.get(row?.id);
  if(!seed||Object.keys(row).length!==Object.keys(seed).length)return row;
  for(const key of Object.keys(seed)){
    if(row[key]===seed[key])continue;
    if((key==='examples'||key==='wordStudy')&&JSON.stringify(row[key])===JSON.stringify(seed[key]))continue;
    return row;
  }
  return seed.id;
}
export function compactState(state) {
  return {...state,entries:state.entries.map(localRow)};
}
export function expandState(data) {
  if(!Array.isArray(data?.entries))return data;
  return {...data,entries:data.entries.map(row=>typeof row==='string'?builtIns.get(row)??row:row)};
}
export function readLocalCopy(raw) {
  if(!raw)return raw;
  try {
    const data=JSON.parse(raw);
    return data?.entries?.some(row=>typeof row==='string')?JSON.stringify(expandState(data)):raw;
  }catch{return raw;}
}
export function localCopy(raw) {
  try {
    const data=JSON.parse(raw);
    if(data?.schemaVersion!==3)return raw;
    validateState(data);
    const small=JSON.stringify(compactState(data));
    return small.length<raw.length?small:raw;
  }catch{return raw;}
}
export class BrowserRepository {
  constructor(storage) { this.storage = storage; }
  loadRaw() {
    const raw=this.storage.getItem(STORAGE_KEY);
    if(!raw)return raw;
    const expanded=readLocalCopy(raw);
    // Reclaim space before sign-in, even if no guest edit is ever made.
    // A failed optional rewrite leaves the original readable and untouched.
    if(expanded===raw){
      const small=localCopy(raw);
      if(small!==raw&&this.storage.getItem(STORAGE_KEY)===raw){
        try{this.storage.setItem(STORAGE_KEY,small);}catch{}
      }
    }
    return expanded;
  }
  save(state) { this.storage.setItem(STORAGE_KEY, JSON.stringify(compactState(state))); }
  previousRaw() { return readLocalCopy(this.storage.getItem(PREVIOUS_KEY)); }
  beforeUpgradeRaw() { return readLocalCopy(this.storage.getItem(BEFORE_V3_KEY) || this.storage.getItem(UPGRADE_KEY)); }
  upgradeWithBackup(state, raw) {
    let version;
    try { version=JSON.parse(raw)?.schemaVersion; } catch { /* Preserve legacy raw data. */ }
    const key=version===2?BEFORE_V3_KEY:UPGRADE_KEY;
    if (!this.storage.getItem(key)) this.storage.setItem(key, localCopy(raw));
    this.save(state);
  }
  replaceWithBackup(state, previousRaw) {
    // If either write fails, never proceed to a later destructive step.
    this.storage.setItem(PREVIOUS_KEY, localCopy(previousRaw));
    this.save(state);
  }
}
