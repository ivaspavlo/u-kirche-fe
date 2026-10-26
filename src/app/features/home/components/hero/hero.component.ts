import { Component } from '@angular/core';

import { DesktopComponent } from './desktop/desktop.component';
import { MobileComponent } from './mobile/mobile.component';

@Component({
    selector: 'app-hero',
    imports: [DesktopComponent, MobileComponent],
    templateUrl: './hero.component.html',
    styleUrl: './hero.base.scss'
})
export class HeroComponent {}
