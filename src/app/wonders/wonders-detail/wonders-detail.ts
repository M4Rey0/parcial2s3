import { Component, Input, OnInit } from '@angular/core';
import { Maravilla } from '../maravilla';

@Component({
  selector: 'app-wonders-detail',
  standalone: false,
  templateUrl: './wonders-detail.html', 
  styleUrls: ['./wonders-detail.css']
})
export class WondersDetailComponent implements OnInit {

  @Input() wonderDetail!: Maravilla;

  constructor() { }

  ngOnInit() {
  }
}