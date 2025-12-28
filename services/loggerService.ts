
type LogLevel = 'info' | 'warn' | 'error' | 'debug';

class LoggerService {
  private log(level: LogLevel, message: string, context?: string, data?: any) {
    const timestamp = new Date().toISOString();
    const contextTag = context ? `[${context}]` : '';
    const formattedMessage = `[NEXUS-CORE] ${timestamp} ${level.toUpperCase()} ${contextTag} ${message}`;

    switch (level) {
      case 'info':
        console.log(formattedMessage, data || '');
        break;
      case 'warn':
        console.warn(formattedMessage, data || '');
        break;
      case 'error':
        console.error(formattedMessage, data || '');
        break;
      case 'debug':
        console.debug(formattedMessage, data || '');
        break;
    }
  }

  info(message: string, context?: string, data?: any) {
    this.log('info', message, context, data);
  }

  warn(message: string, context?: string, data?: any) {
    this.log('warn', message, context, data);
  }

  error(message: string, context?: string, data?: any) {
    this.log('error', message, context, data);
  }

  debug(message: string, context?: string, data?: any) {
    this.log('debug', message, context, data);
  }
}

export const logger = new LoggerService();
