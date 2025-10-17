import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root'
})
export class SettingsService {
  private readonly SETTINGS_KEY = 'app_settings';

  constructor(private translate: TranslateService) {}

  loadSettings() {
    const storedSettings = localStorage.getItem(this.SETTINGS_KEY);
    const settings = storedSettings ? JSON.parse(storedSettings) : {
      notificationsEnabled: true,
      language: 'en',
      theme: 'light'
    };
    this.applySettings(settings);
  }

  saveSettings(settings: any) {
    localStorage.setItem(this.SETTINGS_KEY, JSON.stringify(settings));
    this.applySettings(settings);
  }

  private applySettings(settings: any) {
    this.translate.use(settings.language);
    document.body.classList.toggle('dark-theme', settings.theme === 'dark');
  }

  getSettings() {
    const storedSettings = localStorage.getItem(this.SETTINGS_KEY);
    return storedSettings ? JSON.parse(storedSettings) : {
      notificationsEnabled: true,
      language: 'en',
      theme: 'light'
    };
  }
}
