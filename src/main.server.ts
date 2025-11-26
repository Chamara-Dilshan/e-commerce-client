import { AppComponent } from './app/app.component';
import { config } from './app/app.config.server';
import { bootstrapApplication } from '@angular/platform-browser';

const bootstrap = (context: unknown) =>
	bootstrapApplication(AppComponent, config, context as any);

export default bootstrap;