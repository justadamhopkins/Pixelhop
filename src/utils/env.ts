import { ENV } from 'varlock/env';

export const isProdAppEnv = () => ENV.APP_ENV === 'production';
