import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FormService } from '../../services/form.service';
import { Router } from '@angular/router';
import { FormTemplate } from '../../models/form-template';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-formlist',
  standalone: true,
imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './formlist.component.html',
  styleUrl: './formlist.component.scss'
})
export class FormlistComponent implements OnInit {

 templates: any[] = [];

  constructor(private router: Router,private service:FormService,public authService:AuthService) {

  }

  ngOnInit() {
this.templates = this.service.getAll();
  }

  newForm() {
    this.router.navigate(['/form/builder']);
  }

  preview(id: number) {
    this.router.navigate(['/form/preview', id]);


  }

  edit(id: string) {
    this.router.navigate(['/form/builder', id]);
  }

  deleteForm(id: string) {
    this.templates = this.templates.filter(t => t.id !== id);
    if(this.templates.length===0){
       this.router.navigate(['/form/builder']);
    }
  }
}
