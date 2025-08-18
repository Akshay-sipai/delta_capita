import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CdkDragDrop, DragDropModule, moveItemInArray } from '@angular/cdk/drag-drop';
import { FormService } from '../../services/form.service';
import { FieldType, FormField } from '../../models/form-field.model';
import { ActivatedRoute, Router } from '@angular/router';
import { FormTemplate } from '../../models/form-template';
@Component({
  selector: 'app-formbuilder',
  standalone: true,
  imports: [ReactiveFormsModule,DragDropModule,CommonModule,FormsModule],
  templateUrl: './formbuilder.component.html',
  styleUrl: './formbuilder.component.scss'
})
export class FormbuilderComponent {
   formName = '';
  fields: FormField[] = [];
  fieldTypes: FieldType[] = ['text', 'textarea', 'select', 'checkbox', 'radio', 'date'];
  isEditMode = false;
  editId!: string;

  constructor(private service: FormService, private router: Router,private route:ActivatedRoute) {}

  ngOnInit(): void {
  this.route.paramMap.subscribe(params => {
    const idParam = params.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.editId = idParam;

      const template = this.service.getById(this.editId);
      if (template) {
        this.formName = template.name;
        this.fields = JSON.parse(JSON.stringify(template.fields)); // deep copy
      }
    }
  });
}

  // Drag from palette to canvas
  drop(event: CdkDragDrop<any>) {
    if (event.previousContainer !== event.container) {
      const type = event.previousContainer.data[event.previousIndex];
      this.fields.push({
        id: this.generateObjectId(),
        type,
        label: `${type} field`,
        required: false,
        options: []
      });
    } else {
      // reorder inside canvas
      const movedItem = this.fields.splice(event.previousIndex, 1)[0];
      this.fields.splice(event.currentIndex, 0, movedItem);
    }
 
  }

  addOption(field: FormField) {
    field.options.push(`Option ${field.options.length + 1}`);
  }

  removeOption(field: FormField, index: number) {
    field.options.splice(index, 1);
  }

  removeField(index: number) {
    this.fields.splice(index, 1);
  }

 save(): void {
  if (!this.formName.trim()) {
    alert('Form name is required!');
    return;
  }

  const template = {
    id: this.isEditMode ? this.editId :this.generateObjectId(),
    name: this.formName,
    fields: this.fields
  };

  if (this.isEditMode) {
    this.service.updateTemplate(this.editId, template);
  } else {
    this.service.add(template);
  }

  this.router.navigate(['/form/list']);
}


  preview() {
    localStorage.setItem('previewForm', JSON.stringify(this.fields));
    // navigate to a preview page
    // e.g. /preview
  }

   generateObjectId(): string {
    const timestamp = ((new Date().getTime() / 1000) | 0).toString(16);
    let objectId = timestamp;

    while (objectId.length < 24) {
      objectId += Math.floor(Math.random() * 16).toString(16);
    }
    return objectId;
  }
}
