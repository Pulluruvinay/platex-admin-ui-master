import { Component, Input, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Registration } from '../../../app/models/registration';

@Component({
  selector: 'pla-plate',
  templateUrl: './plate.component.html',
  styleUrls: ['./plate.component.css'],
})
export class PlateComponent implements OnInit {
  @Input() public rawPlate: string;
  @Input() public plate: Registration;
  @Input() public showPrice: boolean;
  @Input() public showPercentage: boolean = true;
  @Input() public openModal: boolean = true;
  @Input() public smallPlate: boolean = false;
  @Input() public mobileSmall: boolean = true;
  @Input() public disabled: boolean = false;

  constructor(public router: Router, public dialog: MatDialog) {}

  ngOnInit(): void {}
}
