import { cookies } from "next/headers";
import { redirect } from "next/navigation";
export const instant = false;
export default async function AdminLayout({children}:{children:React.ReactNode}){const cookieStore=await cookies();if(cookieStore.get("qm_admin")?.value!=="authenticated")redirect("/admin/login");return <>{children}</>}
