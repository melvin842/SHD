import { importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { FormsModule } from '@angular/forms';

export const appConfig = {
  providers: [
    provideRouter([]),
    importProvidersFrom(FormsModule)
  ]
};
