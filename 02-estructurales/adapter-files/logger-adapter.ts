import { Logger } from 'jsr:@deno-library/logger';

// TODO: Implementar el LoggerAdapter
interface ILoggerAdapter {
    file: string;

    writeLog: (message:string) => void;
    writeWarning: (message:string) => void;
    writeError: (message:string) => void;
}


export class DenoLoggerAdapter implements ILoggerAdapter {
  public file: string;
  private logger = new Logger();

  constructor(file:string) {
    this.file = file;
  }

  writeLog(message: string){
    this.logger.info(`[${ this.file }] Log ${message}`);
  }
  writeWarning(message:string){
    this.logger.warn(`[${ this.file }] %cERROR ${message}`);
  }
  writeError(message: string){
    this.logger.error(`[${ this.file }] %cWarning ${message}`);
  }

}

// const logger = new Logger();


// logger.info('');
// logger.warn('');
// logger.error('');