import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
const allowed = {html:'text/html',css:'text/css',js:'text/javascript',png:'image/png',jpg:'image/jpeg',webp:'image/webp',md:'text/plain'};
export const server=createServer(async (request,response)=>{
  let path=request.url.split('?')[0];
  if(path==='/cart') path='/cart.html';
  if(/^\/(?:vendors|(?:listing|shop)\/\d+)?$/.test(path)) path='/index.html';
  const type=allowed[path.split('.').pop()];
  if(type && /^\/[\w.-]+$/.test(path)){
    try{
      const file=await readFile(new URL('.'+path,import.meta.url));
      response.writeHead(200,{'Content-Type':type+(type.startsWith('text/')?'; charset=utf-8':'')});
      response.end(file);
      return;
    }catch{}
  }
  response.writeHead(404).end('Page unavailable');
});
if(import.meta.main)server.listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173'));
