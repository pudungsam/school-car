import {googleAccount} from '../../../lib/supabase.mjs';
import {approvedMember} from '../../../lib/members.mjs';
import {createRecurring} from '../../../lib/store.mjs';
export const runtime='nodejs';
export async function POST(req){const user=await googleAccount();if(!user)return Response.json({error:'Google 로그인이 필요합니다.'},{status:401});if(!await approvedMember(user))return Response.json({error:'회원가입 후 관리자 승인이 필요합니다.'},{status:403});try{return Response.json((await createRecurring(await req.json(),user.id)).map(({manageToken,ownerId,...record})=>record),{status:201});}catch(e){return Response.json({error:e.message},{status:400});}}
