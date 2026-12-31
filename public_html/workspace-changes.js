'use strict';

// A change describes only the records and fields the operator actually edited.
(function (root) {
  const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const own = (value, key) => Object.hasOwn(value, key) ? value[key] : undefined;
  const appendOnly = new Set(['comments', 'operationHistory', 'docs']);
  const newestFirst = new Set(['orders', 'deletedOrders', 'tx', 'journal']);

  function equal(left, right) {
    if (left === right) return true;
    if (Array.isArray(left) && Array.isArray(right)) {
      return left.length === right.length && left.every((value, index) => equal(value, right[index]));
    }
    if (!object(left) || !object(right)) return false;
    const keys = Object.keys(left);
    return keys.length === Object.keys(right).length && keys.every(key => Object.hasOwn(right, key) && equal(left[key], right[key]));
  }

  function rowsById(rows) {
    if (!Array.isArray(rows)) return null;
    const index = new Map();
    for (const row of rows) {
      if (!object(row) || typeof row.id !== 'string' || !row.id || index.has(row.id)) return null;
      index.set(row.id, row);
    }
    return index;
  }

  function prefix(before, after) {
    return Array.isArray(after) && before.length <= after.length && before.every((row, index) => equal(row, after[index]));
  }

  function difference(before, after, path = []) {
    if (equal(before, after)) return null;
    const field = path.at(-1);
    if (appendOnly.has(field) && (before === undefined || Array.isArray(before)) && prefix(before || [], after)) {
      return {type:'append', before:before || [], added:after.slice(before?.length || 0)};
    }
    const oldRows = rowsById(before);
    const newRows = rowsById(after);
    if (oldRows && newRows) {
      const changes = [];
      const oldOrder = [...oldRows.keys()].filter(id => newRows.has(id));
      const newOrder = [...newRows.keys()].filter(id => oldRows.has(id));
      for (const [id, row] of oldRows) {
        // The journal limit is applied after adding events to the latest shared state.
        if (field === 'journal' && newRows.size === 2500 && !newRows.has(id)) continue;
        const change = difference(row, newRows.get(id), [...path,id]);
        if (change) changes.push([id, change]);
      }
      const additions = [];
      let previous = null;
      const ids = [...newRows.keys()];
      for (let i=0; i<ids.length; i++) {
        const id = ids[i];
        if (!oldRows.has(id)) {
          additions.push({row:newRows.get(id), previous, next:ids.slice(i+1).find(key=>oldRows.has(key)) || null});
        }
        previous = id;
      }
      const reorder = !equal(oldOrder,newOrder) ? {before:oldOrder, after:newOrder} : null;
      return changes.length || additions.length || reorder ? {type:'rows', changes, additions, reorder} : null;
    }
    if (object(before) && object(after)) {
      const fields = [];
      for (const key of new Set([...Object.keys(before),...Object.keys(after)])) {
        if (!path.length && ['_meta','orderNumberSequence'].includes(key)) continue;
        if (path.length===2 && ['orders','deletedOrders'].includes(path[0]) && key==='no') continue;
        const change = difference(own(before,key), own(after,key), [...path,key]);
        if (change) fields.push([key, change]);
      }
      return fields.length ? {type:'fields', fields} : null;
    }
    return {type:'set', before, after};
  }

  function financeBasis(state, id) {
    const order = (state.orders || []).find(record => record.id === id);
    const ledger = (state.tx || []).filter(row => row.order === id).map(row => ({
      id:row.id, kind:row.kind || '', amount:row.amount ?? 0, parts:row.parts || [],
      cancelled:row.cancelled===true, reversalOf:row.reversalOf || '', reversedBy:row.reversedBy || '',
    })).sort((a,b)=>a.id.localeCompare(b.id));
    return {status:order?.status || '', branch:order?.branch || '', type:order?.type || '', items:order?.items || [], ledger};
  }

  function make(before, after) {
    const change = difference(before, after);
    if (!change) return null;
    const guards = [];
    const oldTx = rowsById(before.tx) || new Map();
    const newTx = rowsById(after.tx) || new Map();
    const oldOrders = rowsById(before.orders) || new Map();
    const affectedOrders = new Map();
    for (const id of new Set([...oldTx.keys(),...newTx.keys()])) {
      const old = oldTx.get(id), row = newTx.get(id);
      if (equal(old,row)) continue;
      const orderId = row?.order || old?.order;
      if (orderId && oldOrders.has(orderId)) affectedOrders.set(orderId, oldOrders.get(orderId));
    }
    for (const order of affectedOrders.values()) guards.push({id:order.id, no:order.no, basis:financeBasis(before,order.id)});
    return {change, guards};
  }

  function conflicted(path) {
    const subject = ({orders:'заказ', deletedOrders:'удалённый заказ', clients:'карточку клиента', tx:'операцию кассы', taskBoards:'задачу', templates:'шаблон'})[path[0]];
    const error = Error(subject ? `В другой сессии изменили ту же запись (${subject}).` : 'В другой сессии изменили те же данные.');
    error.code = 'edit_conflict';
    error.path = path;
    throw error;
  }

  function applyRows(current, change, path) {
    const rows = rowsById(current);
    if (!rows) return conflicted(path);
    for (const [id, delta] of change.changes) {
      const replacement = applyNode(rows.get(id), delta, [...path,id]);
      if (replacement === undefined) rows.delete(id);
      else rows.set(id,replacement);
    }
    const ids = [...rows.keys()];
    if (change.reorder) {
      const known = new Set(change.reorder.before);
      const oldOrder = ids.filter(id=>known.has(id));
      if (!equal(oldOrder,change.reorder.after)) {
        if (!equal(oldOrder,change.reorder.before)) return conflicted(path);
        let index = 0;
        for (let i=0; i<ids.length; i++) if (known.has(ids[i])) ids[i] = change.reorder.after[index++];
      }
    }
    for (const {row,previous,next} of change.additions) {
      if (rows.has(row.id)) {
        if (!equal(rows.get(row.id),row)) return conflicted([...path,row.id]);
        continue;
      }
      const beforeIndex = next === null ? -1 : ids.indexOf(next);
      const afterIndex = previous === null ? -1 : ids.indexOf(previous);
      const index = afterIndex >= 0 ? afterIndex+1 : beforeIndex >= 0 ? beforeIndex : newestFirst.has(path.at(-1)) ? 0 : ids.length;
      ids.splice(index,0,row.id);
      rows.set(row.id,row);
    }
    const result = ids.map(id=>rows.get(id));
    return path.length===1 && path[0]==='journal' ? result.slice(0,2500) : result;
  }

  function applyNode(current, change, path) {
    if (change.type==='set') {
      if (equal(current,change.before) || equal(current,change.after)) return change.after;
      return conflicted(path);
    }
    if (change.type==='append') {
      const rows = current === undefined ? [] : current;
      if (!prefix(change.before,rows)) return conflicted(path);
      const seen = new Set(rows.filter(row=>row?.id).map(row=>row.id));
      return [...rows,...change.added.filter(row=>!row?.id||!seen.has(row.id))];
    }
    if (change.type==='rows') return applyRows(current,change,path);
    if (change.type!=='fields' || !object(current)) return conflicted(path);
    const result = {...current};
    for (const [key, delta] of change.fields) {
      const replacement = applyNode(own(current,key),delta,[...path,key]);
      if (replacement === undefined) delete result[key];
      else Object.defineProperty(result,key,{value:replacement,writable:true,configurable:true,enumerable:true});
    }
    return result;
  }

  function apply(state, delta) {
    for (const guard of delta.guards) {
      if (!equal(financeBasis(state,guard.id), guard.basis)) {
        const error = Error(`Заказ${guard.no ? ' №'+guard.no : ''} изменился, пока вы оформляли операцию.`);
        error.code = 'edit_conflict';
        throw error;
      }
    }
    return applyNode(state,delta.change,[]);
  }

  root.CRMWorkspaceChanges = { equal, make, apply };
})(globalThis);
