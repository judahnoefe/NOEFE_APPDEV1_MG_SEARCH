import { Component, Input } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-search-results',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './search-results.component.html',
  styleUrls: ['./search-results.component.css']
})
export class SearchResultsComponent {
  @Input() query: string = '';
  @Input() results: { title: string; url: string; desc: string }[] = [];

  get filteredResults() {
    if (!this.query) {
      return [];
    }
    const q = this.query.toLowerCase();
    return this.results.filter(item =>
      item.title.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q)
    );
  }
}
