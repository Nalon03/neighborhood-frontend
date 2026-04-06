import { Directive, ElementRef, HostListener, inject, output } from '@angular/core';

/**
 * Emits `clickOutside` when a click occurs outside the host element.
 * Usage: <div appClickOutside (clickOutside)="onClose()" />
 */
@Directive({ selector: '[appClickOutside]' })
export class ClickOutside {
  readonly clickOutside = output<void>();

  private readonly el = inject(ElementRef);

  @HostListener('document:click', ['$event.target'])
  onDocumentClick(target: EventTarget | null): void {
    if (target instanceof Node && !this.el.nativeElement.contains(target)) {
      this.clickOutside.emit();
    }
  }
}
