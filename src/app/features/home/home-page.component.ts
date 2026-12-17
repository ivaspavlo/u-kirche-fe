import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DialogModule } from 'primeng/dialog';
import { FooterComponent, HeaderComponent } from '@app/components';

import { HeroComponent } from './components';
import { InfoComponent } from './components';

@Component({
    selector: 'app-home-page',
    imports: [DialogModule, HeroComponent, HeaderComponent, InfoComponent, FooterComponent],
    templateUrl: './home-page.component.html',
    styleUrl: './home-page.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomePageComponent {}
