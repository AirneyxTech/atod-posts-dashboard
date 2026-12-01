'use client';

import { useField } from 'formik';
import {
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';

const CONTROL =
  'mt-1 block w-full rounded-md border bg-white px-3 py-2 text-sm text-slate-900 shadow-sm';

function borderFor(hasError: boolean): string {
  return hasError ? 'border-red-500' : 'border-slate-300';
}

interface FrameProps {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}

function FieldFrame({ id, label, error, children }: FrameProps) {
  return (
    <div>
      <label htmlFor={id} className='block text-sm font-medium text-slate-700'>
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className='mt-1 text-sm text-red-600'>
          {error}
        </p>
      )}
    </div>
  );
}

interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'name'> {
  name: string;
  label: string;
}

export function TextField({ name, label, ...rest }: TextFieldProps) {
  const id = useId();
  const [field, meta] = useField<string>(name);
  const error = meta.touched ? meta.error : undefined;

  return (
    <FieldFrame id={id} label={label} error={error}>
      <input
        id={id}
        {...rest}
        {...field}
        aria-required='true'
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${CONTROL} ${borderFor(Boolean(error))}`}
      />
    </FieldFrame>
  );
}

interface TextAreaFieldProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'name'> {
  name: string;
  label: string;
}

export function TextAreaField({ name, label, ...rest }: TextAreaFieldProps) {
  const id = useId();
  const [field, meta] = useField<string>(name);
  const error = meta.touched ? meta.error : undefined;

  return (
    <FieldFrame id={id} label={label} error={error}>
      <textarea
        id={id}
        {...rest}
        {...field}
        aria-required='true'
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${CONTROL} ${borderFor(Boolean(error))}`}
      />
    </FieldFrame>
  );
}

interface SelectFieldProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'name'> {
  name: string;
  label: string;
  children: ReactNode;
}

export function SelectField({ name, label, children, ...rest }: SelectFieldProps) {
  const id = useId();
  const [field, meta] = useField<string>(name);
  const error = meta.touched ? meta.error : undefined;

  return (
    <FieldFrame id={id} label={label} error={error}>
      <select
        id={id}
        {...rest}
        {...field}
        aria-required='true'
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${CONTROL} ${borderFor(Boolean(error))}`}
      >
        {children}
      </select>
    </FieldFrame>
  );
}
