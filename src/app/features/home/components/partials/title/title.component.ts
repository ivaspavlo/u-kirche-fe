import { Component, Input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
    selector: 'app-title',
    imports: [TranslatePipe],
    templateUrl: './title.component.html',
    styleUrl: './title.component.scss'
})
export class TitleComponent {
    @Input() title!: string;
    @Input() subtitle!: string;
}
