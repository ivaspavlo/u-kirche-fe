import { Pipe, PipeTransform, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

import { LANGUAGE } from '@app/constants';
import { LocalizedText } from '@app/interfaces';

// Impure on purpose: the result depends on the current language, which is not an input of the pipe
@Pipe({
    name: 'localize',
    pure: false
})
export class LocalizePipe implements PipeTransform {
    readonly #translateService = inject(TranslateService);

    transform(text: LocalizedText): string {
        return text[this.#translateService.currentLang as LANGUAGE] ?? text[LANGUAGE.UA];
    }
}
