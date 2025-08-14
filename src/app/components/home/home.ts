import { Component } from '@angular/core';
import { TopNavigation } from '../top-navigation/top-navigation';
import { DataCards } from '../data-cards/data-cards';

@Component({
  selector: 'app-home',
  imports: [TopNavigation, DataCards],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {

}
