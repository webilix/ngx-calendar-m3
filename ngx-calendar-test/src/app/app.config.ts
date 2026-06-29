import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideNgxHelperConfig } from '@webilix/ngx-helper-m3';

export const appConfig: ApplicationConfig = {
    providers: [
        provideZonelessChangeDetection(),
        provideRouter(routes),

        // NGX
        provideNgxHelperConfig({
            mobileWidth: 900,
        }),
    ],
};
