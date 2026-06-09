import { Component, OnInit } from '@angular/core';
import { Appointment } from '../models/appointment';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.css']
})
export class TodoComponent {
newAppointmentTitle: string ='';
newAppointmentDate: string = new Date().toISOString().substring(0, 10)
appointments: Appointment[] = [];

  ngOninit(): void {
    const savedAppointments = localStorage.getItem('appointments');
    this.appointments = savedAppointments ? JSON.parse(savedAppointments) : [];
  }

  addAppointment(){
      if (this.newAppointmentTitle.trim().length && this.newAppointmentDate) {
        const newAppointment: Appointment = {
          id: Date.now(),
          title: this.newAppointmentTitle,
          date: this.newAppointmentDate          
        };
        this.appointments.push(newAppointment);
        this.saveAppointments();
        this.newAppointmentTitle = '';
        this.newAppointmentDate = new Date().toISOString().substring(0,10);
      }
  }

  deleteAppointment(index: number) {
    this.appointments.splice(index, 1);
    this.saveAppointments();
  }
    private saveAppointments() {
      localStorage.setItem('appointments', JSON.stringify(this.appointments)); 
    }

   
}
