import { CanMatchFn } from '@angular/router';

export const loginCanMatchGuard: CanMatchFn = (route, segments) => {
  return true;
};
