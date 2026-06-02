import prisma from "@/lib/prisma"

export async function errorLog(err:unknown, path:string){
    await prisma.errorLog.create({
        data: {
            message: err instanceof Error ? err.message : "알수없는오류",
            path
        }
    });
}