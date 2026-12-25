"use client"
import {useState} from "react";

const CELL_SIZE = 60;

type Cell = {row : number; col : number} | null;
export default function Home() {
    const[activeCell, setActiveCell] = useState<Cell>(null);
  return (
    <main
      className=" relative min-h-screen w-full bg-black overflow-hidden [background-image:linear-gradient(to_right,#ffffff0f_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0f_1px,transparent_1px)] [background-size:60px_60px]"

      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const col = Math.floor((event.clientX - rect.left) / CELL_SIZE);
        const row = Math.floor((event.clientY - rect.top)/ CELL_SIZE);

        setActiveCell((prev) => 
        prev && prev.row === row && prev.col === col ? prev : {row, col}, );
      }}
      
      onPointerLeave = {() => setActiveCell(null)}
      >

        {activeCell && (
            <div 
            aria-hidden='true'
            className='pointer-events-none absolute border border-purple-400/70 bg-prurple-600/80 shadow-[0_)_28px_rgba(168,85,247,0.8)]'
            style={{
                left: activeCell.col * CELL_SIZE,
                top : activeCell.row * CELL_SIZE,
                width : CELL_SIZE,
                height: CELL_SIZE,
                backgroundColor: "#a976d9",
            }}
      />
    )}
      </main>
  );
}