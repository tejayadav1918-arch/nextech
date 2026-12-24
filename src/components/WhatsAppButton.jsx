import { MessageCircle } from 'lucide-react'
import { whatsappUrl } from '../data/company'

export default function WhatsAppButton() {
  return (
    <a href={whatsappUrl()} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-teal text-ink shadow-xl shadow-teal/40 transition hover:scale-110">
      <MessageCircle size={26} />
    </a>
  )
}
