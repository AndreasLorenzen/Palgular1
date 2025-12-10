import { Component } from '@angular/core';

@Component({
  selector: 'app-secondproject',
  imports: [],
  templateUrl: './secondproject.html',
  styleUrl: './secondproject.css'
})
export class Secondproject {
private projectUrl = 'https://github.com/AndreasLorenzen/BankAccountApp';
private videoUrl = 'https://www.youtube.com/watch?v=EazrhHMySQw';

goToSecondProject() : void {
  const confirmsecondproject = confirm("Vil du åbne bankprojektet i et nyt vindue?");
  
  if (confirmsecondproject) {
    window.open(this.projectUrl, '_blank');
  }
}

goToSecondProjectVideo() : void {
  const confirmvideo = confirm("Vil du åbne videoen i et nyt vindue?");

  if (confirmvideo) {
    window.open(this.videoUrl, '_blank');
  }
}
}
