import { LANGUAGE } from '@app/constants';

export type LocalizedText = Record<LANGUAGE, string>;

export type FooterIconSize = 'small' | 'large';

export interface IFooterItem {
    label: LocalizedText;
    // PrimeIcons class (e.g. 'pi-phone') or a custom `pi-*` class from primeng-customize.scss (e.g. 'pi-viber')
    icon?: string;
    iconSize?: FooterIconSize;
    subtitle?: LocalizedText;
    // ISO date string, shown formatted for the current language
    date?: string;
    // Shows a dot instead of an icon; ignored when `icon` is set
    hasDot?: boolean;
    href?: string;
}

export interface IFooterData {
    contacts: IFooterItem[];
    lastUpdates: IFooterItem[];
    social: IFooterItem[];
}
