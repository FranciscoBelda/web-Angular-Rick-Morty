import {Component, inject, OnInit, signal, WritableSignal} from '@angular/core';
import {DataService} from '../../../services/data-service';
import {ApiResponseRM, CharacterRM} from '../../../common/interfaces';
import {NgbPagination} from '@ng-bootstrap/ng-bootstrap';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-list-page',
  imports: [
    NgbPagination,
    RouterLink
  ],
  templateUrl: './list-page.html',
  styleUrl: './list-page.css',
})
export class ListPage implements OnInit {
  private readonly dataService: DataService = inject(DataService);
  apiData!: ApiResponseRM;
  characterList: WritableSignal<CharacterRM[]> = signal<CharacterRM[]>([]);
  loaded = false;
  currentPage = 1;

  ngOnInit() {
    this.loadCharacters();
  }

  private loadCharacters() {
    this.dataService.getDataRM(this.currentPage).subscribe(
      {
        next: data => {
          this.apiData = data;
          this.characterList.set(data.results);
          this.loaded = true;
        },
        error: error => {
          console.error(error);
        }
      }
    )
  }

  pageChanged(event: number) {
    this.currentPage = event;
    this.loadCharacters();
  }
}
