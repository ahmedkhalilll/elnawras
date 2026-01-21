import { Facebook, Instagram, MapPin, MessageCircle } from "lucide-react";

export default function SocialLinks() {
  return (
    <div className="flex flex-col gap-3 text-lg">
      <a href="https://www.instagram.com/alnawraspestcontrol/" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-green-600 transition">
        <Instagram className="w-5 h-5" />
        Follow us on Instagram
      </a>
      <a href="https://www.facebook.com/share/1CMsddGB7U/?mibextid=wwXIfr" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-blue-600 transition">
        <Facebook className="w-5 h-5" />
        Facebook Page
      </a>
      <a href="https://maps.app.goo.gl/Cqktf8Lm6SpDux986" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-red-600 transition">
        <MapPin className="w-5 h-5" />
        Find us on Google Maps
      </a>
      <a href="https://wa.me/96555211154" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-green-500 transition">
        <MessageCircle className="w-5 h-5" />
        WhatsApp Support
      </a>
    </div>
  );
}
