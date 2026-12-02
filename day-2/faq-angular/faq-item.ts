// FAQ item – Angular
// Read it in four zones: STRUCTURE · STYLES · DATA · STATE
// Figma: Components → FAQ item (State=Closed / State=Open)

import { Component, input, signal } from "@angular/core";

@Component({
    selector: "app-faq-item",
    templateUrl: "./faq-item.html", // STRUCTURE lives here
    styleUrl: "./faq-item.scss", // STYLES live here
})
export class FaqItem {
    // DATA: what comes from outside (Figma: component properties Question, Answer)
    question = input.required<string>();
    answer = input.required<string>();

    // STATE: what changes while you use it (Figma: variants Closed / Open)
    open = signal(false);

    toggle() {
        this.open.update((value) => !value);
    }
}
