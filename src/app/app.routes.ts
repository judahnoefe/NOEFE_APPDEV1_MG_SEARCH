import { Routes } from '@angular/router';
import { SearchBarComponent } from './search-bar/search-bar.component';
import { SearchResultsComponent } from './search-results/search-results.component';

export const routes: Routes = [
    {path: "searchbar", component: SearchBarComponent},
    {path: "searchresults", component: SearchResultsComponent}
];
