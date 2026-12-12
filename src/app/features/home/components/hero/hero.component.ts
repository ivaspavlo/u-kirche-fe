import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgTemplateOutlet, TitleCasePipe } from '@angular/common';
import { DividerModule } from 'primeng/divider';

import { TranslatePipe } from '@ngx-translate/core';
import { Select } from 'primeng/select';
import { Button } from 'primeng/button';

import { SocialComponent } from '@app/components';
import { DateTranslationService } from '@app/services';
import { LocationOptions } from './hero.constant';

@Component({
    selector: 'app-hero',
    imports: [
        NgTemplateOutlet,
        FormsModule,
        TitleCasePipe,
        TranslatePipe,
        Select,
        Button,
        DividerModule,
        SocialComponent
    ],
    templateUrl: './hero.component.html',
    styleUrl: './hero.component.scss'
})
export class HeroComponent {
    protected dateTranslate = inject(DateTranslationService);

    protected locations = LocationOptions;
    protected selectedLocation = this.locations[0];
    protected currentDate = new Date();

    protected onLocationSelect(option: (typeof LocationOptions)[number]): void {
        console.log(`Selected location: ${option.address}`);
    }

    protected onVisitUsClick(): void {
        console.log('Visit Us button clicked');
    }
}
