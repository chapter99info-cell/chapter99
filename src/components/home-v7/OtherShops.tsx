import { Flower2, Sparkles, SprayCan, UtensilsCrossed } from 'lucide-react'
import { PressIcon } from './PressIcon'

const shops = [
  {
    href: '/massage',
    img: '/marketing/hq/massage-reception.webp',
    alt: 'ภาพตัวอย่างห้องรับรองร้านนวด ไม่ใช่ร้านลูกค้าจริง',
    note: 'ภาพตัวอย่าง ไม่ใช่ร้านลูกค้า',
    title: 'ร้านนวด',
    text: 'เว็บร้าน ราคาชัด — จองออนไลน์อยู่ในแพ็ก Professional',
    icon: Flower2,
  },
  {
    href: '/restaurants',
    img: '/marketing/hq/restaurant-interior.webp',
    alt: 'ภาพตัวอย่างภายในร้านอาหาร ไม่ใช่ร้านลูกค้าจริง',
    note: 'ภาพตัวอย่าง ไม่ใช่ร้านลูกค้า',
    title: 'ร้านอาหาร',
    text: 'เมนูออนไลน์ — สั่งรับที่ร้านอยู่ในแพ็ก Order',
    icon: UtensilsCrossed,
  },
  {
    href: '/beauty',
    img: '/marketing/hq/salon-interior.webp',
    alt: 'ภาพตัวอย่างร้านทำผมและทำเล็บ ไม่ใช่ร้านลูกค้าจริง',
    note: 'ภาพตัวอย่าง ไม่ใช่ร้านลูกค้า',
    title: 'ความงาม',
    text: 'โชว์ผลงาน นัดคิวง่าย',
    icon: Sparkles,
  },
  {
    href: '/cleaning',
    img: '/mockup/media/web/sol-clean.webp',
    alt: 'บริการทำความสะอาด',
    title: 'ทำความสะอาด',
    text: 'บริการและราคา ขอราคาออนไลน์',
    icon: SprayCan,
  },
] as const

export function OtherShops() {
  return (
    <section className="sec" id="shops">
      <div className="wrap">
        <span className="kicker">04 / SHOPS</span>
        <h2 className="th2" style={{ marginTop: 12 }}>
          สำหรับธุรกิจไทยอื่น ๆ
        </h2>
        <p className="sub">เครื่องมือเดียวกัน ปรับให้เหมาะกับร้านของคุณ</p>
        <div className="shops">
          {shops.map((s) => (
            <a className="shop rv" href={s.href} key={s.href + s.title}>
              <div className="shop__img">
                <img src={s.img} alt={s.alt} width={700} height={438} loading="lazy" />
              </div>
              <div className="shop__body">
                <h3>
                  <PressIcon icon={s.icon} label={s.title} />
                  {s.title}
                </h3>
                <p>{s.text}</p>
                {'note' in s ? <p className="shop-note">{s.note}</p> : null}
                <span className="btn btn--soft">ดูตัวอย่าง →</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
