const API_BASE_URL = (import.meta.env.VITE_API_URL ?? 'http://localhost:4000').replace(/\/$/, '');
export class ApiError extends Error { constructor(message:string,public readonly status:number,public readonly details?:unknown){super(message);this.name='ApiError';} }
export async function apiFetch<T>(path:string,options:RequestInit={}) : Promise<T> {
  const headers=new Headers(options.headers); if(options.body && !headers.has('Content-Type')) headers.set('Content-Type','application/json');
  const response=await fetch(`${API_BASE_URL}${path.startsWith('/')?path:`/${path}`}`,{...options,headers});
  const contentType=response.headers.get('content-type') ?? ''; const body=contentType.includes('application/json')?await response.json():await response.text();
  if(!response.ok){const message=body && typeof body==='object' && 'error' in body?String((body as {error:unknown}).error):`Request failed (${response.status})`;throw new ApiError(message,response.status,body);}
  return body as T;
}
