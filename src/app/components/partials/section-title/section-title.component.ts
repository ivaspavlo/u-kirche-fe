import { Component, Input } from '@angular/core';

@Component({
    selector: 'app-section-title',
    imports: [],
    templateUrl: './section-title.component.html',
    styleUrl: './section-title.component.scss'
})
export class SectionTitleComponent {
    @Input() subtitle: string = 'test subtitle';
    @Input() title: string = 'test title';
}
