// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { FeatureSettings } from '@app/feature';
import { Hotkey } from '@app/config';

export interface Command {
    text: string;
    hotkey: Hotkey;
}

export interface CommandsFeatureSettings extends FeatureSettings {
    commands: Command[];
}
