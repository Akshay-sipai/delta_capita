import { Injectable } from '@angular/core';
import { FormField } from '../models/form-field';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MockApiService {

  
 getFormConfig(): Observable<FormField[]> {
    return of([
      {
        key: 'firstName',
        label: 'First Name',
        type: 'text',
        required: true,
        helpText: 'Enter your first name',
        permissions: { read: true, write: true }
      },
      {
        key: 'dob',
        label: 'Date of Birth',
        type: 'date',
        helpText: 'Use the date picker',
        permissions: { read: true, write: true }
      },
      {
        key: 'gender',
        label: 'Gender',
        type: 'select',
        options: [
          { key: 'M', value: 'Male' },
          { key: 'F', value: 'Female' }
        ],
        permissions: { read: true, write: true }
      },
      {
        key: 'terms',
        label: 'Accept Terms',
        type: 'checkbox',
        required: true,
        permissions: { read: true, write: true }
      }
    ]);
  }
}
