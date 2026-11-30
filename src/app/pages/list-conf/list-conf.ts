
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../service/conference-service';

@Component({
  selector: 'app-list-conf',
  imports: [CommonModule, FormsModule],
  templateUrl: './list-conf.html',
  styleUrl: './list-conf.css'
})
export class ListConf implements OnInit {

  title: string = '';
  list: Conference[] = [];
  searchTitle: string = '';

  constructor(private confService: ConferenceService) {}

  ngOnInit(): void {

    this.list =this.confService.list;
    console.log(this.list);
  }

  get filteredList(): Conference[] {
    return this.list.filter(conf =>
      conf.title.toLowerCase().includes(this.searchTitle.toLowerCase())
    );
  }

  participate(conf: Conference): void {
    if (conf.nbrReservation < conf.nbrMax) {
      conf.nbrReservation++;
    }
  }

  getAvailablePlaces(conf: Conference): number {
    return conf.nbrMax - conf.nbrReservation;
  }

}
