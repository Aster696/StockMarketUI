import { Component } from '@angular/core';
import { TopNavigation } from '../top-navigation/top-navigation';
import { DataCards } from '../data-cards/data-cards';
import { CompanyList } from '../company-list/company-list';
import { StockChart } from '../stock-chart/stock-chart';

@Component({
  selector: 'app-home',
  imports: [TopNavigation, DataCards, CompanyList, StockChart],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {

}
