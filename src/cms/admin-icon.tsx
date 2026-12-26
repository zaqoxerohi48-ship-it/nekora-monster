import Image from 'next/image'

export function AdminIcon({ avatar = false }: { avatar?: boolean }) {
  if (avatar) return <Image src="/logo.svg" width={28} height={23} alt="" unoptimized />

  return (
    <span className="nekora-brand">
      <Image src="/logo.svg" width={42} height={35} alt="Nekora Monster" unoptimized />
      <span aria-hidden="true">Nekora Monster</span>
    </span>
  )
}
