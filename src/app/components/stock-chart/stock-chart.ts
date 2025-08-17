import { Component } from '@angular/core';
import { NgxEchartsModule } from 'ngx-echarts';
import * as echarts from 'echarts/core'; 
import { LineChart } from 'echarts/charts';
import { GridComponent, TooltipComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';

// Register components for use inside this file
echarts.use([LineChart, GridComponent, TooltipComponent, CanvasRenderer]);

@Component({
  selector: 'app-stock-chart',
  standalone: true,
  imports: [
    NgxEchartsModule
  ],
  templateUrl: './stock-chart.html',
  styleUrl: './stock-chart.scss'
})
export class StockChart {
  chartOption = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#fff',
      borderColor: '#ddd',
      borderWidth: 1,
      textStyle: { color: '#000' }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    // ✅ Add background inside grid
    graphic: [
      {
        type: 'rect',
        left: '3%',
        right: '4%',
        top: '10%',
        bottom: '3%',
        z: -1, // put behind chart
        style: {
          fill: '#f9f9f9' // same as your chart background color
        }
      }
    ],
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'],
      axisLine: { show: false },
      axisTick: { show: false }
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      splitLine: { lineStyle: { color: '#eee' } }
    },
    series: [
      {
        name: 'Revenue',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        itemStyle: { color: '#8e5de8' },
        lineStyle: { color: '#8e5de8', width: 2 },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(142, 93, 232, 0.4)' },
            { offset: 1, color: 'rgba(142, 93, 232, 0.0)' }
          ])
        },
        data: [120, 132, 101, 134, 90, 230, 210, 197, 220, 240, 260, 280]
      }
    ]
  };
  
}
