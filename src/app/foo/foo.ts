import { Component } from '@angular/core';
import {RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-foo',
  imports: [
    RouterOutlet
  ],
  template: `
    <h1>Foo</h1>
    <router-outlet></router-outlet>
  `,
  styles: ``,
})
export class Foo {

}


export default Foo;
