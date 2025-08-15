import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule, NZ_ICONS } from 'ng-zorro-antd/icon';
import { NzInputModule } from 'ng-zorro-antd/input';
import { HomeOutline, FundOutline, StockOutline } from '@ant-design/icons-angular/icons';
import { NzTabsModule } from 'ng-zorro-antd/tabs';


const icons = [HomeOutline, FundOutline, StockOutline];

const ZorroModules = [
  NzLayoutModule,
  NzIconModule,
  NzButtonModule,
  NzInputModule,
  NzTabsModule,
];

@NgModule({
  imports: [
    CommonModule,
    ...ZorroModules // ✅ Spread here
  ],
  exports: [
    ...ZorroModules // ✅ Spread here
  ],
  providers: [
    { provide: NZ_ICONS, useValue: icons }
  ]
})
export class NgZorroModule { }
