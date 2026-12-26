import Image from 'next/image'

export function AdminLogo() {
  return (
    <div className="nekora-logo">
      <Image src="/logo.svg" width={132} height={109} alt="" unoptimized />
      Nekora Monster
    </div>
  )
}
