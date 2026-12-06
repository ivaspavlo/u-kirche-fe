import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Button } from 'primeng/button';
import { Select } from 'primeng/select';
import { DialogModule } from 'primeng/dialog';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { SOCIAL_ITEMS } from '@app/constants';
import { ContentApiService } from '@app/services/api/content-api.service';

import { LanguageOptions, NavButtons } from './header.constant';
import { ILangDropdownOption } from './header.interfaces';

import { HamburgerComponent } from '../partials/hamburger/hamburger.component';

@Component({
    selector: 'app-header',
    imports: [FormsModule, Button, Select, DialogModule, TranslatePipe, HamburgerComponent],
    templateUrl: './header.component.html',
    styleUrl: './header.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeaderComponent {
    readonly #translateService: TranslateService = inject(TranslateService);
    readonly #contentApiService = inject(ContentApiService);

    protected selectedLanguage = LanguageOptions[0];
    protected navButtons = NavButtons;
    protected dropdownOptions = LanguageOptions;
    protected isHamburgerMenuVisible = false;
    protected socialItems = SOCIAL_ITEMS;

    ngOnInit(): void {
        this.#initSelectedLanguage(this.#translateService.currentLang);
    }

    protected onNavButtonClick(index: number): void {
        console.log(`Nav button clicked: ${this.navButtons[index].label}`);
    }

    protected onDonate(): void {
        this.#contentApiService.getContent().subscribe({
            next: (content) => console.log('GET /content response:', content),
            error: (error: unknown) => console.error('GET /content failed:', error)
        });
    }

    protected onUseLanguage(option: ILangDropdownOption): void {
        this.#translateService.use(option.value);
    }

    protected onHamburgerToggle(isVisible: boolean): void {
        this.isHamburgerMenuVisible = isVisible;
    }

    #initSelectedLanguage(lang: string): void {
        this.selectedLanguage = LanguageOptions.find((option) => option.value === lang) || LanguageOptions[0];
    }
}
