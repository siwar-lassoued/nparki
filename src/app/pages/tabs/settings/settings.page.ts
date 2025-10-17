import { Component, OnInit } from '@angular/core';
import { SettingsService } from '../../../services/settings.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss']
})
export class SettingsComponent implements OnInit {
  settings = {
    notificationsEnabled: true,
    language: 'en',
    theme: 'light'
  };

  constructor(private settingsService: SettingsService) { }

  ngOnInit() {
    this.settings = this.settingsService.getSettings();
  }

  saveSettings() {
    this.settingsService.saveSettings(this.settings);
  }
}
