"use client"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import Image from "next/image"

export default function Home() {
  useGSAP(() => {
    gsap.to(".card", {
      opacity: 1,
      scale: 1,
      duration: 5,
      onComplete: () => {
        gsap.to(".card", {
          y: -20,
          yoyo: true,
          repeat: -1,
        })
      },
    })
  })
  return (
    <main className="p-20">
      <div className="h-20 card scale-0 opacity-0 aspect-square bg-amber-400"></div>
    </main>
  )
}
