import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-over-view-table',
  imports: [CommonModule],
  templateUrl: './over-view-table.html',
  styleUrl: './over-view-table.scss'
})
export class OverViewTable {

  active_route: string = 'active'
  table_header: string[] = ['Stock Name', 'Stock Price', 'Stock Volume', 'Market Cap', '24H Low', '24H High']
  overviewData = [
    {
      stockName: "Spotify NYSE:SPOT",
      stockPrice: "$870.98",
      stockVolume: "243.55",
      marketCap: "$978.553",
      low24h: "$477.98",
      high24h: "$965.533"
    },
    {
      stockName: "Uber NYSE:UBER",
      stockPrice: "$878.98",
      stockVolume: "443.55",
      marketCap: "$875.533",
      low24h: "$377.98",
      high24h: "$765.533"
    },
    {
      stockName: "Amazon NASDAQ:AMZN",
      stockPrice: "$832.98",
      stockVolume: "253.55",
      marketCap: "$858.533",
      low24h: "$277.98",
      high24h: "$865.533"
    }
  ];
  
  objectKeys(data: any) {
    let array: any = Object.keys(data)
    return [array];
  }

}
