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

  constructor(private reqService: RequestService, private auth: AuthService, private router: Router) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.reqService.getRequests().subscribe(data => this.requests = data);
    this.reqService.getStats().subscribe(data => this.stats = data);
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