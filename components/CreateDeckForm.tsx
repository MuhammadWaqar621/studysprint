'use client';

import { useEffect, useRef } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { createDeckAction, FormState } from '@/app/actions';
import { FormErrors } from './FormErrors';

const initialState: FormState = { ok: false, errors: [] };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-xl bg-accent px-6 py-3 font-semibold text-white transition-colors hover:bg-accent-dark disabled:opacity-60"
    >
      {pending ? 'Creating…' : 'Create deck'}
    </button>
  );
}

export function CreateDeckForm() {
  const [state, formAction] = useFormState(createDeckAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="mb-10" noValidate>
      <label htmlFor="deck-name" className="mb-2 block text-sm font-medium text-ink-soft">
        New deck
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="deck-name"
          type="text"
          name="name"
          placeholder="e.g. Spanish verbs"
          maxLength={80}
          className="flex-1 rounded-xl border-2 border-line bg-white px-4 py-3 focus:border-accent focus:outline-none"
        />
        <SubmitButton />
      </div>
      <FormErrors errors={state.errors} />
    </form>
  );
}
