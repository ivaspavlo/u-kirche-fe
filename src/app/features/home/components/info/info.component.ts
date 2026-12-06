import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { SectionTitleComponent } from '@app/components';

@Component({
    selector: 'app-info',
    imports: [TranslatePipe, SectionTitleComponent],
    templateUrl: './info.component.html',
    styleUrl: './info.component.scss'
})
export class InfoComponent {}
