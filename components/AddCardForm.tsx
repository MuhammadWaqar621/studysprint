'use client';

import { useEffect, useRef } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { createCardAction, FormState } from '@/app/actions';
import { FormErrors } from './FormErrors';

const initialState: FormState = { ok: false, errors: [] };
const fieldClass =
  'w-full resize-none rounded-xl border-2 border-line bg-white px-4 py-3 focus:border-accent focus:outline-none';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-xl bg-accent px-6 py-3 font-semibold text-white transition-colors hover:bg-accent-dark disabled:opacity-60"
    >
      {pending ? 'Saving…' : 'Save card'}
    </button>
  );
}

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction] = useFormState(createCardAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state]);

  return (
    <form
      ref={formRef}
      action={formAction}
      noValidate
      className="mb-10 rounded-2xl border border-line bg-white p-6 shadow-sm"
    >
      <h2 className="mb-4 text-lg font-semibold">Add a card</h2>
      <input type="hidden" name="deckId" value={deckId} />
      <div className="space-y-4">
        <div>
          <label htmlFor="front" className="mb-1 block text-sm font-medium text-ink-soft">
            Front (question)
          </label>
          <textarea id="front" name="front" rows={2} maxLength={200} className={fieldClass} />
        </div>
        <div>
          <label htmlFor="back" className="mb-1 block text-sm font-medium text-ink-soft">
            Back (answer)
          </label>
          <textarea id="back" name="back" rows={2} maxLength={200} className={fieldClass} />
        </div>
        <SubmitButton />
      </div>
      <FormErrors errors={state.errors} />
    </form>
  );
}
