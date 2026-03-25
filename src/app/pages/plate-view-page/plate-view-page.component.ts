import { AfterViewInit, Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CreateNewConfigModalComponent } from 'src/app/components/create-new-config-modal/create-new-config-modal.component';
import { PlateViewCustomiserComponent } from 'src/app/components/plate-view-customiser/plate-view-customiser.component';
import { PlateViewerConfig } from 'src/app/models/plateViewerConfig';
import { AdminService } from 'src/app/services/admin-service';

@Component({
  selector: 'pla-plate-view-page',
  templateUrl: './plate-view-page.component.html',
  styleUrls: ['./plate-view-page.component.scss'],
})
export class PlateViewPageComponent implements OnInit, AfterViewInit {
  public saveName: string;
  public carName: string;

  //

  public configs: PlateViewerConfig[] = [];

  constructor(private adminService: AdminService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.loadConfigs();
  }

  private loadConfigs(): void {
    this.configs = [];
    this.adminService
      .getImageConfigs()
      .subscribe((configs: PlateViewerConfig[]) => {
        configs = configs.sort((a, b) => {
          if (a.groupId == b.groupId) {
            return a.id - b.id;
          } else {
            return a.groupId > b.groupId ? 1 : -1;
          }
        });
        configs = configs.map((c: PlateViewerConfig) => {
          var _ = new PlateViewerConfig(c);
          return _;
        });

        this.configs = configs;
      });
  }

  ngAfterViewInit(): void {}

  public createNewConfig(): void {
    var d = this.dialog.open(CreateNewConfigModalComponent, {
      width: '100vw',
      height: '100vh',
      panelClass: 'full-size',
    });

    d.afterClosed().subscribe((_: PlateViewerConfig) => {
      this.loadConfigs();
    });
  }

  public getConfigThumbnail(config: PlateViewerConfig): string {
    try {
      var url = config.getConfig()['config']['imageInfo']['path'];
      return url;
    } catch (ex: any) {
      console.warn(config, ex);
      return '';
    }
  }

  public loadConfig(_: PlateViewerConfig): void {
    this.carName = _.carName;
    var d = this.dialog.open(PlateViewCustomiserComponent, {
      width: '100vw',
      height: '100vh',
      data: new PlateViewerConfig(_),
      panelClass: 'full-size',
    });

    d.afterClosed().subscribe((_: PlateViewerConfig) => {
      if (_ != null) {
        this.saveImageConfig(_);
      }
    });
    // this.load_existing(_);
  }

  private null_or_white_space(str: string): boolean {
    return str == '' || str == null;
  }

  public saveImageConfig(_: PlateViewerConfig): void {
    // console.log(_);
    // return;
    this.adminService.saveImageConfig(_).subscribe(
      () => {
        // set a spinner over thumbnail or something
        this.loadConfigs();
      },
      (err) => {
        alert(err);
      }
    );
  }
}
