import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conference';

@Component({
  imports: [FormsModule,CommonModule],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {

  title: string;
  list: Conference[] = [];
  searchTitle:string="test";

  // 1 - Constructor
  constructor() {

  }

  // 2 - ngOnInit
  ngOnInit() {
    // Connexion avec le backend side
    this.list = [
      {
        title: 'conference angular',
        description: 'web dev conf and workshop',
        date: '28-04-2027',
        nbrMax: 20,
        nbrReservation: 19,
        picture: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7iIHRwtvNrxmFLBLZxEo5Wulw-oUl-ZwHJzdM49wiFw&s'
        
      },
      {
        title: 'conference React',
        description: 'web dev conf and workshop',
        date: '28-04-2027',
        nbrMax: 20,
        nbrReservation: 10,
        picture: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7iIHRwtvNrxmFLBLZxEo5Wulw-oUl-ZwHJzdM49wiFw&s'
        
      }
      
    ];
  }
  participate(conf:Conference):void{
    conf.nbrReservation++
  }

  }
