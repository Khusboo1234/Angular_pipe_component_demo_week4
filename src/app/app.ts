import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PipesComponent } from "./pipes-component/pipes-component";
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,PipesComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Pipes_demo');
}
