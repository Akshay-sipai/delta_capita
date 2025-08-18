export type FieldType = 'text' | 'textarea' | 'select' | 'checkbox' | 'radio' | 'date';

export interface FormField {
  id: string;                  // unique key
  type: FieldType;              // type of field
  label: string;                // field label
  required: boolean;            // required toggle
  helpText?: string;   
   minLength?: number;
  maxLength?: number;
  pattern?: string;
  options: string[];
}
