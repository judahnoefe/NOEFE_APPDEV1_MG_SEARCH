import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SearchBarComponent } from './search-bar/search-bar.component';
import { SearchResultsComponent } from './search-results/search-results.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, FormsModule, CommonModule, SearchBarComponent, SearchResultsComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  query: string = '';
  results = [
    { title: "Facebook", url: "http://www.facebook.com", desc: "A social networking platform for connecting with friends." },
    { title: "Google", url: "http://www.google.com", desc: "A search engine which also offers online tools like Gmail, Maps, and cloud services." },
    { title: "Instagram", url: "http://www.instragram.com", desc: "A photo and video-sharing app focused on visual content." },
    { title: "LinkedIn", url: "http://www.linkedin.com", desc: "A professional networking site for career building and job searching." },
    { title: "Netflix", url: "http://www.netflix.com", desc: "A streaming service for movies and TV shows available on demand." },
    { title: "PayPal", url: "http://www.paypal.com", desc: "An online payment system for sending, receiving, and managing money securely." },
    { title: "Reddit", url: "http://www.reddit.com", desc: "A community-based platform with forums for different types of discussions." },
    { title: "TikTok", url: "http://www.tiktok.com", desc: "A short-form video platform for creative and entertaining content." },
    { title: "Twitter", url: "http://www.x.com", desc: "A microblogging platform for real-time updates and discussions." },
    { title: "YouTube", url: "http://www.youtube.com", desc: "A video-sharing platform for uploading, streaming, and discovering content of all types." },
  ];

  updateQuery(newQuery: string) {
    this.query = newQuery;
  }
}
