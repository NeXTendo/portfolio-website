import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  stats = [
    { value: '1.5', label: 'Years of experience' },
    { value: '15+', label: 'Projects Completed' },
    { value: '2', label: 'Happy Clients' },
    { value: '100%', label: 'Dedication' }
  ];
}
