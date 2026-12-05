import { useId, useState, type FormEvent } from 'react';
import { profile } from '../../data/profile';
import { sendContact, validate } from '../../lib/contactApi';
import { useTurnstile } from './useTurnstile';
import { Alert, Check, Send, Spinner } from '../ui/icons';

type Status = 'idle' | 'sending' | 'success' | 'error';
const empty = { name: '', email: '', subject: '', message: '', website: '' };

/**
 * The contact form. It posts to the Cloudflare Worker (`/api/contact`) and shows success only when
 * the server confirms the email was handed off; failures are shown with a mailto fallback.
 * Includes a honeypot field and an optional Turnstile challenge.
 */
export function ContactForm() {
  const uid = useId();
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState('');
  const [errorCode, setErrorCode] = useState('');
  const ts = useTurnstile(profile.turnstileSiteKey);

  const set = (k: keyof typeof empty) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: '' }));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === 'sending') return;
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`${uid}-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    if (ts.enabled && !ts.token) {
      setStatus('error');
      setServerError('Please complete the security check below, then send again.');
      return;
    }
    setStatus('sending');
    setServerError('');
    setErrorCode('');
    const result = await sendContact({ ...values, turnstileToken: ts.token || undefined });
    if (result.ok) {
      setStatus('success');
      setValues(empty);
      ts.reset();
    } else {
      setStatus('error');
      setServerError(result.error);
      setErrorCode(result.code ?? '');
      if (result.fields) setErrors(result.fields);
      ts.reset();
    }
  }

  const sending = status === 'sending';
  const field = (k: 'name' | 'email' | 'subject' | 'message', label: string, props: Record<string, unknown> = {}) => (
    <div className="field">
      <label htmlFor={`${uid}-${k}`} className="mono">
        {label}
      </label>
      {k === 'message' ? (
        <textarea
          id={`${uid}-${k}`}
          name={k}
          rows={6}
          value={values[k]}
          onChange={set(k)}
          aria-invalid={Boolean(errors[k])}
          aria-describedby={errors[k] ? `${uid}-${k}-err` : undefined}
          disabled={sending}
          maxLength={5000}
          {...props}
        />
      ) : (
        <input
          id={`${uid}-${k}`}
          name={k}
          value={values[k]}
          onChange={set(k)}
          aria-invalid={Boolean(errors[k])}
          aria-describedby={errors[k] ? `${uid}-${k}-err` : undefined}
          disabled={sending}
          maxLength={k === 'subject' ? 150 : 120}
          {...props}
        />
      )}
      {errors[k] && (
        <p className="field__error" id={`${uid}-${k}-err`} role="alert">
          {errors[k]}
        </p>
      )}
    </div>
  );

  if (status === 'success') {
    return (
      <div className="form-done" role="status">
        <span className="form-done__icon" aria-hidden="true">
          <Check size={28} />
        </span>
        <h3>Message sent.</h3>
        <p>Thank you. It has landed in my inbox and I’ll reply from there.</p>
        <button className="btn" type="button" onClick={() => setStatus('idle')}>
          Send another
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate aria-busy={sending}>
      <div className="contact-form__row">
        {field('name', 'Name', { autoComplete: 'name', required: true })}
        {field('email', 'Email', { type: 'email', autoComplete: 'email', inputMode: 'email', required: true })}
      </div>
      {field('subject', 'Subject (optional)', { autoComplete: 'off' })}
      {field('message', 'Message', { required: true })}

      {/* Honeypot: hidden from people and assistive tech, irresistible to bots. */}
      <div className="hp" aria-hidden="true">
        <label>
          Leave this empty
          <input tabIndex={-1} autoComplete="off" name="website" value={values.website} onChange={set('website')} />
        </label>
      </div>

      {ts.enabled && <div ref={ts.ref} className="turnstile" />}

      <div className="contact-form__actions">
        <button className="btn" type="submit" disabled={sending}>
          {sending ? (
            <>
              <Spinner className="spin" size={18} aria-hidden="true" /> Sending
            </>
          ) : (
            <>
              Send message <Send size={18} aria-hidden="true" />
            </>
          )}
        </button>
        <p className="contact-form__status" role={status === 'error' ? 'alert' : 'status'} aria-live="polite">
          {status === 'error' && (
            <>
              <Alert size={18} aria-hidden="true" /> {serverError}
              {profile.email && (
                <>
                  {' '}
                  You can also write to <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                </>
              )}
              {errorCode && <span className="contact-form__code mono">Reference: {errorCode}</span>}
            </>
          )}
        </p>
      </div>
    </form>
  );
}
