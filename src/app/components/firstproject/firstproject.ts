import { Component } from '@angular/core';

@Component({
  selector: 'app-firstproject',
  imports: [],
  templateUrl: './firstproject.html',
  styleUrl: './firstproject.css'
})
export class Firstproject {

    private githubUrl = 'https://github.com/AndreasLorenzen/FAHave'
  firstprojectGitHub() : void {
    const execute = confirm("Du er ved at forlade siden og gå til GitHub. Vil du fortsætte?");

    if (execute) {
      window.open(this.githubUrl, '_blank');
    }
    else {
      // Bruger valgte at afbryde handlingen
      console.log("Bruger afbrød handlingen.");
    }

  }
}
