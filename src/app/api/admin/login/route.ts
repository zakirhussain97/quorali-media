import { NextResponse } from "next/server";
import { z } from "zod";

const schema=z.object({email:z.string().email(),password:z.string().min(1)});
export async function POST(request:Request){const parsed=schema.safeParse(await request.json());if(!parsed.success)return NextResponse.json({ok:false},{status:400});const {email,password}=parsed.data;if(email!==process.env.ADMIN_EMAIL||password!==process.env.ADMIN_PASSWORD)return NextResponse.json({ok:false,message:"Invalid credentials"},{status:401});const response=NextResponse.json({ok:true});response.cookies.set("qm_admin","authenticated",{httpOnly:true,sameSite:"lax",secure:process.env.NODE_ENV==="production",path:"/",maxAge:60*60*8});return response}
