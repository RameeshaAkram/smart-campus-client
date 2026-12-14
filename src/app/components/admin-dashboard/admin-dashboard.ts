import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { RequestService } from '../../services/request';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard implements OnInit {
  requests: any[] = [];
  stats: any[] = [];

  constructor(private reqService: RequestService, private auth: AuthService, private router: Router) {
    console.log('AdminDashboard Constructor called');
  }

  ngOnInit() {
    console.log('AdminDashboard OnInit called');
    this.loadData();
  }

  loadData() {
    const token = localStorage.getItem('token');
    console.log('Token in AdminDashboard:', token);
    
    this.reqService.getRequests().subscribe({
      next: (data) => {
        console.log('Requests loaded:', data);
        this.requests = data;
      },
      error: (err) => console.error('Requests Error:', err)
    });

    this.reqService.getStats().subscribe({
      next: (data) => {
        console.log('Stats loaded:', data);
        this.stats = data;
      },
      error: (err) => console.error('Stats Error:', err)
    });
  }

  updateStatus(id: string, event: any) {
    const status = event.target.value;
    if (!status) return;
    this.reqService.updateStatus(id, status).subscribe(() => {
      this.loadData();
      event.target.value = '';
    });
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}