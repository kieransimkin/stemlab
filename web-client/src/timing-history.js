export class TimingHistory {
  constructor() { this.reset(null); }

  reset(document) {
    this.entries = [{document, label:'Starting state', changes:[]}];
    this.index = 0;
    this.saved = document;
  }

  get current() { return this.entries[this.index].document; }
  get dirty() { return this.current !== this.saved; }
  get canUndo() { return this.index > 0; }
  get canRedo() { return this.index + 1 < this.entries.length; }

  record(document, label) {
    if (document === this.current) return false;
    const changes = describeChanges(this.current, document);
    if (!changes.length) return false;
    this.entries.splice(this.index + 1, Infinity, {document, label:label ?? changes[0], changes});
    if (this.entries.length > 61) {
      this.entries.shift();
      this.entries[0] = {document:this.entries[0].document, label:'Earliest retained state', changes:[]};
    }
    this.index = this.entries.length - 1;
    return true;
  }

  step(direction) {
    if (direction !== -1 && direction !== 1) return false;
    if (direction < 0 ? !this.canUndo : !this.canRedo) return false;
    this.index += direction;
    return true;
  }

  markSaved(document) {
    this.entries[this.index].document = document;
    this.saved = document;
  }
}
const tracks = {lines:'Line', words:'Word', cues:'Cue'};

function displayValue(value) {
  return value === undefined ? '(absent)' : JSON.stringify(value);
}

export function describeChanges(before, after) {
  const changes = [];
  function compare(path, previous, next) {
    if (previous === next) return;
    if (previous && next && typeof previous === 'object' && typeof next === 'object' &&
        !Array.isArray(previous) && !Array.isArray(next)) {
      for (const field of new Set([...Object.keys(previous), ...Object.keys(next)])) {
        compare(path ? path + ' · ' + field : field, previous[field], next[field]);
      }
    } else if (displayValue(previous) !== displayValue(next)) {
      changes.push(path + ': ' + displayValue(previous) + ' → ' + displayValue(next));
    }
  }
  for (const field of new Set([...Object.keys(before), ...Object.keys(after)])) {
    if (!tracks[field]) { compare(field, before[field], after[field]); continue; }
    const oldRows = new Map(before[field].map(row=>[row.id,row]));
    const newRows = new Map(after[field].map(row=>[row.id,row]));
    for (const id of new Set([...oldRows.keys(), ...newRows.keys()])) {
      const oldRow = oldRows.get(id), newRow = newRows.get(id);
      const row = newRow ?? oldRow;
      const label = row.text ?? row.word ?? row.section;
      compare(tracks[field] + ' ' + id + (label ? ' (' + label + ')' : ''), oldRow, newRow);
    }
    const oldOrder = [...oldRows.keys()].filter(id=>newRows.has(id));
    const newOrder = [...newRows.keys()].filter(id=>oldRows.has(id));
    compare(tracks[field] + ' order', oldOrder, newOrder);
  }
  return changes;
}
