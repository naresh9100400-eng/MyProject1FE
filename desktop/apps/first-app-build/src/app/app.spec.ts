import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { NxWelcome } from './nx-welcome';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App, NxWelcome],
    }).compileComponents();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Welcome first-app-build');
  });
});// --- IGNORE ---

// This file is required by karma.conf.js and loads recursively all the .spec and framework files

// You can add more matchers to Jasmine and make them available in all tests via a helper file
import 'jest-preset-angular/setup-jest';
// Alternatively, you can also add global variables to this file, but if you do, please make sure to clear them out between tests to avoid memory leaks. You can also
// import any additional files to be included in the test suite, such as a test
// setup file.
// jest-preset-angular adds jest global variables, but you can also add your own here if needed