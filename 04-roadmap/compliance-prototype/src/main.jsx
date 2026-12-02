import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

// These fictional values stand in for existing records, not compliance findings.
const source = { vehicle: 'QH-204', coordinator: 'Peter Griffin', shift: 'Morning · Quahog' };
const initialForm = { ...source, inspection: '', notes: '', evidence: null };
const labels = {
  vehicle: 'Vehicle ID',
  coordinator: 'Coordinator',
  shift: 'Shift',
  inspection: 'Inspection outcome',
  notes: 'Inspection notes',
  evidence: 'Photo evidence',
};
const keys = Object.keys(labels);
const requiredKeys = keys.filter((key) => key !== 'evidence');

function warnOnExit(event) {
  event.preventDefault();
  event.returnValue = '';
}

function App() {
  const [screen, setScreen] = useState('entry');
  const [form, setForm] = useState(initialForm);
  const [draft, setDraft] = useState(false);
  const [failureMode, setFailureMode] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [saved, setSaved] = useState(null);

  const missing = requiredKeys.filter((key) => !form[key].trim());
  const completed = requiredKeys.length - missing.length;

  function start() {
    window.onbeforeunload = warnOnExit;
    setScreen('checklist');
  }

  function update(key, value) {
    window.onbeforeunload = warnOnExit;
    setForm((current) => ({ ...current, [key]: value }));
    setSaveError(false);
  }

  function saveDraft() {
    setDraft(true);
    setSaveError(false);
    setScreen('entry');
  }

  function discard() {
    if (!window.confirm('Discard this checklist and return to dispatch? Your entries will be lost.')) return;
    window.onbeforeunload = null;
    setForm(initialForm);
    setDraft(false);
    setSaveError(false);
    setScreen('entry');
  }

  function submit(event) {
    event.preventDefault();
    if (missing.length || saved) return;
    if (failureMode) {
      setSaveError(true);
      return;
    }

    // The prototype saves one record in React state only; it is not a real submission.
    setSaved({ ...form, reference: 'DEMO-204-001', time: new Date().toLocaleString() });
    setSaveError(false);
    setDraft(false);
    window.onbeforeunload = null;
    setScreen('confirmation');
  }

  function returnToDispatch() {
    setForm(initialForm);
    setSaved(null);
    setDraft(false);
    setScreen('entry');
  }

  function fieldStatus(key) {
    if (!form[key].trim()) return 'Needs input';
    if (!(key in source)) return 'Entered';
    return form[key] === source[key] ? 'Pre-filled' : 'Corrected';
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand"><span className="brand-mark">R</span><span>RouteLogic <small>Velocity</small></span></div>
        <span className="demo-badge">Prototype · demo data</span>
      </header>
      <main>
        <div className="page-heading">
          <div>
            <p className="eyebrow">Daily dispatch / Compliance</p>
            <h1>Compliance checklist</h1>
            <p className="muted">Review the details, add the missing information, and get back to dispatch.</p>
          </div>
          <span className={`status ${screen === 'confirmation' ? 'status-success' : ''}`}>
            {screen === 'confirmation' ? 'Saved in demo' : screen === 'checklist' ? 'In progress' : draft ? 'Draft' : 'Not started'}
          </span>
        </div>

        <div className="prototype-notice">
          <strong>Prototype only.</strong> Fictional data; nothing is sent to RouteLogic or stored after this page closes or refreshes.
        </div>

        <nav className="steps" aria-label="Checklist progress">
          {['Start', 'Review & submit', 'Confirmation'].map((step, index) => {
            const active = ['entry', 'checklist', 'confirmation'].indexOf(screen) === index;
            return <div key={step} className={active ? 'step active' : 'step'} aria-current={active ? 'step' : undefined}>
              <span>{index + 1}</span>{step}
            </div>;
          })}
        </nav>

        {screen === 'entry' && (
          <section className="card entry-card" aria-labelledby="entry-title">
            <div className="card-heading">
              <div><p className="eyebrow">Today’s workflow</p><h2 id="entry-title">Ready to review?</h2></div>
              <span className="pill">Vehicle {form.vehicle || '—'}</span>
            </div>
            <p className="muted">Known details are ready for review. Missing information must be entered by you.</p>
            <div className="overview">
              <div><span>Shift</span><strong>{form.shift || 'Not provided'}</strong></div>
              <div><span>Coordinator</span><strong>{form.coordinator || 'Not provided'}</strong></div>
              <div><span>Driver</span><strong>Brian Griffin</strong></div>
              <div><span>Required fields</span><strong>{completed} of {requiredKeys.length} complete</strong></div>
            </div>
            <p className="hint">{draft ? 'Your draft is kept only while this page remains open.' : '3 fields are pre-filled from fictional existing records.'}</p>
            <div className="actions">
              <button className="primary" onClick={start}>{draft ? 'Continue checklist' : 'Start checklist'} <span aria-hidden="true">→</span></button>
              {draft && <button className="text-button" onClick={discard}>Discard draft</button>}
            </div>
          </section>
        )}

        {screen === 'checklist' && (
          <form className="card" onSubmit={submit} noValidate aria-labelledby="review-title">
            <div className="card-heading">
              <div><p className="eyebrow">Compliance check</p><h2 id="review-title">Review and complete</h2></div>
              <span className="pill">{completed} of {requiredKeys.length} complete</span>
            </div>
            <p className="muted">Review all pre-filled values. Required fields cannot be skipped; a photo is optional in this demo.</p>
            <div className="progress" role="progressbar" aria-label="Required fields completed" aria-valuenow={completed} aria-valuemin={0} aria-valuemax={requiredKeys.length}>
              <span style={{ width: `${completed / requiredKeys.length * 100}%` }} />
            </div>

            {missing.length > 0 && (
              <div className="missing" role="status">
                <strong>Still needed ({missing.length})</strong>
                <div>{missing.map((key) => <a key={key} href={`#${key}`}>{labels[key]}</a>)}</div>
              </div>
            )}

            <div className="field-grid">
              {['vehicle', 'coordinator', 'shift'].map((key) => (
                <div className="field" key={key}>
                  <label htmlFor={key}>{labels[key]} <span className="required">Required</span></label>
                  <input id={key} value={form[key]} onChange={(event) => update(key, event.target.value)} aria-required="true" />
                  <span className="field-note">{fieldStatus(key)}</span>
                </div>
              ))}
              <div className="field">
                <label htmlFor="inspection">Inspection outcome <span className="required">Required</span></label>
                <select id="inspection" value={form.inspection} onChange={(event) => update('inspection', event.target.value)} aria-required="true">
                  <option value="">Select an outcome</option>
                  <option value="No issues reported">No issues reported</option>
                  <option value="Issue reported">Issue reported</option>
                </select>
                <span className="field-note">{fieldStatus('inspection')} · never pre-filled</span>
              </div>
              <div className="field full">
                <label htmlFor="notes">Inspection notes <span className="required">Required</span></label>
                <textarea id="notes" rows="3" value={form.notes} onChange={(event) => update('notes', event.target.value)} placeholder="Enter your observations" aria-required="true" />
                <span className="field-note">{fieldStatus('notes')} · never pre-filled</span>
              </div>
              <div className="field full">
                <span className="field-title">Photo evidence <span className="optional">Optional</span></span>
                <label className="camera-button" htmlFor="evidence">
                  <span>{form.evidence ? 'Retake photo' : 'Take a photo'}</span>
                  <input key={form.evidence ? 'attached' : 'empty'} id="evidence" type="file" accept="image/*" capture="environment" onChange={(event) => { if (event.target.files[0]) update('evidence', event.target.files[0]); }} />
                </label>
                <span className="field-note">{form.evidence ? `Attached: ${form.evidence.name}` : 'Your phone may open its camera or offer a photo chooser. Photo stays in this browser session.'}</span>
                {form.evidence && <button className="text-button remove-photo" type="button" onClick={() => update('evidence', null)}>Remove photo</button>}
              </div>
            </div>

            <div className="demo-control">
              <label><input type="checkbox" checked={failureMode} onChange={(event) => setFailureMode(event.target.checked)} /> Simulate save failure</label>
              <span>For prototype testing only</span>
            </div>
            {saveError && <div className="error" role="alert"><strong>Save failed.</strong> Your entries are still here. Turn off the simulation and retry.</div>}
            <div className="actions">
              <button className="primary" type="submit" disabled={missing.length > 0}>{saveError ? 'Retry save' : 'Submit check'} <span aria-hidden="true">→</span></button>
              <button className="secondary" type="button" onClick={saveDraft}>Save draft</button>
              <button className="text-button" type="button" onClick={discard}>Cancel</button>
            </div>
            <p className="hint">A draft is in memory only. Closing or refreshing this page loses your work.</p>
          </form>
        )}

        {screen === 'confirmation' && saved && (
          <section className="card" aria-labelledby="success-title">
            <div className="success-icon" aria-hidden="true">✓</div>
            <p className="eyebrow">Submission complete</p>
            <h2 id="success-title">Checklist saved in this demo</h2>
            <p className="muted">Your simulated record is saved for this browser session only. No real compliance record or approval was created.</p>
            <div className="reference"><div><span>Record reference</span><strong>{saved.reference}</strong></div><div><span>Submitted</span><strong>{saved.time}</strong></div></div>
            <h3>Submission summary</h3>
            <dl className="summary">
              {keys.map((key) => (
                <div key={key}>
                  <dt>{labels[key]}</dt>
                  <dd>{key === 'evidence' ? saved.evidence?.name || 'No photo attached' : saved[key]} {key in source && saved[key] !== source[key] && <span className="corrected">Corrected</span>}</dd>
                </div>
              ))}
            </dl>
            <div className="actions"><button className="primary" onClick={returnToDispatch}>Return to dispatch <span aria-hidden="true">→</span></button></div>
          </section>
        )}
      </main>
      <footer>RouteLogic Velocity <span>·</span> Compliance prototype</footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
