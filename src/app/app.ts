import { Component, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  query: string = '';
  response: any = null;
  error: string = '';
  loading: boolean = false;

  private apiUrl = 'https://test.ai.scada.in.th/api/natural';

  constructor(private http: HttpClient) {}

  submitQuery() {
    if (!this.query.trim()) return;

    this.loading = true;
    this.error = '';
    this.response = null;

    this.http.post(this.apiUrl, { query: this.query.trim() }).subscribe({
      next: (data) => {
        this.response = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = `Error: ${err.message}`;
        this.loading = false;
      }
    });
  }
}
