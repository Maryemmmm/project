
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conference';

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

  constructor() {}

  ngOnInit(): void {

    this.list = [
      {
        title: 'conference angular',
        description: 'web dev conf and workshop',
        date: '2027-04-28',
        nbrMax: 20,
        nbrReservation: 19,
        picture: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800'
      },
      {
        title: 'conference React',
        description: 'web dev conf and workshop',
        date: '2027-04-28',
        nbrMax: 20,
        nbrReservation: 10,
        picture: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800'
      }
    ];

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
