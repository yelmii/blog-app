import { useState, useRef } from "react";

export function useMemos() {
    const [memos, setMemos] = useState<any[]>([]);
    const timer = useRef<NodeJS.Timeout | null>(null);

    //새메모 생성
    const handleAdd = async () => {
        const res = await fetch("/api/memos", { method: "POST" });
        const newMemo = await res.json();
    };

    //메모내용변경
    const handleContentsChange = async (id: number, contents: string) => {
        setMemos(memos.map(m=>m.id === id ? {...m, contents} : m));

        if(timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(async ()=>{
            await fetch(`/api/memos/${id}`, {
                method: "PUT",
                body: JSON.stringify({contents})
            });
        }, 500);
    };

    //메모지 색상변경
    const handleBgChange = async (id: number, bg: string) => {
        await fetch(`/api/memos/${id}`, {
            method: "PUT",
            body: JSON.stringify({bg})
        });
    };

    //메모삭제
    const handleDelete = async (id: number) => {
        if (confirm("삭제된 메모는 되돌릴 수 없습니다. \n\r 메모를 삭제하시겠습니까?")) {
            await fetch(`/api/memos/${id}`, {method: "DELETE"});
            setMemos(memos.filter(m => m.id !== id));
        }
    };
    return {memos, handleAdd, handleContentsChange, handleBgChange, handleDelete};
}
