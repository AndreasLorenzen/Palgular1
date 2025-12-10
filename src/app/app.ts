import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Topbar } from './components/topbar/topbar';
import { MainContent } from './components/main-content/main-content';
import { Firstproject } from "./components/firstproject/firstproject";
import { Secondproject } from "./components/secondproject/secondproject";
import { Skills } from "./components/skills/skills";

@Component({
  selector: 'app-root',
  imports: [Topbar, MainContent, Firstproject, Secondproject, Skills],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('palgular1');
}
