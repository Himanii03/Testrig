
import * as fs from 'node:fs';
import * as path from 'node:path';

export class Logger {

    private static logFilePath = path.resolve(__dirname, '..', 'logs', 'execution.log');


    static clear(): void {

        fs.mkdirSync(path.dirname(this.logFilePath), {
            recursive: true
        });

        fs.writeFileSync(this.logFilePath, '');
        console.log('Previous logs cleared');
    }


    static log(message: string): void {

        const log = `${new Date().toLocaleString()} | ${message}`;

        fs.mkdirSync(path.dirname(this.logFilePath), {
            recursive: true
        });

        fs.appendFileSync(this.logFilePath, `${log}\n`);
    }


    static info(message: string): void {
        this.log(`INFO: ${message}`);
    }


    static pass(message: string): void {
        this.log(`PASS: ${message}`);
    }


    static fail(message: string): void {
        this.log(`FAIL: ${message}`);
    }


    static error(message: string): void {
        this.log(`ERROR: ${message}`);
    }


    static warn(message: string): void {
        this.log(`WARN: ${message}`);
    }


    static debug(message: string): void {
        this.log(`DEBUG: ${message}`);
    }


    static logTestResult(status: string, error?: string): void {

        if (status === 'failed') {

            this.fail('TEST FAILED');
            this.error(error || 'Unknown error');

        } else if (status === 'passed') {

            this.pass('TEST PASSED');

        } else if (status === 'timedOut') {

            this.fail('TEST FAILED: TIMEOUT');

        } else if (status === 'skipped') {

            this.info('TEST SKIPPED');

        } else {

            this.info(`TEST STATUS: ${status}`);
        }

        this.info('TEST FINISHED');
    }
}

export default async function globalSetup() {
    Logger.clear();
}
