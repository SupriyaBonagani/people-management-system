import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { PersonService } from '../person.service';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './list.component.html'
})
export class ListComponent {

  people: any[] = [];

  newPerson = {
    name: '',
    age: '',
    gender: '',
    mobile: ''
  };

  constructor(private service: PersonService) {
    this.loadPeople();
  }

  loadPeople() {
    this.service.getPeople().subscribe((data: any) => {
      this.people = data;
    });
  }

  addPerson() {
    this.service.addPerson(this.newPerson).subscribe(() => {
      this.newPerson = { name: '', age: '', gender: '', mobile: '' };
      this.loadPeople();
    });
  }

  delete(id: string) {
    this.service.deletePerson(id).subscribe(() => {
      this.loadPeople();
    });
  }
}