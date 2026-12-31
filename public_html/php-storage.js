'use strict';

// The PHP workspace remains authoritative. Local changes are replayed against
// a new server revision whenever a different session saves first.
(function (root) {
  const url = '/api/v1/workspace';
  const readOnlyForStaff = ['employees','branches','accounts','schedules','scheduleExceptions','salaryRuns','shifts','fields','tags','sources','categories','tariffs','storage'];
  const revisionValid = value => Number.isSafeInteger(value) && value >= 0;
  const containsCredentials = raw => /"(?:password|passwordHash|apiKey)"\s*:/.test(raw);

  async function request(path, options = {}) {
    const { responseType, timeoutMs = 20000, ...fetchOptions } = options;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const body = options.body && typeof options.body !== 'string' && !(options.body instanceof Blob) ? JSON.stringify(options.body) : options.body;
      const response = await fetch(path, { ...fetchOptions, body, signal: controller.signal, credentials: 'same-origin',
        cache: 'no-store', headers: { Accept: 'application/json', ...(body ? { 'Content-Type': 'application/json' } : {}), ...options.headers } });
      if (responseType === 'blob' && response.ok) return await response.blob();
      if (response.status === 204) return null;
      const data = await response.json().catch(() => null);
      if (!response.ok) {
        const error = Error(data?.error?.message || 'Сервер CRM временно недоступен.');
        error.status = response.status;
        error.code = data?.error?.code;
        throw error;
      }
      if (!data) throw Error('Сервер CRM не подтвердил запрос.');
      return data;
    } catch (error) {
      if (!controller.signal.aborted) throw error;
      const timeoutError = Error('Сервер CRM не ответил вовремя.');
      timeoutError.name = 'AbortError';
      timeoutError.code = 'request_timeout';
      throw timeoutError;
    } finally { clearTimeout(timeout); }
  }

  function clean(state, admin) {
    const copy = { ...state };
    delete copy._meta;
    if (!admin) for (const key of readOnlyForStaff) delete copy[key];
    return copy;
  }

  function checkedWorkspace(data) {
    if (typeof data?.employeeId !== 'string' || typeof data.isAdmin !== 'boolean' || !['mysql','session'].includes(data.storage)
        || !revisionValid(data.revision) || typeof data.csrf !== 'string' || typeof data.fileScope !== 'string' || data.state?.version !== 1) {
      throw Error('Сервер CRM вернул неполные данные.');
    }
    return data;
  }

  function readDraft(storageKey) {
    const isEntry = row => row?.change && Array.isArray(row.guards);
    try {
      const value = JSON.parse(root.sessionStorage.getItem(storageKey));
      if ([1,2].includes(value?.version) && Array.isArray(value.entries) && value.entries.every(isEntry)) {
        const attempt = value.attempt;
        const rejected = Array.isArray(value.rejected) ? value.rejected.filter(row=>isEntry(row?.entry) && typeof row.message==='string') : [];
        return { entries:value.entries, rejected, attempt:attempt && typeof attempt.id==='string' && Number.isSafeInteger(attempt.count)
          && attempt.count>0 && attempt.count<=value.entries.length ? attempt : null };
      }
    } catch { /* The browser may have disabled session storage. */ }
    return {entries:[], rejected:[], attempt:null};
  }

  async function connect() {
    const first = checkedWorkspace(await request(url));
    const changes = root.CRMWorkspaceChanges;
    const key = root.CRMDataMaintenance.STORAGE_KEY, memory = root.CRMPreview.storage;
    const draftKey = `skupka-unsaved:${first.fileScope}:${first.employeeId}:${first.isAdmin?'admin':'staff'}`;
    const recovered = readDraft(draftKey);
    let confirmed = first, attempt = recovered.attempt;
    const {entries,rejected} = recovered;
    let needsReceipt = Boolean(attempt), running = false, failure = null, retryTimer = null, retryDelay = 1000;
    let durable = true, view, polling = false;
    let local = clean(first.state, first.isAdmin);
    const waiters = [];
    const status = document.createElement('div');
    status.setAttribute('role','status');
    status.className = 'card';
    status.style.cssText = 'position:fixed;bottom:1rem;left:1rem;right:1rem;width:max-content;max-width:calc(100% - 2rem);margin-inline:auto;z-index:2147483647;padding:10px 16px;max-height:35vh;overflow:auto';
    status.hidden = true;
    document.body.append(status);

    function preserve() {
      try {
        if (!entries.length && !rejected.length) root.sessionStorage.removeItem(draftKey);
        else {
          const serialized = JSON.stringify({version:2, entries, rejected, attempt});
          // Password changes and provider keys stay in memory while the request is pending.
          if (containsCredentials(serialized)) { durable = false; return; }
          root.sessionStorage.setItem(draftKey,serialized);
        }
        durable = true;
      } catch { durable = !entries.length && !rejected.length; }
    }

    function confirmedWorkspace(data) {
      const next = checkedWorkspace(data);
      if (next.employeeId!==first.employeeId || next.fileScope!==first.fileScope || next.isAdmin!==first.isAdmin) {
        const error = Error('Доступ к CRM изменился. Откройте CRM с актуальными правами.');
        error.status = 403;
        error.code = 'access_changed';
        throw error;
      }
      return next;
    }

    function reapply(base, count = entries.length) {
      let state = clean(base, first.isAdmin);
      for (let index=0; index<count; index++) state = changes.apply(state,entries[index]);
      return state;
    }

    function publish(force = false) {
      if (!view || entries.length || !view.ready(force)) return false;
      const next = clean(confirmed.state,first.isAdmin);
      if (changes.equal(local,next)) return false;
      const meta = JSON.parse(memory.getItem(key) || '{}')._meta;
      const state = structuredClone(confirmed.state);
      if (meta) state._meta = meta;
      const snapshot = JSON.stringify(state);
      memory.setItem(key,snapshot);
      local = next;
      view.apply(state);
      return true;
    }

    function settleWaiters(settled, error = null) {
      for (let index=waiters.length-1; index>=0; index--) {
        const waiter = waiters[index];
        const touched = settled.some(entry=>waiter.pending.delete(entry));
        if (!waiter.pending.size || (touched && error)) {
          waiters.splice(index,1);
          if (touched && error) waiter.reject(error);
          else waiter.resolve();
        }
      }
    }

    function statusButton(label, action) {
      const button = document.createElement('button');
      button.type='button'; button.className='btn small'; button.textContent=label;
      button.onclick=action;
      return button;
    }

    function appendDownload(container,deltas) {
      const data = JSON.stringify({entries:deltas},null,2);
      if (!containsCredentials(data)) container.append(' ',statusButton('Скачать правки',()=>downloadChanges(data)));
    }

    function downloadChanges(data) {
      const blob = new Blob([data],{type:'application/json'});
      const link=document.createElement('a');
      link.href=URL.createObjectURL(blob); link.download='crm-несохранённые-правки.json';
      link.click(); setTimeout(()=>URL.revokeObjectURL(link.href),1000);
    }

    function report(transient = false) {
      const wasOpen = status.querySelector('details')?.open || false;
      status.replaceChildren();
      status.hidden = !rejected.length && !failure && !transient;
      if (transient) {
        const message = document.createElement('div');
        message.textContent = durable ? 'Связь с CRM прервалась. Изменения сохранены в этой вкладке и отправятся автоматически.'
          : 'Связь с CRM прервалась. Оставьте вкладку открытой, пока изменения сохраняются.';
        status.append(message);
      }
      if (failure) {
        const message = document.createElement('div');
        message.textContent = failure.message;
        message.append(' ',statusButton('Повторить сохранение',()=>{failure=null; report(); wake();}));
        appendDownload(message,entries);
        status.append(message);
      }
      if (!rejected.length) return;
      const details = document.createElement('details');
      details.open = wasOpen;
      const summary = document.createElement('summary');
      summary.textContent = 'Несохранённые правки · '+rejected.length;
      details.append(summary);
      status.append(details);
      for (const row of rejected) {
        const message = document.createElement('div');
        message.textContent = (row.entry.orderNo ? 'Заказ №'+row.entry.orderNo+'. ' : '') + row.message
          + (durable ? ' Правки сохранены в этой вкладке.' : ' Правки доступны, пока вкладка открыта.');
        message.append(' ',statusButton('Повторить сохранение',()=>{
          rejected.splice(rejected.indexOf(row),1);
          entries.push(row.entry);
          preserve();
          report();
          wake();
        }));
        appendDownload(message,[row.entry]);
        details.append(message);
      }
    }

    function reconcileAfterRejection() {
      let snapshot = clean(confirmed.state,first.isAdmin);
      for (const entry of entries) {
        try { snapshot = changes.apply(snapshot,entry); }
        catch { /* Dependent changes will be checked and reported in their own turn. */ }
      }
      local = snapshot;
      const meta = JSON.parse(memory.getItem(key) || '{}')._meta;
      const display = structuredClone({...confirmed.state,...snapshot});
      if (meta) display._meta = meta;
      memory.setItem(key,JSON.stringify(display));
      (view?.reconcile || view?.apply)?.(display);
    }

    function rejectEntry(error) {
      const entry = entries.shift();
      const message = error.message || 'Не удалось сохранить изменения.';
      rejected.push({entry,message});
      attempt = null;
      needsReceipt = false;
      retryDelay = 1000;
      preserve();
      error.retainedSave = true;
      settleWaiters([entry],error);
      reconcileAfterRejection();
      report();
    }

    async function readLatest(receipt = null) {
      const path = receipt ? `${url}?receipt=${encodeURIComponent(receipt)}` : url;
      return confirmedWorkspace(await request(path));
    }

    function acknowledge(count, next) {
      confirmed = next;
      const saved = entries.splice(0,count);
      attempt = null;
      needsReceipt = false;
      retryDelay = 1000;
      preserve();
      settleWaiters(saved);
    }

    async function recoverReceipt() {
      if (!attempt) return;
      const latest = await readLatest(attempt.id);
      if (revisionValid(latest.receiptRevision)) acknowledge(attempt.count,latest);
      else {
        confirmed = latest;
        attempt = null;
        needsReceipt = false;
        preserve();
      }
    }

    function temporary(error) {
      return error.code!=='edit_conflict' && error.code!=='access_changed' && (!error.status || [408,429,503,502,504].includes(error.status));
    }

    function sessionFailure(error) {
      return error.status===401 || ['session_expired','access_changed','authentication_required'].includes(error.code);
    }

    async function flush() {
      if (running || failure || !entries.length) return;
      running = true;
      clearTimeout(retryTimer); retryTimer = null;
      try {
        let stales = 0;
        while (entries.length) {
          try {
            if (needsReceipt) await recoverReceipt();
            if (!entries.length) break;
            // One local transaction contains the card, its client, its ledger entries and its journal events.
            const candidate = reapply(confirmed.state,1);
            if (changes.equal(candidate,clean(confirmed.state,first.isAdmin))) {
              acknowledge(1,confirmed);
              continue;
            }
            attempt = {id:root.crypto.randomUUID(), count:1};
            preserve();
            const saved = confirmedWorkspace(await request(url,{method:'PUT',headers:{'X-CRM-CSRF':confirmed.csrf},body:{
              sync:true,revision:confirmed.revision,requestId:attempt.id,state:candidate,
            }}));
            acknowledge(1,saved);
            stales = 0;
          } catch (error) {
            if (error.code === 'stale_revision') {
              needsReceipt = true;
              if (++stales < 5) continue;
              throw Error('CRM занята сохранением других изменений.');
            }
            if (temporary(error) || sessionFailure(error)) {
              needsReceipt = Boolean(attempt);
              throw error;
            }
            rejectEntry(error);
            stales = 0;
          }
        }
        report();
        publish();
      } catch (error) {
        if (temporary(error)) {
          if (retryDelay >= 4000) report(true);
          retryTimer = setTimeout(()=>{retryTimer=null; wake();},retryDelay);
          retryDelay = Math.min(15000,retryDelay*2);
        } else {
          failure = error;
          error.retainedSave = true;
          report();
          settleWaiters(entries,error);
        }
      } finally { running = false; }
    }

    function wake() {
      if (!running && !failure && !retryTimer && entries.length) queueMicrotask(()=>void flush());
    }

    // Keep credentials out of the replay queue, storage, and downloadable drafts.
    // Send the journal entry and card together, and publish only after the commit.
    async function saveWithPassword(state, passwordChange) {
      if (!first.isAdmin || first.storage !== 'mysql') throw Error('Смена пароля недоступна.');
      const delta = changes.make(local,clean(state,true));
      if (!delta) throw Error('Не удалось подготовить изменения карточки.');
      await root.CRMServer.whenSaved();
      if (running || entries.length) throw Error('Дождитесь сохранения остальных изменений.');
      const requestId = root.crypto.randomUUID();
      running = true;
      try {
        for (let tries = 0; ; tries++) {
          const candidate = changes.apply(clean(confirmed.state,true),delta);
          try {
            const result = confirmedWorkspace(await request(url,{method:'PUT',headers:{'X-CRM-CSRF':confirmed.csrf},
              body:{sync:true,revision:confirmed.revision,requestId,state:candidate,passwordChange}}));
            if (result.passwordChanged !== true) {
              const error = Error('Сервер не подтвердил смену пароля. Обновите страницу и повторите попытку.');
              error.code = 'password_unconfirmed';
              throw error;
            }
            confirmed = result;
            return;
          } catch (error) {
            if (error.code === 'stale_revision' && tries < 2) {
              confirmed = await readLatest();
              continue;
            }
            if (error.code === 'password_unconfirmed' || !temporary(error)) throw error;
            // A lost response must not trigger a second password reset.
            const latest = await readLatest(requestId).catch(()=>null);
            if (!revisionValid(latest?.receiptRevision)) throw Error('Нет подтверждения изменения пароля. Проверьте соединение и повторите попытку.');
            confirmed = latest;
            return;
          }
        }
      } finally {
        running = false;
        if (entries.length) wake();
      }
    }

    async function poll() {
      if (document.hidden || polling || running) return;
      if (entries.length) { wake(); return; }
      if (!view?.ready(false)) return;
      polling = true;
      try {
        const info = await request('/api/v1/revision');
        if (info.revision > confirmed.revision) {
          const latest = await readLatest();
          if (!entries.length && !running && latest.revision > confirmed.revision) confirmed = latest;
        }
        publish();
      } catch (error) {
        if (!entries.length && !running && view?.ready(false) && [401,403].includes(error.status)) root.location.reload();
      } finally { polling = false; }
    }

    // Recover a request whose connection ended after the server committed it.
    if (recovered.attempt) {
      try { await recoverReceipt(); }
      catch { /* The existing receipt ID is kept for the next automatic retry. */ }
    }
    let starting = confirmed.state;
    if (entries.length) {
      try {
        starting = {...starting,...reapply(starting)};
        // A staff view retains read-only directories; the queue's write payload does not contain them.
        local = clean(starting,first.isAdmin);
      } catch { /* Replay will surface a genuine conflict without removing the stored draft. */ }
    }
    if (starting===confirmed.state) local = clean(starting,first.isAdmin);
    memory.setItem(key,JSON.stringify(starting));
    root.addEventListener('beforeunload',event=>{
      if ((entries.length || rejected.length) && !durable) { event.preventDefault(); event.returnValue=''; }
    });
    root.addEventListener('online',()=>{clearTimeout(retryTimer); retryTimer=null; wake(); void poll();});
    root.addEventListener('focus',()=>void poll());
    document.addEventListener('visibilitychange',()=>{if (!document.hidden) void poll();});
    root.setInterval(()=>void poll(),4000);

    root.CRMServer = {
      fileScope:first.fileScope, mode:first.storage, employeeId:first.employeeId, isAdmin:first.isAdmin, request, saveWithPassword,
      saveJournal:(method,body)=>request('/api/v1/save-journal',{method,body,headers:{'X-CRM-CSRF':confirmed.csrf}}),
      saveBlocked:()=>Boolean(failure),
      hasUnsaved:()=>Boolean(entries.length || rejected.length),
      bindView(callbacks) { view=callbacks; report(); wake(); },
      applySavedState() { return publish(true); },
      whenSaved({latest=false}={}) {
        if (failure) return Promise.reject(failure);
        const pending = new Set(latest ? entries.slice(-1) : entries);
        if (!pending.size) return Promise.resolve();
        return new Promise((resolve,reject)=>waiters.push({resolve,reject,pending}));
      },
      taskFileRequest:(path,options={})=>request(path,{...options,headers:{...options.headers,'X-CRM-CSRF':confirmed.csrf}}),
      openAiRequest:body=>request('/api/v1/openai',{
        method:'POST', headers:{'X-CRM-CSRF':confirmed.csrf}, body,
        timeoutMs:body.action==='chat'?70000:20000,
      }),
      storage:{
        getItem:name=>memory.getItem(name),
        removeItem:name=>memory.removeItem(name),
        setItem(name,raw,{orderId}={}) {
          if (name===key) {
            const next=clean(JSON.parse(raw),first.isAdmin);
            const delta=changes.make(local,next);
            if (delta) {
              if (orderId) delta.orderNo = (next.orders || []).find(order=>order.id===orderId)?.no || null;
              entries.push(delta); preserve(); wake();
            }
            local=next;
          }
          memory.setItem(name,raw);
        },
      },
    };
  }

  root.CRMPhpStorage = { connect };
})(globalThis);
