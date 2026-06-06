export type ErrorCode =
  | 'VALIDATION_ERROR'
  | 'UNAUTHENTICATED'
  | 'UNAUTHORIZED'
  | 'NOT_FOUND'
  | 'DATABASE_ERROR'
  | 'INTERNAL_SERVER_ERROR'
  | 'BAD_REQUEST'
  | 'CONFLICT';

export class AppError extends Error {
  public readonly code: ErrorCode;
  public readonly statusCode: number;
  public readonly details?: unknown;

  constructor(message: string, code: ErrorCode, statusCode: number, details?: unknown) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.statusCode = statusCode;
    this.details = details;
    Object.setPrototypeOf(this, AppError.prototype);
  }

  public static validation(message: string, details?: unknown): AppError {
    return new AppError(message, 'VALIDATION_ERROR', 400, details);
  }

  public static unauthenticated(message = 'Authentication required'): AppError {
    return new AppError(message, 'UNAUTHENTICATED', 401);
  }

  public static unauthorized(message = 'Unauthorized action'): AppError {
    return new AppError(message, 'UNAUTHORIZED', 403);
  }

  public static notFound(message = 'Resource not found'): AppError {
    return new AppError(message, 'NOT_FOUND', 404);
  }

  public static conflict(message: string): AppError {
    return new AppError(message, 'CONFLICT', 409);
  }

  public static database(message = 'Database operation failed', details?: unknown): AppError {
    return new AppError(message, 'DATABASE_ERROR', 500, details);
  }

  public static internal(message = 'An unexpected error occurred', details?: unknown): AppError {
    return new AppError(message, 'INTERNAL_SERVER_ERROR', 500, details);
  }
}
