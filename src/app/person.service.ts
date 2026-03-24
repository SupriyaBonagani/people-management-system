import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class PersonService {

  API = "http://localhost:3000/person";

  constructor(private http: HttpClient) {}

  getPeople() {
    return this.http.get<any[]>(this.API);
  }

  addPerson(data: any) {
    return this.http.post(this.API, data);
  }

  updatePerson(id: string, data: any) {
    return this.http.put(`${this.API}/${id}`, data);
  }

  deletePerson(id: string) {
    return this.http.delete(`${this.API}/${id}`);
  }
}