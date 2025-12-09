import { Component, OnInit } from '@angular/core';
import { Maravilla } from '../maravilla';
import { WonderService } from '../wonder'; 

@Component({
  selector: 'app-wonders-list',
  standalone: false,
  templateUrl: './wonders-list.html',
  styleUrls: ['./wonders-list.css']
})
export class WondersListComponent implements OnInit {
  wonders: Maravilla[] = [];
  selected!: Maravilla;

  constructor(private wonderService: WonderService) { }

  ngOnInit() {
    this.wonderService.getWonders().subscribe(wonders => {
      this.wonders = wonders.sort((a, b) => a.country.localeCompare(b.country));
    });
  }
  
  onSelected(m: Maravilla) {
    this.selected = m;
  }
}