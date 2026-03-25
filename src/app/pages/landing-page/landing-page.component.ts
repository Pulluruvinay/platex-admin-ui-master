import { Component, OnInit } from '@angular/core';
import { Order } from 'src/app/models/order';
import { SecureUserDetails } from 'src/app/models/secureUserDetails';
import { AdminService } from 'src/app/services/admin-service';
import { OrderType } from 'src/app/services/payment/order-type.enum';

@Component({
  selector: 'pla-landing-page',
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.scss'],
})
export class LandingPageComponent implements OnInit {
  // users
  public userHeaders: string[] = [
    'id',
    'username',
    'firstname',
    'email',
    'enabled',
    'actions',
  ];
  public registeredUsers: SecureUserDetails[] = [];

  // orders
  public orderHeaders: string[] = [
    'id',
    'paymentMethod',
    // 'userId',
    'orderDate',
    'price',
    'orderType',
    'actions',
  ];
  public latestOrders: Order[] = [];
  public orderType = OrderType;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.adminService.verify().subscribe((data: { admin: boolean }) => {
      if (!data.admin) {
        this.adminService.NotAdmin();
      } else {
        this.getUsers();
      }
    });
  }

  // Dashboard info
  public getUsers(): void {
    this.adminService.getUsers().subscribe((_) => {
      this.registeredUsers = _;
    });
  }

  public getOrders(): void {
    this.adminService.getOrders().subscribe((_) => {
      this.latestOrders = _;
    });
  }
}
