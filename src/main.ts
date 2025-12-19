import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { DomSanitizer } from '@angular/platform-browser';
import { MatIconRegistry } from '@angular/material/icon';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes), 
    provideHttpClient(),
    MatIconRegistry,
    {
      provide: 'ICON_LOADER',
      useFactory: (iconRegistry: MatIconRegistry, sanitizer: DomSanitizer) => {
        iconRegistry.addSvgIcon(
          'facebook',
          sanitizer.bypassSecurityTrustResourceUrl('assets/icons/facebook.svg')
        );
        iconRegistry.addSvgIcon(
          'whatsapp',
          sanitizer.bypassSecurityTrustResourceUrl('assets/icons/whatsapp.svg')
        );
        iconRegistry.addSvgIcon(
          'instagram',
          sanitizer.bypassSecurityTrustResourceUrl('assets/icons/instagram.svg')
        );
        return true;
      },
      deps: [MatIconRegistry, DomSanitizer],
    },
  ],
});
