import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../service/conference-service';

@Component({
  imports: [FormsModule,CommonModule],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {

  title: string;
  list: Conference[] = [];
  searchTitle:string;


  // 1 - Constructor
  constructor(private confService: ConferenceService) {
  }

  // 2 - ngOnInit
  ngOnInit() {
    // Connexion avec le backend side
    this.list =this.confService.list;
  }

  participate(conf:Conference):void{
    conf.nbrReservation++
  }

  }
