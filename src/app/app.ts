import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

/** Root shell component — contains only the nav bar and router outlet.
 *  Uses Default change detection so the router outlet re-renders lazily-loaded routes. */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
