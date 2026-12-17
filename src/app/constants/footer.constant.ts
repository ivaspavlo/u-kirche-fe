import { IFooterData } from '@app/interfaces';

// Mock of the API response
export const FOOTER_DATA: IFooterData = {
    contacts: [
        {
            label: {
                ua: 'Отець Микола +4367761627968',
                de: 'Pfarrer Mykola +4367761627968',
                en: 'Father Mykola +4367761627968'
            },
            icon: 'pi-mobile',
            iconSize: 'small'
        },
        {
            label: {
                ua: 'Отець Юрій +4367761629769',
                de: 'Pfarrer Jurii +4367761629769',
                en: 'Father Jurii +4367761629769'
            },
            icon: 'pi-mobile',
            iconSize: 'small'
        },
        {
            label: { ua: 'cerkwawien@gmail.com', de: 'cerkwawien@gmail.com', en: 'cerkwawien@gmail.com' },
            href: 'mailto:cerkwawien@gmail.com',
            icon: 'pi-envelope',
            iconSize: 'small'
        }
    ],
    lastUpdates: [
        {
            label: { ua: 'Таїнство соборування', de: 'Krankensalbung', en: 'Sacrament of Holy Unction' },
            date: '2026-04-07',
            href: 'https://www.orthodoxie.at/gemeinde/',
            hasDot: true
        },
        {
            label: {
                ua: 'Розклад Пасхальних Богослужінь',
                de: 'Zeitplan der Ostergottesdienste',
                en: 'Easter services schedule'
            },
            date: '2026-04-07',
            href: 'https://www.orthodoxie.at/gemeinde/',
            hasDot: true
        }
    ],
    social: [
        {
            label: { ua: 'Ми на Facebook', de: 'Wir auf Facebook', en: 'We are on Facebook' },
            href: 'https://www.facebook.com',
            icon: 'pi-facebook',
            iconSize: 'large'
        },
        {
            label: { ua: 'Наша група у Viber', de: 'Unsere Viber-Gruppe', en: 'Our Viber group' },
            href: 'https://www.viber.com',
            icon: 'pi-viber',
            iconSize: 'large'
        },
        {
            label: { ua: 'Ми на YouTube', de: 'Wir auf YouTube', en: 'We are on YouTube' },
            href: 'https://www.youtube.com',
            icon: 'pi-youtube',
            iconSize: 'large'
        }
    ]
};
