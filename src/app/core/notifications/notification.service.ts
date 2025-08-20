import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({ providedIn: 'root' })
export class NotificationService {

    private defaultDur = 3000;

    constructor(private snack: MatSnackBar) { }

    success(msg: string, dur = this.defaultDur) {
        this.snack.open(msg, 'OK', { duration: dur, panelClass: ['snack-success'] });
    }

    error(msg: string, dur = this.defaultDur + 2000) {
        this.snack.open(msg, 'Cerrar', { duration: dur, panelClass: ['snack-error'] });
    }

    info(msg: string, dur = this.defaultDur) {
        this.snack.open(msg, 'OK', { duration: dur, panelClass: ['snack-info'] });
    }

    warn(msg: string, dur = this.defaultDur) {
        this.snack.open(msg, 'OK', { duration: dur, panelClass: ['snack-warn'] });
    }
}
