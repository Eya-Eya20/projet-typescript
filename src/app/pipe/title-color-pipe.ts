import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'titleColor',
})
export class TitleColorPipe implements PipeTransform {
  transform(value: unknown): string {
    if (!value) {
      return 'red';
    }
    return 'green';
  }
}