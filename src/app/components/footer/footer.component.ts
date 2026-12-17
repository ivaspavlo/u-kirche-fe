import { Component, inject } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';

import { FOOTER_DATA } from '@app/constants';
import { DateTranslationService } from '@app/services';
import { LocalizePipe } from '@app/utils/pipes';

import { ChurchLinksComponent } from '../partials/church-links/church-links.component';

@Component({
    selector: 'app-footer',
    imports: [NgTemplateOutlet, TranslatePipe, LocalizePipe, ChurchLinksComponent],
    templateUrl: './footer.component.html',
    styleUrl: './footer.component.scss'
})
export class FooterComponent {
    readonly #dateTranslationService = inject(DateTranslationService);

    protected contacts = FOOTER_DATA.contacts;
    protected lastUpdates = FOOTER_DATA.lastUpdates;
    protected social = FOOTER_DATA.social;

    protected formatDate(date: string): string {
        return this.#dateTranslationService.formatDate(new Date(date));
    }

    protected get currentYear(): number {
        return new Date().getFullYear();
    }
}
