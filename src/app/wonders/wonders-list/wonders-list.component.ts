import { Component, OnInit } from '@angular/core';
import { Maravilla } from '../maravilla';
import { WonderService } from '../wonder.service';

@Component({
  selector: 'app-wonders-list',
  templateUrl: './wonders-list.component.html',
  styleUrls: ['./wonders-list.component.css'],
  standalone: false
})
export class WondersListComponent implements OnInit {

  wonders: Maravilla[] = [];

  constructor(private wonderService: WonderService) { }

  ngOnInit() {
    this.getWonders();
  }

  getWonders() {
    this.wonderService.getWonders().subscribe(wonders => {
      this.wonders = wonders;
    });
  }
}