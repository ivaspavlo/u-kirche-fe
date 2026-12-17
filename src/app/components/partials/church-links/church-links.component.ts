import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

const CHURCH_LINKS_URL = 'https://www.orthodoxie.at/gemeinde/';

@Component({
    selector: 'app-church-links',
    imports: [TranslatePipe],
    templateUrl: './church-links.component.html',
    styleUrl: './church-links.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChurchLinksComponent {
    protected items = [
        { label: 'church-links.patriarchy', href: CHURCH_LINKS_URL, img: 'assets/img/logo-patriarchy.svg' },
        { label: 'church-links.metropolis', href: CHURCH_LINKS_URL, img: 'assets/img/logo-metropolis.svg' }
    ];
}
