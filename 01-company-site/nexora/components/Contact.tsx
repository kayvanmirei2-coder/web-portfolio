'use client';

import { CheckCircle2, Mail, Send } from 'lucide-react';
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type FormEvent,
} from 'react';
import { useLanguage } from '@/lib/language';
import type { Dictionary } from '@/lib/translations';
import { cn } from '@/lib/utils';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';
import { buttonStyles } from './ui/button-styles';

type FieldName = 'name' | 'email' | 'subject' | 'message';
type Values = Record<FieldName, string>;
type ErrorKey = keyof Dictionary['contact']['errors'];
type Errors = Partial<Record<FieldName, ErrorKey>>;

const FIELD_ORDER: FieldName[] = ['name', 'email', 'subject', 'message'];
const EMPTY_VALUES: Values = { name: '', email: '', subject: '', message: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Returns error *keys* (not text). The text is looked up at render time,
 * so an error message switches language together with the rest of the page.
 */
function validate(values: Values): Errors {
  const errors: Errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) errors.name = 'nameRequired';
  else if (name.length < 2) errors.name = 'nameShort';

  if (!email) errors.email = 'emailRequired';
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'emailInvalid';

  if (!subject) errors.subject = 'subjectRequired';

  if (!message) errors.message = 'messageRequired';
  else if (message.length < 10) errors.message = 'messageShort';

  return errors;
}

type FieldProps = {
  name: FieldName;
  label: string;
  placeholder: string;
  value: string;
  error?: string;
  type?: 'text' | 'email';
  multiline?: boolean;
  autoComplete?: string;
  forceLtr?: boolean;
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBlur: (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
};

function Field({
  name,
  label,
  placeholder,
  value,
  error,
  type = 'text',
  multiline = false,
  autoComplete,
  forceLtr = false,
  onChange,
  onBlur,
}: FieldProps) {
  const id = `contact-${name}`;
  const errorId = `${id}-error`;

  const sharedProps = {
    id,
    name,
    value,
    placeholder,
    onChange,
    onBlur,
    'aria-required': true,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? errorId : undefined,
    className: cn(
      'w-full rounded-lg border bg-navy/60 px-4 py-3 text-ink transition-colors duration-300 placeholder:text-muted/60 focus:outline-none focus:ring-1',
      error
        ? 'border-red-400/70 focus:border-red-400 focus:ring-red-400'
        : 'border-white/10 focus:border-gold focus:ring-gold',
    ),
  };

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink">
        {label}
        <span aria-hidden="true" className="ms-1 text-gold">
          *
        </span>
      </label>
      {multiline ? (
        <textarea {...sharedProps} rows={5} className={cn(sharedProps.className, 'resize-y')} />
      ) : (
        <input
          {...sharedProps}
          type={type}
          autoComplete={autoComplete}
          dir={forceLtr ? 'ltr' : undefined}
        />
      )}
      {error ? (
        <p id={errorId} role="alert" className="mt-2 text-sm text-red-300">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function Contact() {
  const { t } = useLanguage();
  const [values, setValues] = useState<Values>(EMPTY_VALUES);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);

  // Errors are derived from the current values on every render, and only
  // shown for fields the visitor has left (touched) or after a submit attempt.
  const errors = validate(values);
  const hasErrors = Object.keys(errors).length > 0;
  const errorTextFor = (field: FieldName): string | undefined => {
    const key = errors[field];
    return key && (touched[field] || hasSubmitted) ? t.contact.errors[key] : undefined;
  };

  useEffect(() => {
    if (isSuccess) successRef.current?.focus();
  }, [isSuccess]);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const handleBlur = (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setHasSubmitted(true);

    if (hasErrors) {
      // Move focus to the first invalid field so keyboard and screen-reader users land on it.
      const firstInvalid = FIELD_ORDER.find((field) => errors[field]);
      if (firstInvalid) {
        const element = event.currentTarget.elements.namedItem(firstInvalid);
        if (element instanceof HTMLElement) element.focus();
      }
      return;
    }

    // Frontend demo: nothing is sent anywhere. To make this form real, send
    // `values` to an API route or an email service here.
    setIsSuccess(true);
  };

  const resetForm = () => {
    setValues(EMPTY_VALUES);
    setTouched({});
    setHasSubmitted(false);
    setIsSuccess(false);
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-5 lg:gap-20">
        <Reveal className="lg:col-span-2">
          <SectionHeading
            id="contact-title"
            eyebrow={t.contact.eyebrow}
            title={t.contact.title}
            description={t.contact.description}
          />
          <a
            href={`mailto:${t.contact.emailValue}`}
            className="mt-8 inline-flex items-center gap-3 text-ink transition-colors hover:text-gold"
          >
            <span className="inline-flex size-11 items-center justify-center rounded-lg border border-gold/30 text-gold">
              <Mail className="size-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm text-muted">{t.contact.emailLabel}</span>
              <span dir="ltr" className="block">
                {t.contact.emailValue}
              </span>
            </span>
          </a>
          <p className="mt-8 rounded-lg border border-gold/20 bg-gold/5 px-4 py-3 text-sm text-muted">
            {t.contact.demoNotice}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-3">
          <div className="rounded-lg border border-white/10 bg-surface/60 p-6 sm:p-8">
            {isSuccess ? (
              <div
                ref={successRef}
                tabIndex={-1}
                role="status"
                className="flex flex-col items-start gap-4 py-6 outline-none"
              >
                <CheckCircle2 className="size-10 text-gold" aria-hidden="true" />
                <h3 className="text-2xl font-semibold">{t.contact.success.title}</h3>
                <p className="text-muted">{t.contact.success.description}</p>
                <button type="button" onClick={resetForm} className={buttonStyles('secondary', 'sm')}>
                  {t.contact.success.reset}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    name="name"
                    label={t.contact.labels.name}
                    placeholder={t.contact.placeholders.name}
                    value={values.name}
                    error={errorTextFor('name')}
                    autoComplete="name"
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  <Field
                    name="email"
                    type="email"
                    label={t.contact.labels.email}
                    placeholder={t.contact.placeholders.email}
                    value={values.email}
                    error={errorTextFor('email')}
                    autoComplete="email"
                    forceLtr
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </div>
                <Field
                  name="subject"
                  label={t.contact.labels.subject}
                  placeholder={t.contact.placeholders.subject}
                  value={values.subject}
                  error={errorTextFor('subject')}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                <Field
                  name="message"
                  multiline
                  label={t.contact.labels.message}
                  placeholder={t.contact.placeholders.message}
                  value={values.message}
                  error={errorTextFor('message')}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />

                {hasSubmitted && hasErrors ? (
                  <p role="alert" className="text-sm text-red-300">
                    {t.contact.formError}
                  </p>
                ) : null}

                <button type="submit" className={cn(buttonStyles('primary'), 'w-full sm:w-auto')}>
                  {t.contact.submit}
                  <Send className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
