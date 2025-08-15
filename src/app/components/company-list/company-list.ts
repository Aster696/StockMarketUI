import { Component } from '@angular/core';
import { NgZorroModule } from '../../material-modules/ng-zorro/ng-zorro-module';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-company-list',
  imports: [CommonModule, NgZorroModule, RouterModule],
  templateUrl: './company-list.html',
  styleUrl: './company-list.scss'
})
export class CompanyList {

  active_route: string = 'most-viewed'
  company_list = [
    {
      img: 'public/icons/spotify.png',
      name: 'Spotify',
      sub_name: 'NYSE: SPOT',
      price: '$159,35',
      trend: '0.62%',
      trend_color: 'text-success',
      arrow: 'bi bi-arrow-up',
    },
    {
      img: 'public/icons/uber.png',
      name: 'Uber',
      sub_name: 'NYSE: UBER',
      price: '$41,23',
      trend: '1.49%',
      trend_color: 'text-success',
      arrow: 'bi bi-arrow-up',
    },
    {
      img: 'public/icons/amazon.png',
      name: 'Amazon',
      sub_name: 'NASDAQ: AMZN',
      price: '$127,74',
      trend: '6.83%',
      trend_color: 'text-success',
      arrow: 'bi bi-arrow-up',
    },
    {
      img: 'public/icons/coca-cola.png',
      name: 'Coca Cola',
      sub_name: 'NYSE: KO',
      price: '$55,24',
      trend: '0.97%',
      trend_color: 'text-warning',
      arrow: 'bi bi-arrow-down',
    },
    {
      img: 'public/icons/pepsico.png',
      name: 'Pepsico',
      sub_name: 'NASDAQ: PEP',
      price: '$159,62',
      trend: '1.11%',
      trend_color: 'text-warning',
      arrow: 'bi bi-arrow-down',
    },
    {
      img: 'public/icons/meta.png',
      name: 'Meta',
      sub_name: 'NASDAQ: META',
      price: '$296,73',
      trend: '2.91%',
      trend_color: 'text-success',
      arrow: 'bi bi-arrow-up',
    },
    {
      img: 'public/icons/apple.png',
      name: 'Apple',
      sub_name: 'NASDAQ: AAPL',
      price: '$168,22',
      trend: '1.80%',
      trend_color: 'text-success',
      arrow: 'bi bi-arrow-up',
    },
  ]

}
