// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Item } from '../../item';

@Component({
    selector: 'app-item-frame-separator',
    templateUrl: './item-frame-separator.component.html',
    styleUrls: ['./item-frame-separator.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ItemFrameSeparatorComponent {
    @Input()
    public item: Item;
}
