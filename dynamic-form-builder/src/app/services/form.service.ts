import { Injectable } from '@angular/core';
import { FormTemplate } from '../models/form-template';
import { FormField } from '../models/form-field.model';

@Injectable({
  providedIn: 'root'
})
export class FormService {
   private templates: FormTemplate[] = [];
  getAll(): FormTemplate[] {
    return this.templates;
  }

  add(template: FormTemplate): void {
    this.templates.push(template);
  }

  update(editId: string, template: { id: string | number; name: string; fields: FormField[]; }, updated: FormTemplate): void {
    const idx = this.templates.findIndex(t => t.id === updated.id);
    if (idx > -1) this.templates[idx] = updated;
  }

  delete(id: string): void {
    this.templates = this.templates.filter(t => t.id !== id);
  }

  getById(id: string): FormTemplate | undefined {
    return this.templates.find(t => t.id === id);
  }


  updateTemplate(id: string, updated: any) {
  const index = this.templates.findIndex(t => t.id === id);
  if (index > -1) {
    this.templates[index] = updated;
  }
}

getTemplateById(id: string) {
  return this.templates.find(t => t.id === id);
}


}
