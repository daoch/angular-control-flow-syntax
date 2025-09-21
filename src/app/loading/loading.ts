import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-loading',
  imports: [],
  templateUrl: './loading.html',
  styleUrl: './loading.scss',
})
export class Loading implements OnInit {
  isContentReady = false;

  ngOnInit(): void {
    setTimeout(() => {
      this.isContentReady = true;
    }, 4000);
  }
}
