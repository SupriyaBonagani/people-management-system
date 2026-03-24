import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PersonService } from '../person.service';

@Component({
  selector: 'app-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit.component.html'
})
export class EditComponent {

  person: any = {};

  constructor(
    private route: ActivatedRoute,
    private service: PersonService,
    private router: Router
  ) {
    const id = this.route.snapshot.paramMap.get('id');

    this.service.getPeople().subscribe((data: any) => {
      this.person = data.find((p: any) => p._id === id);
    });
  }

  update() {
    this.service.updatePerson(this.person._id, this.person).subscribe(() => {
      this.router.navigate(['/']);
    });
  }
}