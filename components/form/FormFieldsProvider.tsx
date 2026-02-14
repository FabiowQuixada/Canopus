'use client';

import { createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import type { FieldState } from './types';

type FormFieldsContextValue = {
  model?: unknown;
  fields?: FieldState;
};

const FormFieldsContext = createContext<FormFieldsContextValue | undefined>(undefined);

type FormFieldsProviderProps = {
  model?: unknown;
  fields?: FieldState;
  children: ReactNode;
};

export function FormFieldsProvider({ model, fields, children }: FormFieldsProviderProps) {
  return (
    <FormFieldsContext.Provider value={{ model, fields }}>
      {children}
    </FormFieldsContext.Provider>
  );
}

export function useFormFields() {
  return useContext(FormFieldsContext)?.fields;
}

export function useModel<T = unknown>() {
  return useContext(FormFieldsContext)?.model as T | undefined;
}
