import {instagramSnapshot,generateRecommendation,ServiceError,MODEL} from '../lib/services.js';
const json=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store','Content-Type':'application/json; charset=utf-8','X-Content-Type-Options':'nosniff'}});
function errorResponse(e){if(e instanceof ServiceError)return json({error:e.message,code:e.code},e.status);console.error('growth_internal_error');return json({error:'Unexpected server error. Please try again.',code:'internal_error'},500)}
export async function GET(request){
  const mode=new URL(request.url).searchParams.get('action');
  if(mode==='status')return json({aiCredentialsAvailable:Boolean(process.env.VERCEL_OIDC_TOKEN||process.env.AI_GATEWAY_API_KEY),instagramConfigured:Boolean(process.env.INSTAGRAM_ACCESS_TOKEN),model:MODEL});
  if(mode!=='instagram')return json({error:'Unknown action.'},400);
  try{return json(await instagramSnapshot())}catch(e){return errorResponse(e)}
}
export async function POST(request){
  if(request.headers.get('content-type')?.split(';')[0]!=='application/json')return json({error:'JSON required.'},415);
  // Same-origin JSON requests only; private Vercel authentication is enforced by the deployment.
  if(request.headers.get('origin')!==new URL(request.url).origin)return json({error:'Cross-origin requests are not allowed.'},403);
  if(Number(request.headers.get('content-length')||0)>5000)return json({error:'Request too large.'},413);
  try{const raw=await request.text();if(raw.length>5000)return json({error:'Request too large.'},413);let data;try{data=JSON.parse(raw)}catch{return json({error:'Invalid JSON.'},400)}return json(await generateRecommendation(data));}catch(e){return errorResponse(e)}
}
