import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Button } from 'primeng/button';

import { SOCIAL_ITEMS } from '@app/constants';

@Component({
    selector: 'app-social',
    imports: [Button],
    templateUrl: './social.component.html',
    styleUrl: './social.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class SocialComponent {
    protected socialItems = SOCIAL_ITEMS;
}
