import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  ViewTransitionInfo,
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';

import { routes } from './app.routes';

/** Cross-fade between pages, but not when only the #fragment changes (the in-page navbar links). */
function skipInPageNavigation({ transition, from, to }: ViewTransitionInfo): void {
  const path = (s: ActivatedRouteSnapshot) => s.firstChild?.url.join('/') ?? '';
  if (path(from) === path(to)) transition.skipTransition();
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
      withViewTransitions({ skipInitialTransition: true, onViewTransitionCreated: skipInPageNavigation }),
    ),
  ],
};
