import {Component, signal} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';

@Component({
    selector: 'app-root',
    template: `
        <label>
            Salary
            <input
                #salary
                value="100000"
            />
        </label>
        <button
            type="button"
            (click)="saved.set(salary.value)"
        >
            Save
        </button>
        <div role="status">{{ saved() }}</div>
    `,
})
class App {
    protected readonly saved = signal('');
}

void bootstrapApplication(App);
