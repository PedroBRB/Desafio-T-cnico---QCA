import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Request } from 'express';

@Injectable()
export class PerformanceInterceptor implements NestInterceptor {
  private readonly logger = new Logger(PerformanceInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest<Request>();
    const { method, url } = request;
    const startTime = Date.now();

    return next.handle().pipe(
      tap(() => {
        const endTime = Date.now();
        const responseTime = endTime - startTime;

        this.logger.log(`${method} ${url} - ${responseTime}ms`);

        // Alertar se passar de 200ms conforme requisito
        if (responseTime > 200) {
          this.logger.warn(
            `Operação lenta detectada: ${method} ${url} - ${responseTime}ms`,
          );
        }
      }),
    );
  }
}
