
import { Component, OnInit } from '@angular/core';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../service/conference-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-detail-conference',
  imports: [],
  templateUrl: './detail-conference.html',
  styleUrl: './detail-conference.css',
})
export class DetailConference implements OnInit {

  conference!: Conference;

  constructor(
    private conferenceService: ConferenceService,
    private currentRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = (this.currentRoute.snapshot.params['id']);

    console.log(id);

    // Rechercher la conférence par son ID
    this.conference = this.conferenceService.list.find(
      (conference : Conference) => conference.id === id
    )!;

    console.log(this.conference);
  }
}
