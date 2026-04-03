export class ApiResponse {
  code: number;
  message: string;
  data?: any;
  constructor({code=200, message='', data=null}: {code?: number, message?: string, data?: any}) {
    this.code = code;
    this.message = message;
    this.data = data;
  }
}
