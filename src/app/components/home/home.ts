import { Component } from '@angular/core';
import { TopNavigation } from '../top-navigation/top-navigation';
import { DataCards } from '../data-cards/data-cards';
import { CompanyList } from '../company-list/company-list';
import { StockChart } from '../stock-chart/stock-chart';
import { OverViewTable } from '../over-view-table/over-view-table';
import { AppAd } from '../app-ad/app-ad';

@Component({
  selector: 'app-home',
  imports: [TopNavigation, DataCards, CompanyList, StockChart, OverViewTable, AppAd],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {

}
