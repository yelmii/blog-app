import {errorLog} from "@/lib/error"
import prisma from "@/lib/prisma"
import { NextRequest, NextResponse } from "next/server";

//PUT - 메모수정
export async function PUT(req:NextRequest, {params}:{params:{id:string}}){
    try{
        const body = await req.json();
        const memo = await prisma.memo.update({
            where: {id: Number(params.id)},
            data: body
        });
        return NextResponse.json(memo);
    }catch(e){
        await errorLog(e, `/api/momos/${params.id} PUT`);
        return NextResponse.json({error:"실패"},{status: 500})
    }
}