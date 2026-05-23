import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';

import { AppComponent } from './app/app.component';
import { appRoutes } from './app/app.routes';
// import { authInterceptor } from '@core/interceptors/auth.interceptor';
// import { errorInterceptor } from '@core/interceptors/error.interceptor';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(appRoutes),
    provideAnimations(),
    provideHttpClient(
      // withInterceptors([authInterceptor, errorInterceptor])
    ),
    // Add additional providers here
  ]
}).catch(err => console.error(err));
