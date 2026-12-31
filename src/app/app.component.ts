import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  readonly year = new Date().getFullYear();
  readonly experienceDuration = this.calculateExperienceDuration();

  private calculateExperienceDuration(): string {
    const startYear = 2021;
    const startMonth = 1; // February, zero-based
    const today = new Date();
    let elapsedMonths = (today.getFullYear() - startYear) * 12 + today.getMonth() - startMonth;
    if (today.getDate() >= 15) elapsedMonths += 1;

    const years = Math.floor(elapsedMonths / 12);
    const months = elapsedMonths % 12;
    const parts: string[] = [];

    if (years > 0) parts.push(`${years} year${years === 1 ? '' : 's'}`);
    if (months > 0) parts.push(`${months} month${months === 1 ? '' : 's'}`);

    return parts.join(' and ');
  }
}
