import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

export class ConfimationDialogMessage {
  constructor(public message: string) {}
}

@Component({
  selector: 'pla-confimation-dialog',
  templateUrl: './confimation-dialog.component.html',
  styleUrls: ['./confimation-dialog.component.scss'],
})
export class ConfimationDialogComponent implements OnInit {
  public message: string;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: ConfimationDialogMessage,
    private dialogRef: MatDialogRef<ConfimationDialogComponent>
  ) {
    this.message = data.message;
  }

  ngOnInit(): void {}

  public close(status): void {
    this.dialogRef.close(status);
  }
}
