
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApplicationService } from '../../services/application';
import { Application } from '../../models/application.model';

@Component({
  selector: 'app-application-details',
  imports: [RouterLink],
  templateUrl: './application-details.html',
  styleUrl: './application-details.css'
})
export class ApplicationDetails implements OnInit {

  application?: Application;

  constructor(
    private route: ActivatedRoute,
    private appService: ApplicationService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.application = this.appService.getApplicationById(id);
  }
}
