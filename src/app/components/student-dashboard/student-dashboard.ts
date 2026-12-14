import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { RequestService } from '../../services/request';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './student-dashboard.html',
  styleUrl: './student-dashboard.css'
})
export class StudentDashboard implements OnInit {
  requests: any[] = [];
  newReq = { name: '', category: '', description: '' };

  constructor(private reqService: RequestService, private auth: AuthService, private router: Router) {}

  ngOnInit() {
    this.loadRequests();
  }

  loadRequests() {
    this.reqService.getRequests().subscribe(data => this.requests = data);
  }

  submitRequest() {
    this.reqService.createRequest(this.newReq).subscribe(() => {
      this.loadRequests();
      this.newReq = { name: '', category: '', description: '' };
    });
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}