import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { errorLog } from "@/lib/error"

// GET /api/memos
export async function GET() {
    try {
        const memos = await prisma.memo.findMany();
        return NextResponse.json(memos);
    } catch (error) {
        await errorLog(error, "/api/memos GET");
        return NextResponse.json({message:"메모조회에 실패했습니다."},{status : 500})
    }
}

// POST - 새 메모 생성 (내용공란, 색상노랑)
export async function POST() {
    try {
        const memo = await prisma.memo.create({
            data: {
                contents: "",
                bg: "yellow",
            },
        });
        return NextResponse.json(memo, { status: 201 });
    } catch (error) {
        await errorLog(error, "/api/memos POST");
        return NextResponse.json({message:"메모저장에 실패했습니다."},{status : 500})
    }
}
