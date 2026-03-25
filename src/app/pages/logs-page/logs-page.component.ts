import { Component, OnInit } from '@angular/core';
import { AuditLog } from 'src/app/models/auditLog';
import { AdminService } from 'src/app/services/admin-service';

@Component({
  selector: 'pla-logs-page',
  templateUrl: './logs-page.component.html',
  styleUrls: ['./logs-page.component.scss'],
})
export class LogsPageComponent implements OnInit {
  public auditLogs: AuditLog[];
  public auditLogHeaders: string[] = ['log', 'userId', 'time'];

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {}

  public getAudits(): void {
    this.adminService.getAuditLogs().subscribe((_: AuditLog[]) => {
      this.auditLogs = _;
    });
  }
}
