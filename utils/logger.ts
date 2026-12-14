import * as fs from 'fs';

export class Logger {

    log(message: string) {

        if (!fs.existsSync('logs')) {
            fs.mkdirSync('logs', { recursive: true });
        }

        const time = new Date().toLocaleString();
        const logMessage = `${time} - ${message}`;

        console.log(logMessage);

        fs.appendFileSync('logs/execution.log', logMessage + '\n');
    }
}