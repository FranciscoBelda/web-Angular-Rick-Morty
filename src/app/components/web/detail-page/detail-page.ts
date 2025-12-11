import {Component, inject, Input, OnInit} from '@angular/core';
import {DataService} from '../../../services/data-service';
import {CharacterRM} from '../../../common/interfaces';

@Component({
  selector: 'app-detail-page',
  imports: [],
  templateUrl: './detail-page.html',
  styleUrl: './detail-page.css',
})
export class DetailPage implements OnInit {
    @Input('id') id!: number;
    private readonly dataService: DataService = inject(DataService);
    character!: CharacterRM;

  ngOnInit() {
    this.loadCharacter();
  }

  private loadCharacter() {
    this.dataService.getOneCharacter(this.id).subscribe(
      {
        next: data => {
          this.character = data;
        },
        error: err => {
          console.error(err);
        }
      }
    )
  }
}
